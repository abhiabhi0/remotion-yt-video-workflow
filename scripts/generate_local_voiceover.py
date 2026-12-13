"""Generate English or Hindi WAV narration using local CPU models.

Kokoro assets: github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.1
Supertonic assets: huggingface.co/Supertone/supertonic-3
"""

import argparse
import math
import shutil
import subprocess
from pathlib import Path
from uuid import uuid4

import soundfile as sf


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--model", choices=["kokoro", "supertonic"], required=True)
    parser.add_argument("--voice", required=True)
    parser.add_argument("--language", type=str.lower, choices=["en", "english", "hi", "hindi"], default="en")
    parser.add_argument("--speed", type=float, default=1.0)
    parser.add_argument("--input", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--dry-run", action="store_true", help="Load the model and validate inputs only")
    parser.add_argument("--v10-processing", action="store_true",
                        help="Use English M5 pacing and adaptive bass/resonance processing before treble EQ. "
                             "Set synthesis and EQ values explicitly as in the README.")
    parser.add_argument("--steps", "--total-steps", type=int, default=8)
    parser.add_argument("--silence-duration", type=float, default=0.3)
    parser.add_argument("--max-chunk-length", type=int, default=300)
    parser.add_argument("--pitch", type=float, default=0, help="Pitch shift in semitones")
    parser.add_argument("--highpass", type=float, default=0, help="High-pass frequency in Hz; 0 disables")
    parser.add_argument("--bass-db", type=float, default=0)
    parser.add_argument("--bass-hz", type=float, default=180)
    parser.add_argument("--presence-db", type=float, default=0)
    parser.add_argument("--presence-hz", type=float, default=3500)
    parser.add_argument("--treble-db", type=float, default=0)
    parser.add_argument("--treble-hz", type=float, default=8000)
    parser.add_argument("--lufs", type=float, default=None, help="Optional loudness normalization target")
    args = parser.parse_args()
    numeric = [args.speed, args.silence_duration, args.pitch, args.highpass,
               args.bass_db, args.bass_hz, args.presence_db, args.presence_hz,
               args.treble_db, args.treble_hz]
    if not all(math.isfinite(v) for v in numeric):
        parser.error("Audio settings must be finite.")
    if not 1 <= args.steps <= 100 or args.max_chunk_length <= 0 or args.silence_duration < 0:
        parser.error("Use 1–100 steps, positive chunk length and nonnegative silence.")
    if abs(args.pitch) > 6 or args.highpass < 0 or min(args.bass_hz, args.presence_hz, args.treble_hz) <= 0:
        parser.error("Use pitch within +/-6 semitones and valid filter frequencies.")
    if args.lufs is not None and not -70 <= args.lufs <= -5:
        parser.error("LUFS must be between -70 and -5.")
    if args.model == "supertonic" and not 0.7 <= args.speed <= 2:
        parser.error("Supertonic speed must be between 0.7 and 2.")
    if args.model == "kokoro" and (args.steps, args.silence_duration, args.max_chunk_length) != (8, 0.3, 300):
        parser.error("Steps, silence duration and chunk length are Supertonic-only.")
    effects = any([args.pitch, args.highpass, args.bass_db, args.presence_db])
    if not args.v10_processing:
        effects = effects or bool(args.treble_db) or args.lufs is not None
    ffmpeg = shutil.which("ffmpeg") if effects or args.v10_processing else None
    if (effects or args.v10_processing) and not ffmpeg:
        parser.error("FFmpeg must be on PATH for audio post-processing.")
    language = {"english": "en", "hindi": "hi"}.get(args.language, args.language)
    if args.output.suffix.lower() != ".wav" or args.output.exists():
        parser.error("Choose a new .wav output path.")
    if args.v10_processing:
        if (args.model, args.voice, language) != ("supertonic", "M5", "en"):
            parser.error("--v10-processing requires Supertonic M5 in English.")
        from generate_m5_v10 import finish, narration_text
        text = narration_text(args.input).strip()
    else:
        text = args.input.read_text(encoding="utf-8-sig").strip()
    if not text or args.speed <= 0:
        parser.error("Provide nonempty text and a positive speed.")

    if args.model == "kokoro":
        from kokoro_onnx import Kokoro

        folder = Path(__file__).resolve().parents[1] / "models" / "kokoro"
        engine = Kokoro(str(folder / "kokoro-v1.0.onnx"), str(folder / "voices-v1.0.bin"))
        if args.voice not in engine.get_voices():
            parser.error("Unknown Kokoro voice.")
    else:
        from supertonic import TTS

        engine = TTS(model="supertonic-3", auto_download=False, intra_op_num_threads=4)
        style = engine.get_voice_style(voice_name=args.voice)

    print(f"Loaded {args.model} / {args.voice} / {language} for {len(text)} characters.")
    if args.dry_run:
        return

    args.output.parent.mkdir(parents=True, exist_ok=True)
    temporary = args.output.with_name(f".{uuid4().hex}.wav")
    processed = temporary.with_name(f".{uuid4().hex}.wav")
    try:
        if args.model == "kokoro":
            samples, rate = engine.create(text, voice=args.voice, speed=args.speed, lang="hi" if language == "hi" else "en-us")
        else:
            samples, _ = engine.synthesize(
                text, voice_style=style, speed=args.speed, lang=language,
                total_steps=args.steps, silence_duration=args.silence_duration,
                max_chunk_length=args.max_chunk_length,
            )
            rate = engine.sample_rate
        sf.write(str(temporary), samples.reshape(-1), rate)
        if effects:
            filters = []
            if args.pitch:
                shifted_rate = round(rate * 2 ** (args.pitch / 12))
                filters.extend([f"asetrate={shifted_rate}", f"aresample={rate}",
                                f"atempo={rate / shifted_rate:.9f}"])
            if args.highpass:
                filters.append(f"highpass=f={args.highpass}")
            bands = [(args.bass_hz, args.bass_db), (args.presence_hz, args.presence_db)]
            if not args.v10_processing:
                bands.append((args.treble_hz, args.treble_db))
            for frequency, gain in bands:
                if gain:
                    if frequency >= rate / 2:
                        raise ValueError("EQ frequency must be below Nyquist.")
                    filters.append(f"equalizer=f={frequency}:t=q:w=1:g={gain}")
            if args.lufs is not None and not args.v10_processing:
                filters.append(f"loudnorm=I={args.lufs}:TP=-1.5:LRA=11")
            subprocess.run([ffmpeg, "-nostdin", "-hide_banner", "-loglevel", "error",
                            "-i", str(temporary), "-af", ",".join(filters),
                            "-ar", str(rate), "-c:a", "pcm_s16le", str(processed)], check=True)
        result = processed if effects else temporary
        if args.v10_processing:
            final = temporary if effects else processed
            if effects:
                temporary.unlink()
            finish(result, final, treble_hz=args.treble_hz, treble_db=args.treble_db, lufs=args.lufs)
            result = final
        args.output.hardlink_to(result)
    finally:
        temporary.unlink(missing_ok=True)
        processed.unlink(missing_ok=True)
    print(f"Saved {args.output}")


if __name__ == "__main__":
    main()

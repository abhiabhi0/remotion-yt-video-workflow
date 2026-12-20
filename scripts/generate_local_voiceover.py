"""Generate English or Hindi WAV narration using local CPU models.

Kokoro assets: github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.1
Supertonic assets: huggingface.co/Supertone/supertonic-3
"""

import argparse
import math
import re
import shutil
import subprocess
from pathlib import Path
from uuid import uuid4


# A pronunciation override for the literal word "pause" is not a pause marker.
PAUSE_MARKER = re.compile(r"(\[\s*pause\b[^\]]*(?:\](?!\(/)|$))", re.IGNORECASE)
INLINE_PHONEME = re.compile(r"\[([^\[\]\r\n]+)\]\(/([^/\r\n]+?)/\)")
INLINE_START = re.compile(r"\[[^\[\]\r\n]+\]\(/")
PAUSE_VALUE = re.compile(r"\[\s*pause\s*:\s*(\d+(?:\.\d*)?|\.\d+)\s*\]", re.IGNORECASE)
PARAGRAPH_BREAK = re.compile(r"\r?\n[ \t]*\r?\n(?:[ \t]*\r?\n)*")
SENTENCE_BREAK = re.compile(r"""[.!?…।॥]+["'”’)\]]*\s+""")
ABBREVIATION = re.compile(r"(?:\b(?:Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs|e\.g|i\.e|etc)|\b[A-Z](?:\.[A-Z])*)\.$")


def validate_pause(seconds):
    if not math.isfinite(seconds) or not 0 <= seconds <= 60:
        raise ValueError("Pause durations must be between 0 and 60 seconds.")
    return seconds


def split_sentences(text):
    """Heuristic sentence boundaries; keep punctuation, decimals and common abbreviations."""
    start = 0
    overrides = [match.span() for match in INLINE_PHONEME.finditer(text)]
    for match in SENTENCE_BREAK.finditer(text):
        if any(first <= match.start() < last for first, last in overrides):
            continue
        end = match.end()
        if not text[end:].strip():
            break
        prefix = text[start:match.start() + len(match.group().rstrip())]
        if ABBREVIATION.search(prefix.rstrip("\"'”’)]")):
            continue
        yield prefix.strip()
        start = end
    if text[start:].strip():
        yield text[start:].strip()


def narration_segments(text, paragraph_pause=0.0, sentence_pause=0.0):
    """Return speech strings and explicit/automatic pause floats in playback order."""
    validate_pause(paragraph_pause)
    validate_pause(sentence_pause)
    segments = []
    # Split explicit markers first: adjacent whitespace never adds another pause.
    for i, part in enumerate(PAUSE_MARKER.split(text)):
        if i % 2:
            match = PAUSE_VALUE.fullmatch(part)
            if not match:
                raise ValueError(f"Invalid pause marker {part!r}; use [pause:0.6].")
            segments.append(validate_pause(float(match.group(1))))
            continue
        if not part.strip():
            continue
        paragraphs = PARAGRAPH_BREAK.split(part.strip()) if paragraph_pause else [part.strip()]
        for j, paragraph in enumerate(paragraphs):
            paragraph = paragraph.strip()
            if j:
                segments.append(float(paragraph_pause))
            sentences = list(split_sentences(paragraph)) if sentence_pause else [paragraph]
            for k, sentence in enumerate(sentences):
                if k:
                    segments.append(float(sentence_pause))
                segments.append(sentence)
    if not any(isinstance(segment, str) and segment.strip() for segment in segments):
        raise ValueError("Provide narration text, not only pause markers.")
    return segments


def synthesize_segments(segments, synthesize):
    """Synthesize speech segments once, inserting zero samples at the actual model rate."""
    import numpy as np

    chunks = []
    rate = None
    pending = []
    for segment in segments:
        if not isinstance(segment, str):
            pending.append(segment)
            continue
        audio, sample_rate = synthesize(segment)
        audio = np.asarray(audio).reshape(-1)
        if rate is not None and sample_rate != rate:
            raise ValueError("TTS sample rate changed between segments.")
        rate = sample_rate
        for seconds in pending:
            chunks.append(np.zeros(round(rate * seconds), dtype=audio.dtype))
        pending.clear()
        chunks.append(audio)
    for seconds in pending:
        chunks.append(np.zeros(round(rate * seconds), dtype=chunks[-1].dtype))
    return np.concatenate(chunks), rate


def validate_inline_phonemes(text, enabled):
    """Do not accidentally send pronunciation markup to another phonemizer."""
    for start in INLINE_START.finditer(text):
        match = INLINE_PHONEME.match(text, start.start())
        if not match or not match.group(2).strip():
            raise ValueError("Invalid pronunciation override; use [word](/phonemes/).")
        if not enabled:
            raise ValueError("Inline pronunciation overrides require Kokoro with --phonemizer misaki.")


def load_misaki():
    """Load lightweight English Misaki G2P with eSpeak fallback for unknown words."""
    try:
        import spacy
        from misaki import en, espeak
    except (ImportError, OSError) as exc:
        raise ValueError("Misaki English dependencies are missing or incompatible. "
                         "Follow the README's optional Python 3.12 Misaki setup.") from exc
    if not spacy.util.is_package("en_core_web_sm"):
        raise ValueError("Install the English spaCy model: python -m spacy download en_core_web_sm")
    return en.G2P(trf=False, british=False, fallback=espeak.EspeakFallback(british=False))


def phonemize_segments(segments, g2p):
    """Convert text to Kokoro phonemes once, leaving numeric pause durations intact."""
    result = []
    for segment in segments:
        if isinstance(segment, str):
            phonemes, _ = g2p(segment)
            if not phonemes or not phonemes.strip():
                raise ValueError(f"Misaki returned no phonemes for {segment!r}.")
            result.append(phonemes)
        else:
            result.append(segment)
    return result


def main():
    import soundfile as sf

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--model", choices=["kokoro", "supertonic"], required=True)
    parser.add_argument("--voice", required=True)
    parser.add_argument("--language", type=str.lower, choices=["en", "english", "hi", "hindi"], default="en")
    parser.add_argument("--speed", type=float, default=1.0)
    parser.add_argument("--phonemizer", choices=["espeak", "misaki"], default="espeak",
                        help="Kokoro pronunciation engine; Misaki is English-only and optional.")
    parser.add_argument("--input", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--dry-run", action="store_true", help="Load the model and validate inputs only")
    parser.add_argument("--v10-processing", action="store_true",
                        help="Use English M5 pacing and adaptive bass/resonance processing before treble EQ. "
                             "Set synthesis and EQ values explicitly as in the README.")
    parser.add_argument("--steps", "--total-steps", type=int, default=8)
    parser.add_argument("--silence-duration", type=float, default=0.3)
    parser.add_argument("--paragraph-pause", type=float, default=0.0, metavar="SECONDS",
                        help="Extra silence between blank-line-separated paragraphs (both engines).")
    parser.add_argument("--sentence-pause", type=float, default=0.0, metavar="SECONDS",
                        help="Extra silence between sentences (both engines; heuristic splitting).")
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
    try:
        validate_pause(args.paragraph_pause)
        validate_pause(args.sentence_pause)
    except ValueError as exc:
        parser.error(str(exc))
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
    use_misaki = args.phonemizer == "misaki"
    if use_misaki and (args.model != "kokoro" or language != "en"):
        parser.error("--phonemizer misaki requires Kokoro with --language en.")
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

    try:
        validate_inline_phonemes(text, use_misaki)
        segments = narration_segments(text, args.paragraph_pause, args.sentence_pause)
    except ValueError as exc:
        parser.error(str(exc))

    if args.model == "kokoro":
        from kokoro_onnx import Kokoro

        folder = Path(__file__).resolve().parents[1] / "models" / "kokoro"
        engine = Kokoro(str(folder / "kokoro-v1.0.onnx"), str(folder / "voices-v1.0.bin"))
        if args.voice not in engine.get_voices():
            parser.error("Unknown Kokoro voice.")
        if use_misaki:
            try:
                segments = phonemize_segments(segments, load_misaki())
            except (ValueError, ImportError, OSError) as exc:
                parser.error(str(exc))
    else:
        from supertonic import TTS

        engine = TTS(model="supertonic-3", auto_download=False, intra_op_num_threads=4)
        style = engine.get_voice_style(voice_name=args.voice)

    print(f"Loaded {args.model} / {args.voice} / {language} for {len(text)} characters.")
    if use_misaki:
        print("Using Misaki English phonemes (eSpeak fallback).")
    if args.dry_run:
        return

    args.output.parent.mkdir(parents=True, exist_ok=True)
    temporary = args.output.with_name(f".{uuid4().hex}.wav")
    processed = temporary.with_name(f".{uuid4().hex}.wav")
    try:
        def synthesize(segment):
            if args.model == "kokoro":
                if use_misaki:
                    return engine.create(segment, voice=args.voice, speed=args.speed,
                                         lang="en-us", is_phonemes=True)
                return engine.create(segment, voice=args.voice, speed=args.speed,
                                     lang="hi" if language == "hi" else "en-us")
            samples, _ = engine.synthesize(
                segment, voice_style=style, speed=args.speed, lang=language,
                total_steps=args.steps, silence_duration=args.silence_duration,
                max_chunk_length=args.max_chunk_length,
            )
            return samples, engine.sample_rate

        if len(segments) == 1:
            samples, rate = synthesize(segments[0])
        else:
            samples, rate = synthesize_segments(segments, synthesize)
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

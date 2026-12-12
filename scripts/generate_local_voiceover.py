"""Generate English or Hindi WAV narration using local CPU models.

Kokoro assets: github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.1
Supertonic assets: huggingface.co/Supertone/supertonic-3
"""

import argparse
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
    args = parser.parse_args()
    language = {"english": "en", "hindi": "hi"}.get(args.language, args.language)
    if args.output.suffix.lower() != ".wav" or args.output.exists():
        parser.error("Choose a new .wav output path.")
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
    try:
        if args.model == "kokoro":
            samples, rate = engine.create(text, voice=args.voice, speed=args.speed, lang="hi" if language == "hi" else "en-us")
        else:
            samples, _ = engine.synthesize(text, voice_style=style, speed=args.speed, lang=language)
            rate = engine.sample_rate
        sf.write(str(temporary), samples.reshape(-1), rate)
        args.output.hardlink_to(temporary)
    finally:
        temporary.unlink(missing_ok=True)
    print(f"Saved {args.output}")


if __name__ == "__main__":
    main()

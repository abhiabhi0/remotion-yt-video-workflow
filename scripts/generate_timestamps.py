import argparse
import json
import os
import sys
from pathlib import Path

os.environ["HF_HUB_DISABLE_SYMLINKS_WARNING"] = "1"
os.environ["HF_HUB_DISABLE_XET"] = "1"
os.environ["OMP_NUM_THREADS"] = "2"
os.environ["MKL_NUM_THREADS"] = "2"

from faster_whisper import WhisperModel


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Generate word-level timestamps using faster-whisper."
    )
    parser.add_argument("target", nargs="?", help="Optional <project>/<video> path")
    parser.add_argument("legacy_model", nargs="?", help="Optional legacy positional model size")
    parser.add_argument("--audio", type=Path, help="Input audio file path")
    parser.add_argument("--output", type=Path, help="Output timestamps JSON path")
    parser.add_argument("--model", dest="model_flag", default=None, help="Whisper model size")
    parser.add_argument("--language", default="en", help="Language code (en or hi)")
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    repo_root = Path(__file__).resolve().parent.parent

    if args.audio and args.output:
        audio_path = args.audio
        output_path = args.output
    elif args.target:
        project_dir = repo_root / "public" / args.target
        wav_path = project_dir / "voiceover.wav"
        mp3_path = project_dir / "voiceover.mp3"
        audio_path = wav_path if wav_path.exists() else mp3_path
        output_path = project_dir / "timestamps.json"
    else:
        print("Usage: python scripts/generate_timestamps.py <project>/<video> [model] OR --audio <path> --output <path>")
        sys.exit(1)

    model_size = args.model_flag or args.legacy_model or ("small" if args.language == "hi" else "tiny.en")

    if not audio_path.exists():
        print(f"Audio file not found: {audio_path}", flush=True)
        sys.exit(1)

    print(
        f"Loading faster-whisper ({model_size}, cpu/int8, threads=2)...",
        flush=True,
    )
    model = WhisperModel(
        model_size,
        device="cpu",
        compute_type="int8",
        cpu_threads=2,
        num_workers=1,
    )

    print(f"Transcribing {audio_path}...", flush=True)
    initial_prompt = (
        "Golang, goroutines, gRPC, gofmt, go test, JVM, JIT, C++, "
        "Python, Node.js, Rust, DVR, microservices, CI/CD."
        if args.language == "en"
        else None
    )
    segments, info = model.transcribe(
        str(audio_path),
        language=args.language,
        word_timestamps=True,
        vad_filter=True,
        beam_size=1,
        initial_prompt=initial_prompt,
    )

    words = []
    for seg in segments:
        print(f"[{seg.start:6.1f}s -> {seg.end:6.1f}s] {seg.text.strip()}", flush=True)
        for w in seg.words or []:
            words.append(
                {
                    "word": w.word.strip(),
                    "start": round(w.start, 3),
                    "end": round(w.end, 3),
                }
            )

    output_path.parent.mkdir(parents=True, exist_ok=True)
    with output_path.open("w", encoding="utf-8") as f:
        json.dump(
            {"duration": round(info.duration, 3), "words": words},
            f,
            indent=2,
            ensure_ascii=False,
        )

    print(f"Saved {len(words)} words to {output_path}", flush=True)


if __name__ == "__main__":
    main()

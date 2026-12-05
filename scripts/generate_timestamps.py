import os

os.environ["HF_HUB_DISABLE_SYMLINKS_WARNING"] = "1"
os.environ["HF_HUB_DISABLE_XET"] = "1"
os.environ["OMP_NUM_THREADS"] = "2"
os.environ["MKL_NUM_THREADS"] = "2"

import json
import sys
from pathlib import Path
from faster_whisper import WhisperModel


def main() -> None:
    if len(sys.argv) < 2:
        print("Usage: python scripts/generate_timestamps.py <video-slug> [model]")
        sys.exit(1)

    slug = sys.argv[1]
    model_size = sys.argv[2] if len(sys.argv) > 2 else "tiny.en"

    repo_root = Path(__file__).resolve().parent.parent
    audio_path = repo_root / "public" / "audio" / slug / "voiceover.mp3"
    output_path = repo_root / "public" / "data" / slug / "timestamps.json"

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
    segments, info = model.transcribe(
        str(audio_path),
        language="en",
        word_timestamps=True,
        vad_filter=True,
        beam_size=1,
        initial_prompt=(
            "Golang, goroutines, gRPC, gofmt, go test, JVM, JIT, C++, "
            "Python, Node.js, Rust, DVR, microservices, CI/CD."
        ),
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
        )

    print(f"Saved {len(words)} words to {output_path}", flush=True)


if __name__ == "__main__":
    main()
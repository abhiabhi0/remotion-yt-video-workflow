"""Generate English or Hindi Supertonic M5 narration with the v10 sound profile."""

import argparse
import math
from pathlib import Path
import re
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory

import numpy as np
import soundfile as sf
from scipy import signal

from generate_local_voiceover import validate_pause


CHUNK_LIMIT = 300
SENTENCE_END = re.compile(r"""[.!?…।॥]["'”’)\]]*$""")
ABBREVIATION = re.compile(r"(?:Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs|e\.g|i\.e|[A-Z](?:\.[A-Z])*)\.$")


def split_long_sentence(words):
    """Prefer a clause break over splitting a long sentence mid-phrase."""
    start = 0
    while start < len(words):
        length = 0
        clause = None
        for end in range(start, len(words)):
            length += len(words[end]) + (end > start)
            if length > CHUNK_LIMIT:
                end = clause or max(start + 1, end)
                break
            if length >= 100 and words[end].endswith((",", ";", ":", "—", "–")):
                clause = end + 1
        else:
            end = len(words)
        yield " ".join(words[start:end])
        start = end


def auto_pace(text):
    """Group sentences into spoken paragraphs without rewriting any tokens."""
    groups = []
    for paragraph in re.split(r"\n\s*\n", text.strip()):
        words = paragraph.split()
        group = ""
        start = 0
        for i, word in enumerate(words):
            if i + 1 < len(words):
                if not SENTENCE_END.search(word) or ABBREVIATION.fullmatch(word.lstrip('“"(')):
                    continue
                if word.endswith(".") and words[i + 1][0].islower():
                    continue
            for sentence in split_long_sentence(words[start:i + 1]):
                transition = sentence.startswith((
                    "But ", "So, ", "Now, ", "And if ", "Because ", "Even ", "In ",
                    "However, ", "Instead, ", "For example, ", "Imagine ", "Notice ",
                ))
                pause = (
                    len(group) + 1 + len(sentence) > 210
                    or group.rstrip('”"’').endswith(("?", "!"))
                    or (transition and len(group) >= 80)
                    or (len(group) >= 130 and len(sentence) >= 60)
                )
                if group and pause:
                    groups.append(group)
                    group = ""
                group = f"{group} {sentence}".strip()
            start = i + 1
        if group:
            groups.append(group)
    result = "\n\n".join(groups)
    if result.split() != text.split():
        raise ValueError("Pacing changed the script content. Stopping before synthesis.")
    return result


def narration_text(source):
    text = source.read_text(encoding="utf-8-sig")
    if not text.strip():
        raise ValueError("The input script is empty.")
    if source.stem.endswith("-M5"):
        return text
    paced = source.with_stem(source.stem + "-M5")
    if paced.is_file():
        manual = paced.read_text(encoding="utf-8-sig")
        if manual.split() == text.split():
            print(f"Using manual pacing from {paced}")
            return manual
        print(f"Ignoring {paced} because its text differs from the input.")
    result = auto_pace(text)
    count = result.count("\n\n") + 1
    print(f"Automatically paced {count} paragraphs.")
    return result


def pcm(samples):
    return np.clip(np.rint(samples * 32768), -32768, 32767).astype(np.int16)


def tame_resonance(samples, rate):
    """Reduce bass, then soften low mids only when prominent in the speech."""
    def band_filter(x, cutoff, kind, order):
        sos = signal.butter(order, cutoff, btype=kind, fs=rate, output="sos")
        return signal.sosfiltfilt(sos, x)

    low = band_filter(samples, 265, "lowpass", 3)
    voice = pcm(samples - (1 - 10 ** (-1.25 / 20)) * low) / 32768.0
    del low
    band = band_filter(voice, [125, 390], "bandpass", 2)
    frame = rate // 100

    def smooth(values, hz):
        sos = signal.butter(2, hz, fs=100, output="sos")
        return signal.sosfiltfilt(sos, values, padlen=min(9, len(values) - 1))

    def energy(x):
        frames = x[:len(x) // frame * frame].reshape(-1, frame)
        return smooth(np.mean(frames ** 2, axis=1), 6)

    level = energy(band)
    ratio = level / (energy(voice).clip(0) + 1e-8)
    level_db = 10 * np.log10(level.clip(0) + 1e-14)
    strength = np.clip((ratio - .12) / .38, 0, 1) * np.clip((level_db + 48) / 15, 0, 1)
    cut_db = 2.2 * smooth(strength, 4).clip(0, 1)
    centers = np.arange(len(cut_db)) + .5
    for start in range(0, len(voice), rate):
        end = min(start + rate, len(voice))
        cut = np.interp(np.arange(start, end) / frame, centers, cut_db)
        voice[start:end] -= band[start:end] * (1 - 10 ** (-cut / 20))
    return pcm(voice)


def finish(source, output, *, treble_hz=8000, treble_db=-15, lufs=None):
    samples, rate = sf.read(source)
    if samples.ndim != 1 or rate % 100 or len(samples) < rate // 100:
        raise ValueError("Expected a mono Supertonic WAV with at least 10 ms of audio.")
    filters = []
    if treble_db:
        if treble_hz >= rate / 2:
            raise ValueError("EQ frequency must be below Nyquist.")
        filters.append(f"equalizer=f={treble_hz}:t=q:w=1:g={treble_db}")
    if lufs is not None:
        filters.append(f"loudnorm=I={lufs}:TP=-1.5:LRA=11")
    with TemporaryDirectory(dir=output.parent) as folder:
        smoothed = Path(folder) / "smoothed.wav"
        sf.write(smoothed, tame_resonance(samples, rate), rate)
        subprocess.run([
            "ffmpeg", "-nostdin", "-v", "error", "-n", "-i", str(smoothed),
            "-af", ",".join(filters) or "anull", "-ar", str(rate), "-c:a", "pcm_s16le", str(output),
        ], check=True)


def parse_args(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--language", type=str.lower, choices=["en", "english", "hi", "hindi"],
                        default="en", help="Narration language (default: English).")
    parser.add_argument("--speed", type=float, default=0.94,
                        help="Positive narration speed multiplier (default: %(default)s).")
    parser.add_argument("--input", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument(
        "--silence-duration", type=float, default=0.15, metavar="SECONDS",
        help="Extra silence between speech chunks (default: %(default)s, 0 disables it).",
    )
    parser.add_argument("--paragraph-pause", type=float, default=0.0, metavar="SECONDS",
                        help="Extra silence between paced paragraphs.")
    parser.add_argument("--sentence-pause", type=float, default=0.0, metavar="SECONDS",
                        help="Extra silence between sentences.")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args(argv)
    if not math.isfinite(args.speed) or args.speed <= 0:
        parser.error("--speed must be finite and greater than zero.")
    if not math.isfinite(args.silence_duration) or args.silence_duration < 0:
        parser.error("--silence-duration must be a finite, nonnegative number of seconds.")
    try:
        validate_pause(args.paragraph_pause)
        validate_pause(args.sentence_pause)
    except ValueError as exc:
        parser.error(str(exc))
    return args


def main():
    args = parse_args()
    if args.output.suffix.lower() != ".wav" or args.output.exists():
        raise SystemExit("Choose a new .wav output path.")
    if not shutil.which("ffmpeg"):
        raise SystemExit("Install FFmpeg and put it on PATH.")

    text = narration_text(args.input)
    print(f"Narrating {args.input}", flush=True)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=args.output.parent) as folder:
        source = Path(folder) / "paced.txt"
        source.write_text(text, encoding="utf-8")
        base = Path(folder) / "base.wav"
        result = Path(folder) / "result.wav"
        command = [
            sys.executable, str(Path(__file__).with_name("generate_local_voiceover.py")),
            "--model", "supertonic", "--voice", "M5", "--language", args.language,
            "--speed", str(args.speed), "--steps", "12", "--silence-duration", str(args.silence_duration),
            "--paragraph-pause", str(args.paragraph_pause), "--sentence-pause", str(args.sentence_pause),
            "--max-chunk-length", str(CHUNK_LIMIT), "--highpass", "50", "--bass-hz", "180",
            "--bass-db", "-0.75", "--input", str(source), "--output", str(base),
        ]
        if args.dry_run:
            subprocess.run(command + ["--dry-run"], check=True)
            return
        subprocess.run(command, check=True)
        finish(base, result)
        args.output.hardlink_to(result)
    print(f"Saved {args.output}")


if __name__ == "__main__":
    main()

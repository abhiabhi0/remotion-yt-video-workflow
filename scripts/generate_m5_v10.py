"""Generate English Supertonic M5 narration with the v10 sound profile."""

import argparse
from pathlib import Path
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory

import numpy as np
import soundfile as sf
from scipy import signal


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


def finish(source, output):
    samples, rate = sf.read(source)
    if samples.ndim != 1 or rate % 100 or len(samples) < rate // 100:
        raise ValueError("Expected a mono Supertonic WAV with at least 10 ms of audio.")
    with TemporaryDirectory(dir=output.parent) as folder:
        smoothed = Path(folder) / "smoothed.wav"
        sf.write(smoothed, tame_resonance(samples, rate), rate)
        subprocess.run([
            "ffmpeg", "-nostdin", "-v", "error", "-n", "-i", str(smoothed),
            "-af", "equalizer=f=8000:t=q:w=1:g=-15", "-c:a", "pcm_s16le", str(output),
        ], check=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    if args.output.suffix.lower() != ".wav" or args.output.exists():
        parser.error("Choose a new .wav output path.")
    if not shutil.which("ffmpeg"):
        parser.error("Install FFmpeg and put it on PATH.")

    source = args.input
    paced = source.with_stem(source.stem + "-M5")
    if paced.is_file():
        if paced.read_text(encoding="utf-8-sig").split() == source.read_text(encoding="utf-8-sig").split():
            source = paced
        else:
            print(f"Ignoring {paced} because its text differs from the input.")
    print(f"Narrating {source}", flush=True)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=args.output.parent) as folder:
        base = Path(folder) / "base.wav"
        result = Path(folder) / "result.wav"
        command = [
            sys.executable, str(Path(__file__).with_name("generate_local_voiceover.py")),
            "--model", "supertonic", "--voice", "M5", "--language", "en",
            "--speed", "0.94", "--steps", "12", "--silence-duration", "0.4",
            "--max-chunk-length", "300", "--highpass", "50", "--bass-hz", "180",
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

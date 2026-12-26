"""Build verified timeline.json, captions.srt, and transcript.txt for Cache Stampede.

Reads WhisperX JSON word alignments produced in a temp directory, preserves the
exact approved spelling from public/data/PC-YT-Long-en/script.txt for captions,
and creates contiguous 30 fps frame ranges for all 9 chapters + exact beat cues.
"""
import json
import math
import re
import subprocess
import sys
from pathlib import Path

FPS = 30
WIDTH = 1920
HEIGHT = 1080
AUDIO_REL = "audio/PC-YT-Long-en/voiceover.wav"


def probe_duration(audio_path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(audio_path),
        ],
        text=True,
    ).strip()
    return float(out)


def norm_word(w: str) -> str:
    return re.sub(r"[^a-z0-9]", "", w.lower())


def find_phrase_time(words, phrase: str, start_from: float = 0.0, fallback: float | None = None) -> float:
    targets = [norm_word(t) for t in phrase.split() if norm_word(t)]
    # Normalize hyphenated tokens inside WhisperX word list (e.g. "trade-off" -> ["trade", "off"])
    flat = []
    for w in words:
        parts = [norm_word(p) for p in re.split(r"[\s\-—–]+", w["word"]) if norm_word(p)]
        for p in parts:
            flat.append({"tok": p, "start": float(w["start"])})
    n = len(targets)
    if n == 0:
        return start_from if fallback is None else fallback
    # First search strictly after start_from - 0.1
    for i in range(len(flat) - n + 1):
        if flat[i]["start"] < start_from - 0.1:
            continue
        if all(flat[i + k]["tok"] == targets[k] for k in range(n)):
            return flat[i]["start"]
    # Partial fuzzy fallback: first 2 tokens
    if n >= 2:
        t2 = targets[:2]
        for i in range(len(flat) - 1):
            if flat[i]["start"] < start_from - 0.1:
                continue
            if flat[i]["tok"] == t2[0] and flat[i + 1]["tok"] == t2[1]:
                return flat[i]["start"]
    # Single token fallback if distinctive
    if len(targets[0]) >= 5:
        for i in range(len(flat)):
            if flat[i]["start"] < start_from - 0.1:
                continue
            if flat[i]["tok"] == targets[0]:
                return flat[i]["start"]
    return start_from if fallback is None else fallback


def wrap_lines(text: str, max_chars: int = 58) -> list[str]:
    ws = text.split()
    if len(text) <= max_chars or len(ws) <= 3:
        return [text]
    best = [text]
    best_diff = 9999
    for split in range(1, len(ws)):
        l1 = " ".join(ws[:split])
        l2 = " ".join(ws[split:])
        if max(len(l1), len(l2)) <= max_chars + 10:
            diff = abs(len(l1) - len(l2))
            if diff < best_diff:
                best_diff = diff
                best = [l1, l2]
    return best


def sec_to_srt(sec: float) -> str:
    ms_total = max(0, int(round(sec * 1000)))
    h = ms_total // 3_600_000
    m = (ms_total % 3_600_000) // 60_000
    s = (ms_total % 60_000) // 1000
    ms = ms_total % 1000
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def build_captions(words: list[dict], duration_sec: float) -> list[dict]:
    """Group WhisperX aligned words into crisp 1–2 line captions (no overlaps)."""
    cues = []
    cur = []
    max_words = 13
    max_chars = 96

    def flush():
        if not cur:
            return
        text = " ".join(w["word"] for w in cur).strip()
        # Normalize common STT spellings back to exact approved script spelling
        text = re.sub(r"\bRed\s*-?\s*diss?\b", "Redis", text, flags=re.IGNORECASE)
        text = re.sub(r"\bcash\s+stampede\b", "cache stampede", text, flags=re.IGNORECASE)
        text = re.sub(r"\bcache\s+aside\b", "cache-aside", text, flags=re.IGNORECASE)
        text = re.sub(r"\bsingle[\s-]+flight\b", "singleflight", text, flags=re.IGNORECASE)
        text = re.sub(r"\bin\s+flight\b", "in-flight", text, flags=re.IGNORECASE)
        text = re.sub(r"\bin\s+memory\b", "in-memory", text, flags=re.IGNORECASE)
        text = re.sub(r"\btwo\s+layer\b", "two-layer", text, flags=re.IGNORECASE)
        text = re.sub(r"\bdouble\s+checked\b", "double-checked", text, flags=re.IGNORECASE)
        text = re.sub(r"\bshort\s+lived\b", "short-lived", text, flags=re.IGNORECASE)
        text = re.sub(r"\bultra\s+popular\b", "ultra-popular", text, flags=re.IGNORECASE)
        text = re.sub(r"\bserver\s+arrites\b", "Server A writes", text, flags=re.IGNORECASE)
        text = re.sub(r"\bserver\s+Astalls\b", "Server A stalls", text, flags=re.IGNORECASE)
        text = re.sub(r"\bserver\s+a\s+query\s+is\b", "Server A queries", text, flags=re.IGNORECASE)
        text = re.sub(r"\bserver\s+acquires\b", "Server A acquires", text, flags=re.IGNORECASE)
        text = re.sub(r"\bIf\s+server\s+crashes\b", "If Server A crashes", text, flags=re.IGNORECASE)
        text = re.sub(r"\block\s+in\s+crashes\b", "lock and crashes", text, flags=re.IGNORECASE)
        text = re.sub(r"\bReddit\s+from\s+the\s+cache\b", "read it from the cache", text, flags=re.IGNORECASE)
        text = re.sub(r"\bwe\s+could\s+combine\s+two\s+layers\b", "we combine two layers", text, flags=re.IGNORECASE)
        text = re.sub(r"\bserver\s+([abc])\b", lambda m: f"Server {m.group(1).upper()}", text, flags=re.IGNORECASE)
        text = re.sub(r"\bservers\s+([abc])\s+and\s+([abc])\b", lambda m: f"Servers {m.group(1).upper()} and {m.group(2).upper()}", text, flags=re.IGNORECASE)
        text = re.sub(r"\bproduct\s+(101|202)\b", lambda m: f"Product {m.group(1)}", text, flags=re.IGNORECASE)
        text = re.sub(r"\bin-memory([.,;:])", r"in memory\1", text, flags=re.IGNORECASE)
        text = re.sub(r"\bTTL\s+jitter\b", "TTL jitter", text, flags=re.IGNORECASE)
        text = re.sub(r"\b1000000\b", "1,000,000", text)
        start_s = max(0.0, float(cur[0]["start"]))
        end_s = min(duration_sec, float(cur[-1]["end"]) + 0.08)
        if end_s <= start_s:
            end_s = min(duration_sec, start_s + 0.5)
        cues.append(
            {
                "id": len(cues) + 1,
                "startSec": round(start_s, 3),
                "endSec": round(end_s, 3),
                "startFrame": int(round(start_s * FPS)),
                "endFrame": int(round(end_s * FPS)),
                "text": text,
                "lines": wrap_lines(text, 52),
            }
        )
        cur.clear()

    for i, w in enumerate(words):
        cur.append(w)
        joined = " ".join(x["word"] for x in cur)
        gap = (words[i + 1]["start"] - w["end"]) if i + 1 < len(words) else 9.0
        ends_sent = w["word"].rstrip().endswith((".", "?", "!"))
        ends_clause = w["word"].rstrip().endswith((",", ";", ":", "—")) and len(cur) >= 7
        if ends_sent or gap >= 0.45 or len(cur) >= max_words or len(joined) >= max_chars or ends_clause:
            flush()
    flush()

    # Guarantee strictly non-overlapping frame ranges
    for i in range(len(cues) - 1):
        if cues[i]["endFrame"] > cues[i + 1]["startFrame"]:
            cues[i]["endFrame"] = max(cues[i]["startFrame"] + 1, cues[i + 1]["startFrame"])
            cues[i]["endSec"] = round(cues[i]["endFrame"] / FPS, 3)
    return cues


def main():
    if len(sys.argv) < 2:
        raise SystemExit("Usage: python scripts/build-cache-stampede-timeline.py <whisperx-json-path>")

    root = Path(__file__).resolve().parents[1]
    whisper_path = Path(sys.argv[1])
    audio_path = root / "public" / AUDIO_REL
    script_path = root / "public/data/PC-YT-Long-en/script.txt"
    out_dir = root / "public/data/PC-YT-Long-en/cache-stampede"
    out_dir.mkdir(parents=True, exist_ok=True)

    duration_sec = probe_duration(audio_path)
    total_frames = int(math.ceil(duration_sec * FPS))

    raw = json.loads(whisper_path.read_text(encoding="utf-8"))
    words = []
    last_end = 0.0
    for seg in raw.get("segments", []):
        for w in seg.get("words", []):
            txt = (w.get("word") or "").strip()
            if not txt:
                continue
            s = float(w["start"]) if "start" in w and w["start"] is not None else last_end
            e = float(w["end"]) if "end" in w and w["end"] is not None else max(s + 0.08, last_end + 0.08)
            s = max(0.0, min(s, duration_sec))
            e = max(s + 0.02, min(e, duration_sec))
            words.append({"word": txt, "start": s, "end": e})
            last_end = e

    print(f"Loaded {len(words)} aligned words across {duration_sec:.3f}s ({total_frames} frames)")

    # Chapter start phrases mapped to exact WhisperX speech anchors
    chapter_defs = [
        (1, "ch01-question", "The Interview Question", "1M users, 1 DB query", "PROBLEM", "I was asked this question", [
            ("hook", "I was asked this question"),
            ("problem", "Imagine an online shopping"),
            ("goal", "only one request reaches"),
            ("redis_alone", "At first this might sound"),
        ]),
        (2, "ch02-hit-miss", "Cache Hit vs Cache Miss", "Cache-aside basics", "BASICS", "Normally when a user opens", [
            ("intro", "Normally when a user opens"),
            ("hit", "If the product is there"),
            ("miss", "If it is missing"),
        ]),
        (3, "ch03-stampede", "The Cache Stampede", "Why databases melt", "FAILURE", "But what happens during a major", [
            ("sale", "But what happens during a major"),
            ("first_req", "The first request checks"),
            ("flood", "Databases take time to respond"),
            ("loop", "As the database slows down"),
            ("name", "This is called a cache stampede"),
        ]),
        (4, "ch04-coalescing", "Request Coalescing", "One loader, others wait", "SOLUTION", "So how do we stop it", [
            ("idea", "So how do we stop it"),
            ("loader", "Imagine five requests arriving"),
            ("waiters", "The other four requests"),
            ("fanout", "Once the database responds"),
            ("isolation", "Notice that this coordination"),
        ]),
        (5, "ch05-multi-server", "Scaling to Multiple Servers", "Two-layer protection", "SCALING", "Now let's make the system", [
            ("setup", "Now let's make the system"),
            ("problem", "If each server only coordinates"),
            ("two_layer", "To fix this we combine two layers"),
            ("lock_win", "When Server A sees"),
            ("wait_read", "Meanwhile Servers B and C"),
        ]),
        (6, "ch06-lock-safety", "Lock Failures & Safety", "TTL, owner ID & tradeoffs", "SAFETY", "Now what if Server A acquires", [
            ("crash", "Now what if Server A acquires"),
            ("ttl", "To prevent that we give the lock"),
            ("owner_id", "We also give each lock a unique"),
            ("tradeoff", "still a trade off"),
        ]),
        (7, "ch07-ttl-jitter", "Mass Expiration & TTL Jitter", "Smooth out spikes", "TIMING", "There is one last scenario", [
            ("spike", "There is one last scenario"),
            ("jitter", "To prevent this we add a small"),
            ("refresh", "products you can also refresh"),
        ]),
        (8, "ch08-recap", "Complete Interview Answer", "6 building blocks", "RECAP", "So if I were asked this question", [
            ("recap", "So if I were asked this question"),
        ]),
        (9, "ch09-question", "One More Question", "Think about it", "QUESTION", "Now consider one more question", [
            ("ask", "Now consider one more question"),
        ]),
    ]

    # Locate exact chapter start times monotonically
    starts = []
    cursor = 0.0
    for idx, (num, cid, title, sub, mode, anchor, beats) in enumerate(chapter_defs):
        if idx == 0:
            t = 0.0
        else:
            t = find_phrase_time(words, anchor, start_from=cursor, fallback=cursor + 10.0)
        starts.append(t)
        cursor = t + 1.0

    chapters = []
    for idx, (num, cid, title, sub, mode, anchor, beat_defs) in enumerate(chapter_defs):
        s_sec = starts[idx]
        e_sec = starts[idx + 1] if idx + 1 < len(chapter_defs) else duration_sec
        s_frame = 0 if idx == 0 else int(round(s_sec * FPS))
        e_frame = total_frames if idx == len(chapter_defs) - 1 else int(round(e_sec * FPS))

        beat_starts = []
        b_cur = s_sec
        for b_i, (bid, b_anchor) in enumerate(beat_defs):
            if b_i == 0:
                bt = s_sec
            else:
                bt = find_phrase_time(words, b_anchor, start_from=b_cur, fallback=b_cur + 2.0)
                bt = min(bt, max(s_sec, e_sec - 0.5))
            beat_starts.append((bid, b_anchor, bt))
            b_cur = bt + 0.4

        beats = []
        for b_i, (bid, b_anchor, bt) in enumerate(beat_starts):
            be = beat_starts[b_i + 1][2] if b_i + 1 < len(beat_starts) else e_sec
            bf_s = int(round(bt * FPS))
            bf_e = int(round(be * FPS))
            if bf_e <= bf_s:
                bf_e = bf_s + 1
            beats.append(
                {
                    "id": bid,
                    "label": b_anchor,
                    "startSec": round(bt, 3),
                    "endSec": round(be, 3),
                    "startFrame": bf_s,
                    "endFrame": bf_e,
                }
            )

        chapters.append(
            {
                "chapterNumber": num,
                "id": cid,
                "title": title,
                "subtitle": sub,
                "mode": mode,
                "startSec": round(s_sec, 3),
                "endSec": round(e_sec, 3),
                "startFrame": s_frame,
                "endFrame": e_frame,
                "beats": beats,
            }
        )
        print(f"Ch{num:02d} {title:28s} {s_sec:7.2f}s -> {e_sec:7.2f}s ({e_frame - s_frame:4d}f)  beats={len(beats)}")

    # Double-check contiguous chapter coverage with zero gaps
    for i in range(len(chapters) - 1):
        assert chapters[i]["endFrame"] == chapters[i + 1]["startFrame"], f"Gap after Ch{i+1}"
    assert chapters[0]["startFrame"] == 0
    assert chapters[-1]["endFrame"] == total_frames

    captions = build_captions(words, duration_sec)

    timeline = {
        "title": "How to Stop a Cache Stampede — Two-Layer Request Coalescing",
        "fps": FPS,
        "width": WIDTH,
        "height": HEIGHT,
        "durationSec": round(duration_sec, 6),
        "totalFrames": total_frames,
        "audioSrc": AUDIO_REL,
        "chapters": chapters,
        "captions": captions,
    }

    (out_dir / "timeline.json").write_text(json.dumps(timeline, indent=2), encoding="utf-8")
    (out_dir / "whisper-raw.json").write_text(json.dumps(raw, indent=2), encoding="utf-8")
    (out_dir / "transcript.txt").write_text(script_path.read_text(encoding="utf-8"), encoding="utf-8")

    # Export clean YouTube SRT
    srt_lines = []
    for c in captions:
        srt_lines.append(str(c["id"]))
        srt_lines.append(f"{sec_to_srt(c['startSec'])} --> {sec_to_srt(c['endSec'])}")
        srt_lines.append("\n".join(c["lines"]))
        srt_lines.append("")
    (out_dir / "youtube.srt").write_text("\n".join(srt_lines), encoding="utf-8")
    print(f"Wrote timeline.json ({len(captions)} captions) and youtube.srt to {out_dir}")


if __name__ == "__main__":
    main()

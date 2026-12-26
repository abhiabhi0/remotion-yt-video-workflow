"""Local, cached Whisper alignment. Never modifies supplied text or audio."""
import json
import os
from pathlib import Path
os.environ['OMP_NUM_THREADS'] = '2'
os.environ['HF_HUB_DISABLE_XET'] = '1'
from faster_whisper import WhisperModel

root = Path(__file__).resolve().parents[1]
out = root / 'public/data/AV-YT-Long-en/one-consciousness'
out.mkdir(parents=True, exist_ok=True)
model = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=2, local_files_only=True)
segments, info = model.transcribe(str(root / 'public/audio/AV-YT-Long-en/voiceover.wav'), language='en', word_timestamps=True, vad_filter=True, beam_size=3, initial_prompt='Kashmir Shaivism. Shiva. Infinite consciousness. Manifestation.')
result = []
for seg in segments:
    print(f'{seg.start:.2f} {seg.end:.2f} {seg.text}', flush=True)
    result.append({'start': seg.start, 'end': seg.end, 'text': seg.text.strip(), 'words': [{'word': w.word.strip(), 'start': w.start, 'end': w.end} for w in seg.words or []]})
(out / 'whisper-raw.json').write_text(json.dumps({'duration': info.duration, 'segments': result}, indent=2), encoding='utf-8')

"""Match immutable supplied paragraphs to locally recognized word timings."""
import difflib
import hashlib
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
data = root / 'public/data/AV-YT-Long-en/one-consciousness'
script = root / 'public/data/AV-YT-Long-en/script.txt'
audio = root / 'public/audio/AV-YT-Long-en/voiceover.wav'
raw = json.loads((data / 'whisper-raw.json').read_text())
paragraphs = re.split(r'\n\s*\n', script.read_text(encoding='utf-8-sig').strip())
expected = [w for p in paragraphs for w in p.split()]
observed = [w for seg in raw['segments'] for w in seg['words']]
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
matcher = difflib.SequenceMatcher(None, [norm(w) for w in expected], [norm(w['word']) for w in observed], autojunk=False)
mapped = {}
corrections = []
for tag, a, b, c, d in matcher.get_opcodes():
    if tag == 'equal':
        for i,j in zip(range(a,b),range(c,d)):
            mapped[i] = {**observed[j], 'word': expected[i]}
    else:
        corrections.append({'kind': tag, 'script': expected[a:b], 'recognized': [w['word'] for w in observed[c:d]], 'start': observed[c]['start'] if c<len(observed) else raw['duration']})
        start = observed[c]['start'] if c<len(observed) else raw['duration']
        end = observed[d-1]['end'] if d>c else start
        for i in range(a,b):
            mapped[i] = {'word': expected[i], 'start': round(start+(end-start)*(i-a)/(b-a),3), 'end': round(start+(end-start)*(i-a+1)/(b-a),3), 'alignmentReview': True}
beats=[]
offset=0
for i,p in enumerate(paragraphs):
    words=[mapped[j] for j in range(offset,offset+len(p.split()))]
    offset+=len(words)
    beats.append({'id': i,'start': words[0]['start'],'end': words[-1]['end'],'text':p,'words':words})
timeline={'duration':224.179048,'fps':30,'audioSha256':hashlib.sha256(audio.read_bytes()).hexdigest(),'scriptSha256':hashlib.sha256(script.read_bytes()).hexdigest(),'beats':beats}
(data/'timeline.json').write_text(json.dumps(timeline,indent=2),encoding='utf-8')
(data/'transcript.txt').write_bytes(script.read_bytes())
(data/'alignment-review.json').write_text(json.dumps(corrections,indent=2),encoding='utf-8')
captions=[]
for b in beats:
    for i in range(0,len(b['words']),7):
        chunk=b['words'][i:i+7]
        captions.append({'text':' '.join(w['word'] for w in chunk),'startMs':round(chunk[0]['start']*1000),'endMs':round(chunk[-1]['end']*1000),'timestampMs':None,'confidence':None})
(data/'captions.json').write_text(json.dumps(captions,indent=2),encoding='utf-8')
def stamp(s):
    ms=round(s*1000); return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'
(data/'captions.srt').write_text('\n\n'.join(f'{i+1}\n{stamp(c["startMs"]/1000)} --> {stamp(c["endMs"]/1000)}\n{c["text"]}' for i,c in enumerate(captions))+'\n',encoding='utf-8')
print(json.dumps(corrections,indent=2))
for b in beats: print(b['id'],b['start'],b['end'],b['text'][:90])

"""Rebuild the English Short 14 preview from approved local production inputs."""
import json, hashlib, wave, subprocess
from pathlib import Path
import numpy as np

source = Path('public/audio/AV-YT-Long-en/voiceover.wav')
timeline = json.loads(Path('public/data/AV-YT-Long-en/one-consciousness/timeline.json').read_text('utf8'))
assert hashlib.sha256(source.read_bytes()).hexdigest() == timeline['audioSha256']
audio = Path('public/audio/AV-YT-Short-en/14')
data = Path('public/data/AV-YT-Short-en/14')
for folder in [audio,data]:
    folder.mkdir(parents=True,exist_ok=True)
cuts = [(123.5,134,[15,16]),(143.4,164.4,[18,19,20]),(172.5,180.3,[22])]
groups = iter([[3,3,4,4],[2,2,4],[3,3,4,3,5,2,4],[3,4],[3,3,5,3,3],[4,3,3,3,5]])
parts, captions, paragraphs = [], [], []
offset = 0
rate = 44100
for start,end,ids in cuts:
    signal = np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-ss',str(start),'-i',str(source),'-t',str(round(end-start,2)),'-f','f32le','-']),'<f4').copy()
    fade = np.linspace(0,1,1100)
    signal[:1100] *= fade
    signal[-1100:] *= fade[::-1]
    parts.append(signal)
    for i in ids:
        beat = timeline['beats'][i]
        paragraphs.append(beat['text'])
        words = beat['words'][:]
        for count in next(groups):
            chunk, words = words[:count],words[count:]
            captions.append(dict(text=' '.join(w['word'] for w in chunk),
                startMs=round(1000*(offset+chunk[0]['start']-start)),
                endMs=round(1000*(offset+chunk[-1]['end']-start)),timestampMs=None,confidence=None))
        assert not words,words
    offset += end-start
print([(c['startMs'],c['text']) for c in captions])
voice = np.concatenate(parts)
t = np.arange(len(voice))/rate
# Original soft fifths with decaying upper harmonics at each change of perspective.
bed = sum(.008*np.sin(2*np.pi*f*t+.4*np.sin(t*.6))*(1+.32*np.cos(t*.7+j)) for j,f in enumerate([110,165,220.3,329.8]))
for when,f in [(0,440),(4.2,660),(9,550),(10.75,440),(16,880),(20.2,660),(23.6,550),(29,660),(31.7,440),(36,330)]:
    u=np.maximum(0,t-when)
    bed += .019*(1-np.exp(-u*14))*np.exp(-u*.84)*(np.sin(2*np.pi*f*u)+.3*np.sin(2*np.pi*f*2.004*u))
bed *= np.minimum(1,np.minimum(t,offset-t)*2)
for name,samples in [('voiceover',voice),('score',bed)]:
    with wave.open(str(audio/(name+'.wav')),'wb') as out:
        out.setparams((1,2,rate,0,'NONE','NONE'))
        out.writeframes((np.clip(samples,-1,1)*32767).astype('<i2').tobytes())
(data/'script.json').write_text(json.dumps(dict(title='If Everything Is Shiva, Who Is Experiencing It?',captions=captions),indent=2),'utf8')
(data/'transcript.txt').write_text('\n\n'.join(paragraphs),'utf8')
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(audio/'voiceover.wav'),'-i',str(audio/'score.wav'),
    '-filter_complex','[0:a]volume=11dB[v];[1:a]volume=-6dB[m];[v][m]amix=inputs=2:normalize=0,alimiter=limit=0.80:level=false:latency=true,volume=-0.6dB,pan=stereo|c0=c0|c1=c0',
    str(audio/'mix.wav')],check=True)



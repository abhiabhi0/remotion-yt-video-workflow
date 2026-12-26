"""Compose the original Gunas score from oscillators. Run in .venv-video-tools.
No loops or samples. The local narration drives the dynamics but is never mixed into the asset.
"""
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy import signal

ROOT = Path(__file__).resolve().parents[1] / 'public/audio/AV-YT-Long-en'
OUT = ROOT / 'gunas' / 'morning-river.wav'
RATE = 44100


def compose():
    speech, rate = sf.read(ROOT / 'voiceover.wav', dtype='float32')
    if rate != RATE or speech.ndim != 1 or abs(len(speech) / rate - 323.605) > .05:
        raise ValueError('Check the episode recording and retime the score first.')
    rng = np.random.default_rng(31)
    mix = np.zeros((len(speech), 2), dtype='float32')
    # D, E, F#, A, B, D. A recurring descending answer resolves only at the end.
    pitches = 146.8324 * np.array([1, 9/8, 5/4, 3/2, 5/3, 2, 9/4, 5/2, 3])
    def note(at, degree, length, gain, pan, kind='pluck', bend=0):
        start = int(rate * at)
        dest = mix[start:start + int(length * rate)]
        t = np.arange(len(dest)) / rate
        hz = pitches[degree]
        if kind == 'air':
            envelope = np.sin(np.pi * t / length) ** 2
            phase = 2*np.pi*hz*t + .22*np.sin(3*t)
            sound = (np.sin(phase) + .46*np.sin(phase*1.0023) + .17*np.sin(2*phase))
        elif kind == 'reed':
            envelope = (1-np.exp(-t*6))*np.minimum(1,(length-t)/.65)**2
            phase = 2*np.pi*hz*(t + bend*.11*(1-np.exp(-t/.11))) + .15*np.sin(27*t)
            air = signal.sosfilt(signal.butter(2,[650,2400],fs=rate,btype='bandpass',output='sos'),
                                 rng.standard_normal(len(t)))
            sound = np.sin(phase)+.13*np.sin(2*phase)+.06*np.sin(3*phase)+.045*air
        else:
            envelope = (1-np.exp(-t*60))*np.exp(-t*4.8/length)*np.minimum(1,(length-t)/.21)
            phase = 2*np.pi*hz*(t+.00095*(1-np.exp(-t/.06)))
            sound = sum(a*np.sin(phase*h*(1+.000055*h*h))*np.exp(-t*.35*(h-1))
                        for h,a in enumerate([1,.52,.29,.17,.11,.06],1))
        tone = gain*sound*envelope
        dest += (tone[:,None]*np.sqrt([(1-pan)/2,(1+pan)/2])).astype('float32')

    # Voice-led phrases. The active middle moves in a quicker broken pulse.
    for i, at in enumerate(np.arange(0, 322, 4.6)):
        note(at, [0,3,0,2,0,3,1,3][i%8], 12, .12, (-1)**i*.34, 'air')
    for start,end,step,pattern in [
        (.5,36,3.2,[3,5,4,2,1,0]), (38,71,4.1,[0,3,2,1]),
        (73,99,2.7,[1,4,3,1]), (100,125,3.1,[0,3,5,2]),
        (126,145,1.36,[0,3,4,5,4,3,2]), (146,167,2.75,[3,1,0]),
        (171,194,2.45,[0,3,5,1]), (195,214,4.8,[4,3,2,0]),
        (215,240,2.1,[3,5,4,1,2]), (241,270,3.65,[0,3,5,4,2]),
        (271,296,2.15,[1,2,4,3,5]), (297,318,4.1,[5,4,3,2,0])]:
        for j,at in enumerate(np.arange(start,end,step)):
            note(at+rng.uniform(-.055,.055),pattern[j%len(pattern)],6,.23 if j%3 else .3,
                 rng.uniform(-.43,.43))
    for at,melody in [(5,[5,4,3]),(31,[3,4,5]),(61,[4,3]),(112,[3,5,6,5]),
                      (141,[6,5]),(181,[4,3]),(209,[5,4,3]),(236,[3,4,6]),
                      (262,[5,4,3]),(278,[4,5]),(306,[6,5,4,3])]:
        for j,degree in enumerate(melody):
            note(at+j*1.42,degree,2.55 if j==len(melody)-1 else 1.6,.095,.17,'reed',-.035 if j==0 else .012)
    note(316.6,0,7,.31,0)
    note(317.1,5,6,.15,-.15)

    # Short, diffuse stereo reflections only on instruments.
    for ch in range(2):
        t = np.arange(int(1.6*rate))/rate
        ir = rng.standard_normal(len(t))*np.exp(-4*t)*(t>.029)
        mix[:,ch] += .19*signal.oaconvolve(mix[:,ch], ir / np.linalg.norm(ir))[:len(mix)]
    # Smooth, shallow speech ducking and two intentional breaths in the music.
    clock = np.arange(0,len(mix),441)/rate
    energy = np.sqrt(np.add.reduceat(speech**2,np.arange(0,len(mix),441))/441)
    duck = signal.sosfiltfilt(signal.butter(2,1.2,fs=100,output='sos'), np.clip(energy/.025,0,1))
    arc = np.interp(clock,[0,2,17,23,65,71,112,130,144,157,160,166,168,170,174,201,208,212,217,237,255,286,298,312,317,321,323.55],
                    [0,.8,.75,1,.72,.45,.9,.92,.84,.5,.4,.55,0,0,.85,.62,.14,.45,.85,.94,.75,.92,.7,1,.67,.35,0])
    gain = arc*(1-.32*duck)
    mix *= np.interp(np.arange(len(mix))/441,np.arange(len(clock)),gain).astype('float32')[:,None]
    mix *= min(.94/np.max(np.abs(mix)),.079/np.sqrt(np.mean(mix**2)))
    return mix


if __name__ == '__main__':
    OUT.parent.mkdir(exist_ok=True)
    with sf.SoundFile(OUT, 'x', RATE, 2, subtype='PCM_16') as dest:
        dest.write(compose())


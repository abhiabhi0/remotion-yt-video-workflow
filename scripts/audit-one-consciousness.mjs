import {readFileSync, writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const dir='public/data/AV-YT-Long-en/one-consciousness';
const timeline=JSON.parse(readFileSync(`${dir}/timeline.json`,'utf8'));
const sha=path=>createHash('sha256').update(readFileSync(path)).digest('hex');
assert.equal(sha('public/audio/AV-YT-Long-en/voiceover.wav'),timeline.audioSha256);
assert.equal(sha('public/data/AV-YT-Long-en/script.txt'),timeline.scriptSha256);
const supplied=readFileSync('public/data/AV-YT-Long-en/script.txt','utf8').trim().replace(/\s+/g,' ');
assert.equal(timeline.beats.map(b=>b.text).join(' ').replace(/\s+/g,' '),supplied);
let previousEnd=0;
for (const beat of timeline.beats) {
  assert(beat.start>=previousEnd && beat.end>beat.start && beat.end<=timeline.duration);
  for (const word of beat.words) {
    assert(word.start>=previousEnd-.001 && word.end>=word.start && word.end<=timeline.duration);
    previousEnd=word.end;
  }
}
const fps=timeline.fps;
const scenes=timeline.beats.map((b,i)=>({
  id:i+1,phase:i<3?'Opening':i<7?'Manifestation':i<14?'Distinction':i<18?'Observer reveal':i<24?'Experience':'Return',
  type:'illustrative-metaphor',startSec:i===0?0:b.start,endSec:timeline.beats[i+1]?.start??timeline.duration,
  narration:b.text,onScreenHighlight:'',quoteText:null,
  visualDescription:'Original living-etching metaphor; see One-Consciousness.md and the frame-driven episode source.',
  animationCue:'Word-aligned camera, contour, aperture and recognition cues.',sfxCue:'Original voiceover; optional bed disabled.',
}));
for(let i=1;i<scenes.length;i++) assert.equal(Math.round(scenes[i-1].endSec*fps),Math.round(scenes[i].startSec*fps));
const script={title:'If Everything Is Shiva, Why Does Everything Appear Different?',slug:'one-consciousness',style:'Living etching',bookTitle:'Kashmir Shaivism',reference:'Pratyabhijñāhṛdayam 1–5; Bodhapañcadaśikā 4 (interpretive context, no verbatim quotation)',fps,totalDurationSec:timeline.duration,totalDurationFrames:Math.ceil(timeline.duration*fps),audioSrc:'audio/AV-YT-Long-en/voiceover.wav',palette:{background:'#eee7d7',backgroundGlow:'#fbf6e8',gold:'#b48b50',saffron:'#b64832',mist:'#252b29'},scenes};
writeFileSync(`${dir}/script.json`,JSON.stringify(script,null,2));
writeFileSync(`${dir}/shot-plan.md`, '# Aligned visual beat plan\n\nThe full-frame world persists between spoken paragraphs; these are semantic beats, not a cut list. All scenes are original illustration, not historical evidence.\n\n| Beat | Frames (inclusive start, exclusive end) | Purpose | Approved narration |\n|---|---|---|---|\n'+scenes.map(s=>`| ${s.id} | ${Math.round(s.startSec*fps)}–${s.id===scenes.length?Math.ceil(s.endSec*fps):Math.round(s.endSec*fps)} | ${s.phase} | ${s.narration} |`).join('\n'));
writeFileSync(`${dir}/asset-manifest.json`,JSON.stringify({assets:[
  {path:'public/audio/AV-YT-Long-en/voiceover.wav',source:'Supplied local voiceover',sha256:timeline.audioSha256,processing:'No file modifications; timeline playback gain 2.2 (+6.85 dB).',rights:'User supplied; no additional rights asserted.',redistribute:false},
  {path:'public/data/AV-YT-Long-en/script.txt',source:'Supplied local script',sha256:timeline.scriptSha256,processing:'Unchanged',redistribute:false},
  {path:'src/videos/AV-YT-Long-en/OneConsciousness/art.tsx',source:'Original procedural SVG created for this episode',sha256:sha('src/videos/AV-YT-Long-en/OneConsciousness/art.tsx'),rights:'Project-authored code; no third-party artwork copied.',fallback:'Self-contained vector art'},
  {path:'public/audio/AV-YT-Long-en/bgm/fs-867409.mp3',source:'Existing local library; OPTIONAL and disabled by default',rights:'See existing bgm/audio-manifest.json; CC0 recorded there, not newly auditioned.',redistribute:false}
],sharedLibrarySearch:'Reviewed public/images/shared/CATALOG.md. Existing painted images did not fit this original etched treatment.',fonts:'Local Georgia / Times New Roman and Trebuchet MS; no font files redistributed.',paidCalls:0},null,2));
const seconds=[0,10,24,30,50,65,73,90,108,128,138,150,159,176,207,224.17];
writeFileSync('out/one-consciousness-preview/contact-list.txt',seconds.map(t=>`file 'frame-${String(t).replace('.','_')}.png'\nduration 1`).join('\n'));
console.log(`PASS: supplied audio/text hashes unchanged; ${timeline.beats.length} paragraphs, ${timeline.beats.flatMap(b=>b.words).length} words; monotonic timings; 6726 contiguous frames; no rewritten narration.`);

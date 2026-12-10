// Creates local, synthetic starter data only; never overwrites existing files.
import { mkdirSync, existsSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
function put(path, value) {
  mkdirSync(dirname(path), { recursive: true });
  if (existsSync(path)) return;
  writeFileSync(path, typeof value === 'string' ? value : JSON.stringify(value, null, 2) + '\n', { flag: 'wx' });
  console.log('Created', path);
}
for (const slug of ['AV-YT-Long-en','AV-YT-Short-hi','PC-YT-Long-en']) {
  mkdirSync('public/audio/' + slug, { recursive: true });
  mkdirSync('public/data/' + slug, { recursive: true });
}
const av='public/data/AV-YT-Long-en/';
put(av+'script.json',{title:'Starter placeholder',slug:'AV-YT-Long-en',style:'Placeholder',bookTitle:'',reference:'',fps:30,totalDurationSec:1,palette:{background:'#070811',backgroundGlow:'#0F1328',gold:'#D4AF37',saffron:'#FF9933',mist:'#94A3B8'},scenes:[]});
put(av+'timestamps.json',[]);
const sh='public/data/AV-YT-Short-hi/';
put(sh+'script.json',{title:'Starter placeholder',aspectRatio:'9:16',scenes:[]});
put(sh+'transcript.txt','');
put(sh+'word-timestamps.json',[]);
const pc='public/data/PC-YT-Long-en/';
const time=n=>'00:'+String(n).padStart(2,'0')+'.00';
put(pc+'script.json',{video_metadata:{title:'Starter placeholder',fps:30,resolution:{width:1920,height:1080},total_duration_seconds:22,audio_path:'audio/PC-YT-Long-en/voiceover.mp3'},scenes:Array.from({length:22},(_,i)=>({scene_number:i+1,scene_id:'placeholder-'+(i+1),scene_title:'Placeholder',chapter:'Introduction',start_time:time(i),end_time:time(i+1),start_seconds:i,end_seconds:i+1,duration_seconds:1}))});
put(pc+'timestamps.json',[]);
console.log('Starter data only. Supply real narration, audio, assets and scene data before preview/render.');

import {brass, cream, smooth} from './PuppetStage';

type WordCue = readonly [frame:number, text:string];
type Placement = 'above' | 'below' | 'left';
type Reveal = readonly [end:number, placement:Placement, first:WordCue, ...following:WordCue[]];

// Frames are word onsets in AV1.wav at 30 fps. Each row is one thought.
// Reserve the width of the full row so earlier words stay put as others arrive.
const reveals: readonly Reveal[] = [
  [557,'below',[477,'God'],[492,'True']],
  [684,'above',[588,'Undeniably real']],
  [795,'below',[689,'Error'],[716,'Suffering'],[739,'Impermanence']],
  [1058,'above',[961,'Boundary'],[988,'You'],[1010,'Reality']],
  [1298,'below',[1193,'Subject'],[1214,'Me'],[1235,'Observer'],[1273,'Body']],
  [1372,'above',[1303,'Object'],[1326,'World out there']],
  [1484,'above',[1373,'Trees'],[1396,'Cities'],[1411,'Galaxies'],[1431,'Other people']],
  [1739,'below',[1612,'Objective world'],[1683,'No separate cause']],
  [1898,'below',[1775,'True God'],[1793,'Cannot deceive'],[1846,'Untruth']],
  [2087,'left',[2034,'Every single second']],
  [2222,'above',[2153,'Outside world']],
  [2305,'below',[2224,'Inside our consciousness']],
  [2449,'below',[2323,'Mountain'],[2358,'Song'],[2402,'Star']],
  [2488,'below',[2449,'Awareness']],
  [2667,'above',[2521,'I'],[2569,'World'],[2618,'Same container']],
  [2815,'above',[2678,'Eternal'],[2707,'Uncreated consciousness']],
  [2894,'above',[2815,'Brahman']],
  [3199,'above',[3061,'Word'],[3129,'Independent reality']],
  [3370,'below',[3316,'Separate form']],
  [3538,'below',[3401,'Colors'],[3451,'Gemstone']],
  [3701,'above',[3577,'Myself'],[3618,'Yourself'],[3661,'The world']],
  [3817,'above',[3701,'Shades'],[3751,'One Divine Intellect']],
  [4090,'below',[3970,'Everyday images'],[4023,'Metaphors']],
  [4365,'above',[4265,'Bracelet'],[4302,'Gold']],
  [4594,'above',[4474,'Gold'],[4538,'Form'],[4559,'Bracelet']],
  [4724,'above',[4599,'Bracelet'],[4613,'Does not'],[4648,'acquire'],[4674,'Nature of gold']],
  [4853,'left',[4780,'Brahman'],[4802,'Pure consciousness']],
  [4933,'below',[4853,'Manifests'],[4886,'Form'],[4904,'World']],
  [5100,'above',[4945,'Not separate'],[4969,'Material world'],[5054,'Nature of God']],
  [5319,'above',[5184,'Rise'],[5214,'Crash'],[5233,'Vanish']],
  [5420,'below',[5326,'Waves'],[5337,'Separate?'],[5363,'Water']],
  [5698,'below',[5576,'Spirit of God'],[5611,'Not merely'],[5644,'Inside creation']],
  [5776,'above',[5712,'Creation'],[5740,'inside God?']],
  [5925,'above',[5776,'Separate parts?'],[5863,'Part to whole?']],
  [6050,'above',[5961,'Phase'],[5986,'Undulation']],
  [6210,'below',[6099,'Air'],[6130,'Still']],
  [6293,'below',[6211,'Invisible']],
  [6483,'above',[6341,'Move'],[6381,'Wind'],[6455,'Force']],
  [6760,'below',[6597,'Unreal world'],[6634,'Appears real']],
  [6890,'below',[6788,'Air in motion'],[6825,'Air at rest']],
  [7029,'below',[6922,'Stillness'],[6969,'Wind']],
  [7228,'below',[7054,'Moving air'],[7128,'Still atmosphere']],
  [7380,'above',[7270,'Light'],[7339,'Fire itself']],
  [7560,'below',[7394,'Visible universe'],[7456,'Invisible Brahman']],
  [7690,'below',[7590,'Same reality'],[7623,'Perceived in motion']],
  [8011,'above',[7937,'World'],[7954,'Consciousness']],
  [8180,'above',[8024,'Pure awareness'],[8105,'Solid matter'],[8141,'Time']],
  [8474,'left',[8437,'Divine Intellect']],
  [8715,'below',[8588,'Luminous void'],[8667,'Conscious awareness']],
  [8917,'below',[8761,'Subtle stirring'],[8871,'Gentle breeze']],
  [9041,'below',[8938,'Air'],[8989,'Touch']],
  [9270,'below',[9112,'Spark'],[9132,'Radiant light'],[9199,'Fire']],
  [9485,'above',[9371,'Fluidity'],[9401,'Water'],[9457,'Taste']],
  [9717,'above',[9583,'Solidity'],[9620,'Earth'],[9686,'Smell']],
  [10002,'below',[9936,'God'],[9988,'Intellect']],
  [10117,'below',[10020,'Infinite'],[10055,'Uniform duration']],
  [10250,'below',[10124,'Seconds'],[10151,'Minutes'],[10169,'Centuries']],
  [10369,'below',[10250,'Succession'],[10288,'Thoughts'],[10300,'Flickering']],
  [10572,'above',[10429,'Marble'],[10461,'Statue'],[10540,'Stone']],
  [10699,'above',[10583,'Clay'],[10633,'Doll'],[10670,'Earth']],
  [10834,'above',[10717,'Tree'],[10788,'Seed']],
  [11009,'left',[10925,'Materialist view']],
  [11308,'above',[11102,'Random'],[11144,'Atoms'],[11276,'Imagination']],
  [11430,'below',[11322,'Dead matter'],[11346,'No force'],[11375,'No design']],
  [11561,'above',[11477,'Waking'],[11504,'Dreaming'],[11526,'Sleeping']],
  [11656,'below',[11581,'River'],[11606,'Orbit'],[11624,'Planet']],
  [11759,'below',[11670,'Living principle'],[11706,'Divine Intellect']],
  [11942,'above',[11823,'Heat waves'],[11882,'Shimmering lakes']],
  [12122,'above',[11964,'Mirage']],
  [12270,'above',[12159,'No water'],[12203,'Thirst']],
  [12406,'below',[12287,'Mirage'],[12362,'Divine Mind']],
  [12705,'below',[12616,'Eternally unborn'],[12670,'Quiet']],
  [12889,'above',[12819,'Solid'],[12844,'Massive rock']],
  [12997,'above',[12916,'Suffer'],[12965,'Trapped']],
  [13084,'above',[13033,'Mirage'],[13054,'Water']],
  [13241,'above',[13113,'Cravings'],[13140,'Attachments']],
  [13516,'above',[13437,'Whirlpool'],[13468,'Rushing stream']],
  [13640,'above',[13516,'Spinning endlessly'],[13565,'Exhausted']],
  [13758,'below',[13646,'Peace'],[13718,'Turmoil']],
  [13990,'below',[13910,'Everywhere'],[13951,'Nowhere']],
  [14110,'left',[14005,'Within myself']],
  [14366,'below',[14300,'Live'],[14328,'Knowledge']],
  [14579,'below',[14463,'Cave'],[14526,'Physical universe']],
  [14740,'below',[14641,'Shift in perception']],
  [14829,'below',[14748,'Nishkama'],[14792,'Quiet release']],
  [14922,'below',[14847,'Craving'],[14874,'Aversion']],
  [15081,'above',[14973,'Grasping'],[15006,'Likes'],[15049,'Dislikes']],
  [15182,'below',[15110,'Ego'],[15140,'Dissolve']],
  [15392,'above',[15215,'Waves'],[15309,'Ocean']],
  [15498,'below',[15424,'Cosmos'],[15471,'Dance']],
  [15732,'below',[15634,'Underlying unity']],
  [15932,'above',[15821,'Bliss itself']],
  [16074,'below',[15959,'Illusion of separation']],
  [16202,'below',[16092,'Unshakable'],[16119,'Quiet joy']],
  [16436,'below',[16328,'Single breath'],[16392,'Wind']],
  [16550,'below',[16485,'Silent air']],
  [16631,'below',[16598,'Stillness']],
];

export function SpokenEmphasis({frame}:{frame:number}){
  const row=reveals.find(([end,,first])=>frame>=first[0] && frame<end);
  if(!row)return null;
  const [end,placement,...words]=row;
  const x=placement==='left'?225:480;
  const y=placement==='left'?245:placement==='above'?88:444;
  const enter=smooth((frame-words[0][0]+1)/8);
  const exit=end===16631?1:smooth((end-frame)/8);
  return <g transform={`translate(${x} ${y})`} textAnchor="middle" opacity={exit}>
    <text fill={cream} fontStyle="italic" fontSize={placement==='left'?24:30}
      stroke="#341e23" strokeWidth="2" paintOrder="stroke" strokeLinejoin="round">
      {words.map(([onset,word],i)=><tspan key={onset} opacity={smooth((frame-onset+1)/7)}>
        {i>0 && <tspan fill={brass}>{/^[a-z]/.test(word)?' ':'  ·  '}</tspan>}{word}
      </tspan>)}
    </text>
    <g transform={`translate(0 13) scale(${enter} 1)`} opacity={enter} stroke={brass}>
      <path d="M-43 0h35m16 0h35" fill="none"/><path d="M-3 0L0 -2.5L3 0L0 2.5Z" fill={brass}/>
    </g>
  </g>;
}

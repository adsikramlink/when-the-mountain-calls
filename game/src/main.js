// Boot + keyboard turns + screenshot staging (?shot=start|play|return|end&seed=N).
import{hashSeed,makeRng}from'./rng.js';
import{newRun,move,act}from'./game.js';
import{renderMap,renderPanel}from'./render.js';
const params=new URLSearchParams(location.search);
let seedLabel=params.get('seed')||String(Math.floor(Math.random()*90000)+10000);
let s;
function start(label){seedLabel=label;s=newRun(makeRng(hashSeed(label)),label);draw()}
function draw(){document.getElementById('map').innerHTML=renderMap(s);
 document.getElementById('panel').innerHTML=renderPanel(s)}
const DIRS={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],
 w:[0,-1],s:[0,1],a:[-1,0],d:[1,0],k:[0,-1],j:[0,1],h:[-1,0],l:[1,0]};
addEventListener('keydown',e=>{
 if(s.over&&e.key==='Enter'){start(String(Math.floor(Math.random()*90000)+10000));return}
 if(DIRS[e.key]){move(s,...DIRS[e.key]);e.preventDefault()}
 else if(e.key==='b'||e.key==='B')act(s,'brace');
 else if(e.key==='f'||e.key==='F')act(s,'stone');
 else if(e.key==='g'||e.key==='G')act(s,'bell');
 else if(e.key==='.')act(s,'rest');
 else return;draw()});
// staging for real screenshots of the game's own code
function stage(kind){
 if(kind==='start'){/* trailhead, clue stone + shrine visible */}
 if(kind==='play'){ // ordinary encounter: beast winding up, real choice on screen
  s.region=4;s.x=20;s.y=8;s.gear=new Set(['crampons','rope','bell']);s.turn=47;s.hp=11;
  const r=s.pass.regions[4];r.beasts=[{x:21,y:8,glyph:'B',name:'snow bear',hp:8,maxhp:11,dmg:3,intent:'windup'},
   {x:17,y:6,glyph:'w',name:'pass wolf',hp:5,maxhp:5,dmg:2,intent:'stalk'}];
  s.log=['Region 5/9 — Goat Ledge.','⚠ snow bear winds up (!) — brace [B], stone [F], bell [G] or step away!']}
 if(kind==='return'){ // changed pass on the way back
  s.region=3;s.x=30;s.y=8;s.gear=new Set(['crampons','rope','lantern','cloak','bell']);s.turn=96;s.hp=8;s.carrying=true;
  s.pass.changed=true;const wg=s.pass.regions[3];wg.grid[8][43]='#';delete s.pass.exits[3].E;
  s.log=['You lift the Sun Relic. Now get back to the trail shrine!','⚠ AVALANCHE! The Wind Gap east door is buried. The pass has changed — beasts hunt now.']}
 if(kind==='end'){s.region=0;s.x=4;s.y=12;s.over=true;s.won=true;s.turn=121;s.hp=6;
  s.gear=new Set(['crampons','rope','lantern','cloak','bell','pick']);s.carrying=true;
  s.log=['You lay the quest to rest at the shrine. THE MOUNTAIN LETS YOU GO.']}
 draw()}
start(seedLabel);
const shot=params.get('shot');if(shot)stage(shot);

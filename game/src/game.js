// Turn engine: keyboard moves, telegraphed beast intents, gear-gated hazards,
// and the changed pass on the way back (avalanche + storm + hunting beasts).
import{generatePass,W,H}from'./world.js';
import{GEAR,HAZARD}from'./data.js';
export function newRun(rng,seedLabel){
 const pass=generatePass(rng);
 return{seedLabel,rng,pass,region:0,x:4,y:10,hp:14,maxhp:14,warmth:10,turn:0,
  gear:new Set(),log:[`The mountain calls. Seed ${seedLabel}.`,'Read the ? clue stone.'],
  over:false,won:false,carrying:false,stonesBroken:0,beastDriven:0,braced:false};
}
const region=s=>s.pass.regions[s.region];
function say(s,m){s.log.push(m);if(s.log.length>6)s.log.shift()}
function hurt(s,n,why){if(s.braced){n=Math.max(0,n-2);say(s,`Braced — only ${n} gets through.`)}
 s.hp-=n;say(s,`${why} (-${n} HP)`);
 if(s.hp<=0){s.over=true;s.won=false;say(s,'The pass keeps you. Run over.')}}
export function tileAt(s,x,y){const r=region(s);
 if(x<0||y<0||x>=W||y>=H)return'#';return r.grid[y][x]}
function hazardOf(ch){for(const[k,v]of Object.entries(HAZARD))if(v.glyph===ch)return k;return null}
export function move(s,dx,dy){
 if(s.over)return;const r=region(s);s.turn++;s.braced=false;
 let nx=s.x+dx,ny=s.y+dy;const ch=tileAt(s,nx,ny);
 // region exits
 if(ch==='+'){for(const[dir,e]of Object.entries(s.pass.exits[s.region])){
   if(e.x===nx&&e.y===ny){s.region=e.to;const nr=region(s);nr.visited=true;
    s.x=dir==='E'?1:dir==='W'?W-2:W>>1;s.y=dir==='S'?1:dir==='N'?H-2:H>>1;
    say(s,`Region ${s.region+1}/9 — ${nr.name}.`);beastTurn(s);return}}}
 if(ch==='#'||ch==='T'){say(s,'Blocked by rock and pine.');beastTurn(s);return}
 const hz=hazardOf(ch);
 if(hz&&!s.gear.has(HAZARD[hz].gear)){
  if(hz==='cliff'){say(s,HAZARD[hz].warn);beastTurn(s);return}
  if(hz==='ice'){say(s,HAZARD[hz].warn);nx+=dx;ny+=dy;
   if(tileAt(s,nx,ny)==='#'){hurt(s,1,'You slam the ice wall')}else{s.x=nx;s.y=ny}
   beastTurn(s);return}
  if(hz==='storm'){s.warmth-=2;say(s,HAZARD[hz].warn+` Warmth ${s.warmth}.`);
   if(s.warmth<=0)hurt(s,2,'Cold bites deep')}
  if(hz==='dark')say(s,HAZARD[hz].warn)}
 const beast=r.beasts.find(b=>b.x===nx&&b.y===ny);
 if(beast){strike(s,beast);beastTurn(s);return}
 s.x=nx;s.y=ny;pickup(s);beastTurn(s);
}
function pickup(s){const r=region(s);const i=r.items.findIndex(it=>it.x===s.x&&it.y===s.y);
 if(i<0)return;const it=r.items[i];
 if(it.kind==='gear'){s.gear.add(it.gear);r.items.splice(i,1);
  say(s,`Picked up ${it.name} — ${GEAR[it.gear].desc}.`)}
 else if(it.kind==='relic'){r.items.splice(i,1);s.carrying=true;
  say(s,'You lift the Sun Relic. Now get back to the trail shrine (S, region 1)!');changePass(s)}
 else if(it.kind==='curse-stone'){
  if(!s.gear.has('pick')){say(s,'Cursed stone hums. An Iron Pick could crack it.');return}
  r.items.splice(i,1);s.stonesBroken++;say(s,`Stone cracked (${s.stonesBroken}/3).`);
  if(s.stonesBroken>=3){s.pass.quest.done=true;say(s,'The curse breaks! Return to the trail shrine.');changePass(s)}}}
function changePass(s){if(s.pass.changed)return;s.pass.changed=true;
 // avalanche seals the Wind Gap's east door; a goat shortcut opens in Scree Slope
 const wg=s.pass.regions[3];wg.grid[H>>1][W-1]='#';delete s.pass.exits[3].E;
 const sc=s.pass.regions[1];for(let y=2;y<H-2;y++)if(sc.grid[y][W>>1]==='#')sc.grid[y][W>>1]='.';
 say(s,'⚠ AVALANCHE! The Wind Gap east door is buried. The pass has changed — beasts hunt now.')}
function strike(s,b){const high=tileAt(s,s.x,s.y)===',';const dmg=high?4:3;
 b.hp-=dmg;say(s,`You strike the ${b.name} for ${dmg}${high?' (high ground!)':''}. HP ${Math.max(0,b.hp)}/${b.maxhp}.`);
 if(b.hp<=0){const r=region(s);r.beasts=r.beasts.filter(x=>x!==b);say(s,`The ${b.name} flees into the rocks.`);
  if(b.boss){s.pass.quest.done=true;say(s,'The Hollow Beast is driven out! Return to the trail shrine.');changePass(s)}}}
export function act(s,what){if(s.over)return;s.turn++;
 if(what==='brace'){s.braced=true;say(s,'You brace behind your pack. Next hit -2.')}
 if(what==='bell'){if(!s.gear.has('bell')){say(s,'No bell to ring.')}
  else{let n=0;for(const b of region(s).beasts){const d=Math.abs(b.x-s.x)+Math.abs(b.y-s.y);
   if(d<=4){b.x+=Math.sign(b.x-s.x)*2;b.y+=Math.sign(b.y-s.y);b.intent='stalk';n++}}
   say(s,n?`Silver Bell! ${n} beast(s) driven back.`:'The bell rings over empty snow.')}}
 if(what==='stone'){const r=region(s);const b=r.beasts.filter(b=>Math.abs(b.x-s.x)+Math.abs(b.y-s.y)<=3)
   .sort((a,b2)=>(Math.abs(a.x-s.x)+Math.abs(a.y-s.y))-(Math.abs(b2.x-s.x)+Math.abs(b2.y-s.y)))[0];
  if(b){b.hp-=2;b.intent='stalk';say(s,`Thrown stone bonks the ${b.name} (-2, intent broken).`);
   if(b.hp<=0){r.beasts=r.beasts.filter(x=>x!==b);say(s,`The ${b.name} flees.`);
    if(b.boss){s.pass.quest.done=true;changePass(s)}}}
  else say(s,'No beast in stone range.')}
 if(what==='rest'){if(s.warmth<10)s.warmth++;say(s,'You catch your breath. Warmth +1.')}
 beastTurn(s)}
function beastTurn(s){if(s.over)return;const r=region(s);
 for(const b of[...r.beasts]){const d=Math.abs(b.x-s.x)+Math.abs(b.y-s.y);
  if(b.intent==='windup'){b.intent='stalk';
   if(d<=1)hurt(s,b.dmg,`The ${b.name} lunges as telegraphed!`);
   else say(s,`The ${b.name} lunges at empty snow — you read it right.`);
   continue}
  if(d===1){b.intent='windup';say(s,`⚠ ${b.name} winds up (!) — brace [B], stone [F], bell [G] or step away!`);continue}
  if(d<=7||s.pass.changed){const steps=b.speed||1;
   for(let k=0;k<steps;k++){const dx=Math.sign(s.x-b.x),dy=Math.sign(s.y-b.y);
    const tryMove=(mx,my)=>{const c=tileAt(s,b.x+mx,b.y+my);
     if(c!=='#'&&c!=='T'&&!(b.x+mx===s.x&&b.y+my===s.y)){b.x+=mx;b.y+=my;return true}return false};
    if(Math.abs(s.x-b.x)>=Math.abs(s.y-b.y)){if(!tryMove(dx,0))tryMove(0,dy)}
    else if(!tryMove(0,dy))tryMove(dx,0)}}}
 // shrine win check
 if(s.region===0&&s.x===4&&s.y===12&&(s.carrying||s.pass.quest.done)){
  s.over=true;s.won=true;say(s,'You lay the quest to rest at the shrine. THE MOUNTAIN LETS YOU GO.')}}
export function outcome(s){return s.won?`VICTORY in ${s.turn} turns — quest complete, HP ${s.hp}/${s.maxhp}.`
 :`DEATH on turn ${s.turn} in region ${s.region+1} (${region(s).name}). The mountain keeps another.`}

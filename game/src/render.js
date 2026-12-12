// Rendering: ASCII map (left) + always-on quest panel (right). The panel names
// seed, region, quest, clue and gear so the run reads at a glance — and in a
// shrunk screenshot.
import{W,H}from'./world.js';
import{GEAR}from'./data.js';
import{outcome}from'./game.js';
const COLORS={'@':'#ffd75e','#':'#8a93a6','T':'#3fae6a','+':'#ffb35e','=':'#9fd8ff',
 '*':'#e8f4ff',':':'#555f7a','|':'#c98a5e','?':'#ffe27a','S':'#7affd4','&':'#ffd75e',
 'X':'#c07aff','M':'#ff5e5e','!':'#ffe27a'};
export function renderMap(s){
 const r=s.pass.regions[s.region];const dark=r.hazard==='dark'&&!s.gear.has('lantern');
 const cells={};
 for(const f of r.features)cells[f.x+','+f.y]=f.glyph;
 for(const it of r.items)cells[it.x+','+it.y]=it.glyph;
 for(const b of r.beasts)cells[b.x+','+b.y]=b.intent==='windup'?'!':b.glyph;
 let html='';
 for(let y=0;y<H;y++){for(let x=0;x<W;x++){
  const d=Math.abs(x-s.x)+Math.abs(y-s.y);
  let ch=cells[x+','+y]||r.grid[y][x];
  if(x===s.x&&y===s.y)ch='@';
  if(dark&&d>3)ch=' ';
  const c=COLORS[ch]||(ch>='a'&&ch<='z'?'#ff9a5e':'#cfd8e6');
  html+=`<span style="color:${c}">${ch===' '?'&nbsp;':ch}</span>`}
  html+='\n'}
 return html}
export function renderPanel(s){
 const q=s.pass.quest;const gear=[...s.gear].map(g=>`${GEAR[g].glyph} ${GEAR[g].name}`).join('<br>')||'(none yet)';
 const obj=q.kind==='relic'?(s.carrying?'Carry the relic → shrine S (region 1)':`Find the Sun Relic in region ${q.region+1}`)
  :q.kind==='curse'?`Crack cursed stones ${s.stonesBroken}/3 (Iron Pick)`
  :'Drive out the Hollow Beast M (Silver Bell helps)';
 return`<div class="ttl">WHEN THE MOUNTAIN CALLS</div>
 <div>Seed <b>${s.seedLabel}</b> · Turn ${s.turn}</div>
 <div>Region <b>${s.region+1}/9</b> — ${s.pass.regions[s.region].name}${s.pass.changed?' · ⚠ PASS CHANGED':''}</div>
 <div class="quest">QUEST: ${q.title}<br>${obj}</div>
 <div class="clue">Clue stone: ${s.pass.clue}</div>
 <div>HP <b>${s.hp}/${s.maxhp}</b> · Warmth ${s.warmth}/10</div>
 <div class="gear">GEAR:<br>${gear}</div>
 <div class="log">${s.log.map(l=>'› '+l).join('<br>')}</div>
 ${s.over?`<div class="over">${outcome(s)}<br>[Enter] new seed</div>`:''}
 <div class="keys">Move WASD/arrows · bump = strike<br>[B]race [F] throw stone [G] bell [.] rest</div>
 <div class="credit">ASCII art: original glyphs, no external assets.<br>An original roguelike — not a fork or port.</div>`}

// World generation: a seeded pass of nine connected regions (3x3), each a
// small ASCII map with exits to its neighbours. Quest, clue and gear placement
// are all derived from the seed, so a seed always tells the same story.
import{REGION_NAMES,GEAR,HAZARD,BEASTS,QUESTS}from'./data.js';
export const W=44,H=17;
const key=(x,y)=>x+','+y;
function blankRegion(rng,idx){
 const g=[];for(let y=0;y<H;y++){const row=[];for(let x=0;x<W;x++)row.push((x===0||y===0||x===W-1||y===H-1)?'#':'.');g.push(row)}
 // scatter rock spurs and pines, keeping a loose cross corridor open
 for(let i=0;i<70;i++){const x=rng.int(1,W-2),y=rng.int(1,H-2);
  if(Math.abs(x-W/2)<3||Math.abs(y-H/2)<2)continue;
  g[y][x]=rng.chance(.55)?'#':(rng.chance(.6)?'T':',')}
 return{idx,name:REGION_NAMES[idx],grid:g,items:[],beasts:[],features:[],visited:false};
}
function freeCell(rng,r){for(let t=0;t<200;t++){const x=rng.int(2,W-3),y=rng.int(2,H-3);
 if(r.grid[y][x]==='.'&&!r.items.some(i=>i.x===x&&i.y===y))return{x,y}}return{x:2,y:2}}
export function generatePass(rng){
 const regions=[];for(let i=0;i<9;i++)regions.push(blankRegion(rng,i));
 // exits: carve doors on shared edges (3x3 layout, region 0 = trailhead SW... index row-major)
 const exits={};
 for(let i=0;i<9;i++){const cx=i%3,cy=(i/3)|0;exits[i]={};
  const door=(dir,x,y,to)=>{regions[i].grid[y][x]='+';exits[i][dir]={x,y,to}};
  if(cx<2)door('E',W-1,H>>1,i+1); if(cx>0)door('W',0,H>>1,i-1);
  if(cy<2)door('S',W>>1,H-1,i+3); if(cy>0)door('N',W>>1,0,i-3);}
 // one hazard band per mid/high region, each gated by a piece of gear
 const hazardPlan=[[1,'ice'],[2,'storm'],[4,'cliff'],[5,'dark'],[6,'storm'],[7,'dark'],[8,'ice']];
 for(const[idx,hz]of hazardPlan){const r=regions[idx];
  for(let i=0;i<26;i++){const x=rng.int(3,W-4),y=rng.int(2,H-3);
   if(r.grid[y][x]==='.')r.grid[y][x]=HAZARD[hz].glyph}
  r.hazard=hz}
 // quest: exactly one, from the seed
 const questKind=rng.pick(['relic','curse','beast']);
 const questRegion=rng.pick([5,6,7,8]);
 const quest={kind:questKind,title:QUESTS[questKind].title,region:questRegion,done:false,stage:0};
 const qr=regions[questRegion];
 if(questKind==='relic'){const p=freeCell(rng,qr);qr.items.push({x:p.x,y:p.y,kind:'relic',glyph:'&',name:'Sun Relic'})}
 if(questKind==='curse'){for(let i=0;i<3;i++){const p=freeCell(rng,qr);
   qr.items.push({x:p.x,y:p.y,kind:'curse-stone',glyph:'X',name:'cursed stone'})}}
 if(questKind==='beast'){const p=freeCell(rng,qr);
  qr.beasts.push({x:p.x,y:p.y,glyph:'M',name:'the Hollow Beast',hp:16,maxhp:16,dmg:3,boss:true,intent:'stalk'})}
 // gear: six pieces spread over early/mid regions so danger is gated, not blocked
 const gearSpots=rng.shuffle([0,1,2,3,4,5,6,7]);
 Object.keys(GEAR).forEach((id,i)=>{const r=regions[gearSpots[i]];const p=freeCell(rng,r);
  r.items.push({x:p.x,y:p.y,kind:'gear',gear:id,glyph:GEAR[id].glyph,name:GEAR[id].name})});
 // ordinary beasts, denser higher up
 regions.forEach((r,i)=>{const n=i===0?0:rng.int(1,2+(i>5?1:0));
  for(let k=0;k<n;k++){const b=rng.pick(BEASTS);const p=freeCell(rng,r);
   r.beasts.push({x:p.x,y:p.y,glyph:b.glyph,name:b.name,hp:b.hp,maxhp:b.hp,dmg:b.dmg,speed:b.speed,intent:'stalk'})}});
 // the true clue: a carved stone at the trailhead naming region + needed gear
 const needGear=questKind==='beast'?'bell':questKind==='curse'?'pick':(regions[questRegion].hazard?HAZARD[regions[questRegion].hazard].gear:'rope');
 const clue=`"Region ${questRegion+1}, ${regions[questRegion].name}. Bring the ${GEAR[needGear].name}."`;
 regions[0].features.push({x:6,y:4,glyph:'?',name:'clue stone'});
 regions[0].features.push({x:4,y:12,glyph:'S',name:'trail shrine (return here)'});
 return{regions,exits,quest,clue,needGear,changed:false};
}
export{key};

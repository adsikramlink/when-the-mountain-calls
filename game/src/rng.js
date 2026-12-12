// Seeded RNG (mulberry32) + string seed hashing. One seed = one pass, one quest.
export function hashSeed(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
export function makeRng(seedNum){let a=seedNum>>>0;const next=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 return{next,int:(lo,hi)=>lo+Math.floor(next()*(hi-lo+1)),pick:arr=>arr[Math.floor(next()*arr.length)],
 shuffle:arr=>{const a2=[...arr];for(let i=a2.length-1;i>0;i--){const j=Math.floor(next()*(i+1));[a2[i],a2[j]]=[a2[j],a2[i]]}return a2},
 chance:p=>next()<p}}

/* The sums behind the tests, with no drawing, so they also run in Node. Samples are {t: milliseconds, x, y, z: m/s² including gravity}.
   While you stand still the sensor reads 1 g. In the air it reads close to 0, and that gap is how findJump times a jump. */
(function(root){"use strict";
const G=9.81,mag=s=>Math.hypot(s.x,s.y,s.z)/G;
const median=a=>{const b=[...a].sort((p,q)=>p-q),n=b.length;return n?(n%2?b[(n-1)/2]:(b[n/2-1]+b[n/2])/2):NaN};
/* height in cm from time in the air, half of it going up: h = g t² / 8 */
const height=ms=>G*(ms/1000)**2/8*100,airTime=cm=>Math.sqrt(8*cm/100/G)*1000;
const rulerMs=cm=>Math.sqrt(2*cm/100/G)*1000;
const AIR=.4; /* below this many g, the phone counts as in the air */
function findJump(S){
 if(S.length<20)return{err:"none"};
 const m=S.map(mag),runs=[];
 for(let i=1;i<S.length;i++){if(m[i]>=AIR||m[i-1]<AIR)continue;
  let j=i;while(j<S.length&&(m[j]<AIR||(m[j]<.9&&j+1<S.length&&m[j+1]<AIR)))j++; /* one stray reading is allowed */
  if(j>=S.length)break;
  const cross=(a,b)=>S[a].t+(S[b].t-S[a].t)*(AIR-m[a])/(m[b]-m[a]);
  const up=cross(i-1,i),down=cross(j-1,j);
  let push=0,land=0;for(let k=i-1;k>=0&&S[k].t>up-350;k--)push=Math.max(push,m[k]);for(let k=j;k<S.length&&S[k].t<down+250;k++)land=Math.max(land,m[k]);
  let gap=0;for(let k=i;k<=j;k++)gap=Math.max(gap,S[k].t-S[k-1].t);
  runs.push({i,j,up,down,ms:down-up,push,land,gap});i=j}
 const real=runs.filter(r=>r.push>1.3&&r.land>1.3).sort((a,b)=>b.ms-a.ms)[0];
 if(!real)return{err:"none"};
 /* another bit of flight beside this one with no push or landing between them means the phone was moving about in the hands */
 for(const r of runs)if(r!==real){const a=r.i<real.i?r.j:real.j,b=r.i<real.i?real.i:r.i;if(S[b].t-S[a].t<700&&!m.slice(a,b).some(v=>v>1.3))return{err:"loose"}}
 if(real.ms<180)return{err:"small"};
 if(real.ms>900)return{err:"odd"};
 const step=median(S.slice(1).map((s,i)=>s.t-S[i].t));
 if(step>25||real.gap>45)return{err:"slow"};
 const cm=height(real.ms),ms=real.ms;
 /* one reading late at one end, plus about 15 ms for a foot or phone that isn't rigid */
 return{cm,ms,up:real.up,down:real.down,step,give:height(ms+step+15)-cm}}
/* how much the phone sways to the sides, in thousandths of a g; the first second is left out while you settle, and the last half second */
function wobble(S){
 if(!S.length)return null;const a=S[0].t+1000,b=S[S.length-1].t-500,U=S.filter(s=>s.t>=a&&s.t<=b);if(b-a<3000||U.length<60)return null;
 const n=U.length,mean=k=>U.reduce((q,s)=>q+s[k],0)/n,M=[mean("x"),mean("y"),mean("z")],L=Math.hypot(...M);if(L<5)return null;
 let q=0;for(const s of U){const d=[s.x-M[0],s.y-M[1],s.z-M[2]],along=(d[0]*M[0]+d[1]*M[1]+d[2]*M[2])/L;q+=d[0]**2+d[1]**2+d[2]**2-along**2}
 return Math.sqrt(Math.max(q,0)/n)/G*1000}
const still=S=>{const E=S.length?S[S.length-1].t:0,U=S.filter(s=>s.t>E-900);if(U.length<20||S[0].t>E-900)return false;const m=U.map(mag);return Math.max(...m)-Math.min(...m)<.2&&Math.abs(median(m)-1)<.15};
const api={G,mag,median,height,airTime,rulerMs,findJump,wobble,still};
if(typeof module!=="undefined")module.exports=api;else root.Motion=api;
})(this);

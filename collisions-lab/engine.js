/* The collisions lab's sums: impacts, the movement before and after them, and the six challenges. No words or drawing here.
   Lengths in metres, speeds in m/s, masses in kg, angles in degrees. In node, require() gives the same object as window.COLL. */
(()=>{"use strict";
const rad=a=>a*Math.PI/180,deg=a=>a*180/Math.PI,sin=a=>Math.sin(rad(a)),cos=a=>Math.cos(rad(a)),tan=a=>Math.tan(rad(a)),g=9.8;
/* velocities after a direct impact: momentum is conserved, and p − q = −e(u − w) */
const hit=(m,n,u,w,e)=>[(m*u+n*w-n*e*(u-w))/(m+n),(m*u+n*w+m*e*(u-w))/(m+n)];
/* balls in a line. Gives the state at any time; e[i] is for balls i and i+1 */
const line=(m,x,v,r,e,t0,end)=>{const S=[{t:t0,x:[...x],v:[...v]}];let c=S[0];
 for(let k=0;k<20;k++){let best=Infinity,at=-1;for(let i=0;i<m.length-1;i++){const d=c.v[i]-c.v[i+1];if(d<1e-9)continue;const t=c.t+Math.max(0,c.x[i+1]-c.x[i]-r[i]-r[i+1])/d;if(t<best){best=t;at=i}}
  if(best>=end)break;const x2=c.x.map((p,i)=>p+c.v[i]*(best-c.t)),v2=[...c.v];[v2[at],v2[at+1]]=hit(m[at],m[at+1],v2[at],v2[at+1],e[at]);c={t:best,x:x2,v:v2,at};S.push(c)}
 return{t0,end,hits:S.slice(1).map(s=>s.t),at:t=>{let s=S[0];for(const q of S)if(q.t<=t)s=q;return s.x.map((p,i)=>({x:p+s.v[i]*(t-s.t),y:0,vx:s.v[i],vy:0}))}}};
/* two balls on a flat surface that touch at time 0, given each one's place then and its velocities before and after */
const plane=(P,t0,end)=>({t0,end,hits:P[0].hit===false?[]:[0],at:t=>P.map(p=>{const v=t<0?p.b:p.a;return{x:p.x+v[0]*t,y:p.y+v[1]*t,vx:v[0],vy:v[1]}})});
/* a dropped ball: height at time t, bouncing with e */
const drop=(h,e,n)=>{const B=[];let v=Math.sqrt(2*g*h),t=v/g;B.push({t0:0,h,v:0,y:h});for(let i=0;i<n;i++){v*=e;if(v<.05)break;B.push({t0:t,v,y:0,h:v*v/2/g});t+=2*v/g}
 return{t0:0,end:t,hits:B.slice(1).map(b=>b.t0),tops:B.map(b=>({t:b.t0+b.v/g,h:b.h})),at:t=>{let b=B[0];for(const q of B)if(q.t0<=t)b=q;const s=t-b.t0;return[{x:0,y:Math.max(0,b.y+b.v*s-g*s*s/2),vx:0,vy:b.v-g*s}]}}};
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=l=>l[ri(0,l.length-1)];
/* Each challenge: make() picks the numbers and works out the answer; judge(n,v) gives [result, a number for the message],
   where result is "yes" or the name of a message in data.js. A "yes" is drawn with the exact answer, so rounding never shows. */
const C={
wagons:{unit:"m/s",make(){const n={m:ri(8,20),k:ri(10,30),v:pick([1.5,2,2.5,3])};n.ans=(n.m+n.k)*n.v/n.m;return n},
 out:(n,v)=>n.m*v/(n.m+n.k),judge(n,v){if(v<=0||v>40)return["silly",0];const w=C.wagons.out(n,v);return Math.abs(v-n.ans)<=.06?["yes",0]:[w<n.v?"slow":"fast",w]}},
stop:{unit:"",make(){for(;;){const n={m:ri(1,5),k:ri(2,8),u:ri(3,9)};n.ans=n.m/n.k;if(n.ans<.2||n.ans>.9)continue;return n}},
 judge(n,v){if(v<0||v>1)return["silly",0];const p=hit(n.m,n.k,n.u,0,v)[0];return Math.abs(v-n.ans)<=.006?["yes",0]:[p>0?"on":"back",Math.abs(p)]}},
shelf:{unit:"m",make(){const n={h:ri(8,20)/10,e:pick([.6,.7,.75,.8,.9])};n.ans=n.h/n.e**2;return n},
 judge(n,v){if(v<=0||v>30)return["silly",0];const r=n.e**2*v;return Math.abs(v-n.ans)<=.011?["yes",0]:[r<n.h?"low":"high",Math.abs(r-n.h)]}},
row:{unit:"m/s",make(){for(;;){const n={a:ri(1,6),b:ri(1,6),c:ri(1,6),e:pick([.4,.5,.6,.75,.8]),v:ri(2,5)};n.k1=n.a*(1+n.e)/(n.a+n.b);n.k2=n.b*(1+n.e)/(n.b+n.c);n.ans=n.v/n.k1/n.k2;
  const[p,q]=hit(n.a,n.b,1,0,n.e),[q2]=hit(n.b,n.c,q,0,n.e);/* no second round of hits, and nobody rolls off backwards */if(p>q2-.02||p<-.3||n.ans<3||n.ans>12||n.a===n.b&&n.b===n.c)continue;return n}},
 judge(n,v){if(v<=0||v>40)return["silly",0];const w=v*n.k1*n.k2;return Math.abs(v-n.ans)<=.06?["yes",0]:[w<n.v?"slow":"fast",w]}},
golf:{unit:"m",make(){for(;;){const n={a:ri(8,20)/10,b:ri(8,20)/10,D:ri(30,50)/10,e:pick([.5,.6,.7,.8])};n.ans=n.D*n.a/(n.a+n.b/n.e);if(n.a===n.b||n.ans<.6||n.D-n.ans<.6)continue;return n}},
 /* v is how far along the wall it hits. land() is how far along it is when it's level with the hole */
 land:(n,v)=>v+v*n.b/n.a/n.e,judge(n,v){if(v<=0||v>n.D)return["silly",0];const d=C.golf.land(n,v)-n.D;return Math.abs(v-n.ans)<=.011?["yes",0]:[d<0?"short":"long",Math.abs(d)*100]}},
net:{unit:"°",make(){for(;;){const n={m:ri(2,6),k:ri(1,5),u:ri(4,10),th:pick([20,25,30,35,40,45]),e:pick([.2,.25,.4,.5,.6])};[n.p,n.q]=hit(n.m,n.k,n.u*cos(n.th),0,n.e);n.j=n.u*sin(n.th);n.ans=deg(Math.atan(n.j/n.p));if(n.p<.4||n.ans>80||n.ans<n.th+5)continue;return n}},
 judge(n,v){if(v<0||v>90)return["silly",0];return Math.abs(v-n.ans)<=.6?["yes",0]:[v<n.ans?"near":"far",0]}}};
const P={rad,deg,sin,cos,tan,g,hit,line,plane,drop,C};
if(typeof module!=="undefined"&&module.exports)module.exports=P;else window.COLL=P})();

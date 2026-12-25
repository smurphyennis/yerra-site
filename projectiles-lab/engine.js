/* The projectiles lab's sums: paths, air resistance and the six challenges. No words or drawing here.
   Lengths in metres, speeds in m/s, angles in degrees. In node, require() gives the same object as window.PROJ. */
(()=>{"use strict";
const rad=a=>a*Math.PI/180,deg=a=>a*180/Math.PI,sin=a=>Math.sin(rad(a)),cos=a=>Math.cos(rad(a)),tan=a=>Math.tan(rad(a));
const G={earth:9.8,moon:1.62,mars:3.71};
/* m in kg, d (diameter) in m. The drag is ½ρC·area·v², with ρ = 1.225 kg/m³ and C = 0.5 for a round ball */
const BALLS={sliotar:{m:.115,d:.07},basket:{m:.62,d:.24},shot:{m:7.26,d:.12},tt:{m:.0027,d:.04}};
const kOf=b=>.5*1.225*.5*Math.PI*(b.d/2)**2/b.m;
/* no air: position and velocity at time t */
const at=(s,t)=>({t,x:s.u*cos(s.a)*t,y:s.h+s.u*sin(s.a)*t-s.g*t*t/2,vx:s.u*cos(s.a),vy:s.u*sin(s.a)-s.g*t});
const facts=s=>{const v=s.u*sin(s.a),T=(v+Math.sqrt(v*v+2*s.g*s.h))/s.g;return{T,R:s.u*cos(s.a)*T,H:s.h+v*v/2/s.g,tH:v/s.g}};
/* with air: small steps until it lands. Gives the same facts, and the points along the way */
const air=(s,k)=>{const dt=.002,p=[];let x=0,y=s.h,vx=s.u*cos(s.a),vy=s.u*sin(s.a),t=0,H=y,tH=0;
 const acc=(a,b)=>{const v=Math.hypot(a,b);return[-k*v*a,-s.g-k*v*b]};
 p.push({t,x,y,vx,vy});
 for(let i=0;i<60000;i++){const[ax,ay]=acc(vx,vy),mx=vx+ax*dt/2,my=vy+ay*dt/2,[bx,by]=acc(mx,my),ox=x,oy=y,ot=t;x+=mx*dt;y+=my*dt;vx+=bx*dt;vy+=by*dt;t+=dt;if(y>H){H=y;tH=t}
  if(y<=0&&i){const f=oy/(oy-y);x=ox+(x-ox)*f;t=ot+dt*f;y=0;p.push({t,x,y,vx,vy});break}
  if(i%5===4)p.push({t,x,y,vx,vy})}
 return{p,T:t,R:x,H,tH}};
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=l=>l[ri(0,l.length-1)],r1=x=>Math.round(x*10)/10,r2=x=>Math.round(x*100)/100;
const g=9.8;
/* Each challenge: make() picks the numbers and works out the answer; shot(n,v) is the throw for the answer v;
   judge(n,v) gives [result, how far out], where result is "yes" or the name of a message in data.js.
   A judged "yes" is drawn with the exact answer, so rounding never shows on screen. */
const C={
drop:{unit:"m",make(){const t=ri(3,5),n={u:ri(20,40),H:r1(4.9*t*t),t};n.ans=n.u*t;return n},
 shot:(n,v)=>({u:n.u,a:0,h:n.H,g}),judge:(n,v)=>Math.abs(v-n.ans)<=1?["yes",0]:[v<n.ans?"late":"early",Math.abs(v-n.ans)]},
roof:{unit:"°",make(){for(;;){const n={u:ri(16,26),H:ri(6,11)},s=Math.sqrt(2*g*n.H)/n.u;if(s<.4||s>.66)continue;n.ans=deg(Math.asin(s));return n}},
 shot:(n,v)=>({u:n.u,a:v,h:0,g}),judge:(n,v)=>v>90||v<0?["silly",0]:v>n.ans+.06?["hit",0]:v<n.ans-.5?["low",n.H-(n.u*sin(v))**2/2/g]:["yes",0]},
apple:{unit:"°",make(){for(;;){const n={d:ri(6,14),H:ri(4,9),u:ri(14,24)};n.ans=deg(Math.atan(n.H/n.d));n.t=n.d/(n.u*cos(n.ans));n.y=n.H-g*n.t*n.t/2;if(n.ans<25||n.ans>50||n.y<1.2)continue;return n}},
 shot:(n,v)=>({u:n.u,a:v,h:0,g}),judge:(n,v)=>{if(v>=88||v<0)return["silly",0];const m=n.d*(tan(v)-tan(n.ans));return Math.abs(m)<=.2?["yes",0]:[m>0?"over":"under",Math.abs(m)]}},
castle:{unit:"°",
 /* height as it leaves the far side of the wall, which is 1.6 m thick: the lowest point over it, as it's on the way down */
 over(n,v){const x=n.W+1.6;return v>89?999:x*tan(v)-g*x*x/2/(n.u*cos(v))**2},
 make(){for(;;){const n={u:ri(24,32),R:ri(50,95)},s=g*n.R/n.u**2;if(s<.72||s>.94)continue;n.low=deg(Math.asin(s))/2;n.ans=90-n.low;n.W=Math.round(n.R*.85);
  const y=a=>n.W*tan(a)-g*n.W**2/2/(n.u*cos(a))**2;n.w=Math.round(Math.sqrt(y(n.low)*y(n.ans)));if(n.w-y(n.low)<1||P.C.castle.over(n,n.ans)-n.w<1)continue;return n}},
 shot:(n,v)=>({u:n.u,a:v,h:0,g}),judge(n,v){if(v>90||v<0)return["silly",0];const R=n.u**2*sin(2*v)/g;if(R>n.W&&C.castle.over(n,v)<n.w)return["wall",0];return Math.abs(R-n.R)<=1?["yes",0]:[R<n.R?"short":"long",Math.abs(R-n.R)]}},
bar:{unit:"m/s",make(){const n={d:ri(25,50),a:pick([30,35,40,50])};n.ans=Math.sqrt(g*n.d**2/(2*cos(n.a)**2*(n.d*tan(n.a)-2.5)));return n},
 shot:(n,v)=>({u:v,a:n.a,h:0,g}),judge(n,v){if(v<=0||v>60)return["fast",0];const y=n.d*tan(n.a)-g*n.d**2/2/(v*cos(n.a))**2;return v<n.ans-.06?[facts({u:v,a:n.a,h:0,g}).R<n.d?"short":"under",y<0?n.d-facts({u:v,a:n.a,h:0,g}).R:2.5-y]:v>n.ans+.25?["more",v-n.ans]:["yes",0]}},
hoop:{unit:"°",make(){for(;;){const n={u:ri(74,82)/10,d:4.2,h:2.1,H:3.05};n.A=g*n.d**2/2/n.u**2;const D=Math.sqrt(n.d**2-4*n.A*(n.A+n.H-n.h));n.t1=(n.d+D)/2/n.A;n.t2=(n.d-D)/2/n.A;n.ans=deg(Math.atan(n.t1));n.low=deg(Math.atan(n.t2));return n}},
 shot:(n,v)=>({u:n.u,a:v,h:n.h,g}),
 /* where it comes down through the height of the ring, and how steeply */
 cross(n,v){const p=n.u*sin(v),D=p*p-2*g*(n.H-n.h);if(D<0)return null;const t=(p+Math.sqrt(D))/g;return{t,x:n.u*cos(v)*t,down:deg(Math.atan(Math.sqrt(D)/(n.u*cos(v))))}},
 judge(n,v){if(v>90||v<0)return["silly",0];const c=C.hoop.cross(n,v);if(!c)return["short",0];const e=c.x-n.d;if(Math.abs(v-n.low)<=1.5)return["flat",c.down];return Math.abs(e)<=.11?["yes",0]:Math.abs(e)<.3?["rim",Math.abs(e)*100]:[e<0?"short":"long",Math.abs(e)]}}};
const P={G,BALLS,kOf,at,facts,air,C,rad,deg,sin,cos,tan,r1,r2};
if(typeof module!=="undefined"&&module.exports)module.exports=P;else window.PROJ=P})();

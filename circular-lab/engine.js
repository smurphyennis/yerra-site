/* The circular motion lab's sums: horizontal circles, vertical circles, and the six challenges. No words or drawing here.
   Lengths in metres, speeds in m/s, masses in kg, angles in degrees unless a name says otherwise. T is the tension or
   reaction for each kilogram. In node, require() gives the same object as window.CIRC. */
(()=>{"use strict";
const rad=a=>a*Math.PI/180,deg=a=>a*180/Math.PI,sin=a=>Math.sin(rad(a)),cos=a=>Math.cos(rad(a)),tan=a=>Math.tan(rad(a)),g=9.8;
/* a run is a list of states at equal steps of time */
const film=(S,dt,x={})=>({t0:0,end:(S.length-1)*dt,at:t=>S[Math.max(0,Math.min(S.length-1,Math.round(t/dt)))],...x});
const STEP=.005,N=10,H=STEP/N;
/* Motion round a vertical circle with centre (0,cy), from angle a (radians from the bottom, anticlockwise) and speed u.
   o.rod: it can't go slack. o.slack: how far below 0 T may go before it counts. o.turns: when to stop.
   After it goes slack it's in free fall until the string is tight again, or it reaches the floor o.floor. */
const swing=(r,a,u,o={})=>{const S=[],cy=o.cy||0;let w=u/r,free=null,tight=0,far=Math.abs(a),lost=null,back=0;
 const put=()=>{if(free)S.push({x:free.x,y:free.y,vx:free.vx,vy:free.vy,a,T:0,free:true});else S.push({x:r*Math.sin(a),y:cy-r*Math.cos(a),vx:r*w*Math.cos(a),vy:r*w*Math.sin(a),a,T:tight,free:false})};
 tight=r*w*w+g*Math.cos(a);put();
 for(let i=0;i<(o.max||12)/STEP;i++){let stop=false;for(let k=0;k<N&&!stop;k++){
   if(free){free.vy-=g*H;free.x+=free.vx*H;free.y+=free.vy*H;if(Math.hypot(free.x,free.y-cy)>=r*1.0002&&free.n++>40||o.floor!==undefined&&free.y<=o.floor)stop=true;else free.n++;continue}
   const w0=w;w-=g/r*Math.sin(a)*H/2;a+=w*H;w-=g/r*Math.sin(a)*H/2;far=Math.max(far,Math.abs(a));tight=r*w*w+g*Math.cos(a);if(w0*w<0||w0&&!w)back++;
   if(!o.rod&&tight<-(o.slack||.002)){lost={a:Math.abs(deg(a)),t:i*STEP};free={x:r*Math.sin(a),y:cy-r*Math.cos(a),vx:r*w*Math.cos(a),vy:r*w*Math.sin(a),n:0}}
   if(a>=(o.turns||2)*2*Math.PI||back>=(o.swings||2)&&w0*w>0&&Math.sin(a)*w<0&&Math.abs(a)<.02)stop=true}
  put();if(stop)break}
 return film(S,STEP,{lost,far:deg(far),full:far>=2*Math.PI-.01})};
/* sliding off the outside of a smooth sphere of radius r from the top with speed u; b is the angle from the top */
const dome=(r,u)=>{const S=[];let b=1e-4,w=Math.max(u,.02*Math.sqrt(g*r))/r,free=null,off=null;const c0=2/3+u*u/3/g/r;const put=()=>S.push(free?{x:free.x,y:free.y,vx:free.vx,vy:free.vy,b,T:0,free:true}:{x:r*Math.sin(b),y:r*Math.cos(b),vx:r*w*Math.cos(b),vy:-r*w*Math.sin(b),b,T:g*Math.cos(b)-r*w*w,free:false});put();
 for(let i=0;i<4000;i++){let stop=false;for(let k=0;k<N&&!stop;k++){if(free){free.vy-=g*H;free.x+=free.vx*H;free.y+=free.vy*H;if(free.y<=0)stop=true;continue}
   w+=g/r*Math.sin(b)*H;b+=w*H;if(Math.cos(b)<=c0){off=(i+1)*STEP;const v=Math.sqrt(Math.max(0,g*r*Math.min(1,c0)));b=Math.max(b,0);free={x:r*Math.sin(b),y:r*Math.cos(b),vx:v*Math.cos(b),vy:-v*Math.sin(b)}}}
  put();if(stop)break}
 return film(S,STEP,{off,cos:Math.min(1,c0),angle:deg(Math.acos(Math.min(1,c0))),h:r*Math.min(1,c0)})};
/* the bend: a straight, then half a circle of radius r about (0,0). Too fast, and friction can only turn the car in a wider circle */
const bend=(r,v,mu)=>{const top=Math.sqrt(mu*r*g),grip=v<=top+1e-9,R=grip?r:v*v/mu/g,S=[],n=700,edge=.13*r;let len=r*.9;const all=len+Math.PI*r+r*.7,dt=all/v/n;
 for(let i=0;i<=n;i++){const s=i*all/n;if(s<len)S.push({x:s-len,y:-r,d:0});else{const q=(s-len)/R;if(grip&&q>Math.PI)S.push({x:-(s-len-Math.PI*r),y:r,d:Math.PI});else{const x=R*Math.sin(q),y=-r+R-R*Math.cos(q);S.push({x,y,d:q,on:true});if(!grip&&Math.hypot(x,y)>r+edge*1.6)break}}}
 return film(S,dt,{top,grip,R,edge})};
/* the ball on a string going round in a flat circle: cos θ = g ÷ lω² */
const cone=(l,w)=>{const c=g/l/w/w,th=c<1?deg(Math.acos(c)):0;return{th,r:l*sin(th),T:c<1?l*w*w:g,period:2*Math.PI/w}};
/* down a ramp from height h, then round a loop of radius r */
const coaster=(h,r,slack)=>{const S=[],X=x=>-r*3*(1-x),Y=x=>h*(1+Math.cos(Math.PI*x))/2;let x=.0008;/* a tiny push at the top */
 const push=()=>{const v=Math.sqrt(2*g*(h-Y(x))+.002*g*h),dx=3*r,dy=-h*Math.PI*Math.sin(Math.PI*x)/2,L=Math.hypot(dx,dy);return[v,dx,dy,L]};
 for(let i=0;i<6000&&x<1;i++){const[v,dx,dy,L]=push();S.push({x:X(x),y:Y(x),vx:v*dx/L,vy:v*dy/L,ramp:true});for(let k=0;k<N&&x<1;k++){const[q,,,M]=push();x+=q/M*H}}
 const go=swing(r,0,Math.sqrt(2*g*h),{cy:r,turns:1,slack,swings:1,floor:0}),n=S.length;for(let s=0;s<=go.end+1e-9;s+=STEP)S.push(go.at(s));
 if(go.full){const v=Math.sqrt(2*g*h);for(let s=STEP;v*s<2.2*r;s+=STEP)S.push({x:v*s,y:0,vx:v,vy:0,ramp:true})}
 return film(S,STEP,{lost:go.lost,full:go.full,far:go.far,join:n*STEP})};
/* a pendulum let go from level with its pivot (0,0), whose string catches on a peg a distance d below the pivot */
const peg=(l,d,slack)=>{const one=swing(l,-Math.PI/2,0,{swings:9,max:9}),S=[];let i=0;for(;;i++){const s=one.at(i*STEP);if(s.a>=0)break;S.push(s)}
 const join=S.length*STEP,r=l-d,two=swing(r,0,Math.sqrt(2*g*l),{cy:-d,turns:1,slack,swings:1});for(let s=0;s<=two.end+1e-9;s+=STEP)S.push({...two.at(s),wrap:true});return film(S,STEP,{lost:two.lost,full:two.full,join})};
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=l=>l[ri(0,l.length-1)];
/* Each challenge: make() picks the numbers and works out the answer; judge(n,v) gives [result, a number for the message],
   where result is "yes" or the name of a message in data.js. A "yes" is drawn with the exact answer, so rounding never shows. */
const C={
road:{unit:"m/s",make(){const n={r:ri(6,24)*5,mu:pick([.3,.4,.5,.6,.7,.8])};n.ans=Math.sqrt(n.mu*n.r*g);return n},
 judge:(n,v)=>v<=0||v>60?["silly",0]:v>n.ans+.06?["over",0]:v<n.ans-.25?["under",n.ans-v]:["yes",0]},
swingball:{unit:"rad/s",make(){const n={l:ri(8,20)/10,th:pick([30,35,40,45,50,55,60,65])};n.ans=Math.sqrt(g/n.l/cos(n.th));return n},
 judge:(n,v)=>v<=0||v>20?["silly",0]:Math.abs(v-n.ans)<=.011?["yes",0]:[v<n.ans?"low":"high",cone(n.l,v).th]},
bucket:{unit:"m/s",make(){const n={r:ri(6,12)/10};n.ans=Math.sqrt(n.r*g);return n},
 judge:(n,v)=>v<=0||v>15?["silly",0]:v<n.ans-.06?["spill",0]:v>n.ans+.2?["more",0]:["yes",0]},
loop:{unit:"m",make(){const n={r:ri(4,16)/2};n.ans=2.5*n.r;return n},
 judge:(n,v)=>v<=0||v>n.r*4?["silly",0]:Math.abs(v-n.ans)<=.03?["yes",0]:v<=n.r?["back",0]:v<n.ans?["fall",0]:["more",v-n.ans]},
peg:{unit:"m",make(){const n={l:ri(5,20)/10};n.ans=.6*n.l;return n},
 judge:(n,v)=>v<=0||v>=n.l*.97?["silly",0]:Math.abs(v-n.ans)<=.011?["yes",0]:v<n.ans?["slack",0]:["more",0]},
dome:{unit:"m",make(){for(;;){const n={r:ri(2,10),u:ri(1,6)};n.cos=2/3+n.u**2/3/g/n.r;if(n.cos>.93)continue;n.ans=n.r*n.cos;return n}},
 judge:(n,v)=>v<=0||v>n.r?["silly",0]:Math.abs(v-n.ans)<=.02?["yes",0]:[v<n.ans?"low":"high",0]}};
const P={rad,deg,sin,cos,tan,g,swing,dome,bend,cone,coaster,peg,C};
if(typeof module!=="undefined"&&module.exports)module.exports=P;else window.CIRC=P})();

/* The circular motion lab's screen: the pictures, the sliders and the challenges. engine.js does the sums, data.js has the words. */
(()=>{"use strict";
const P=window.CIRC,D=window.CIRC_DATA,ga=/[?&]ga\b/.test(location.search)?1:0,main=document.getElementById("app-circ"),$=(s,b=main)=>b.querySelector(s);
const fill=(p,a)=>p[ga].replace(/\{(\w+)\}/g,(_,i)=>a[i]),T=(k,...a)=>fill(D.t[k],a);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])),M=s=>YMATH(esc(s));
const f=(x,d=2)=>{const v=Number(x.toFixed(d));return(v<0?"−":"")+Math.abs(v)};
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(ga){document.documentElement.lang="ga";document.title=T("title")+" - Yerra";const s=(i,t,h,l)=>{const a=document.getElementById(i);a.textContent=t;a.href=h;if(l)a.lang=l};s("n0","Baile Yerra","../");s("n1","Matamaitic Fheidhmeach","../matamaitic-fheidhmeach/#horizontal");s("n2","English","?en","en")}
document.getElementById("n2").addEventListener("click",e=>{e.currentTarget.hash=location.hash});
/* what's kept on this device: which challenges are done, and which earned a star */
const KEY="yerra-circular";let kept={done:{},star:{}};try{const k=JSON.parse(localStorage.getItem(KEY));if(k&&k.done&&k.star)kept=k}catch{}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(kept))}catch{}};
const HOR=["cone","car"],VER=["swing","slide"],SETS=[...HOR,...VER],IDS=Object.keys(D.chal);
let mode="cone",Q=null,run=null,now=0,frame=0,moving=false,bits=[];
/* the sliders of each set-up: [name, lowest, highest, step, unit] and where they start */
const SL={cone:[["l",.5,2,.1," m"],["w",1,9,.1," rad/s"],["m",.1,2,.1," kg"]],car:[["r",10,120,5," m"],["v",5,40,1," m/s"],["mu",.1,1,.05,""]],
swing:[["r",.5,2,.1," m"],["u",1,14,.1," m/s"],["m",.1,3,.1," kg"]],slide:[["r",1,10,.5," m"],["u0",0,10,.5," m/s"]]};
const V={cone:{l:1.2,w:3.6,m:.5},car:{r:50,v:18,mu:.7},swing:{r:1,u:6,m:1,rod:0},slide:{r:5,u0:2}};let forces=true,O={};

main.innerHTML=`<h1>${T("title")}</h1><p class="lead">${T("lead")}</p><div class="nav"></div><div id="ask"></div><canvas id="stage" role="img" aria-label="${T("stage")}"></canvas><div id="panel"></div>
<section class="more"><h2>${T("ideas")}</h2>${D.ask.map(([q,a])=>`<details><summary>${q[ga]}</summary><p>${a[ga]}</p></details>`).join("")}<p class="about">${T("about")}</p></section>`;
const cv=$("#stage"),c=cv.getContext("2d");let cw=0,ch=0,sc=1,ox=0,oy=0;
const X=x=>ox+x*sc,Y=y=>oy-y*sc;

/* ---- drawing tools ---- */
const GOLD="#ffc83d",DIM="#ffe29a",RED="#ff8f7a",BLUE="#8fd6ff",GREEN="#7fe3a4",g=9.8;
const ln=(x1,y1,x2,y2,col,w,dash)=>{c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash||[]);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.setLineDash([])};
const disc=(x,y,r,col,edge)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=1.5;c.stroke()}};
const box=(x,y,w,h,col,r=0)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
/* words on the picture get a dark edge, so they stay readable over anything */
function say(s,x,y,o={}){c.font=`600 ${o.s||14}px Lexend,system-ui,sans-serif`;const w=c.measureText(s).width;let l=o.al==="l"?x:o.al==="r"?x-w:x-w/2;l=Math.max(5,Math.min(cw-w-5,l));c.textAlign="left";c.lineJoin="round";c.strokeStyle="#0b2129";c.lineWidth=4;c.strokeText(s,l,y);c.fillStyle=o.c||"#fff";c.fillText(s,l,y)}
function arrow(x1,y1,x2,y2,col,w=3){const L=Math.hypot(x2-x1,y2-y1);if(L<4)return;const a=Math.atan2(y2-y1,x2-x1),h=Math.min(10,L*.6);ln(x1,y1,x2-h*.6*Math.cos(a),y2-h*.6*Math.sin(a),col,w);c.fillStyle=col;c.beginPath();c.moveTo(x2,y2);for(const o of[.45,-.45])c.lineTo(x2-h*Math.cos(a+o),y2-h*Math.sin(a+o));c.fill()}
function dimX(a,b,y,s){ln(a,y,b,y,DIM,1.5);for(const x of[a,b])ln(x,y-5,x,y+5,DIM,1.5);say(s,(a+b)/2,y+20,{c:DIM})}
function dimY(x,a,b,s,al="l"){ln(x,a,x,b,DIM,1.5);for(const y of[a,b])ln(x-5,y,x+5,y,DIM,1.5);say(s,al==="l"?x+8:x-8,(a+b)/2+5,{c:DIM,al})}
const ring=(x,y,r,col,w,dash,a=0,b=2*Math.PI)=>{c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash||[]);c.beginPath();c.arc(x,y,r,a,b);c.stroke();c.setLineDash([])};
const ball=(x,y,r,col=GOLD)=>{disc(x,y,r,col,"#0b2129");c.fillStyle="#ffffff8c";c.beginPath();c.arc(x-r*.35,y-r*.4,r*.22,0,7);c.fill()};
/* a force: from (x,y) in the direction (dx,dy) on the screen, len pixels long, with its name past the tip, or beside it */
function force(x,y,dx,dy,len,col,name,side){const L=Math.hypot(dx,dy);if(!L||len<5)return;dx/=L;dy/=L;arrow(x,y,x+dx*len,y+dy*len,col,4);if(name&&(!side||len>18))side?say(name,x+dx*len*.7-dy*15,y+dy*len*.7+dx*15+5,{c:col}):say(name,x+dx*(len+15),y+dy*(len+15)+5,{c:col})}
/* turn the paper so that "up" points along (ux,uy) on the screen, then draw */
const turned=(x,y,ux,uy,f)=>{c.save();c.translate(x,y);c.rotate(Math.atan2(ux,-uy));f();c.restore()};
const path=(a,b,col,w,dash)=>{const N=240;c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash||[]);c.beginPath();for(let i=0;i<=N;i++){const s=run.at(a+(b-a)*i/N);c[i?"lineTo":"moveTo"](X(s.x),Y(s.y))}c.stroke();c.setLineDash([])};
const ground=(y,col="#5f9148",low="#3b5f30")=>{box(0,y,cw,ch-y,low);box(0,y,cw,5,col)};
const back=(a="#0f4153",b="#3d879b")=>{const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,cw,ch)};

/* ---- pictures ---- */
/* how tall the picture is, and where its zero and its scale go: the picture runs from x0 to x1 and y0 to y1, in metres */
function lay(){const big=Math.max(300,Math.min(460,innerHeight*.52)),n=Q&&Q.n;let x0,x1,y0,y1,pad=26;
 if(mode==="cone"||mode==="swingball"){const l=n?n.l:Math.max(V.cone.l,1);[x0,x1,y0,y1]=[-1.35*l,1.35*l,-1.3*l,.12*l]}
 else if(mode==="car"||mode==="road"){const r=n?n.r:V.car.r;[x0,x1,y0,y1]=[-.95*r,1.55*r,-1.3*r,1.3*r];pad=4}
 else if(mode==="swing"){const r=Math.max(V.swing.r,.8);[x0,x1,y0,y1]=[-1.35*r,1.35*r,-1.4*r,1.3*r]}
 else if(mode==="bucket")[x0,x1,y0,y1]=[-n.r-.7,n.r+.7,-1.55,n.r+.35];
 else if(mode==="peg")[x0,x1,y0,y1]=[-1.4*n.l,.95*n.l,-1.12*n.l,.14*n.l];
 else if(mode==="loop"){const h=Math.max(3*n.r,Q.shot?Q.shot.v:0);[x0,x1,y0,y1]=[-3.3*n.r,1.9*n.r,-.3*n.r,h+.35*n.r]}
 else{const r=n?n.r:V.slide.r,e=run.at(run.end).x;[x0,x1,y0,y1]=[-1.15*r,Math.max(1.5*r,e+.25*r),-.12*r,1.3*r]}
 const w=x1-x0,h=y1-y0;ch=Math.min(big,(cw-2*pad)*h/w+2*pad);ch=Math.max(ch,240);sc=Math.min((cw-2*pad)/w,(ch-2*pad)/h);ox=cw/2-sc*(x0+x1)/2;oy=ch/2+sc*(y0+y1)/2}
function size(){cw=main.clientWidth-parseFloat(getComputedStyle(main).paddingLeft)*2;lay();ch=Math.round(ch);const r=Math.min(3,devicePixelRatio||1);cv.width=cw*r;cv.height=ch*r;cv.style.height=ch+"px";c.setTransform(r,0,0,r,0,0);draw()}
function draw(){if(!cw||!run)return;c.clearRect(0,0,cw,ch);PIC[mode]();for(const b of bits)box(b.x,b.y,6,6,b.c,1)}
/* a string of length l from (x,y) to (p,q) on the screen; when it's slack it hangs in a curve */
function string(x,y,p,q,L){const d=Math.hypot(p-x,q-y),sag=d<L-1?Math.sqrt(L*L-d*d)*.55:0;c.strokeStyle="#fff";c.lineWidth=2.5;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+p)/2,(y+q)/2+sag,p,q);c.stroke()}
/* the ball going round a flat circle, seen from a little above */
function cone(l,th,want){back();ground(Y(-1.24*l),"#c9d3d6","#22333a");const r=l*P.sin(th),d=l*P.cos(th),TILT=.26,s=run.at(now),px=X(0),py=Y(0),cy=Y(-d),x=X(r*Math.cos(s.a)),y=cy+r*sc*TILT*Math.sin(s.a),pole=mode==="swingball";
 if(pole){box(px-5,py,10,Y(-1.24*l)-py,"#b07a3e",3);disc(px,py,7,"#d9d3d6","#0b2129")}else{box(px-46,py-10,92,8,"#c9d3d6",3);ln(px,py,px,Y(-1.2*l),DIM,1.5,[5,6])}
 if(want)for(const i of[-1,1])ln(px,py,px+i*l*sc*P.sin(want),py+l*sc*P.cos(want),"#ffffff85",2,[4,7]);
 if(r>.01){c.strokeStyle=GOLD+"99";c.lineWidth=2;c.setLineDash([5,6]);c.beginPath();c.ellipse(px,cy,r*sc,r*sc*TILT,0,0,7);c.stroke();c.setLineDash([]);disc(px,cy,3.5,DIM);if(!pole)ln(px,py,px+r*sc,cy,DIM+"70",1.5,[4,6])}
 if(th>12){const q=Math.min(54,l*sc*.3);ring(px,py,q,DIM,2,0,Math.PI/2-P.rad(th),Math.PI/2);if(!pole||th>44)say("θ",px+(q+13)*P.sin(th/2)+(pole?5:0),py+(q+11)*P.cos(th/2)+5,{c:DIM})}
 if(!Q||Q.shot)say("θ = "+f(th,1)+"°",12,24,{al:"l",c:DIM});
 const front=Math.sin(s.a)>=0||!pole;ln(px,py,x,y,"#fff",2.5);if(!front){c.globalAlpha=.9;box(px-5,py,10,Y(-1.24*l)-py,"#b07a3e",3);c.globalAlpha=1;disc(px,py,7,"#d9d3d6","#0b2129")}
 ball(x,y,13);if(front&&pole)disc(px,py,7,"#d9d3d6","#0b2129");
 if(forces&&(!Q||Q.shot)){const T=th?1/P.cos(th):1,k=Math.min(40,95/T);force(x,y,0,1,k,RED,"mg");force(x,y,px-x,py-y,k*T,BLUE,"T",1)}}
/* the car on its bend, seen from above. The bend's centre is at (0,0) */
function bend(r,ask){c.fillStyle="#3f7a45";c.fillRect(0,0,cw,ch);for(let i=0;i<60;i++)box((i*97)%cw,(i*61)%ch,3,7,"#2f6536",1);
 const w=.26*r*sc,road=(col,lw,dash)=>{c.strokeStyle=col;c.lineWidth=lw;c.setLineDash(dash||[]);c.beginPath();c.moveTo(-20,Y(-r));c.lineTo(X(0),Y(-r));c.arc(X(0),Y(0),r*sc,Math.PI/2,-Math.PI/2,true);c.lineTo(-20,Y(r));c.stroke();c.setLineDash([])};
 road("#f4f6f7",w+6);road("#4a5257",w);road("#ffffffb0",2,[12,12]);
 disc(X(0),Y(0),4,"#fff");say(T("center"),X(0),Y(0)+22);
 const s=run.at(now),x=X(s.x),y=Y(s.y);if(ask){ln(X(0),Y(0),X(r*.8),Y(r*.6),DIM,1.5,[5,5]);say(r+" m",X(r*.4),Y(r*.3)-10,{c:DIM})}
 if(!run.grip&&now>run.t0){let was;for(let t=run.t0;t<=now;t+=(run.end-run.t0)/240){const q=run.at(t);if(q.on)for(const i of[-1,1]){const u=[X(q.x)-i*6*Math.sin(q.d),Y(q.y)-i*6*Math.cos(q.d)];if(was&&was[i])ln(...was[i],...u,"#15191b",3);(was=was||{})[i]=u}}}
 const show=forces&&!ask;if(show&&s.on)force(x,y,-Math.sin(s.d),-Math.cos(s.d),58,GREEN,T("grip"));
 c.save();c.translate(x,y);c.rotate(-s.d-(!run.grip&&s.on?.35:0));box(-19,-10,38,20,"#e4572e",6);box(-5,-8,14,16,"#1d3c47",3);box(-12,-7,5,14,"#1d3c47",2);for(const i of[-8,5])box(15,i,4,4,"#fff3b0",1);c.restore();
 if(show)arrow(x+22*Math.cos(s.d),y-22*Math.sin(s.d),x+66*Math.cos(s.d),y-66*Math.sin(s.d),"#fff",3)}
/* the forces on something in a vertical circle, given towards-the-centre directions on the screen. t is the pull or push for each kilogram */
function pulls(x,y,ux,uy,t,name){if(!forces)return;force(x,y,0,1,34,RED,"mg");if(Math.abs(t)>.05)force(x,y,ux*Math.sign(t),uy*Math.sign(t),Math.min(118,34*Math.abs(t)/g),BLUE,name,1)}
const live=(s,m)=>{const a=[f(Math.hypot(s.vx,s.vy),1)+" m/s",...(m?["T = "+f(s.free?0:s.T*m,1)+" N"]:[])];a.forEach((q,i)=>say(q,12,24+i*21,{al:"l",c:i?BLUE:"#fff"}))};
const PIC={
cone(){cone(V.cone.l,O.th)},
swingball(){const n=Q.n;cone(n.l,Q.shot?P.cone(n.l,Q.shot.v).th:0,n.th);if(!Q.shot){const q=.3*n.l*sc;ring(X(0),Y(0),q,DIM,2,0,Math.PI/2-P.rad(n.th),Math.PI/2);say(n.th+"°",X(0)+(q+20)*P.sin(n.th/2)+8,Y(0)+(q+16)*P.cos(n.th/2)+5,{c:DIM,al:"l"})}},
car(){bend(V.car.r)},
road(){bend(Q.n.r,!Q.shot)},
swing(){back();const v=V.swing,s=run.at(now),x=X(s.x),y=Y(s.y),px=X(0),py=Y(0);ring(px,py,v.r*sc,"#ffffff45",2,[4,7]);ln(px,Y(-v.r),px,Y(v.r),"#ffffff25",1.5,[4,7]);
 if(run.lost){const t=run.lost.t;path(run.t0,Math.min(now,t),GOLD,3);if(now>t)path(t,now,RED,3,[6,5])}else path(run.t0,now,GOLD,3);
 if(v.rod)ln(px,py,x,y,"#c9d3d6",6);else string(px,py,x,y,v.r*sc);disc(px,py,6,"#d9d3d6","#0b2129");ball(x,y,13);
 pulls(x,y,px-x,py-y,s.free?0:s.T,"T");live(s,v.m)},
slide(){dome(V.slide.r)},
dome(){dome(Q.n.r,1)},
bucket(){const n=Q.n,s=run.at(now),L=run.water.lost,yg=Y(-1.4);back("#4b9bb5","#a9d8e2");ground(yg);const px=X(0),py=Y(0),ux=(px-X(s.x))/(n.r*sc),uy=(py-Y(s.y))/(n.r*sc),wet=L&&now>L.t+.6&&Q.shot;
 ring(px,py,n.r*sc,"#ffffff70",2,[4,7]);const b=sc*.1,col="#0b2129";c.lineCap="round";
 ln(px,Y(-.02),px,Y(-.62),"#c0392b",b*2.4);for(const i of[-1,1])ln(px,Y(-.62),px+i*.16*sc,yg-3,"#26425a",b*1.5);ln(px,Y(-.05),px-.26*sc,Y(-.5),"#c0392b",b);disc(px,Y(.24),.15*sc,"#f1c9a5",col);c.fillStyle="#6b3d1e";c.beginPath();c.arc(px,Y(.27),.15*sc,Math.PI,0);c.fill();
 const x=X(s.x),y=Y(s.y),arm=Math.min(.55,n.r-.3)*sc;ln(px,py,px-ux*arm,py-uy*arm,"#c0392b",b);disc(px-ux*arm,py-uy*arm,b*.7,"#f1c9a5");c.lineCap="butt";ln(px-ux*arm,py-uy*arm,x+ux*.22*sc,y+uy*.22*sc,"#fff",2);
 turned(x,y,ux,uy,()=>{const w=.15*sc,h=.13*sc;c.strokeStyle="#fff";c.lineWidth=2;c.beginPath();c.moveTo(-w,-h);c.lineTo(0,-.24*sc);c.lineTo(w,-h);c.stroke();if(!L||now<L.t||!Q.shot){c.fillStyle="#1f7fd0";c.fillRect(-w*.9,-h*.75,w*1.8,h*.9)}c.fillStyle="#c9d3d6";c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.moveTo(-w,-h*.55);c.lineTo(w,-h*.55);c.lineTo(w*.76,h);c.lineTo(-w*.76,h);c.closePath();c.fill();c.stroke()});
 if(L&&Q.shot&&now>=L.t){const q=run.water.at(L.t+.01),t=now-L.t;for(let i=0;i<26;i++){const j=(i*37%26)/26-.5,k=(i*53%26)/26-.5,X1=q.x+j*.26+q.vx*(1+k*.3)*t,Y1=q.y+k*.2+q.vy*(1+j*.3)*t-g*t*t/2;if(Y1>-1.38)disc(X(X1),Y(Y1),3.5+i%3,"#1f7fd0","#d7f0ff")}if(wet)box(px-.45*sc,yg-3,.9*sc,6,"#1f7fd0",3)}
 if(!Q.shot){say("?",px+20,Y(n.r)-6,{s:28,al:"l"});ln(px,py,px+n.r*sc*.8,py-n.r*sc*.6,DIM,1.5,[5,5]);say(f(n.r,1)+" m",px+n.r*sc*.5,py-n.r*sc*.3+20,{c:DIM,al:"l"})}else live(s)},
loop(){const n=Q.n,r=n.r,h=Q.shot?Q.shot.v:3*r,s=run.at(now);back("#1b3550","#4c86a0");ground(Y(0)+8,"#c9d3d6","#22333a");
 const ramp=()=>{c.beginPath();for(let i=0;i<=80;i++){const x=i/80;c[i?"lineTo":"moveTo"](X(-3*r*(1-x)),Y(h*(1+Math.cos(Math.PI*x))/2))}c.lineTo(X(1.9*r)+40,Y(0))};
 c.strokeStyle="#ffffff30";c.lineWidth=3;for(let i=0;i<9;i++){const x=i/10,yy=Y(h*(1+Math.cos(Math.PI*x))/2);ln(X(-3*r*(1-x)),yy,X(-3*r*(1-x)),Y(0)+8,"#ffffff30",3)}
 ramp();c.strokeStyle="#ffc83d";c.lineWidth=5;c.setLineDash(Q.shot?[]:[9,7]);c.stroke();c.setLineDash([]);ring(X(0),Y(r),r*sc,"#ffc83d",5);disc(X(0),Y(r),3.5,DIM);
 if(run.lost&&now>run.join+run.lost.t)path(run.join+run.lost.t,now,RED,3,[6,5]);
 const x=X(s.x),y=Y(s.y);let ux=0,uy=-1;if(s.ramp){const L=Math.hypot(s.vx,s.vy)||1;ux=-s.vy/L;uy=-s.vx/L;if(uy>0){ux=-ux;uy=-uy}}else{ux=-Math.sin(s.a);uy=-Math.cos(s.a)}
 turned(x,y,ux,uy,()=>{const k=Math.max(8,Math.min(14,r*sc*.17));box(-k,-k*1.35,2*k,k,"#e4572e",3);disc(-k*.3,-k*1.55,k*.42,"#f1c9a5","#0b2129");for(const i of[-.55,.55])disc(i*k,-k*.3,k*.3,"#0b2129","#c9d3d6")});
 ln(X(0),Y(r),X(r*.8),Y(1.6*r),DIM,1.5,[5,5]);say(f(r,1)+" m",X(r*.4)+4,Y(1.3*r)+20,{c:DIM});
 if(Q.shot){live(s);dimY(X(-3*r)-10,Y(h),Y(0),f(h,2)+" m")}else{ln(X(-3*r)-8,Y(h),X(-3*r)-8,Y(0),DIM,1.5,[4,5]);say("?",X(-3*r)+16,Y(1.3*r),{s:30})}},
peg(){const n=Q.n,s=run.at(now),d=Q.shot?Q.shot.v:null,px=X(0),py=Y(0),x=X(s.x),y=Y(s.y),r=13;back();box(px-46,py-10,92,8,"#c9d3d6",3);
 ln(px,py,px,Y(-n.l),"#ffffff40",1.5,[4,7]);ring(px,py,n.l*sc,"#ffffff35",2,[4,7],Math.PI/2,Math.PI);
 if(d){const q=Y(-d);ring(px,q,(n.l-d)*sc,"#ffffff50",2,[4,7]);if(run.lost){const t=run.join+run.lost.t;path(run.t0,Math.min(now,t),GOLD,3);if(now>t)path(t,now,RED,3,[6,5])}else path(run.t0,now,GOLD,3);
  if(s.wrap){ln(px,py,px,q,"#fff",2.5);string(px,q,x,y,(n.l-d)*sc)}else ln(px,py,x,y,"#fff",2.5);disc(px,q,7,RED,"#0b2129");dimY(px-n.l*sc*1.12,py,q,f(d)+" m","r");live(s)}
 else{ln(px,py,x,y,"#fff",2.5);say(f(n.l,1)+" m",(px+x)/2,y-10,{c:DIM});disc(px,Y(-n.l*.5),7,RED+"70","#fff");say("?",px+26,Y(-n.l*.5)+8,{s:28})}
 disc(px,py,6,"#d9d3d6","#0b2129");ball(x,y,r)}};
/* sliding off the outside of a dome */
function dome(r,ice){const n=Q&&Q.n,s=run.at(now),x=X(s.x),y=Y(s.y),q=run.off,gone=q&&now>=q;back(ice?"#2b4d74":"#0f4153",ice?"#86bdd6":"#3d879b");ground(Y(0),ice?"#fff":"#c9d3d6",ice?"#bcdcea":"#22333a");
 c.fillStyle=ice?"#e2f3fb":"#8d9ba1";c.beginPath();c.arc(X(0),Y(0),r*sc,Math.PI,0);c.fill();ring(X(0),Y(0),r*sc,ice?"#fff":"#c9d3d6",3,0,Math.PI,0);
 const mark=ice&&Q.shot;if(mark){ln(0,Y(Q.shot.v),cw,Y(Q.shot.v),"#c0392b",2.5,[8,6]);say(f(Q.shot.v)+" m",10,Y(Q.shot.v)-8,{al:"l",c:RED})}
 if(!ice||Q.shot){if(q>.02&&(gone||!ice)){const a=P.rad(run.angle);ln(X(0),Y(0),X(r*Math.sin(a)),Y(r*Math.cos(a)),"#0b2129",2,[5,5]);ln(X(0),Y(0),X(0),Y(r),"#0b2129",2,[5,5]);if(!ice){ring(X(0),Y(0),Math.min(60,r*sc*.4),"#0b2129",2,0,-Math.PI/2,-Math.PI/2+a);say("θ",X(0)+(Math.min(60,r*sc*.4)-15)*Math.sin(a/2),Y(0)-(Math.min(60,r*sc*.4)-15)*Math.cos(a/2)+5,{c:DIM});say("θ = "+f(run.angle,1)+"°",12,45,{al:"l",c:DIM})}}
  if(q){path(run.t0,Math.min(now,q),GOLD,3);if(now>q)path(q,now,RED,3,[6,5])}}
 const len=Math.hypot(x-X(0),y-Y(0)),ux=(x-X(0))/len,uy=(y-Y(0))/len;
 if(ice){const tilt=gone?[Math.cos(P.rad(90-run.angle)),-Math.sin(P.rad(90-run.angle))]:[ux,uy];turned(x,y,tilt[0],tilt[1],()=>{c.fillStyle="#16242c";c.strokeStyle="#fff";c.lineWidth=1.5;c.beginPath();c.ellipse(0,-9,20,9,0,0,7);c.fill();c.stroke();c.fillStyle="#fff";c.beginPath();c.ellipse(1,-5,15,4.5,0,0,7);c.fill();disc(19,-13,7,"#16242c");disc(21,-15,1.8,"#fff");c.fillStyle="#ffb52e";c.beginPath();c.moveTo(25,-14);c.lineTo(33,-11);c.lineTo(25,-9);c.fill();c.beginPath();c.moveTo(-18,-10);c.lineTo(-28,-13);c.lineTo(-26,-5);c.fill()})}
 else{ball(x+ux*12,y+uy*12,12);if(forces&&s.y>.05*r){force(x+ux*12,y+uy*12,0,1,38,RED,"mg");if(!gone&&s.T>.2)force(x+ux*12,y+uy*12,ux,uy,38*s.T/g,BLUE,"N")}}
 if(!ice||Q.shot)live(s);else{say(n.u+" m/s",x,y-34);arrow(x+36,y-14,x+72,y-14,"#fff",3);ln(X(0),Y(0),X(-r*.8),Y(r*.6),"#0b2129",2,[5,5]);say(r+" m",X(-r*.4)-4,Y(r*.3)+22,{c:DIM});ln(X(.95*r)+16,Y(.72*r),X(.95*r)+16,Y(0),DIM,1.5,[4,5]);say("?",X(.95*r)+34,Y(.33*r),{s:30})}}

/* ---- setting up your own ---- */
const circle=w=>{const n=Math.max(1,Math.round(5*w/2/Math.PI));return{t0:0,end:n*2*Math.PI/w,at:t=>({a:.9+w*t})}};
const goes=(r,u,rod)=>u*u>=(rod?4:5)*g*r-1e-9;
function swingRun(r,u,rod){const full=goes(r,u,rod);return P.swing(r,0,rod&&full&&u*u<4*g*r+.02?u+.01:u,{rod,slack:full?.05:0})}
function setup(){const v=V[mode];
 if(mode==="cone"){O=P.cone(v.l,v.w);run=circle(v.w)}
 if(mode==="car"){run=P.bend(v.r,v.v,v.mu);O=run}
 if(mode==="swing"){run=swingRun(v.r,v.u,v.rod);O={full:goes(v.r,v.u,v.rod)}}
 if(mode==="slide")run=P.dome(v.r,v.u0);now=run.t0}
const J=x=>f(x,2);
/* the results and the working: tiles, steps and a line saying what happens */
function results(){const v=V[mode];let F=[],W=[],note="",ok="";
 if(mode==="cone"){if(!O.th)return{F:[["fth","0°"],["fT",J(v.m*g)+" N"]],W:[],note:T("nslow",J(Math.sqrt(g/v.l)))};
  F=[["fth",f(O.th,1)+"°"],["fT",J(v.m*O.T)+" N"],["fP",J(O.period)+" s"]];W=[T("c1",J(v.m*g)),T("c2",J(v.m*O.T)),T("c3",f(P.cos(O.th),3),f(O.th,1)),T("c4",J(O.r),J(O.r*v.w)),T("c5",J(O.period))]}
 if(mode==="car"){const a=v.v**2/v.r;ok=O.grip?"y":"n";note=T(O.grip?"nok":"nskid");F=[["fa",J(a)+" m/s²"],["fmu",J(Math.ceil(a/g*100-1e-9)/100)],["fmax",f(O.top,1)+" m/s"]];
  W=[T("r1"),T("r2"),T("r3",v.v,v.r,J(a)),T("r4",J(v.mu),J(v.mu*g)),T("r5",f(v.mu*v.r*g,1),f(O.top,1),f(O.top*3.6,0))]}
 if(mode==="swing"){const u2=v.u**2,bot=v.m*(u2/v.r+g),vt2=u2-4*g*v.r,top=v.m*(vt2/v.r-g),need=(v.rod?4:5)*g*v.r;W=[T("s1",J(v.m*g),J(v.m*u2/v.r),J(bot)),T(v.rod?"s6":"s5",J(need),J(u2))];F=[["fbot",J(bot)+" N"]];
  if(O.full){note=T("nfull");F.push(["fvt",J(Math.sqrt(Math.max(0,vt2)))+" m/s"],[top<-.005?"fpush":"ftop",J(Math.abs(top))+" N"]);W.push(T("s2"),T("s3",J(u2),J(4*g*v.r),J(Math.max(0,vt2))),T("s4",J(v.m*Math.max(0,vt2)/v.r),J(v.m*g),J(top)));if(top<-.005)W.push(T("s7"))}
  else{const slack=!v.rod&&u2>2*g*v.r,k=slack?(2*g*v.r-u2)/3/g/v.r:1-u2/2/g/v.r,a=P.deg(Math.acos(k));note=T(slack?"nslack":"nback");W.push(T("s2"),T(slack?"s8":"s9",f(k,3),f(a,1)));F.push([slack?"fsl":"fhi",f(a,1)+"°"]);if(slack)F.push(["fsv",J(Math.sqrt(-v.r*g*k))+" m/s"])}}
 if(mode==="slide"){const u2=v.u0**2;if(u2>=v.r*g-1e-9){note=T("noff");F=[["fang","0°"],["fht",J(v.r)+" m"],["fsp",J(v.u0)+" m/s"]];W=[T("d1"),T("d6",J(u2),J(v.r*g))]}
  else{note=v.u0?"":T("ntiny");const s=Math.sqrt(v.r*g*run.cos);F=[["fang",f(run.angle,1)+"°"],["fht",J(run.h)+" m"],["fsp",J(s)+" m/s"]];W=[T("d1"),T("d2"),T("d3"),T("d4",f(run.cos,3),f(run.angle,1)),T("d5",J(run.h),J(s))]}}
 return{F,W,note,ok}}
function panelSet(){$("#ask").innerHTML="";$("#panel").innerHTML=`<div class="cols"><div>${mode==="swing"?`<div class="row" role="group" aria-label="${T("kind")}" style="margin-bottom:10px"><b>${T("kind")}</b>${["string","rod"].map((k,i)=>`<button data-k="${i}" aria-pressed="${V.swing.rod===i}">${T(k)}</button>`).join("")}</div>`:""}${SL[mode].map(([k,a,b,s])=>`<label class="sl">${T(k)}<output id="o-${k}"></output><input type="range" data-s="${k}" min="${a}" max="${b}" step="${s}" value="${V[mode][k]}"></label>`).join("")}
<div class="row" style="margin:8px 0 12px"><button class="gold" data-a="go">${T("go")}</button></div><label class="sl">${T("time")}<input type="range" id="tm" min="0" max="1000" value="0"></label>
<label class="tick"><input type="checkbox" id="forces"${forces?" checked":""}>${T("forces")}</label></div>
<div><p class="msg" id="note" role="status" hidden></p><div class="facts" id="facts"></div><div id="wk"></div></div></div>`;refresh()}
function refresh(){stop();setup();const r=results();for(const[k,,,,u]of SL[mode])$("#o-"+k).textContent=f(V[mode][k],2)+u;
 $("#note").hidden=!r.note;$("#note").innerHTML=M(r.note);$("#note").className="msg "+(r.ok||"");$("#facts").innerHTML=r.F.map(([k,v])=>`<div><span>${T(k)}</span><b>${v}</b></div>`).join("");
 $("#wk").innerHTML=r.W.length?`<h2>${T("work")}</h2><ul class="work">${r.W.map(x=>`<li>${M(x)}</li>`).join("")}</ul>`:"";$("#tm").value=0;size()}

/* ---- challenges ---- */
const SHOW={
road:n=>({r:n.r,mu:n.mu,v2:f(n.mu*n.r*g),ans:f(n.ans,1),km:f(n.ans*3.6,0)}),
swingball:n=>({l:f(n.l,1),th:n.th,w2:f(n.ans**2,3),ans:f(n.ans)}),
bucket:n=>({r:f(n.r,1),v2:f(n.r*g),ans:f(n.ans,1)}),
loop:n=>({r:f(n.r,1),ans:f(n.ans),top:f(4*n.r,1)}),
peg:n=>({l:f(n.l,1),r:f(.4*n.l),ans:f(n.ans)}),
dome:n=>({r:n.r,u:n.u,u2:n.u**2,two:f(2*g*n.r,1),sum:f(n.u**2+2*g*n.r,1),ans:f(n.ans)})};
/* the movement for the answer v. With no answer yet, the picture waits at the start */
function chalRun(v){const n=Q.n,id=Q.id,yes=v===n.ans;
 if(id==="road")run=P.bend(n.r,v||10,v?n.mu:9);
 if(id==="swingball")run=v&&P.cone(n.l,v).th?circle(v):{t0:0,end:1.5,at:()=>({a:0})};
 if(id==="bucket"){const u=Math.sqrt((v||n.ans)**2+4*g*n.r);run=P.swing(n.r,0,u,{rod:1});run.water=P.swing(n.r,0,u,{slack:yes||!v?.05:0})}
 if(id==="loop"){run=P.coaster(v||3*n.r,n.r,yes?.05:0);const top=(v||3*n.r)*.98;while(run.at(run.t0).y>top)run.t0+=.005}
 if(id==="peg")run=v?P.peg(n.l,v,yes?.05:0):{t0:0,end:1,at:()=>({x:-n.l,y:0})};
 if(id==="dome")run=P.dome(n.r,n.u);
 now=run.t0}
const setQ=id=>{Q={id,n:P.C[id].make(),tries:0,hints:0,won:false,shot:null}};
function panelChal(){const d=D.chal[Q.id],o=SHOW[Q.id](Q.n),u=P.C[Q.id].unit;$("#ask").innerHTML=`<h2>${d.name[ga]}</h2><p class="q">${M(fill(d.q,o))}</p><p>${T(d.dp)}</p>`;
$("#panel").innerHTML=`<form class="ans"><label>${T("your")}<span><input type="text" inputmode="decimal" autocomplete="off" id="v">${u}</span></label><button class="gold">${T("try")}</button><button type="button" data-a="hint">${T("hint")}</button><button type="button" data-a="fresh">${T("fresh")}</button></form><p class="msg" id="msg" role="status"></p><div id="steps"></div><p class="note" id="score"></p>`;stepsUp();scoreUp();chalRun(null);size()}
function stepsUp(){const d=D.chal[Q.id],o=SHOW[Q.id](Q.n);$("#steps").innerHTML=Q.hints?`<h3>${T("steps")}</h3><ol class="steps">${d.steps.slice(0,Q.hints).map(s=>`<li>${M(fill(s,o))}</li>`).join("")}</ol>`:"";$("[data-a=hint]").disabled=Q.hints>=d.steps.length}
const scoreUp=()=>{$("#score").textContent=T("score",IDS.filter(i=>kept.done[i]).length,IDS.filter(i=>kept.star[i]).length)};
const tell=(s,k="")=>{const m=$("#msg");m.className="msg "+k;m.textContent=s};
function attempt(){if(moving)return;const raw=$("#v").value.trim().replace(",",".").replace(/[°\sa-z/]+$/i,"").replace("−","-");if(!/^-?(\d+\.?\d*|\.\d+)$/.test(raw))return tell(T("type"),"n");
 const d=D.chal[Q.id],[r,x]=P.C[Q.id].judge(Q.n,Number(raw));if(r==="silly")return tell(fill(d.silly,SHOW[Q.id](Q.n)),"n");
 const v=r==="yes"?Q.n.ans:Number(raw);Q.shot={v};tell("");chalRun(v);size();cv.scrollIntoView({block:"nearest",behavior:still?"auto":"smooth"});$("[data-a=hint]").disabled=$("[data-a=fresh]").disabled=true;
 play(()=>{$("[data-a=fresh]").disabled=false;const star=r==="yes"&&!Q.tries&&!Q.hints&&!Q.won;
  if(r==="yes"){Q.won=true;Q.hints=d.steps.length;kept.done[Q.id]=1;if(star)kept.star[Q.id]=1;keep();tell(d.yes[ga]+(star?" ⭐ "+T("star"):""),"y");navUp();scoreUp();party()}
  else{Q.tries++;tell(fill(d[r],[f(x,Q.id==="loop"?2:1)]),"n")}stepsUp();draw()})}

/* ---- moving ---- */
const stop=()=>{cancelAnimationFrame(frame);moving=false};
/* plays the movement at its real speed where it can, but never in less than 2.8 seconds or more than 7 */
function play(done){stop();if(still){now=run.end;done();return}const L=run.end-run.t0,t0=performance.now(),len=Math.min(7000,Math.max(2800,L*1000));moving=true;
 const go=n=>{const k=Math.max(0,(n-t0)/len);if(k>=1){now=run.end;moving=false;slide();done();return}now=run.t0+L*k;slide();draw();frame=requestAnimationFrame(go)};frame=requestAnimationFrame(go)}
const slide=()=>{const s=$("#tm");if(s)s.value=1000*(now-run.t0)/(run.end-run.t0)};
function party(){if(still)return;const col=["#ffc83d","#7fe3a4","#ff8a75","#a8dcff","#fff"];bits=Array.from({length:60},(_,i)=>({x:cw/2+(Math.random()-.5)*cw*.5,y:ch*.45,vx:(Math.random()-.5)*7,vy:-3-Math.random()*6,c:col[i%5]}));const go=()=>{if(!bits.length)return;for(const b of bits){b.x+=b.vx;b.y+=b.vy;b.vy+=.25}bits=bits.filter(b=>b.y<ch);draw();requestAnimationFrame(go)};go()}
function navUp(){const b=(i,n,m)=>`<button data-m="${i}" aria-pressed="${i===mode}">${n}${m}</button>`,set=(k,l)=>`<div><h3>${T(k)}</h3><div class="row" role="group" aria-label="${T(k)}">${l.map(i=>b(i,T(i),"")).join("")}</div></div>`;
 $(".nav").innerHTML=`<div class="two">${set("hor",HOR)}${set("ver",VER)}</div><h3>${T("chals")}</h3><div class="row" role="group" aria-label="${T("chals")}">${IDS.map(i=>b(i,D.chal[i].name[ga],kept.star[i]?` <span role="img" aria-label="${T("starA")}">⭐</span>`:kept.done[i]?` <span role="img" aria-label="${T("doneA")}">✓</span>`:"")).join("")}</div>`}
function open(id){stop();bits=[];mode=IDS.includes(id)||SETS.includes(id)?id:"cone";navUp();if(IDS.includes(mode)){setQ(mode);panelChal()}else{Q=null;panelSet()}}
main.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.m){if(location.hash.slice(1)===d.m)open(d.m);else location.hash=d.m;const n=$(`[data-m="${d.m}"]`);if(n)n.focus({preventScroll:true})}
 else if(d.k){V.swing.rod=Number(d.k);panelSet();$(`[data-k="${d.k}"]`).focus({preventScroll:true})}
 else if(d.a==="go"){now=run.t0;cv.scrollIntoView({block:"nearest",behavior:still?"auto":"smooth"});play(draw)}
 else if(d.a==="hint"){Q.hints++;stepsUp()}
 else if(d.a==="fresh"){setQ(Q.id);panelChal();$("#v").focus({preventScroll:true})}});
main.addEventListener("input",e=>{const d=e.target.dataset;if(d.s){V[mode][d.s]=Number(e.target.value);refresh()}else if(e.target.id==="tm"){stop();now=run.t0+(run.end-run.t0)*e.target.value/1000;draw()}});
main.addEventListener("change",e=>{if(e.target.id==="forces"){forces=e.target.checked;draw()}});
main.addEventListener("submit",e=>{e.preventDefault();attempt()});
addEventListener("hashchange",()=>open(location.hash.slice(1)));
let was=0;new ResizeObserver(()=>{if(main.clientWidth!==was){was=main.clientWidth;size()}}).observe(main);
open(location.hash.slice(1));document.fonts&&document.fonts.ready.then(draw)})();

/* The collisions lab's screen: the pictures, the sliders and the challenges. engine.js does the sums, data.js has the words. */
(()=>{"use strict";
const P=window.COLL,D=window.COLL_DATA,ga=/[?&]ga\b/.test(location.search)?1:0,main=document.getElementById("app-coll"),$=(s,b=main)=>b.querySelector(s);
const fill=(p,a)=>p[ga].replace(/\{(\w+)\}/g,(_,i)=>a[i]),T=(k,...a)=>fill(D.t[k],a);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])),M=s=>YMATH(esc(s));
const f=(x,d=2)=>{const v=Number(x.toFixed(d));return(v<0?"−":"")+Math.abs(v)};
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(ga){document.documentElement.lang="ga";document.title=T("title")+" - Yerra";const s=(i,t,h,l)=>{const a=document.getElementById(i);a.textContent=t;a.href=h;if(l)a.lang=l};s("n0","Baile Yerra","../");s("n1","Matamaitic Fheidhmeach","../matamaitic-fheidhmeach/#collisions");s("n2","English","?en","en")}
document.getElementById("n2").addEventListener("click",e=>{e.currentTarget.hash=location.hash});
/* what's kept on this device: which challenges are done, and which earned a star */
const KEY="yerra-collisions";let kept={done:{},star:{}};try{const k=JSON.parse(localStorage.getItem(KEY));if(k&&k.done&&k.star)kept=k}catch{}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(kept))}catch{}};
const SETS=["direct","oblique","wall","drop"],IDS=Object.keys(D.chal);
let mode="direct",Q=null,run=null,now=0,frame=0,moving=false,bits=[];
/* the sliders of each set-up: [name, lowest, highest, step, unit] and where they start */
const SL={direct:[["m1",1,8,1," kg"],["u1",0,10,1," m/s"],["m2",1,8,1," kg"],["u2",-10,10,1," m/s"],["e",0,1,.05,""]],
oblique:[["m1",1,8,1," kg"],["su",1,10,1," m/s"],["th",0,80,5,"°"],["m2",1,8,1," kg"],["sw",0,10,1," m/s"],["ph",0,180,5,"°"],["e",0,1,.05,""]],
wall:[["ws",1,10,1," m/s"],["wa",10,90,5,"°"],["e",0,1,.05,""]],drop:[["h",1,10,.5," m"],["e",0,.95,.05,""]]};
const V={direct:{m1:2,u1:6,m2:3,u2:-2,e:.5},oblique:{m1:2,su:6,th:35,m2:2,sw:0,ph:90,e:.8},wall:{ws:8,wa:50,e:.6},drop:{h:5,e:.8}};let parts=true;
const R=.5;

main.innerHTML=`<h1>${T("title")}</h1><p class="lead">${T("lead")}</p><div class="nav"></div><div id="ask"></div><canvas id="stage" role="img" aria-label="${T("stage")}"></canvas><div id="panel"></div>
<section class="more"><h2>${T("ideas")}</h2>${D.ask.map(([q,a])=>`<details><summary>${q[ga]}</summary><p>${a[ga]}</p></details>`).join("")}<p class="about">${T("about")}</p></section>`;
const cv=$("#stage"),c=cv.getContext("2d");let cw=0,ch=0,sc=1,ox=0,oy=0;
const X=x=>ox+x*sc,Y=y=>oy-y*sc;

/* ---- drawing tools ---- */
const COL=["#ffc83d","#8fd6ff","#ff9f8f"],DIM="#ffe29a";
const ln=(x1,y1,x2,y2,col,w,dash)=>{c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash||[]);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.setLineDash([])};
const disc=(x,y,r,col,edge)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=1.5;c.stroke()}};
const box=(x,y,w,h,col,r=0)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
/* words on the picture get a dark edge, so they stay readable over anything */
function say(s,x,y,o={}){c.font=`600 ${o.s||14}px Lexend,system-ui,sans-serif`;const w=c.measureText(s).width;let l=o.al==="l"?x:o.al==="r"?x-w:x-w/2;l=Math.max(5,Math.min(cw-w-5,l));c.textAlign="left";c.lineJoin="round";c.strokeStyle="#0b2129";c.lineWidth=4;c.strokeText(s,l,y);c.fillStyle=o.c||"#fff";c.fillText(s,l,y)}
function arrow(x1,y1,x2,y2,col,w=3){const L=Math.hypot(x2-x1,y2-y1);if(L<4)return;const a=Math.atan2(y2-y1,x2-x1),h=Math.min(10,L*.6);ln(x1,y1,x2-h*.6*Math.cos(a),y2-h*.6*Math.sin(a),col,w);c.fillStyle=col;c.beginPath();c.moveTo(x2,y2);for(const o of[.45,-.45])c.lineTo(x2-h*Math.cos(a+o),y2-h*Math.sin(a+o));c.fill()}
function dimX(a,b,y,s){ln(a,y,b,y,DIM,1.5);for(const x of[a,b])ln(x,y-5,x,y+5,DIM,1.5);say(s,(a+b)/2,y+20,{c:DIM})}
function dimY(x,a,b,s,al="l"){ln(x,a,x,b,DIM,1.5);for(const y of[a,b])ln(x-5,y,x+5,y,DIM,1.5);say(s,al==="l"?x+8:x-8,(a+b)/2+5,{c:DIM,al})}
function ball(x,y,r,i,s){disc(x,y,r,COL[i],"#0b2129");c.fillStyle="#ffffff8c";c.beginPath();c.arc(x-r*.35,y-r*.4,r*.22,0,7);c.fill();if(s){c.font=`700 ${Math.max(13,Math.min(20,r))}px Lexend,system-ui,sans-serif`;c.textAlign="center";c.fillStyle="#0b2129";c.fillText(s,x,y+Math.max(13,Math.min(20,r))*.36);c.textAlign="left"}}
function flash(x,y){const d=run.hits.length?Math.min(...run.hits.map(h=>now>=h?now-h:9e9)):9e9,k=d/(run.end-run.t0);if(k<.05){c.globalAlpha=1-k/.05;for(let i=0;i<10;i++){const a=i*.628,r=12+260*k;ln(x+r*Math.cos(a),y+r*Math.sin(a),x+(r+10)*Math.cos(a),y+(r+10)*Math.sin(a),"#fff",3)}c.globalAlpha=1}}
const back=(a="#0f4153",b="#3d879b")=>{const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,cw,ch)};

/* ---- pictures ---- */
/* how tall the picture is, and where its zero and its scale go */
function lay(){const id=mode,big=Math.max(300,Math.min(450,innerHeight*.5));let w,h;
 if(["direct","stop"].includes(id)){ch=cw<600?210:250;sc=cw/12.4;ox=cw/2;oy=ch*.62}
 else if(id==="wagons"){ch=cw<600?210:250;sc=cw/17;ox=cw/2;oy=ch*.62}
 else if(id==="row"){ch=cw<600?210:250;sc=cw/13.2;ox=4.7*sc;oy=ch*.62}
 else if(id==="oblique"||id==="net"){w=10;h=8;ch=Math.min(big,cw*.86);sc=Math.min(cw/w,ch/h);ox=cw/2;oy=ch/2+(id==="net"||V.oblique.sw===0?sc*.4:0)}
 else if(id==="wall"){ch=Math.min(big,cw*.72);sc=Math.min(cw/9.4,(ch-60)/5);ox=cw/2;oy=ch-40}
 else if(id==="golf"){const n=Q.n;ch=Math.min(big,cw*.8);sc=Math.min((cw-90)/(n.D+.8),(ch-66)/2.5);ox=(cw-n.D*sc)/2;oy=ch-52}
 else{ch=Math.min(big,cw*.8);oy=ch-46;ox=54;sc=(ch-46-34)/top()}}
const top=()=>mode==="drop"?V.drop.h*1.05:Math.max(Q.n.h*3,Q.shot?Q.shot.v*1.05:0);
function size(){cw=main.clientWidth-parseFloat(getComputedStyle(main).paddingLeft)*2;lay();ch=Math.round(ch);const r=Math.min(3,devicePixelRatio||1);cv.width=cw*r;cv.height=ch*r;cv.style.height=ch+"px";c.setTransform(r,0,0,r,0,0);draw()}
/* balls on a straight track, each with its velocity above it on its own row, so the labels never collide */
function track(m,unit,wag){const g=Y(0)+(wag?.75*sc:R*sc);back();box(0,g,cw,ch-g,"#22333a");box(0,g,cw,4,"#c9d3d6");if(wag)for(let x=6;x<cw;x+=26)box(x,g+4,14,6,"#7a4a22");
 const s=run.at(now),k=sc*(cw<600?.32:.2),vm=Math.max(...[run.t0,...run.hits,run.end].flatMap(t=>run.at(t).map(b=>Math.abs(b.vx)))),kk=Math.min(k,2.4*sc/Math.max(vm,1));
 s.forEach((b,i)=>{const x=X(b.x),y=Y(0);if(wag){const h=.62*sc;box(x-1.15*sc,y-h,2.3*sc,h*1.75,COL[i],4);for(let j=-2;j<=2;j++)ln(x+j*.42*sc,y-h+4,x+j*.42*sc,y+h*.6,"#0b212955",2);for(const w of[-.7,.7])disc(x+w*sc,g-.2*sc,Math.max(5,.24*sc),"#1d2326","#c9d3d6");box(x+(i?-1.32:1.12)*sc,y+.1*sc,.2*sc,5,"#c9d3d6")}
  else ball(x,y,R*sc,i,"ABC"[i]);
  const yy=y-(wag?1:R)*sc-(m.length>2?14+(2-i)*27:i?16:44);
  if(!i&&Q&&!Q.shot&&mode!=="stop")say("u = ?",x,yy+5,{c:COL[0]});else{if(Math.abs(b.vx)>.004)arrow(x,yy,x+b.vx*kk,yy,COL[i],4);else disc(x,yy,3.5,COL[i]);
  const out=b.vx<-.004?-1:1;say(f(b.vx,2)+" m/s",x-out*7,yy+5,{al:out>0?"r":"l",c:COL[i]})}
  say(m[i]+unit,x,g+(cw<600&&m.length>2&&i%2?41:26),{c:COL[i]})});
 const h=run.hits.filter(t=>t<=now);if(h.length){const t=h[h.length-1],q=run.at(t+1e-9),i=h.length===2&&m.length>2?1:0;flash(X((q[i].x+q[i+1].x)/2),Y(0))}}
/* the plain picture before a challenge is tried */
function table(){back("#123f3a","#2d7a6b");c.strokeStyle="#ffffff30";c.lineWidth=2;c.strokeRect(10,10,cw-20,ch-20);ln(0,Y(0),cw,Y(0),"#ffffff80",1.5,[7,7]);say(T("line"),18,Y(0)-9,{al:"l",s:13,c:"#d8efe9"})}
const trail=(i,a,b,col,w,dash)=>{const p=run.at(a)[i],q=run.at(b)[i];ln(X(p.x),Y(p.y),X(q.x),Y(q.y),col,w,dash)};
/* the velocity and its i and j parts, drawn from the edge of the ball so its letter stays clear */
function vel(b,r,k){const x=X(b.x),y=Y(b.y),v=Math.hypot(b.vx,b.vy);if(v<.004)return;const from=(dx,dy,col,w)=>{const L=Math.hypot(dx,dy);if(L<.004)return;const a=r*dx/L,z=r*dy/L;arrow(x+a,y-z,x+a+dx*k,y-z-dy*k,col,w)};if(parts){from(b.vx,0,"#7fe3a4",3);from(0,b.vy,"#ffb0d0",3)}from(b.vx,b.vy,"#fff",4)}
function plane2(){const s=run.at(now),far=run.end,k=sc*.2;
 s.forEach((b,i)=>{trail(i,run.t0,-1e-6,COL[i]+"66",2,[3,6]);trail(i,1e-6,far,COL[i]+"66",2,[3,6]);trail(i,run.t0,Math.min(now,-1e-6),COL[i],3);if(now>0)trail(i,1e-6,now,COL[i],3)});
 s.forEach((b,i)=>{const x=X(b.x),y=Y(b.y);ball(x,y,R*sc,i,"AB"[i])});
 s.forEach(b=>vel(b,R*sc,k));if(run.hits.length&&now>=0)flash(X(0),Y(0))}
function draw(){if(!cw||!run&&SETS.includes(mode))return;c.clearRect(0,0,cw,ch);PIC[mode]();for(const b of bits)box(b.x,b.y,6,6,b.c,1)}
/* a still picture made from starting places */
function idle(x){run={t0:0,end:1,hits:[],at:()=>x.map(p=>({x:p,y:0,vx:0,vy:0}))}}
const PIC={
direct(){track([V.direct.m1,V.direct.m2]," kg")},
stop(){const n=Q.n;track([n.m,n.k]," kg")},
wagons(){const n=Q.n;track([n.m,n.k]," t",1);const x=cw-34;box(x-3,28,6,Y(0)+.75*sc-28,"#c9d3d6");box(x-28,14,56,42,"#f4f6f7",8);c.strokeStyle="#c0392b";c.lineWidth=3;c.strokeRect(x-26,16,52,38);c.fillStyle="#16272e";c.textAlign="center";c.font="700 17px Lexend,system-ui,sans-serif";c.fillText(f(n.v,1),x,35);c.font="600 12px Lexend,system-ui,sans-serif";c.fillText("m/s",x,49);c.textAlign="left"},
row(){const n=Q.n;track([n.a,n.b,n.c]," kg")},
oblique(){table();plane2()},
net(){table();const n=Q.n,s=Q.shot,A=[-R,0],L=3.75;if(s){const a=P.rad(s.v),x=X(A[0]+L*Math.cos(a)),y=Y(L*Math.sin(a));ln(X(A[0]),Y(0),x,y,"#ffffff70",1.5,[2,6]);c.save();c.translate(x,y);c.rotate(-a);c.strokeStyle="#fff";c.lineWidth=5;c.beginPath();c.moveTo(-6,-.62*sc);c.lineTo(R*sc+8,-.62*sc);c.lineTo(R*sc+8,.62*sc);c.lineTo(-6,.62*sc);c.stroke();for(let i=-2;i<=2;i++)ln(-4,i*.25*sc,R*sc+8,i*.25*sc,"#ffffff66",1);c.restore()}
 if(s)plane2();else{const th=P.rad(n.th),d=2.9,x=A[0]-d*Math.cos(th),y=-d*Math.sin(th);ln(X(x),Y(y),X(A[0]),Y(0),COL[0]+"88",2,[3,6]);c.strokeStyle=DIM;c.lineWidth=2;c.beginPath();c.arc(X(A[0]),Y(0),1.5*sc,Math.PI-th,Math.PI);c.stroke();say(n.th+"°",X(A[0]-1.9*Math.cos(th/2)),Y(-1.9*Math.sin(th/2))+5,{c:DIM});
  c.setLineDash([4,5]);disc(X(A[0]),Y(0),R*sc,"#ffc83d22",COL[0]);c.setLineDash([]);ball(X(R),Y(0),R*sc,1,"B");ball(X(x),Y(y),R*sc,0,"A");arrow(X(x),Y(y),X(x+1.3*Math.cos(th)),Y(y+1.3*Math.sin(th)),"#fff",4);say(n.u+" m/s, "+n.m+" kg",X(x),Y(y)+R*sc+20,{c:COL[0]});say(n.k+" kg",X(R),Y(0)+R*sc+20,{c:COL[1]});say("?",X(A[0]+3*Math.cos(1)),Y(3*Math.sin(1)),{s:30})}},
wall(){back("#123f3a","#2d7a6b");const w=Y(0);box(0,w,cw,ch-w,"#9a6535");box(0,w,cw,5,"#d29a63");const r=.32,s=run.at(now)[0],k=sc*.2,v=V.wall,a=after();
 ln(X(0),Y(r),X(0),Y(3.6),"#ffffff50",1.5,[6,6]);trail(0,run.t0,-1e-6,COL[0]+"66",2,[3,6]);trail(0,1e-6,run.end,COL[0]+"66",2,[3,6]);trail(0,run.t0,Math.min(now,-1e-6),COL[0],3);if(now>0)trail(0,1e-6,now,COL[0],3);
 if(v.wa<88){say(v.wa+"°",X(-1.5),Y(r)+2,{c:DIM});if(v.e>.02)say(f(a.ang,1)+"°",X(1.5),Y(r)+2,{c:DIM});c.strokeStyle=DIM;c.lineWidth=2;c.beginPath();c.arc(X(0),Y(r),sc,Math.PI,Math.PI+P.rad(v.wa));c.stroke();c.beginPath();c.arc(X(0),Y(r),sc,-P.rad(a.ang),0);c.stroke()}
 const x=X(s.x),y=Y(s.y);ball(x,y,r*sc,0);vel(s,r*sc,k);if(now>=0)flash(X(0),Y(.05))},
drop(){bounce(V.drop.h,true)},
shelf(){const n=Q.n,s=Q.shot;bounce(s?s.v:0,false);const y=Y(n.h),x=cw*.5;box(x,y,cw*.42,7,"#b07a3e",2);for(const k of[.06,.36])ln(x+cw*k,y+7,x+cw*k+12,y+22,"#7a4a22",4);box(x+cw*.3,y-26,20,26,"#ff9f8f",3);dimY(x+cw*.2,y+8,Y(0),f(n.h,1)+" m");
 if(!s){say("?",ox+46,46,{s:30});ball(ox+18,40,12,0);ln(ox+18,56,ox+18,Y(0),DIM,1.5,[4,5])}}};
/* height against time, with the ball at the moment now */
function bounce(h,axes){back();box(0,Y(0),cw,ch-Y(0),"#22333a");box(0,Y(0),cw,4,"#c9d3d6");const t1=top(),st=t1>12?5:t1>6?2:t1>2.5?1:.5;for(let y=st;y<t1;y+=st){if(Y(y)<24)break;ln(ox,Y(y),cw,Y(y),"#ffffff24",1);say(f(y,1)+" m",ox-4,Y(y)+5,{al:"r",s:13})}
 if(!h||!run)return;const span=run.full||run.end,tx=t=>ox+18+(axes?(cw-ox-46):(cw*.55-ox))*t/span,r=12,yy=y=>Y(y)-r;
 if(axes){const u=span>12?5:span>5?2:span>2?1:.5;for(let t=0;t<=span;t+=u){ln(tx(t),Y(0),tx(t),Y(0)+7,"#fff",2);say(f(t,1),tx(t),Y(0)+25,{s:13})}say(T("gt"),cw-8,Y(0)+42,{al:"r",s:12})}
 const go=(b,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();const N=260;for(let i=0;i<=N;i++){const t=b*i/N;c[i?"lineTo":"moveTo"](tx(t),yy(run.at(t)[0].y))}c.stroke()};
 if(axes)go(run.end,COL[0]+"66",2);if(now>0)go(now,COL[0],3);
 if(axes)run.tops.forEach((q,i)=>{if(q.t<=run.end&&(!i||q.h*sc>16)&&i<4)say(f(q.h)+" m",tx(q.t)+(i?0:20),yy(q.h)-(i?17:-5),{al:i?"":"l",c:DIM})});
 const s=run.at(now)[0];ball(tx(now),yy(s.y),r,0)}

/* ---- setting up your own ---- */
const after=()=>{const v=V.wall,x=v.ws*P.cos(v.wa),y=v.ws*P.sin(v.wa),z=v.e*y;return{x,y,z,s:Math.hypot(x,z),ang:x<1e-6?(z?90:0):P.deg(Math.atan(z/x))}};
function setup(){const v=V[mode];let o={};
 if(mode==="direct"){const touch=v.u1>v.u2,[p,q]=touch?P.hit(v.m1,v.m2,v.u1,v.u2,v.e):[v.u1,v.u2],T0=4.6/Math.max(1,Math.abs(v.u1),Math.abs(v.u2)),T1=4.6/Math.max(1,Math.abs(p),Math.abs(q));
  run=touch?P.line([v.m1,v.m2],[-R-v.u1*T0,R-v.u2*T0],[v.u1,v.u2],[R,R],[v.e],-T0,T1):P.plane([[-1.4,v.u1],[1.4,v.u2]].map(([x,u])=>({x,y:0,b:[u,0],a:[u,0],hit:false})),0,3.6/Math.max(1,Math.abs(v.u1),Math.abs(v.u2)));o={touch,p,q}}
 if(mode==="oblique"){const a=[v.su*P.cos(v.th),v.su*P.sin(v.th)],b=[v.sw*P.cos(v.ph),v.sw*P.sin(v.ph)],touch=a[0]-b[0]>1e-6,[p,q]=touch?P.hit(v.m1,v.m2,a[0],b[0],v.e):[a[0],b[0]],A=[p,a[1]],B=[q,b[1]],far=l=>3.3/Math.max(1,...l.map(z=>Math.hypot(...z)));
  run=P.plane([{x:-R,y:0,b:a,a:A,hit:touch},{x:R,y:0,b,a:B}],touch?-far([a,b]):0,far([A,B]));o={touch,a,b,A,B,p,q}}
 if(mode==="wall"){const a=after(),L=4,r=.32;run=P.plane([{x:0,y:r,b:[a.x,-a.y],a:[a.x,a.z]}],-Math.min(L/v.ws,a.x?4.2/a.x:9),Math.min(L/Math.max(a.s,.6),a.x?4.2/a.x:9));o=a}
 if(mode==="drop"){run=P.drop(v.h,v.e,v.e>.88?6:5)}
 now=run.t0;return o}
const J=x=>f(x,2);
/* tidies signs and zeros in the working: 3i + −2j, 4 − (2), 0i + 0j */
const neat=s=>s.replace(/\+ −/g,"− ").replace(/− \((\d[\d.]*)\)/g,"− $1").replace(/\b0i \+ 0j/g,"0").replace(/ \+ 0j/g,"").replace(/\b0i \+ /g,"").replace(/\b0i − /g,"−");
/* the results, the working and the energy bars */
function results(o){const v=V[mode];let F=[],W=[],K=null,note="";
 if(mode==="direct"){const E0=(v.m1*v.u1**2+v.m2*v.u2**2)/2,E1=(v.m1*o.p**2+v.m2*o.q**2)/2;if(!o.touch)return{F:[],W:[],K:null,note:T("never")};
  F=[["va",J(o.p)+" m/s"],["vb",J(o.q)+" m/s"],["lost",J(E0-E1)+" J"]];K=[E0,E1," J"];
  W=[T("d0"),T("d1",v.m1,f(v.u1),v.m2,f(v.u2),f(v.m1*v.u1+v.m2*v.u2)),T("d2",v.e,f(v.u1),f(v.u2),f(-v.e*(v.u1-v.u2))),T("d3",J(o.p),J(o.q)),T("d4",v.m2,J(o.q),f(v.u2),J(v.m2*(o.q-v.u2))),T("d5",J(E0),J(E1),J(E0-E1))]}
 if(mode==="oblique"){if(!o.touch)return{F:[],W:[],K:null,note:T("never")};const n2=z=>z[0]**2+z[1]**2,E0=(v.m1*n2(o.a)+v.m2*n2(o.b))/2,E1=(v.m1*n2(o.A)+v.m2*n2(o.B))/2;
  F=[["sa",J(Math.hypot(...o.A))+" m/s"],["sb",J(Math.hypot(...o.B))+" m/s"],["lost",J(E0-E1)+" J"]];K=[E0,E1," J"];
  W=[T("o0",J(o.a[0]),J(o.a[1]),J(o.b[0]),J(o.b[1])),T("o1",J(o.a[1]),J(o.b[1])),T("o2",v.m1,v.m2,J(v.m1*o.a[0]+v.m2*o.b[0])),T("o3",v.e,J(o.a[0]),J(o.b[0]),J(-v.e*(o.a[0]-o.b[0]))),T("d3",J(o.p),J(o.q)),T("o4",J(o.A[0]),J(o.A[1]),J(o.B[0]),J(o.B[1])),T("d5",J(E0),J(E1),J(E0-E1))]}
 if(mode==="wall"){F=[["spa",J(o.s)+" m/s"],["ana",f(o.ang,1)+"°"],["lost",f(100-100*o.s**2/v.ws**2,0)+"%"]];K=[100,100*o.s**2/v.ws**2,"%"];
  W=[T("w1",v.ws,v.wa,J(o.x)),T("w2",v.ws,v.wa,J(o.y),v.e,J(o.z)),T("w3",J(o.x),J(o.z),J(o.s))];if(v.wa<90&&v.e)W.push(T("w4",J(o.z),J(o.x),f(o.ang,1)))}
 if(mode==="drop"){const s=Math.sqrt(19.6*v.h),h=v.e**2*v.h;F=[["vf",J(s)+" m/s"],["h1",J(h)+" m"],["h2",J(v.e**4*v.h)+" m"]];K=[100,100*v.e**2,"%"];W=[T("b1",v.h,J(s)),T("b2",v.e,J(s),J(v.e*s)),T("b3",J(v.e*s),J(h)),T("b4",f(v.e**2,4))]}
 return{F,W,K,note}}
function panelSet(){const one=mode==="wall"||mode==="drop";$("#ask").innerHTML="";$("#panel").innerHTML=`<div class="cols"><div>${SL[mode].map(([k,a,b,s])=>`<label class="sl">${T(k)}<output id="o-${k}"></output><input type="range" data-s="${k}" min="${a}" max="${b}" step="${s}" value="${V[mode][k]}"></label>`).join("")}
<div class="row" style="margin:8px 0 12px"><button class="gold" data-a="go">${T(one?"go1":"go")}</button></div><label class="sl">${T("time")}<input type="range" id="tm" min="0" max="1000" value="0"></label>
${mode==="oblique"||mode==="wall"?`<label class="tick"><input type="checkbox" id="parts"${parts?" checked":""}>${T("comps")}</label>`:""}</div>
<div><p class="msg" id="note" role="status" hidden></p><div class="facts" id="facts"></div><div id="ke" class="ke"></div><div id="wk"></div></div></div>`;refresh()}
function refresh(){stop();const r=results(setup());for(const[k,,,s,u]of SL[mode])$("#o-"+k).textContent=f(V[mode][k],2)+u;
 $("#note").hidden=!r.note;$("#note").textContent=r.note;$("#facts").innerHTML=r.F.map(([k,v])=>`<div><span>${T(k)}</span><b>${v}</b></div>`).join("");
 $("#ke").innerHTML=r.K?`<h3>${T("ke")}</h3>`+[["before",r.K[0]],["after",r.K[1]]].map(([k,v])=>`<div><span>${T(k)}</span><i style="width:${r.K[0]?Math.max(.5,100*v/r.K[0]):0}%"></i><span>${f(v,r.K[2]==="%"?0:1)}${r.K[2]}</span></div>`).join(""):"";
 $("#wk").innerHTML=r.W.length?`<h2>${T("work")}</h2><ul class="work">${r.W.map(x=>`<li>${M(neat(x))}</li>`).join("")}</ul>`:"";$("#tm").value=0;size()}

/* ---- challenges ---- */
const SHOW={
wagons:n=>({m:n.m,k:n.k,v:f(n.v,1),tot:n.m+n.k,r:f((n.m+n.k)*n.v,1),ans:f(n.ans,1)}),
stop:n=>({m:n.m,k:n.k,u:n.u,mu:n.m*n.u,q:f(n.m*n.u/n.k,3),ans:f(n.ans)}),
shelf:n=>({h:f(n.h,1),e:n.e,e2:f(n.e**2,4),ans:f(n.ans)}),
row:n=>({a:n.a,b:n.b,c:n.c,e:n.e,v:n.v,k1:f(n.k1,3),k2:f(n.k2,3),ans:f(n.ans,1)}),
golf:n=>({a:f(n.a,1),b:f(n.b,1),D:f(n.D,1),e:n.e,be:f(n.b/n.e,3),ans:f(n.ans)}),
net:n=>({m:n.m,k:n.k,u:n.u,th:n.th,e:n.e,i:f(n.u*P.cos(n.th),3),j:f(n.j,3),ei:f(-n.e*n.u*P.cos(n.th),3),p:f(n.p,3),ans:f(n.ans,1)})};
/* the movement for the answer v, which stands still at the start until it's tried */
function chalRun(v){const n=Q.n,id=Q.id;if(v===null){if(id==="wagons")idle([-6.6,1.2]);else if(id==="stop")idle([-4.6,R]);else if(id==="row")idle([-4,.5,3.1]);else run=null;now=0;
  if(id==="stop")run.at=()=>[{x:-4.6,y:0,vx:n.u,vy:0},{x:R,y:0,vx:0,vy:0}];return}
 if(id==="wagons"){const w=P.C.wagons.out(n,v),t=5.4/v;run=P.line([n.m,n.k],[-1.2-5.4,1.2],[v,0],[1.2,1.2],[0],-t,Math.min(4.6/w,t*4))}
 if(id==="stop"){const[p,q]=P.hit(n.m,n.k,n.u,0,v),t=4.1/n.u;run=P.line([n.m,n.k],[-R-4.1,R],[n.u,0],[R,R],[v],-t,Math.min(4.8/q,t*4))}
 if(id==="row"){const q=v*n.k1,w=q*n.k2;run=P.line([n.a,n.b,n.c],[-4,.5,3.1],[v,0,0],[R,R,R],[n.e,n.e],-3.5/v,1.6/q+4.6/w)}
 if(id==="shelf"){run=P.drop(v,n.e,1);run.full=run.end}
 if(id==="golf"){/* one unit of time is a metre along the wall */const m=n.e*n.a/v,yes=Math.abs(v-n.ans)<1e-9,end=yes?n.D:Math.min(n.D+.5,v+2.3/m);run={t0:0,end,hits:[v],at:t=>[t<v?{x:t,y:n.a*(1-t/v)}:{x:t,y:(t-v)*m}]}}
 if(id==="net"){const i=n.u*P.cos(n.th);run=P.plane([{x:-R,y:0,b:[i,n.j],a:[n.p,n.j]},{x:R,y:0,b:[0,0],a:[n.q,0]}],-3.2/n.u,3.75/Math.hypot(n.p,n.j))}
 now=run.t0}
PIC.golf=()=>{const n=Q.n,s=Q.shot;back("#2f6b3a","#4d8f4a");const w=Y(0);box(0,w,cw,ch-w,"#7a4a22");box(0,w,cw,6,"#c98d53");
 const h=[X(n.D),Y(n.b)],mx=X(n.D/2),my=Y((n.a+n.b)/2);disc(h[0],h[1],11,"#10231a","#0b2129");ln(h[0],h[1],h[0],h[1]-44,"#fff",3);c.fillStyle="#e4572e";c.beginPath();c.moveTo(h[0],h[1]-44);c.lineTo(h[0]+22,h[1]-36);c.lineTo(h[0],h[1]-28);c.fill();
 c.fillStyle="#8d959a";c.strokeStyle="#4b5458";c.lineWidth=2;c.beginPath();const q=Math.max(15,.17*sc);[[-1,.5],[-.8,-.4],[-.1,-.95],[.7,-.6],[1.05,.2],[.6,.8],[-.4,.9]].forEach(([a,b],i)=>c[i?"lineTo":"moveTo"](mx+a*q,my+b*q));c.closePath();c.fill();c.stroke();
 if(!s){dimY(X(0),Y(n.a)+10,w,f(n.a,1)+" m");dimY(X(n.D),Y(n.b)+14,w,f(n.b,1)+" m",X(n.D)+70>cw?"r":"l");say("?",X(n.D*.42),w-10,{s:26})}dimX(X(0),X(n.D),w+18,f(n.D,1)+" m");
 if(s){const b=Math.min(now,s.v);ln(X(0),Y(n.a),X(b),Y(run.at(b)[0].y),"#fff",3);if(now>s.v){const p=run.at(now)[0];ln(X(s.v),Y(0),X(p.x),Y(p.y),"#fff",3);flash(X(s.v),Y(0))}}
 const p=s?run.at(now)[0]:{x:0,y:n.a};if(!(Q.won&&!moving&&s))disc(X(p.x),Y(p.y)-(p.y<.05?7:0),7,"#fff","#0b2129");else disc(h[0],h[1],6,"#fff","#0b2129")};
const setQ=id=>{Q={id,n:P.C[id].make(),tries:0,hints:0,won:false,shot:null}};
function panelChal(){const d=D.chal[Q.id],o=SHOW[Q.id](Q.n),u=P.C[Q.id].unit;$("#ask").innerHTML=`<h2>${d.name[ga]}${d.hl?`<span class="tag">${T("hl")}</span>`:""}</h2><p class="q">${M(fill(d.q,o))}</p><p>${T(d.dp)}</p>`;
$("#panel").innerHTML=`<form class="ans"><label>${T("your")}<span><input type="text" inputmode="decimal" autocomplete="off" id="v">${u}</span></label><button class="gold">${T("try")}</button><button type="button" data-a="hint">${T("hint")}</button><button type="button" data-a="fresh">${T("fresh")}</button></form><p class="msg" id="msg" role="status"></p><div id="steps"></div><p class="note" id="score"></p>`;stepsUp();scoreUp();chalRun(null);size()}
function stepsUp(){const d=D.chal[Q.id],o=SHOW[Q.id](Q.n);$("#steps").innerHTML=Q.hints?`<h3>${T("steps")}</h3><ol class="steps">${d.steps.slice(0,Q.hints).map(s=>`<li>${M(fill(s,o))}</li>`).join("")}</ol>`:"";$("[data-a=hint]").disabled=Q.hints>=d.steps.length}
const scoreUp=()=>{$("#score").textContent=T("score",IDS.filter(i=>kept.done[i]).length,IDS.filter(i=>kept.star[i]).length)};
const tell=(s,k="")=>{const m=$("#msg");m.className="msg "+k;m.textContent=s};
function attempt(){if(moving)return;const raw=$("#v").value.trim().replace(",",".").replace(/[°\sa-z/]+$/i,"").replace("−","-");if(!/^-?(\d+\.?\d*|\.\d+)$/.test(raw))return tell(T("type"),"n");
 const d=D.chal[Q.id],[r,x]=P.C[Q.id].judge(Q.n,Number(raw));if(r==="silly")return tell(d.silly[ga],"n");
 const v=r==="yes"?Q.n.ans:Number(raw);Q.shot={v};tell("");chalRun(v);if(Q.id==="shelf"&&r==="yes")run.end=run.tops[1].t;size();cv.scrollIntoView({block:"nearest",behavior:still?"auto":"smooth"});$("[data-a=hint]").disabled=$("[data-a=fresh]").disabled=true;
 play(()=>{$("[data-a=fresh]").disabled=false;const star=r==="yes"&&!Q.tries&&!Q.hints&&!Q.won;
  if(r==="yes"){Q.won=true;Q.hints=d.steps.length;kept.done[Q.id]=1;if(star)kept.star[Q.id]=1;keep();tell(d.yes[ga]+(star?" ⭐ "+T("star"):""),"y");navUp();scoreUp();party()}
  else{Q.tries++;tell(fill(d[r],[f(x,Q.id==="golf"?x<10?1:0:2)]),"n")}stepsUp();draw()})}

/* ---- moving ---- */
const stop=()=>{cancelAnimationFrame(frame);moving=false};
/* plays the whole movement in about 3.5 seconds, whatever its real length */
function play(done){stop();if(still){now=run.end;done();return}const L=run.end-run.t0,t0=performance.now(),len=mode==="drop"?Math.min(6500,Math.max(2500,L*1000)):3600;moving=true;
 const go=n=>{const k=Math.max(0,(n-t0)/len);if(k>=1){now=run.end;moving=false;slide();done();return}now=run.t0+L*k;slide();draw();frame=requestAnimationFrame(go)};frame=requestAnimationFrame(go)}
const slide=()=>{const s=$("#tm");if(s)s.value=1000*(now-run.t0)/(run.end-run.t0)};
function party(){if(still)return;const col=["#ffc83d","#7fe3a4","#ff8a75","#a8dcff","#fff"];bits=Array.from({length:60},(_,i)=>({x:cw/2+(Math.random()-.5)*cw*.5,y:ch*.45,vx:(Math.random()-.5)*7,vy:-3-Math.random()*6,c:col[i%5]}));const go=()=>{if(!bits.length)return;for(const b of bits){b.x+=b.vx;b.y+=b.vy;b.vy+=.25}bits=bits.filter(b=>b.y<ch);draw();requestAnimationFrame(go)};go()}
function navUp(){const b=(i,n,m)=>`<button data-m="${i}" aria-pressed="${i===mode}">${n}${m}</button>`;$(".nav").innerHTML=`<h3>${T("sets")}</h3><div class="row" role="group" aria-label="${T("sets")}">${SETS.map(i=>b(i,T(i),"")).join("")}</div><h3 style="margin-top:10px">${T("chals")}</h3><div class="row" role="group" aria-label="${T("chals")}">${IDS.map(i=>b(i,D.chal[i].name[ga],kept.star[i]?` <span role="img" aria-label="${T("starA")}">⭐</span>`:kept.done[i]?` <span role="img" aria-label="${T("doneA")}">✓</span>`:"")).join("")}</div>`}
function open(id){stop();bits=[];mode=IDS.includes(id)||SETS.includes(id)?id:"direct";navUp();if(IDS.includes(mode)){setQ(mode);panelChal()}else{Q=null;panelSet()}}
main.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.m){if(location.hash.slice(1)===d.m)open(d.m);else location.hash=d.m;const n=$(`[data-m="${d.m}"]`);if(n)n.focus({preventScroll:true})}
 else if(d.a==="go"){now=run.t0;cv.scrollIntoView({block:"nearest",behavior:still?"auto":"smooth"});play(draw)}
 else if(d.a==="hint"){Q.hints++;stepsUp()}
 else if(d.a==="fresh"){setQ(Q.id);panelChal();$("#v").focus({preventScroll:true})}});
main.addEventListener("input",e=>{const d=e.target.dataset;if(d.s){V[mode][d.s]=Number(e.target.value);refresh()}else if(e.target.id==="tm"){stop();now=run.t0+(run.end-run.t0)*e.target.value/1000;draw()}});
main.addEventListener("change",e=>{if(e.target.id==="parts"){parts=e.target.checked;draw()}});
main.addEventListener("submit",e=>{e.preventDefault();attempt()});
addEventListener("hashchange",()=>open(location.hash.slice(1)));
let was=0;new ResizeObserver(()=>{if(main.clientWidth!==was){was=main.clientWidth;size()}}).observe(main);
open(location.hash.slice(1));document.fonts&&document.fonts.ready.then(draw)})();

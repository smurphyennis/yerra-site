/* The pulley lab's screen: the picture, the controls, the graph and the questions.
   engine.js does the sums, data.js has the words. #slope and so on opens one set-up, ?ga gives Irish. */
(()=>{"use strict";
const D=PULLEYDATA,{solve,ANGLES,ROOM,g}=PULLEY,ga=/[?&]ga\b/.test(location.search)?1:0,f=D.f;
if(ga)document.documentElement.lang="ga";
const T=(k,...a)=>(Array.isArray(k)?k:D.t[k])[ga].replace(/\{(\d)\}/g,(m,i)=>i in a?a[i]:m);
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),M=s=>`<span>${YMATH(esc(s))}</span>`;
const main=document.getElementById("app-pulley"),$=s=>main.querySelector(s),still=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(ga){document.title="Saotharlann na n-ulóg - Yerra";const s=(i,t,h)=>{const a=document.getElementById(i);a.textContent=t;a.href=h};s("n0",T("home"),"../");s("n1",T("subj"),"../matamaitic-fheidhmeach/");s("n2",T("notes"),"../matamaitic-fheidhmeach/#connected");s("n3","English","./");document.getElementById("n3").lang="en"}

const KEY="yerra-pulley";let done={};try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&typeof d==="object"&&!Array.isArray(d))done=d}catch{}
let S,p,r,t=0,mode="ready",guess=null,rate=1,last=0,raf=0,Q=null;
const kept={};D.setups.forEach(s=>{kept[s.id]=Object.fromEntries(s.s.map(x=>[x.k,x.v]));if(s.angles)kept[s.id].ang="3/4";if(s.id==="tow")Object.assign(kept[s.id],{mode:"drive",snap:0})});

main.innerHTML=`<h1>${T("title")}</h1><p class="lead">${T("lead")}</p><div class="row tabs" role="group">${D.setups.map(s=>`<button data-s="${s.id}">${T(s.n)}</button>`).join("")}</div><p class="brief"></p>
<div class="main"><div><canvas id="stage" role="img" aria-label="${T("stage")}"></canvas><div class="row ask"></div>
<div id="run" hidden><div class="time"><button id="pp"></button><input id="tm" type="range" min="0" max="1000" aria-label="${T("time")}. ${T("drag")}"><output></output></div><div class="row"><button id="again" class="gold">${T("again")}</button>${[[1,"full"],[.5,"half"],[.2,"slow"]].map(([v,k])=>`<button data-r="${v}" aria-label="${T("speed")}: ${T(k)}">${T(k)}</button>`).join("")}</div></div>
<p class="msg" role="status"></p></div>
<div class="side"><section id="ctl"></section><section id="now"></section><section><h2>${T("goals")}</h2><ul class="goals"></ul></section></div></div>
<div class="under"><section><h2>${T("graph")}</h2><canvas id="graph" role="img" aria-label="${T("graph")}"></canvas><p class="note">${T("graphNote")}</p><details><summary>${T("work")}</summary><ol></ol><p class="note">${M(T("workNote"))}</p></details></section><section id="quiz"></section></div><p class="note">${T("about")}</p>`;

const label=b=>(b==="A"?p.m1:p.m2)+" kg";
function controls(){$("#ctl").innerHTML=(S.id==="tow"?`<div class="row" role="group" style="margin-bottom:10px">${["drive","brake"].map(m=>`<button data-m="${m}" aria-pressed="${p.mode===m}">${T(m)}</button>`).join("")}</div>`:"")+S.s.map(x=>`<label class="sl"><span>${T(p.mode==="brake"&&x.nb||x.n)}<output>${f(p[x.k])}${x.u?" "+x.u:""}</output></span><input type="range" data-k="${x.k}" min="${x.a}" max="${x.b}" step="${x.st}" value="${p[x.k]}"></label>`).join("")+(S.angles?`<b>${T("slope")}</b><div class="row" role="group" style="margin-top:6px">${D.angles.map(a=>`<button data-a="${a}" aria-pressed="${p.ang===a}">${M(D.angle(a))}</button>`).join("")}</div>`:"")+(S.id==="tow"&&p.mode==="drive"?`<label class="tick"><input type="checkbox" id="snap" ${p.snap?"checked":""}>${T("snap")}</label>`:"")}
function goals(){$(".goals").innerHTML=S.goals.map(([x],i)=>{const y=(done[S.id]||[]).includes(i);return`<li class="${y?"y":""}"><i></i><span>${M(T(x))}${y?` <em>${T("done")}</em>`:""}</span></li>`}).join("")}
function ready(){cancelAnimationFrame(raf);r=solve(S.id,p);t=0;mode="ready";guess=null;$("#run").hidden=true;$(".msg").textContent="";
 const a=$(".ask");a.hidden=false;a.innerHTML=`<b>${T(S.id==="tow"?"guessTow":"guess")}</b>`+S.guess.map(([v,x])=>`<button class="gold" data-g="${v}">${T(x)}</button>`).join("");
 $("details ol").innerHTML=D.work(S.id,p,r).map(x=>`<li>${M(T(x))}</li>`).join("");$("details").open=false;paint()}
function choose(id){S=D.setups.find(s=>s.id===id)||D.setups[0];p=kept[S.id];main.querySelectorAll("[data-s]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.s===S.id));$(".brief").textContent=T(S.brief);controls();goals();ready();ask()}
function go(v){guess=v;$(".ask").hidden=true;$("#run").hidden=false;$(".time").hidden=!r.T1;$("#again").focus({preventScroll:true});main.querySelectorAll("[data-r]").forEach(b=>{b.hidden=!r.T1;b.setAttribute("aria-pressed",+b.dataset.r===rate)});
 if(!r.T1||still){t=r.T1;finish()}else play()}
function play(){if(t>=r.T1)t=0;mode="run";last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);say();paint()}
function tick(n){if(mode!=="run")return;t=Math.min(r.T1,t+Math.min(.1,(n-last)/1e3)*rate);last=n;if(t>=r.T1)finish();else{say();paint();raf=requestAnimationFrame(tick)}}
function finish(){mode="end";S.goals.forEach(([,ok],i)=>{const d=Array.isArray(done[S.id])?done[S.id]:done[S.id]=[];if(ok(p,r)&&!d.includes(i)){d.push(i);try{localStorage.setItem(KEY,JSON.stringify(done))}catch{}}});goals();say();paint()}
const slack=()=>r.slack!==null&&t>=r.slack;
function say(){let m;const tow=S.id==="tow",bar=r.T>.005?"pulls":r.T<-.005?"pushes":"none";
 if(mode==="end"){const what=tow?Math.abs(r.T)<.005?0:Math.sign(r.T):Math.sign(r.a);m=(guess===null?"":T(guess===what?"right":"wrong")+" ")+(tow?T(bar)+" ":"")+(r.end==="still"?T("still"):T("e_"+r.end,f(r.end==="stops"?r.stops:r.end==="stopped"?r.T1:r.T1-r.slack)))}
 else m=tow?T(slack()?"broke":bar):T(slack()?"slackNow":S.id==="movable"?"tight2":"tightNow");
 const e=$(".msg");if(e.textContent!==m)e.textContent=m}

/* ---- picture ---- */
const cv=$("#stage"),c=cv.getContext("2d"),gv=$("#graph"),COL={A:"#0f5f73",B:"#e0a100",T:"#b3261e",W:"#1257a8",N:"#1b6b3a",F:"#7a3f00",D:"#6a2a9c"};
let w=0,H=0;
const fit=(el,W,h)=>{const q=Math.min(3,devicePixelRatio||1),x=el.getContext("2d");if(el.width!==Math.round(W*q)||el.height!==Math.round(h*q)){el.width=Math.round(W*q);el.height=Math.round(h*q);el.style.height=h+"px"}x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,W,h);return x};
const text=(s,x,y,col,al="center",size=14)=>{c.font=`600 ${size}px Lexend,system-ui,sans-serif`;c.textAlign=al;c.textBaseline="middle";const l=c.measureText(s).width,x0=al==="left"?x:al==="right"?x-l:x-l/2,d=x0<5?5-x0:x0+l>w-5?w-5-x0-l:0;c.lineWidth=4;c.lineJoin="round";c.strokeStyle="#ffffffe6";c.strokeText(s,x+d,y);c.fillStyle=col;c.fillText(s,x+d,y)};
const line=(a,b,col,wd=2,dash=[])=>{c.strokeStyle=col;c.lineWidth=wd;c.setLineDash(dash);c.lineCap="round";c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke();c.setLineDash([])};
/* one force: from (x,y) along unit vector (ux,uy). Its label sits at the tip, or beside the middle when side is given */
function force(x,y,ux,uy,val,max,col,name,al,side){if(Math.abs(val)<.005)return;const L=18+Math.abs(val)/max*Math.min(64,w*.14),X=x+ux*L,Y=y+uy*L;line([x,y],[X-ux*8,Y-uy*8],"#fff",7);line([x,y],[X-ux*8,Y-uy*8],col,4);c.fillStyle=col;c.beginPath();c.moveTo(X,Y);c.lineTo(X-ux*12-uy*7,Y-uy*12+ux*7);c.lineTo(X-ux*12+uy*7,Y-uy*12-ux*7);c.fill();
 if(name===null)return;const s=`${name} = ${S.id==="tow"?Math.round(Math.abs(val)):f(Math.abs(val))} N`;side?text(s,x+ux*L/2+side[0],y+uy*L/2+side[1],col,al):text(s,X+ux*8,Y+uy*13,col,al)}
const box=(x,y,s,b,rot=0)=>{c.save();c.translate(x,y);c.rotate(rot);c.fillStyle=COL[b];c.strokeStyle="#221a1f";c.lineWidth=2;c.beginPath();c.roundRect(-s/2,-s,s,s,4);c.fill();c.stroke();c.fillStyle=b==="A"?"#fff":"#221a1f";const m=String(b==="A"?p.m1:p.m2);c.font=`700 ${Math.max(13,Math.min(18,s*.5))}px Lexend,system-ui,sans-serif`;c.textAlign="center";c.textBaseline="middle";c.fillText(m,0,-s/2+1);c.restore()};
const wheel=(x,y,R)=>{c.fillStyle="#d9d3d6";c.strokeStyle="#3b3237";c.lineWidth=3;c.beginPath();c.arc(x,y,R,0,7);c.fill();c.stroke();c.fillStyle="#3b3237";c.beginPath();c.arc(x,y,3.5,0,7);c.fill()};
/* a string from a to b, drooping when it is longer than the gap */
const cord=(a,b,sag)=>{c.strokeStyle="#221a1f";c.lineWidth=2.5;c.beginPath();c.moveTo(...a);sag>2?c.bezierCurveTo(a[0]-sag*.35,a[1]+sag*.75,b[0]+sag*.35,b[1]+sag*.75,...b):c.lineTo(...b);c.stroke()};
const size=(m,sc)=>Math.max(24,(.32+.028*m)*sc);
const rise=(x,y0,y1,h)=>{line([x,y0],[x,y1],"#62565d",1.5,[4,4]);line([x-5,y0],[x+5,y0],"#62565d",1.5);line([x-5,y1],[x+5,y1],"#62565d",1.5);text(f(h)+" m",x,(y0+y1)/2,"#4a3f45","center",13)};
function paint(){w=Math.floor(cv.clientWidth);const tow=S.id==="tow";H=tow?Math.min(320,Math.max(270,w*.5)):Math.min(520,Math.max(400,w*.72));fit(cv,w,H);
 const now=r.at(t),shown=mode!=="ready",sl=slack(),Tn=shown?sl?0:r.T:0,k=S.id;c.fillStyle="#eef4f6";c.fillRect(0,0,w,H);
 if(tow)road(now,shown,sl,Tn);else rig(now,shown,sl,Tn,k);
 $("#tm").value=r.T1?t/r.T1*1000:0;$(".time output").textContent=t.toFixed(2)+" s";$("#pp").textContent=T(mode==="run"?"pause":"play");
 values(now,shown,sl);graph(shown)}
function rig(now,shown,sl,Tn,k){
 const sp=k==="slope",flat=k==="table",[s,co]=sp?ANGLES[p.ang]:[0,1],top=k==="hang"?5:k==="movable"?5.4:sp?5.1:3.9,L=sp?4.65:3.35,left=(flat?28:10)+34*s;
 const sc=Math.min(H/(top+1),sp||flat?(w-98-left)/(L*co+.5):99),gy=H-sc,Y=y=>gy-y*sc,cx=w/2,max=Math.max(p.m1,p.m2)*g,a=size(p.m1,sc),b=size(p.m2,sc);
 c.fillStyle="#cdbfae";c.fillRect(0,gy,w,H);c.fillStyle="#8b7a66";c.fillRect(0,gy,w,4);
 const xa=now.A.x,yb=p.h+now.B.x,loose=sl?Math.max(0,now.A.x*r.k+now.B.x)*sc:0,down=r.a<0;
 /* a mass that has landed keeps its arrows off, as the ground is holding it too */
 const offA=!shown||sl&&down,offB=!shown||sl&&!down;
 const hangs=(x,y,z,m,side)=>{const al=side<0?"right":"left";force(x,Y(y)-z,0,-1,Tn,max,COL.T,"T",al,[side*10,0]);force(x,Y(y),0,1,m*g,max,COL.W,"W",al,[side*10,4])};
 if(k==="hang"){const R=.62*sc,py=4.2,xL=cx-R,xR=cx+R,ya=p.h+xa;c.fillStyle="#8b7a66";c.fillRect(cx-R*1.7,0,R*3.4,Math.max(10,Y(top)+8));line([cx,Y(top)+4],[cx,Y(py)],"#3b3237",6);
  cord([xL,Y(py)],[xL,Y(ya)-a],down?loose:0);cord([xR,Y(py)],[xR,Y(yb)-b],down?0:loose);wheel(cx,Y(py),R);
  if(!shown){rise(xL-a/2-22,gy,Y(p.h),p.h);rise(xR+b/2+22,gy,Y(p.h),p.h)}
  box(xL,Y(ya),a,"A");box(xR,Y(yb),b,"B");offA||hangs(xL,ya,a,p.m1,-1);offB||hangs(xR,yb,b,p.m2,1);return}
 if(k==="movable"){const R=.32*sc,py=4.65,x0=cx-3*R,xm=x0+R,xf=x0+2*R,xR=x0+4*R,ya=p.h/2+xa,pc=Y(ya)-a-.6*sc;c.fillStyle="#8b7a66";c.fillRect(x0-.4*sc,0,xR-x0+.8*sc,Math.max(10,Y(top)+8));
  line([x0+3*R,Y(top)+4],[x0+3*R,Y(py)],"#3b3237",6);cord([x0,Math.max(10,Y(top)+8)],[x0,pc],0);cord([xf,Y(py)],[xf,pc],down?0:0);cord([xR,Y(py)],[xR,Y(yb)-b],loose);
  wheel(x0+3*R,Y(py),R);wheel(xm,pc,R);line([xm,pc],[xm,Y(ya)-a],"#3b3237",4);
  if(!shown){rise(xm-a/2-22,gy,Y(p.h/2),p.h/2);rise(xR+b/2+22,gy,Y(p.h),p.h)}
  box(xm,Y(ya),a,"A");box(xR,Y(yb),b,"B");
  /* the two lengths of string holding the moving pulley: the same T twice */
  if(!offA){force(x0,pc-4,0,-1,Tn,max,COL.T,"T","right",[-10,0]);force(xf,pc-4,0,-1,Tn,max,COL.T,null);force(xm,Y(ya),0,1,p.m1*g,max,COL.W,"W","right",[-10,4])}offB||hangs(xR,yb,b,p.m2,1);return}
 /* block on a table or slope: the pulley is at the top right, and the hanging mass drops beside it */
 const R=Math.max(11,.2*sc),ph=sp?4.2:2.3,ox=Math.max(left,(w-94-(L*co+.5)*sc)/2),ex=ox+L*co*sc,ey=Y(ph),bx=ox,by=ey+L*s*sc;
 c.fillStyle="#d2bf9f";c.strokeStyle="#6b5a45";c.lineWidth=2.5;c.beginPath();if(sp){c.moveTo(bx,by);c.lineTo(ex,ey);c.lineTo(ex,gy);c.lineTo(bx,gy);c.closePath();c.fill();c.stroke()}else{for(const q of[ox+.25*sc,ex-.45*sc]){c.fillRect(q,ey+12,16,gy-ey-12);c.strokeRect(q,ey+12,16,gy-ey-12)}c.fillRect(ox,ey,ex-ox,14);c.strokeRect(ox,ey,ex-ox,14)}
 /* along the surface: d pixels back from the edge, and u up off it */
 const ux=co,uy=-s,nx=-s,ny=-co,on=(d,u)=>[ex-d*co+nx*u,ey+d*s+ny*u],lift=a/2,rot=-Math.asin(s),d=(ROOM[k]-xa)*sc+a/2+4,q=on(d,0),front=on(d-a/2,lift);
 /* the pulley sits so that its rim is level with the string, whatever size the block is */
 const pc=[ex+R*.9+nx*(lift-R),ey+ny*(lift-R)-R*.9*s],strTop=[pc[0]+nx*R,pc[1]+ny*R],xb=pc[0]+R;
 line([ex-4,ey+3],pc,"#3b3237",6);if(sl&&down){const m=Math.min(14,loose);c.strokeStyle="#221a1f";c.lineWidth=2.5;c.beginPath();c.moveTo(...front);c.quadraticCurveTo((front[0]+strTop[0])/2,(front[1]+strTop[1])/2+m,...strTop);c.stroke()}else cord(front,strTop,0);
 cord([xb,pc[1]],[xb,Y(yb)-b],down?0:loose);wheel(...pc,R);
 if(sp){const u=on((ROOM.slope+p.h)*sc+a+7,0);line(u,[u[0]+nx*15,u[1]+ny*15],"#3b3237",7);const A=Math.asin(s);line([bx,by],[bx+.75*sc,by],"#4a3f45",1.5,[4,4]);c.strokeStyle="#4a3f45";c.lineWidth=1.5;c.beginPath();c.arc(bx,by,.42*sc,-A,0);c.stroke();text("α",bx+.42*sc+10,by-9*Math.min(1,s*1.6),"#221a1f","center",15)}
 if(!shown)rise(xb+b/2+22,gy,Y(p.h),p.h);
 box(q[0],q[1],a,"A",rot);box(xb,Y(yb),b,"B");
 if(!offA){const F=friction();force(q[0],q[1],0,1,p.m1*g,max,COL.W,"W",sp?"left":"center",sp?[10,20]:null);force(...on(d,a),nx,ny,p.m1*g*co,max,COL.N,"N",sp?"center":"left",sp?null:[10,-4]);
  force(front[0],front[1],ux,uy,Tn,max,COL.T,"T","left",!sp?[-14,-16]:F>0?[16+22*s,26-22*s]:[6+8*s,26-24*s]);
  if(F){const dir=F>0?1:-1,e=on(d-dir*a/2,4);force(e[0],e[1],dir*ux,dir*uy,F,max,COL.F,"F",dir<0?"right":"left",dir<0?[-1,-18]:[10,44-22*s])}}
 offB||hangs(xb,yb,b,p.m2,1)}
/* friction on the block at this moment: + is up the slope. null once the stop is holding it as well */
function friction(){if(!slack()||r.end==="still")return r.F;const s=S.id==="slope"?ANGLES[p.ang][1]:1,v=r.at(t).A.v;if(r.a>0&&v>1e-6)return-(p.mu||0)*p.m1*g*s;return r.a<0?null:0}
function road(now,shown,sl,Tn){const gy=H-58,sc=Math.min(46,w/11.5),cam=now.B.x,xT=w*.27,gap=4.6*sc,xC=xT+gap+(now.A.x-now.B.x)*sc;
 c.fillStyle="#cfe6d2";c.fillRect(0,gy-26,w,26);c.fillStyle="#4a4650";c.fillRect(0,gy,w,H);const off=(cam*sc)%(4*sc);c.fillStyle="#fff";for(let x=-off-4*sc;x<w+20;x+=4*sc)c.fillRect(x,gy+28,2*sc,4);
 const po=(cam*sc)%(10*sc);for(let x=-po;x<w+20;x+=10*sc){c.fillStyle="#8b7a66";c.fillRect(x,gy-44,5,44)}
 const tyre=(x,R)=>{c.fillStyle="#221a1f";c.beginPath();c.arc(x,gy-R+4,R,0,7);c.fill();c.fillStyle="#d9d3d6";c.beginPath();c.arc(x,gy-R+4,R*.45,0,7);c.fill()};
 const R=.34*sc,bar=gy-.62*sc;
 if(!sl)line([xT+1.25*sc,bar],[xC-2*sc,bar],"#221a1f",5);else{line([xT+1.25*sc,bar],[xT+1.75*sc,bar+4],"#221a1f",5);if(xC-2.4*sc<w)line([xC-2.4*sc,bar+4],[xC-2*sc,bar],"#221a1f",5)}
 c.fillStyle=COL.B;c.strokeStyle="#221a1f";c.lineWidth=2;c.beginPath();c.roundRect(xT-1.3*sc,gy-1.35*sc,2.6*sc,1.05*sc,4);c.fill();c.stroke();tyre(xT,R);
 c.font="700 13px Lexend,system-ui,sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillStyle="#221a1f";c.fillText(p.m2+" kg",xT,gy-.98*sc);
 if(xC-2*sc<w){c.fillStyle=COL.A;c.beginPath();c.moveTo(xC-2*sc,gy-.35*sc);c.lineTo(xC-2*sc,gy-.95*sc);c.lineTo(xC-1.4*sc,gy-1.6*sc);c.lineTo(xC+.35*sc,gy-1.6*sc);c.lineTo(xC+1*sc,gy-1*sc);c.lineTo(xC+2*sc,gy-.8*sc);c.lineTo(xC+2*sc,gy-.35*sc);c.closePath();c.fill();c.stroke();c.fillStyle="#d9eef7";c.beginPath();c.moveTo(xC-1.45*sc,gy-1.05*sc);c.lineTo(xC-1.2*sc,gy-1.45*sc);c.lineTo(xC+.25*sc,gy-1.45*sc);c.lineTo(xC+.65*sc,gy-1.05*sc);c.closePath();c.fill();tyre(xC-1.2*sc,R);tyre(xC+1.25*sc,R);c.font="700 13px Lexend,system-ui,sans-serif";c.textAlign="center";c.fillStyle="#fff";c.fillText(p.m1+" kg",xC,gy-.72*sc)}
 else text(T("ahead",f(Math.round(now.A.x-now.B.x))),w-8,gy-70,COL.A,"right");
 /* the forces are drawn above each vehicle, one under the other, so the labels never meet */
 const max=Math.max(p.D,Math.abs(r.T)),y1=gy-2.1*sc-12,br=p.mode==="brake",dot=(x,y)=>{c.fillStyle="#221a1f";c.beginPath();c.arc(x,y,4,0,7);c.fill()},st=mode==="end"&&br;
 const rows=(x,L)=>{L=L.filter(z=>Math.abs(z[0])>.005);L.forEach(([v,col,n],i)=>{const y=y1-i*42;force(x,y,Math.sign(v),0,v,max,col,n,"center",[0,-15]);dot(x,y)})};
 rows(xT,[[-p.R2,COL.F,"R"],[Tn,COL.T,"T"]]);if(xC<w)rows(xC,[[-p.R1,COL.F,"R"],[-Tn,COL.T,"T"],[br?-p.D:p.D,COL.D,br?"B":"D"]])}

function values(now,shown,sl){const e=$("#now"),n=(x,u)=>shown?M(f(Math.abs(x)<.005?0:x)+u):"–",fr=S.id==="table"||S.id==="slope";
 const{A,B}=now,rest=k=>mode==="end"&&(r.end==="stopped"||r.end==="stops"&&k==="A"||r.end==="trailer"&&k==="B");
 e.innerHTML=`<h2>${T("now")}</h2><table><thead><tr><td></td><th>${esc(T(S.A))}</th><th>${esc(T(S.B))}</th></tr></thead><tbody><tr><th>${T("spd")}</th><td>${n(Math.abs(A.v)," m/s")}</td><td>${n(Math.abs(B.v)," m/s")}</td></tr><tr><th>${T("acc")}</th><td>${n(rest("A")?0:Math.abs(A.a)," m/s^{2}")}</td><td>${n(rest("B")?0:Math.abs(B.a)," m/s^{2}")}</td></tr><tr><th>${T(!sl&&shown&&r.T<-.005?"thr":"ten")}</th><td colspan="2">${n(sl?0:Math.abs(r.T)," N")}</td></tr>${fr?`<tr><th>${T("fri")}</th><td colspan="2">${friction()===null?"–":n(Math.abs(friction())," N")}</td></tr>`:""}</tbody></table>`}

/* ---- velocity-time graph ---- */
function graph(shown){const W=Math.floor(gv.clientWidth),h=230,x=fit(gv,W,h),cs=getComputedStyle(document.body),ink=cs.color,L=44,Rm=14,Tp=14,Bm=36;
 const P=[],sg={A:S.id==="tow"?1:Math.sign(r.a)||1,B:S.id==="tow"?1:-Math.sign(r.a)||1};for(const s of r.segs)for(const u of[s.t0,s.t1]){const d=u-s.t0;P.push({t:u,A:(s.A.v+s.A.a*d)*sg.A,B:(s.B.v+s.B.a*d)*sg.B})}
 const tm=r.T1||1,vals=P.flatMap(q=>[q.A,q.B]),step=v=>{const e=10**Math.floor(Math.log10(v/4)),m=v/4/e;return(m>5?10:m>2?5:m>1?2:1)*e};let hi=Math.max(1,...vals),lo=Math.min(0,...vals);const sy=step(hi-lo),sx=step(tm);hi=Math.ceil(hi/sy-1e-9)*sy;lo=Math.floor(lo/sy+1e-9)*sy;
 const X=v=>L+v/tm*(W-L-Rm),Y=v=>Tp+(hi-v)/(hi-lo)*(h-Tp-Bm);x.font="13px Lexend,system-ui,sans-serif";x.fillStyle=ink;x.strokeStyle=ink;x.textBaseline="middle";
 for(let v=lo;v<=hi+1e-9;v+=sy){x.globalAlpha=Math.abs(v)<1e-9?.8:.18;x.lineWidth=1;x.beginPath();x.moveTo(L,Y(v));x.lineTo(W-Rm,Y(v));x.stroke();x.globalAlpha=1;x.textAlign="right";x.fillText(f(v),L-7,Y(v))}
 x.textAlign="center";for(let v=0;v<=tm+1e-9;v+=sx)x.fillText(f(v),X(v),h-Bm+12);x.textAlign="right";x.fillText(T("xax"),W-Rm,h-8);x.textAlign="left";x.fillText("m/s",4,h-8);
 if(!shown)return;x.save();x.beginPath();x.rect(0,0,X(t)+2,h);x.clip();
 const dark=matchMedia("(prefers-color-scheme:dark)").matches,col={A:dark?"#6cc7dd":COL.A,B:dark?"#ffc83d":"#c07f00"};
 for(const k of["A","B"]){x.strokeStyle=col[k];x.lineWidth=k==="A"?5:3;x.setLineDash(k==="A"?[]:[8,6]);x.lineJoin="round";x.beginPath();P.forEach((q,i)=>i?x.lineTo(X(q.t),Y(q[k])):x.moveTo(X(q.t),Y(q[k])));x.stroke()}x.setLineDash([]);x.restore();
 /* key, along the bottom */
 let kx=L+6;for(const k of["A","B"]){x.strokeStyle=col[k];x.lineWidth=k==="A"?5:3;x.setLineDash(k==="A"?[]:[8,6]);x.beginPath();x.moveTo(kx,h-8);x.lineTo(kx+24,h-8);x.stroke();x.setLineDash([]);x.textAlign="left";x.fillStyle=ink;x.fillText(label(k),kx+30,h-8);kx+=46+x.measureText(label(k)).width}}

/* ---- a question to try ---- */
function ask(){Q=D.question(S.id);$("#quiz").innerHTML=`<h2>${T("qh")}</h2><p class="q">${M(T(Q.q))}</p><p class="note">${M(T("qi"))}</p><form class="ans" autocomplete="off">${Q.ask.map(([l],i)=>`<div><label>${M(T(l))}<input inputmode="decimal" data-i="${i}"></label><b role="status"></b></div>`).join("")}<div><button class="gold">${T("check")}</button></div></form><div class="row"><button data-q="sol">${T("sol")}</button><button data-q="load">${T("load")}</button><button data-q="next">${T("next")}</button></div><ol class="q" hidden></ol>`;
 $(".ans").onsubmit=e=>{e.preventDefault();$("#quiz").querySelectorAll("input").forEach((x,i)=>{const s=x.value.trim().replace(",",".").replace(/[−–]/,"-"),v=s===""?NaN:Number(s),a=Q.ask[i][1],row=x.closest("div"),b=row.querySelector("b");if(s===""){row.className="";b.textContent="";return}const ok=Math.abs(Math.abs(v)-a)<=Math.max(.0151,a*.003);row.className=ok?"y":"n";b.textContent=T(ok?"ok":"no")})}}

main.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.s){history.replaceState(null,"","#"+d.s);choose(d.s)}
 else if(d.g!==undefined)go(+d.g);
 else if(d.r){rate=+d.r;main.querySelectorAll("[data-r]").forEach(x=>x.setAttribute("aria-pressed",x===b))}
 else if(d.a||d.m){if(d.a)p.ang=d.a;else p.mode=d.m;controls();ready();const n=main.querySelector(d.a?`[data-a="${d.a}"]`:`[data-m="${d.m}"]`);n&&n.focus()}
 else if(b.id==="again"){ready();$("[data-g]").focus({preventScroll:true})}
 else if(b.id==="pp"){if(mode==="run"){mode="pause";cancelAnimationFrame(raf);paint()}else play()}
 else if(d.q==="next")ask();
 else if(d.q==="sol"){const o=$("#quiz ol");o.innerHTML=D.work(S.id,Q.p,Q.r).map(x=>`<li>${M(T(x))}</li>`).join("");o.hidden=false}
 else if(d.q==="load"){Object.assign(p,Q.p);controls();ready();main.querySelector(".tabs").scrollIntoView({block:"start",behavior:still?"auto":"smooth"})}});
main.addEventListener("input",e=>{const x=e.target;if(x.id==="tm"){cancelAnimationFrame(raf);t=x.value/1000*r.T1;if(t>=r.T1)finish();else{mode="pause";say();paint()}}
 else if(x.id==="snap"){p.snap=x.checked?1:0;ready()}
 else if(x.dataset.k){p[x.dataset.k]=Math.round(x.value*100)/100;const s=S.s.find(s=>s.k===x.dataset.k);x.previousElementSibling.querySelector("output").textContent=f(p[s.k])+(s.u?" "+s.u:"");ready()}});
let W0=innerWidth;addEventListener("resize",()=>{if(innerWidth!==W0){W0=innerWidth;paint()}});
addEventListener("hashchange",()=>choose(location.hash.slice(1)));
document.fonts&&document.fonts.ready.then(()=>paint());
choose(location.hash.slice(1))})();

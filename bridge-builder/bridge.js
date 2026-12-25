/* The bridge builder's screen: drawing, driving, breaking and the report. engine.js does the sums, data.js has the words. */
(()=>{"use strict";
const B=window.BRIDGE,D=window.BRIDGE_DATA,ga=/[?&]ga\b/.test(location.search)?1:0,main=document.getElementById("app-bridge"),$=s=>main.querySelector(s);
const T=(k,...a)=>(Array.isArray(k)?k:D.t[k])[ga].replace(/\{(\d)\}/g,(_,i)=>a[i]);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const kN=f=>String(Math.round(Math.abs(f)/1e3)),eur=v=>"€"+Math.round(v).toLocaleString("en-IE"),m1=v=>String(Math.round(v*10)/10),fx=v=>v>=20?"20+":(Math.floor(v*100)/100).toFixed(2);
const tonnes=t=>ga?t+(t===12?" thonna":t===18?" dtonna":" tonna"):t+" tonne";
if(ga){document.documentElement.lang="ga";document.title="Tógálaí droichead - Yerra";const s=(i,t,h,l)=>{const a=document.getElementById(i);a.textContent=t;a.href=h;if(l)a.lang=l};s("n0","Baile Yerra","../");document.getElementById("n1").remove();s("n2","Innealtóireacht na hArdteiste","../innealtoireacht-5/");s("n4","Foirgníocht","../foirgniocht-5/");s("n5","Fisic","../fisic/");s("n3","English","./","en")}
/* what's kept on this device: each level's bridge, and the cheapest one that met every goal */
const KEY="yerra-bridge";let kept={d:{},best:{}};try{const k=JSON.parse(localStorage.getItem(KEY));if(k&&k.d&&k.best)kept=k}catch{}
const clean=(lv,l)=>{const g=new Set(B.grid(lv).map(String)),out=[];if(Array.isArray(l))for(const p of l)if(p&&Object.hasOwn(B.MATS,p.m)&&g.has(String(p.a))&&g.has(String(p.b))&&!B.refuse(lv,out,p.a,p.b))out.push({a:[...p.a],b:[...p.b],m:p.m});return out};
let lv,list,undo=[],mat="wood",sel=-1,start=null,hover=null,cur=null,veh,mode="build",S=null,run=null,last=null,frame=0,keys=false;
const save=()=>{kept.d[lv.id]=list;try{localStorage.setItem(KEY,JSON.stringify(kept))}catch{}};
const still=matchMedia("(prefers-reduced-motion:reduce)").matches,BEND=5;

main.innerHTML=`<h1>${T("title")}</h1><p class="lead">${T("lead")}</p><div class="row levels" role="group">${D.levels.map(l=>`<button data-l="${l.id}">${T(l.name)}<small></small></button>`).join("")}</div><p class="brief"></p>
<canvas id="stage" tabindex="0" role="application" aria-label="${esc(T("stage"))}"></canvas><div class="key" hidden></div><p class="msg" role="status"></p>
<div class="cols"><div><div class="mats" role="group">${Object.entries(D.mats).map(([k,m])=>`<button data-m="${k}"><i style="${{wood:"height:9px;background:#b07a3e",steel:"height:6px;background:#5b7a8c",heavy:"height:11px;background:#33474f",cable:"height:3px;background:#1d1d1d"}[k]}"></i>${T(m.n)}<small>${T(m.d)}<br>${T("perm",eur(B.MATS[k].price*2))}</small></button>`).join("")}</div>
<div class="row acts"><button class="gold" data-a="test"></button><button data-a="undo">${T("undo")}</button><button data-a="clear">${T("clear")}</button><button data-a="start">${T("start")}</button></div><div id="veh"></div><div id="piece"></div></div>
<div><div id="report" tabindex="-1"></div><div id="goals"></div></div></div><div id="table"></div>
<section class="ideas"><h2>${T("ideas")}</h2><div>${D.ideas.map(i=>`<div>${pic(i.p)}<h3>${T(i.h)}</h3><p class="sum">${T(i.x)}</p></div>`).join("")}</div>
<h2 style="margin-top:30px">${T("ask")}</h2>${D.ask.map(([q,a])=>`<details><summary>${T(q)}</summary><p>${T(a)}</p></details>`).join("")}<p class="note" style="margin-top:24px">${T("about")}</p></section>`;
function pic(k){const s=(d,c="#5b7a8c",w=6)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,R="#d0312d",U="#1c6fd1",ar=(x1,y1,x2,y2,c)=>{const a=Math.atan2(y2-y1,x2-x1),h=o=>`${(x2-10*Math.cos(a+o)).toFixed(1)} ${(y2-10*Math.sin(a+o)).toFixed(1)}`;return s(`M${x1} ${y1}L${x2} ${y2}M${h(.5)}L${x2} ${y2}L${h(-.5)}`,c,4)};
 const g={tri:s("M30 100H100L125 35H55Z")+s("M170 100H260L215 30Z")+ar(20,35,46,35,R)+ar(170,40,198,48,R),
 pp:s("M20 90Q150 125 280 90",U,8)+s("M20 50Q150 85 280 50",R,8)+s("M20 50V90M280 50V90")+ar(95,40,130,45,R)+ar(205,40,170,45,R)+ar(130,125,95,122,U)+ar(170,125,205,122,U),
 buckle:s("M90 25Q130 65 90 110","#b07a3e",8)+s("M90 25V110","#9aa9af",2)+ar(90,2,90,18,R)+ar(90,133,90,117,R)+s("M210 45V110","#b07a3e",14)+ar(210,14,210,34,R)+ar(210,133,210,120,R),
 fos:`<rect x="30" y="80" width="90" height="28" rx="4" fill="#5b7a8c"/><rect x="30" y="35" width="180" height="28" rx="4" fill="#1b6b3a"/><g font-size="15" font-weight="600" fill="currentColor"><text x="30" y="27">${T("p_can")}</text><text x="30" y="128">${T("p_gets")}</text><text x="222" y="55">= 2 ×</text></g>`,
 mom:s("M30 70H270","#33474f",8)+ar(90,15,90,62,R)+ar(30,125,30,80,U)+ar(270,105,270,80,U)+`<g font-size="15" font-weight="600" fill="currentColor"><text x="100" y="32">200 kN</text><text x="40" y="120">150 kN</text><text x="212" y="120">50 kN</text></g>`};
 return`<svg viewBox="0 0 300 140" aria-hidden="true">${g[k]}</svg>`}

/* ---- drawing ---- */
const cv=$("#stage"),c=cv.getContext("2d");let sc=10,ox=0,oy=0,cw=0,ch=0;
const X=x=>ox+x*sc,Y=y=>oy-y*sc;
function size(){const w=main.clientWidth-(innerWidth>820?32:24),pad=w<600?2.6:5,top=Math.max(lv.hi+1.2,5.2),tall=top-lv.bed,s=Math.min(w/(lv.w+2*pad),Math.max(300,innerHeight*.52)/tall,46);cw=w;ch=Math.round(tall*s);sc=s;ox=(w-lv.w*s)/2;oy=top*s;const r=Math.min(3,devicePixelRatio||1);cv.width=cw*r;cv.height=ch*r;cv.style.width=cw+"px";cv.style.height=ch+"px";c.setTransform(r,0,0,r,0,0);draw()}
const COL={wood:"#a06a30",steel:"#5b7a8c",heavy:"#33474f",cable:"#1d1d1d",road:"#3a3f44"},WID={wood:.24,steel:.18,heavy:.32,cable:.09,road:.34};
const wid=m=>Math.max({wood:3.5,steel:3,heavy:5,cable:1.8,road:5}[m],WID[m]*sc);
const mix=(a,b,t)=>"rgb("+a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join()+")",tint=(f,use)=>use<.02?"#8d9aa0":mix([190,197,200],f<0?[200,30,26]:[18,92,196],Math.min(1,.3+use*.75));
const ln=(a,b,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()};
function scene(){const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,"#bfe3f2");g.addColorStop(1,"#eef8fb");c.fillStyle=g;c.fillRect(0,0,cw,ch);
 c.fillStyle="#cfe6d2";c.beginPath();c.moveTo(0,Y(.4));for(let x=0;x<=cw;x+=8)c.lineTo(x,Y(1.6+Math.sin(x/90)*.9+Math.sin(x/37)*.3));c.lineTo(cw,ch);c.lineTo(0,ch);c.fill();
 c.fillStyle="#9fc4b0";c.fillRect(X(0),Y(0),lv.w*sc,ch);c.fillStyle="#b9d6c4";c.fillRect(X(0),Y(0),lv.w*sc,Math.max(0,Y(lv.water)-Y(0)));
 c.fillStyle="#3d8fb8";c.fillRect(X(0),Y(lv.water),lv.w*sc,ch);
 for(const[a,b]of[[0,X(0)],[X(lv.w),cw]]){c.fillStyle="#8b8072";c.fillRect(a,Y(-.17),b-a,ch);c.fillStyle="#7a7063";for(let y=-1.6;y>lv.bed;y-=1.9)c.fillRect(a,Y(y),b-a,Math.max(1.5,sc*.09));c.fillStyle="#6a9a4f";c.fillRect(a,Y(-.17),b-a,Math.max(3,sc*.3));c.fillStyle=COL.road;c.fillRect(a,Y(.17),b-a,wid("road"))}}
function water(){c.fillStyle="#3d8fb8aa";c.fillRect(X(0),Y(lv.water),lv.w*sc,ch);c.fillStyle="#fff8";const w=lv.w*sc/9;for(let i=0;i<9;i++)c.fillRect(X(0)+i*w+w*.25,Y(lv.water)+(i%2?4:8),w*.4,1.5)}
function stand(){for(const[x,y]of[[0,0],[lv.w,0],...lv.anchors.flatMap(y=>[[0,y],[lv.w,y]])]){c.fillStyle=y?"#c0392b":"#e8edef";c.strokeStyle="#1b2a30";c.lineWidth=1.5;const s=Math.max(5,sc*.34);if(!y){c.beginPath();c.moveTo(X(x),Y(-.15));c.lineTo(X(x)-s,Y(-.15)+s*1.3);c.lineTo(X(x)+s,Y(-.15)+s*1.3);c.closePath();c.fill();c.stroke()}}}
function bar(a,b,m,col,w,mark){if(mark)ln(a,b,"#ffd43b",w+8);if(m==="cable"&&col===COL.cable||m==="road"||mark||m!=="cable")ln(a,b,col===COL.wood?"#6e4519":"#16272e",w+1.6);ln(a,b,col,w)}
const dot=(p,r,f,s="#16272e")=>{c.fillStyle=f;c.strokeStyle=s;c.lineWidth=1.5;c.beginPath();c.arc(p[0],p[1],r,0,7);c.fill();c.stroke()};
function draw(){if(!lv)return;c.lineCap="round";scene();stand();if(mode==="build")drawBuild();else drawRun()}
function drawBuild(){const g=B.grid(lv);for(const[x,y]of g)if(!(y===0&&x%4===0)){c.fillStyle="#16272e70";c.beginPath();c.arc(X(x),Y(y),2.6,0,7);c.fill()}
 for(let x=0;x<lv.w;x+=4)bar([X(x),Y(0)],[X(x+4),Y(0)],"road",COL.road,wid("road"));
 list.forEach((p,i)=>bar([X(p.a[0]),Y(p.a[1])],[X(p.b[0]),Y(p.b[1])],p.m,COL[p.m],wid(p.m),i===sel));
 const r=Math.max(3.4,sc*.17);for(let x=0;x<=lv.w;x+=4)dot([X(x),Y(0)],r,"#fff");for(const p of list)for(const q of[p.a,p.b])dot([X(q[0]),Y(q[1])],r,"#fff");for(const y of lv.anchors)for(const x of[0,lv.w])dot([X(x),Y(y)],r+1.6,"#e0402f");
 if(start){dot([X(start[0]),Y(start[1])],r+4,"#ffc83d");if(hover&&String(hover)!==String(start)){const bad=B.refuse(lv,list,start,hover);c.setLineDash(bad?[5,6]:[]);ln([X(start[0]),Y(start[1])],[X(hover[0]),Y(hover[1])],bad?"#c0392b":COL[mat],wid(mat));c.setLineDash([]);dot([X(hover[0]),Y(hover[1])],r+4,bad?"#f3b5ae":"#ffc83d")}}
 else if(hover)dot([X(hover[0]),Y(hover[1])],r+3,"#ffe9a8");
 if(keys&&cur){c.strokeStyle="#16272e";c.lineWidth=2.5;c.strokeRect(X(cur[0])-11,Y(cur[1])-11,22,22)}water()}
function vehicle(type,pts,load){/* pts: the road points under each end of each stiff part, front first, in metres */
 const V=B.VEH[type],at=[...new Set(V.units.flat())],big=type==="artic";
 V.units.forEach(([f,r],k)=>{const F=pts[at.indexOf(f)],Q=pts[at.indexOf(r)],a=Math.atan2(F.y-Q.y,F.x-Q.x),L=r-f;c.save();c.translate(X(Q.x),Y(Q.y+.17));c.rotate(-a);const box=(x,y,w,h,col,rad=.15)=>{c.fillStyle=col;c.beginPath();c.roundRect(x*sc,-(y+h)*sc,w*sc,h*sc,rad*sc);c.fill()};
  if(type==="car"){box(-.8,.35,L+1.7,.65,"#c0392b",.25);box(-.2,.9,2.3,.6,"#c0392b",.3);box(0,.98,1.9,.42,"#d9eef7",.15)}
  else if(type==="bus"){box(-V.over[1],.45,L+V.over[0]+V.over[1],2.75,"#1f7a4d",.3);for(let i=0;i<6;i++)box(-2.6+i*1.75,1.75,1.45,.95,"#d9eef7",.1)}
  else if(big&&k===1){box(-V.over[1],1.05,L+V.over[1]+.9,2.95,"#f4f6f7",.1);box(-V.over[1],1.05,L+V.over[1]+.9,.25,"#0f5f73",.05)}
  else{if(!big)box(-V.over[1],1,L+V.over[1]-.6,2.3,"#f4f6f7",.1);box(-(big?.7:0),.55,L+1.2,.35,"#33474f",.05);box(L-.9,.5,2.2,2.5,"#ffb81c",.25);box(L+.35,1.65,.85,.95,"#d9eef7",.1)}
  V.axles.forEach(([d])=>{const mine=k===V.units.length-1?d>=f&&(k===0||d>f):d<=r;if(!mine)return;const R=type==="car"?.32:.5;c.fillStyle="#1b1f22";c.beginPath();c.arc((r-d)*sc,-R*sc,R*sc,0,7);c.fill();c.fillStyle="#b9c3c8";c.beginPath();c.arc((r-d)*sc,-R*sc,R*.45*sc,0,7);c.fill()});
  if(load&&k===V.units.length-1&&type!=="car"){c.fillStyle=type==="bus"?"#fff":"#16272e";c.font=`700 ${Math.max(9,sc*1.15)}px Lexend,sans-serif`;c.textAlign="center";c.fillText(load+" t",(big?(L-V.over[1]+.9)/2:type==="bus"?(L-.4)/2:(L-V.over[1]-.6)/2)*sc,-(type==="bus"?.75:big?2.65:2.35)*sc)}
  c.restore()})}
const roadAt=(R,x)=>{if(!R||x<=0||x>=lv.w)return 0;const k=Math.min(S.road.length-2,Math.floor(x/4)),t=x/4-k,y=i=>R.u[2*S.road[i]+1]*BEND;return y(k)*(1-t)+y(k+1)*t};
const points=(R,s)=>[...new Set(B.VEH[run.veh].units.flat())].map(d=>({x:s-d,y:roadAt(R,s-d)}));
function drawRun(){const r=run,R=r.R,fall=r.fall,P=i=>fall?[X(fall.p[i].x),Y(fall.p[i].y)]:[X(S.nodes[i].x+(R?R.u[2*i]*BEND:0)),Y(S.nodes[i].y+(R?R.u[2*i+1]*BEND:0))];
 const paint=(b,i)=>{const f=R?R.force[i]:0,u=R?R.use[i]:0;return b.m==="road"?COL.road:R?tint(f,u):COL[b.m]};
 const mark=i=>r.done&&last&&last.bar===i;
 if(fall?fall.v:r.s>-900)vehicle(r.veh,fall?fall.v:points(R,r.s),r.load);/* behind the near side of the bridge, so its forces stay in view */
 if(fall){for(const s of fall.s)if(s.bar!==undefined){const b=S.bars[s.bar],gone=S.gone.has(s.bar);bar(P(s.i),P(s.j),b.m,gone?"#c8201a":COL[b.m],wid(b.m))}}
 else S.bars.forEach((b,i)=>{const a=P(b.i),z=P(b.j);if(S.gone.has(i)){const q=t=>[a[0]+(z[0]-a[0])*t,a[1]+(z[1]-a[1])*t];ln(a,[q(.4)[0],q(.4)[1]+5],"#c8201a",wid(b.m));ln(z,[q(.6)[0],q(.6)[1]+5],"#c8201a",wid(b.m))}else bar(a,z,b.m,paint(b,i),wid(b.m),mark(i)||sel>=0&&b.id===sel)});
 const n=Math.max(2.6,sc*.14);S.nodes.forEach((q,i)=>dot(P(i),n,B.isRock(lv,q.x,q.y)?"#e0402f":"#fff"));
 water()}

/* ---- building ---- */
const say=t=>{$(".msg").textContent=t};
const near=(e,pts)=>{const b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;let w=null,d=1e9;for(const p of pts){const q=Math.hypot(X(p[0])-x,Y(p[1])-y);if(q<d){d=q;w=p}}return{p:w,d,x,y}};
const reach=()=>Math.max(14,sc*.95);
function hit(x,y){let w=-1,d=Math.max(11,sc*.5);list.forEach((p,i)=>{const ax=X(p.a[0]),ay=Y(p.a[1]),dx=X(p.b[0])-ax,dy=Y(p.b[1])-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy))),q=Math.hypot(x-ax-t*dx,y-ay-t*dy);if(q<d){d=q;w=i}});return w}
function edit(f){toBuild();undo.push(JSON.stringify(list));if(undo.length>80)undo.shift();f();last=null;save();panel();draw()}
function add(a,b){const no=B.refuse(lv,list,a,b);if(no){if(no!=="same")say(T("r_"+no));return false}edit(()=>{list.push({a,b,m:mat});sel=-1});say(T("added",T(D.mats[mat].n),m1(B.dist(a,b))));return true}
function toBuild(){cancelAnimationFrame(frame);if(mode!=="build"){mode="build";run=null}document.body.classList.remove("busy")}
let down=null;
cv.addEventListener("pointerdown",e=>{if(e.button)return;keys=false;if(mode==="run")return;const n=near(e,B.grid(lv));if(mode==="done"){const i=hit(n.x,n.y);if(i>=0){sel=i;panel();draw();return}toBuild();panel()}
 cv.setPointerCapture(e.pointerId);const onPiece=hit(n.x,n.y),grab=n.d<(onPiece>=0?reach()*.6:reach());
 if(!grab&&!start){down=null;sel=onPiece;panel();draw();return}
 if(start&&n.d<reach()*1.3){down={from:start,second:true,at:n.p};hover=n.p}else if(start&&!grab){start=null;hover=null;down=null;sel=onPiece;panel()}else{down={from:n.p,at:n.p};start=n.p;hover=null;sel=-1}draw()});
cv.addEventListener("pointermove",e=>{if(mode!=="build")return;const n=near(e,B.grid(lv));if(down){down.at=n.d<sc*2?n.p:down.from;hover=down.at}else if(e.pointerType==="mouse")hover=n.d<reach()?n.p:null;else return;draw()});
cv.addEventListener("pointerup",()=>{if(!down||mode!=="build")return;const{from,at,second}=down;down=null;if(String(from)===String(at)){if(second){start=null;hover=null}else say(T("from"));panel();draw();return}add(from,at);start=null;hover=null;draw()});
cv.addEventListener("pointercancel",()=>{down=null;start=null;hover=null;draw()});
cv.addEventListener("pointerleave",()=>{if(!down&&!start){hover=null;draw()}});
cv.addEventListener("focus",()=>{if(cv.matches(":focus-visible")){keys=true;draw()}});cv.addEventListener("blur",()=>{keys=false;draw()});
cv.addEventListener("keydown",e=>{const go={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(mode==="run")return;
 if(go){e.preventDefault();if(mode==="done"){toBuild();panel()}keys=true;const c0=cur||[0,0];let w=null,d=1e9;for(const p of B.grid(lv)){const dx=p[0]-c0[0],dy=p[1]-c0[1],f=dx*go[0]+dy*go[1],o=Math.abs(dx*go[1])+Math.abs(dy*go[0]);if(f<=0)continue;const q=f+o*(go[0]?1.5:.5);if(q<d-1e-9){d=q;w=p}}if(w)cur=w;else cur=c0;if(start)hover=cur;say(cur[1]?T("cursor",cur[0],Math.abs(cur[1]),T(cur[1]>0?"above":"below")):T("cursor0",cur[0]));draw()}
 else if(e.key==="Enter"||e.key===" "){e.preventDefault();if(mode!=="build")return;keys=true;cur=cur||[0,0];if(!start){start=cur;sel=-1;say(T("from"))}else{if(String(start)!==String(cur))add(start,cur);start=null;hover=null}draw()}
 else if(e.key==="Escape"){start=null;hover=null;down=null;draw()}
 else if((e.key==="Delete"||e.key==="Backspace")&&sel>=0){e.preventDefault();removeSel()}});
function removeSel(){edit(()=>{list.splice(sel,1);sel=-1});say(T("removed"))}

/* ---- the panels ---- */
const vname=()=>T(veh==="car"?"v_car":veh==="bus"?"v_bus":"v_lorry");
function panel(){D.levels.forEach(l=>{const b=main.querySelector(`[data-l="${l.id}"]`);b.setAttribute("aria-pressed",l===lv);b.querySelector("small").textContent=l.w+" m"+(kept.best[l.id]?" ✓":"")});
 main.querySelectorAll("[data-m]").forEach(b=>{b.setAttribute("aria-pressed",b.dataset.m===(sel>=0?list[sel].m:mat));b.disabled=mode==="run"});
 const A=k=>$(`[data-a="${k}"]`);A("test").textContent=T(mode==="run"?"stop":mode==="done"?"again":"test");A("undo").disabled=!undo.length||mode==="run";A("clear").disabled=!list.length||mode==="run";A("start").hidden=!lv.start;A("start").disabled=mode==="run";
 $(".key").hidden=mode==="build";$(".key").innerHTML=`<span><i style="background:#c81e1a"></i>${T("k_push")}</span><span><i style="background:#125cc4"></i>${T("k_pull")}</span><span><i style="background:#8d9aa0"></i>${T("k_none")}</span><span>${T("k_scale")}</span>`;
 $("#veh").innerHTML=lv.budget?"":`<p style="margin:4px 0"><b>${T("pickveh")}</b></p><div class="row acts">${Object.keys(D.veh).map(k=>`<button data-v="${k}" aria-pressed="${k===veh}" ${mode==="run"?"disabled":""}>${T(D.veh[k])}</button>`).join("")}</div>`;
 pieceCard();goals();report();table()}
function pieceCard(){const p=list[sel],el=$("#piece");if(!p||mode==="run"){el.innerHTML="";return}
 const L=B.dist(p.a,p.b),bars=(S&&mode==="done"?S:B.build(lv,list)).bars,mine=bars.map((b,i)=>[b,i]).filter(([b])=>b.id===sel),l=mine[0][0].L,k=B.cap(p.m,l);
 let now="";if(mode==="done"&&run.R&&!run.fall){let w=mine[0][1];mine.forEach(([,i])=>{if(run.R.use[i]>run.R.use[w])w=i});const f=run.R.force[w],u=run.R.use[w];now=`<p>${u<.01?T("now_none"):T(f<0?"now_push":"now_pull",kN(f),Math.round(u*100))}</p>`}
 el.innerHTML=`<div class="card"><h3>${T("piece")}</h3><p>${T("pieceWhat",T(D.mats[p.m].n),m1(L),eur(B.cost([p])))} ${T("limits",kN(k.pull),k.push?T(k.bends?"l_buckle":"l_push",kN(k.push)):T("l_cable"))}</p>${now}<div class="row"><button data-a="remove">${T("remove")}</button><span class="note">${T("swap")}</span></div></div>`}
function goals(){const el=$("#goals"),cost=B.cost(list);if(!lv.budget){el.innerHTML=`<div class="card"><p>${T("cost",eur(cost))}</p></div>`;return}
 const li=(ok,t,x="")=>`<li class="${ok===true?"y":ok===false?"n":""}"><b aria-hidden="true">${ok===true?"✓":ok===false?"✗":"○"}</b><span>${t}${x} <span class="note">(${T(ok===true?"yes":"no")})</span></span></li>`,q=last;
 el.innerHTML=`<div class="card"><h2>${T("goals")}</h2><ul class="goals">${li(q?q.held:null,T("g_cross",tonnes(B.VEH[lv.veh].t)))}${li(cost<=lv.budget&&(list.length>0||null),T("g_budget",eur(lv.budget),eur(cost)))}${li(q&&q.held?q.fos>=1.5:q?false:null,T("g_fos"),q&&q.held?" · "+T("g_was",fx(q.fos)):"")}</ul>${kept.best[lv.id]?`<p>${T("best",eur(kept.best[lv.id]))}</p>`:""}</div>`}
const matName=b=>b.m==="road"?T("road"):T(D.mats[b.m].n),low=s=>s.toLowerCase();
function report(){const el=$("#report"),q=last;if(mode!=="done"||!q){el.innerHTML="";return}let h="",x=[];
 const f=q.broke[0],first=()=>{const b=S.bars[f.bar];x.push(T("f_first",low(matName(b)),m1(b.L),kN(f.force)));x.push(T("w_"+f.why))};
 if(q.crush){h=q.crush.t?T("broke",q.crush.t,m1(q.crush.t/B.VEH[run.veh].t),tonnes(B.VEH[run.veh].t),m1(q.kg/1e3)):T("tooStrong",q.crush.over);if(q.crush.t&&f)first()}
 else if(q.held){const all=lv.budget&&B.cost(list)<=lv.budget&&q.fos>=1.5;h=T(all?"okAll":"ok");const b=S.bars[q.bar];if(b)x.push(T("fos",fx(q.fos)),T("hardest",low(matName(b)),m1(b.L),T(q.force<0?"k_push":"k_pull"),kN(q.force)));if(lv.budget){if(q.fos<1.5)x.push(T("lowFos"));if(B.cost(list)>lv.budget)x.push(T("overBudget",eur(B.cost(list)-lv.budget)))}}
 else if(q.across){h=T("hurt");x.push(T("hurtP"));first()}
 else{h=T("bad");if(f)first();else x.push(T(!list.length?"f_none":q.slack?"f_slack":"f_shape"))}
 const slide=!run.fall&&run.R&&!S.gone.size;
 el.innerHTML=`<div class="card report"><h2>${esc(h)}</h2>${x.map(t=>`<p>${t}</p>`).join("")}${slide?`<label class="sl"><span>${T("slide",vname())}</span><input type="range" id="pos" min="0" max="${lv.w+B.VEH[run.veh].len}" step=".2" value="${run.s}"></label><p id="react"></p>`:""}<div class="row" style="margin-top:10px">${q.held&&!q.crush?`<button data-a="crush">${T("crush")}</button>`:""}<button data-a="fix">${T("fix")}</button></div></div>`;if(slide)react()}
function react(){const R=run.R,a=Math.round(R.left/1e3),b=Math.round((R.left+R.right)/1e3);$("#react").textContent=T("react",a,b-a,b)}
function table(){const el=$("#table"),q=last;if(mode!=="done"||!q||!q.peak){el.innerHTML="";return}const open=el.querySelector("details")?.open;
 el.innerHTML=`<details ${open?"open":""}><summary>${T("every")}</summary><p>${T("everyNote")}</p><div class="scroll"><table><tr>${D.t.th[ga].map(t=>`<th>${t}</th>`).join("")}</tr>${S.bars.map((b,i)=>({b,i,p:q.peak[i]})).filter(r=>r.b.id>=0).sort((a,b)=>b.p.use-a.p.use).map(({b,p})=>`<tr><td><button data-p="${b.id}">${b.id+1}</button></td><td>${matName(b)}</td><td>${m1(b.L)} m</td><td>${p.use<.005?"0":`<span class="${p.force<0?"push":"pull"}">${kN(p.force)} kN ${T(p.force<0?"push":"pull")}</span>`}</td><td>${Math.round(p.use*100)}%</td></tr>`).join("")}</table></div></details>`}
main.addEventListener("input",e=>{if(e.target.id!=="pos")return;run.s=+e.target.value;run.R=B.solve(S,B.axles(run.veh,run.s))||run.R;react();if(sel>=0)pieceCard();draw()});
main.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.l)level(d.l);
 else if(d.m){if(sel>=0){if(list[sel].m!==d.m){const i=sel;edit(()=>{list[i].m=d.m})}}mat=d.m;panel();draw()}
 else if(d.v){toBuild();veh=d.v;last=null;panel();draw()}
 else if(d.p){sel=+d.p;panel();draw();cv.scrollIntoView({block:"nearest"})}
 else if(d.a==="test")mode==="run"?(toBuild(),say(""),panel(),draw()):test();
 else if(d.a==="undo"){toBuild();list=clean(lv,JSON.parse(undo.pop()));sel=-1;start=null;last=null;save();panel();draw()}
 else if(d.a==="clear")edit(()=>{list=[];sel=-1;start=null});
 else if(d.a==="start"){edit(()=>{list=clean(lv,lv.start);sel=-1;start=null});say(T("startMsg"))}
 else if(d.a==="remove")removeSel();
 else if(d.a==="fix"){const f=last&&last.broke[0];const id=f?S.bars[f.bar].id:-1;toBuild();sel=id;panel();draw();say("")}
 else if(d.a==="crush")crush()});
function level(id){toBuild();lv=D.levels.find(l=>l.id===id);list=clean(lv,kept.d[id]);undo=[];sel=-1;start=hover=cur=null;last=null;S=null;veh=lv.veh;$(".brief").textContent=T(lv.brief);say(T("how"));panel();size();history.replaceState(null,"","#"+id)}

/* ---- driving ---- */
const STEP=.1,SPEED=7;
/* one small move of the vehicle; true if the bridge has folded */
function move(r){r.s+=STEP;const n=r.broke.length,R=B.settle(S,B.axles(r.veh,r.s,r.scale),r.broke);if(!R){r.before=r.R;return true}r.R=R;if(r.broke.length>n)r.pause=.35;return false}
const isSlack=()=>{const c=B.build(lv,list.map(p=>p.m==="cable"?{...p,m:"steel"}:p));return list.some(p=>p.m==="cable")&&!!B.solve(c,[])};
function begin(v){start=null;hover=null;sel=-1;S=B.build(lv,list);mode="run";document.body.classList.add("busy");run={veh:v,s:-1,scale:1,broke:[],R:null,fall:null,load:B.VEH[v].t,pause:0};cv.scrollIntoView({block:"nearest",behavior:still?"auto":"smooth"})}
function collapse(withVeh){const r=run;r.fall=new B.Fall(S,r.before?r.before.u.map(v=>v*BEND):null,withVeh?r.veh:null,r.s,r.broke);r.R=null;if(!withVeh)r.s=-999;r.wait=5}
function test(){const v=veh;begin(v);panel();say(T("driving"));const r=run;r.end=lv.w+B.VEH[v].len+3;
 r.R=B.settle(S,[],r.broke);if(!r.R)collapse(false);
 loop(()=>finish())}
function loop(end){const r=run;let t0=performance.now(),owe=0,acc=0;
 const jump=()=>{for(let i=0;i<2e4;i++)if(tick(r,1/60))break;draw();end()};if(still){jump();return}
 const f=t=>{if(run!==r)return;const dt=Math.min(.05,(t-t0)/1e3);t0=t;const over=tick(r,dt);draw();if(over)end();else frame=requestAnimationFrame(f)};frame=requestAnimationFrame(f);
 function tick(r,dt){if(r.fall){acc+=dt;while(acc>1/120){r.fall.step();acc-=1/120}return r.fall.t>r.wait}
  if(r.pause>0){r.pause-=dt;return false}
  if(r.grow){return r.grow(dt)}
  owe+=dt*SPEED;while(owe>STEP){owe-=STEP;if(move(r)){collapse(true);return false}if(r.stopAt!==undefined&&r.s>=r.stopAt){r.grow=r.next;return false}if(r.s>=r.end)return true}return false}}
function finish(){const r=run,whole=B.build(lv,list),w=B.sweep(whole,r.veh),q={broke:r.broke,held:!r.fall&&!r.broke.length,across:!r.fall,peak:w&&w.peak,kg:whole.bars.reduce((s,b)=>s+(b.m==="road"?0:2*B.MATS[b.m].kg*b.L),0)};
 q.slack=!!r.fall&&!r.broke.length&&isSlack();mode="done";r.done=true;document.body.classList.remove("busy");
 if(q.held){let bar=-1;w.peak.forEach((p,i)=>{if(S.bars[i].id>=0&&(bar<0||p.use>w.peak[bar].use))bar=i});q.bar=bar;q.fos=1/Math.max(1e-9,w.worst.use);q.force=w.peak[bar]?w.peak[bar].force:0;r.s=w.peak[bar]?w.peak[bar].at:0;r.R=B.solve(S,B.axles(r.veh,r.s));
  const cost=B.cost(list);if(lv.budget&&r.veh===lv.veh&&cost<=lv.budget&&q.fos>=1.5&&(!kept.best[lv.id]||cost<kept.best[lv.id])){kept.best[lv.id]=cost;save()}}
 last=q;panel();draw();say("");$("#report").focus({preventScroll:true});const b=$("#report").getBoundingClientRect();if(b.top>innerHeight-120)$("#report").scrollIntoView({block:"nearest",behavior:still?"auto":"smooth"});$(".msg").textContent=$("#report h2").textContent}
/* park the vehicle at the worst place for the bridge and pile on weight */
function crush(){const old=last,v=run.veh,ok=k=>{const s=B.sweep(B.build(lv,list),v,k);return s&&s.worst.use<=1?s:null};let lo=1,hi=2;while(hi<65&&ok(hi)){lo=hi;hi*=2}
 for(let i=0;i<7;i++){const m=(lo+hi)/2;ok(m)?lo=m:hi=m}const at=B.sweep(B.build(lv,list),v,lo),V=B.VEH[v];
 if(hi>=65){last={...old,crush:{over:Math.round(V.t*64)}};panel();return}
 begin(v);panel();const r=run;r.R=B.solve(S,[]);r.end=1e9;r.stopAt=at.worst.at;let top=hi*1.004;
 r.next=dt=>{r.scale=Math.min(top,r.scale+dt*Math.max(.35,(hi-1)/4));r.load=Math.round(V.t*r.scale);say(T("loading",r.load));const n=B.settle(S,B.axles(v,r.s,r.scale),r.broke);if(!n){collapse(true);return false}r.R=n;if(r.scale>=top||r.broke.length)top+=dt*.6;return false};
 const orig=()=>{const t=Math.round(V.t*hi);last={...old,broke:r.broke,crush:{t}};mode="done";r.done=true;document.body.classList.remove("busy");panel();draw();$("#report").focus({preventScroll:true});say($("#report h2").textContent)};loop(orig)}

addEventListener("resize",()=>{if(Math.abs(main.clientWidth-(innerWidth>820?32:24)-cw)>1)size()});
addEventListener("hashchange",()=>{const id=location.hash.slice(1);if(id!==lv.id&&D.levels.some(l=>l.id===id))level(id)});
level(D.levels.some(l=>l.id===location.hash.slice(1))?location.hash.slice(1):"stream");
document.fonts?.ready.then(draw)})();

/* The projectiles lab's screen: the picture, the sliders and the challenges. engine.js does the sums, data.js has the words. */
(()=>{"use strict";
const P=window.PROJ,D=window.PROJ_DATA,ga=/[?&]ga\b/.test(location.search)?1:0,main=document.getElementById("app-proj"),$=(s,b=main)=>b.querySelector(s);
const fill=(p,a)=>p[ga].replace(/\{(\w+)\}/g,(_,i)=>a[i]),T=(k,...a)=>fill(D.t[k],a);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])),M=s=>YMATH(esc(s));
const f=(x,d=2)=>{const v=Number(x.toFixed(d));return(v<0?"−":"")+Math.abs(v)};
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(ga){document.documentElement.lang="ga";document.title=T("title")+" - Yerra";const s=(i,t,h,l)=>{const a=document.getElementById(i);a.textContent=t;a.href=h;if(l)a.lang=l};s("n0","Baile Yerra","../");s("n1","Matamaitic Fheidhmeach","../matamaitic-fheidhmeach/#projectiles");s("n2","English","?en","en")}
document.getElementById("n2").addEventListener("click",e=>{e.currentTarget.hash=location.hash});
/* what's kept on this device: which challenges are done, and which earned a star */
const KEY="yerra-projectiles";let kept={done:{},star:{}};try{const k=JSON.parse(localStorage.getItem(KEY));if(k&&k.done&&k.star)kept=k}catch{}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(kept))}catch{}};
const IDS=Object.keys(D.chal);
let mode="explore";
const S={u:25,a:40,h:0,where:"earth",ball:"sliotar",arrows:true,pair:false,fan:false,air:false,t:null,old:[]};
let Q=null;/* the challenge on screen: {id,n,tries,hints,won,shot} */
let frame=0,fly=null,view={x0:0,x1:80,y1:30},bits=[];

main.innerHTML=`<h1>${T("title")}</h1><p class="lead">${T("lead")}</p><div class="row nav" role="group" aria-label="${T("chals")}"></div><div id="ask"></div><canvas id="stage" role="img" aria-label="${T("stage")}"></canvas><div id="panel"></div>
<section class="more"><h2>${T("ideas")}</h2>${D.ask.map(([q,a])=>`<details><summary>${q[ga]}</summary><p>${a[ga]}</p></details>`).join("")}<p class="about">${T("about")}</p></section>`;
const cv=$("#stage"),c=cv.getContext("2d");let cw=0,ch=0,sc=1;
const GROUND=46,X=x=>view.px+(x-view.x0)*sc,Y=y=>ch-GROUND-y*sc;

/* ---- the picture ---- */
function fit(){const l=mode==="explore"?46:Q.id==="hoop"?40:30,w=cw-l-22,h=ch-GROUND-(mode==="explore"?22:30);sc=Math.min(w/(view.x1-view.x0),h/view.y1);view.px=l+(mode==="explore"?0:Math.max(0,(w-(view.x1-view.x0)*sc)/2))}
function size(){cw=main.clientWidth-parseFloat(getComputedStyle(main).paddingLeft)*2;
 /* as tall as the scene needs at this width, within reason */
 const most=Math.max(290,Math.min(470,innerHeight*.52)),need=mode==="explore"?cw*.72:(cw-52)/(view.x1-view.x0)*view.y1+GROUND+34;ch=Math.round(Math.max(230,Math.min(most,need)));const r=Math.min(3,devicePixelRatio||1);cv.width=cw*r;cv.height=ch*r;cv.style.height=ch+"px";c.setTransform(r,0,0,r,0,0);fit();draw()}
/* room for the path, growing in steps so the picture doesn't jitter while a slider moves */
const up=v=>1.18**Math.ceil(Math.log(Math.max(v,.5))/Math.log(1.18)-1e-9);
const nice=x=>{const p=10**Math.floor(Math.log10(x)),m=x/p;return(m<=1?1:m<=2?2:m<=5?5:10)*p};
const ln=(x1,y1,x2,y2,col,w,dash)=>{c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash||[]);c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.setLineDash([])};
const disc=(x,y,r,col,edge)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=1.5;c.stroke()}};
const box=(x,y,w,h,col,r=0)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
/* words on the picture get a dark edge, so they stay readable over anything */
function say(s,x,y,o={}){c.font=`${o.b?700:600} ${o.s||14}px Lexend,system-ui,sans-serif`;const w=c.measureText(s).width;let l=o.al==="l"?x:o.al==="r"?x-w:x-w/2;l=Math.max(5,Math.min(cw-w-5,l));c.textAlign="left";c.lineJoin="round";c.strokeStyle="#0b2129";c.lineWidth=4;c.strokeText(s,l,y);c.fillStyle=o.c||"#fff";c.fillText(s,l,y)}
function arrow(x1,y1,x2,y2,col,w=3){const L=Math.hypot(x2-x1,y2-y1);if(L<4)return;const a=Math.atan2(y2-y1,x2-x1),h=Math.min(10,L*.6);ln(x1,y1,x2-h*.6*Math.cos(a),y2-h*.6*Math.sin(a),col,w);c.fillStyle=col;c.beginPath();c.moveTo(x2,y2);for(const o of[.45,-.45])c.lineTo(x2-h*Math.cos(a+o),y2-h*Math.sin(a+o));c.fill()}
function dimX(a,b,s,y=ch-GROUND+17){ln(a,y,b,y,"#ffe29a",1.5);for(const x of[a,b])ln(x,y-5,x,y+5,"#ffe29a",1.5);say(s,(a+b)/2,y+20,{c:"#ffe29a"})}
function dimY(x,a,b,s,al="l"){ln(x,a,x,b,"#ffe29a",1.5);for(const y of[a,b])ln(x-5,y,x+5,y,"#ffe29a",1.5);say(s,al==="l"?x+8:x-8,(a+b)/2+5,{c:"#ffe29a",al})}
const SKY={earth:["#0f4153","#3d879b"],moon:["#07090f","#20242f"],mars:["#4a2015","#a9603f"]},LAND={earth:["#5f9148","#3b5f30"],moon:["#8d8f96","#5b5d65"],mars:["#a4512f","#6d3219"]};
function sky(w){const g=c.createLinearGradient(0,0,0,ch);g.addColorStop(0,SKY[w][0]);g.addColorStop(1,SKY[w][1]);c.fillStyle=g;c.fillRect(0,0,cw,ch);
 if(w!=="earth")for(let i=0;i<46;i++)disc((i*379.7)%cw,(i*i*37.3)%(ch*.6),i%5?.8:1.4,"#fffa");
 if(w==="moon"){disc(cw*.84,56,20,"#2f7fb8");disc(cw*.84-6,50,7,"#58a05b");disc(cw*.84+7,62,5,"#58a05b")}}
function land(w){box(0,ch-GROUND,cw,GROUND,LAND[w][1]);box(0,ch-GROUND,cw,5,LAND[w][0])}
function person(x,y,h,col,arm){/* feet at x,y; h in pixels */const k=h/10;c.lineCap="round";ln(x,y-5*k,x-1.3*k,y,"#1c2b30",1.5*k);ln(x,y-5*k,x+1.3*k,y,"#1c2b30",1.5*k);ln(x,y-7.4*k,x,y-5*k,col,2.6*k);if(arm)ln(x,y-7.4*k,x+arm[0]*k,y-arm[1]*k,"#e8b48c",1*k);disc(x,y-9*k,1.15*k,"#e8b48c");c.lineCap="butt"}
/* a path as a line, up to time end */
function path(s,end,col,w,dash,off=0){c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash||[]);c.lineJoin="round";c.beginPath();for(let i=0;i<=90;i++){const p=P.at(s,end*i/90);c[i?"lineTo":"moveTo"](X(p.x+off),Y(p.y))}c.stroke();c.setLineDash([])}
const beat=t=>nice(t/11);
function dots(s,end,off=0){const b=beat(P.facts(s).T);for(let i=0;i*b<=end+1e-6;i++){const p=P.at(s,i*b);disc(X(p.x+off),Y(p.y),3,"#fff")}}
function gun(x,y,a,L=30){c.save();c.translate(x,y);c.rotate(-P.rad(a));box(-9,-7,L,14,"#c9d3d6",4);box(L-13,-9,5,18,"#8b999e",2);c.restore();disc(x,y+3,8,"#7a4a22","#2b1a0c");disc(x,y+3,2.5,"#2b1a0c")}
function mark(x,y){ln(x-7,y-7,x+7,y+7,"#ff8a75",4);ln(x-7,y+7,x+7,y-7,"#ff8a75",4)}

function draw(){if(!cw)return;c.clearRect(0,0,cw,ch);mode==="explore"?drawExplore():drawChal();
 for(const b of bits)box(b.x,b.y,6,6,b.c,1)}

/* ---- explore ---- */
const shot=()=>({u:S.u,a:S.a,h:S.h,g:P.G[S.where]});
const windy=()=>S.air&&S.where==="earth";
function drawExplore(){const s=shot(),F=P.facts(s),w=S.where;sky(w);
 const sx=nice((view.x1)/Math.max(3,cw/110)),sy=nice((ch-GROUND-18)/sc/Math.max(3,ch/75));
 for(let y=sy;Y(y)>18;y+=sy){ln(46,Y(y),cw,Y(y),"#ffffff24",1);say(f(y,3)+" m",42,Y(y)+5,{al:"r",s:13})}
 land(w);for(let x=0;X(x)<cw-18;x+=sx){ln(X(x),ch-GROUND,X(x),ch-GROUND+8,"#fff",2);say(f(x,3)+(x?"":" m"),X(x),ch-GROUND+27,{s:13})}
 if(S.h>0){box(0,Y(S.h),X(0)+10,ch-GROUND-Y(S.h)+5,LAND[w][1]);box(0,Y(S.h),X(0)+10,4,LAND[w][0]);for(let y=sy;y<=S.h;y+=sy)say(f(y,3)+" m",42,Y(y)+5,{al:"r",s:13})}
 if(S.fan){for(let a=5;a<90;a+=5)path({...s,a},P.facts({...s,a}).T,"#ffffff70",1.2);const m=s.u*Math.sqrt(s.u*s.u+2*s.g*s.h)/s.g;c.strokeStyle="#ff8a75";c.lineWidth=3;c.beginPath();for(let i=0;i<=80;i++){const x=m*i/80;c[i?"lineTo":"moveTo"](X(x),Y(s.h+s.u**2/2/s.g-s.g*x*x/2/s.u**2))}c.stroke()}
 for(const o of S.old)path(o,P.facts(o).T,"#ffffff66",2);
 if(S.pair&&!S.h&&S.a<90&&S.a>0&&S.a!==45)path({...s,a:90-S.a},P.facts({...s,a:90-S.a}).T,"#a8dcff",3,[9,7]);
 if(windy()){const A=P.air(s,P.kOf(P.BALLS[S.ball]));c.strokeStyle="#ffb454";c.lineWidth=3.5;c.beginPath();A.p.forEach((p,i)=>c[i?"lineTo":"moveTo"](X(p.x),Y(p.y)));c.stroke()}
 path(s,F.T,"#fff",3);dots(s,F.T);
 disc(X(P.at(s,F.tH).x),Y(F.H),5,"#ffc83d","#2b1a0c");
 gun(X(0),Y(s.h)-3,s.a);
 const t=Math.min(S.t===null?0:S.t,F.T),p=P.at(s,t),k=64/Math.max(s.u,1);
 if(S.arrows&&(S.t!==null||s.u)){const x=X(p.x),y=Y(p.y);arrow(x,y,x+p.vx*k,y,"#7fe3a4");arrow(x,y,x,y-p.vy*k,"#ffb0a3");arrow(x,y,x+p.vx*k,y-p.vy*k,"#ffc83d",4)}
 if(windy()&&S.t){const A=P.air(s,P.kOf(P.BALLS[S.ball])),q=A.p[Math.min(A.p.length-1,A.p.findIndex(z=>z.t>=t)<0?A.p.length-1:A.p.findIndex(z=>z.t>=t))];disc(X(q.x),Y(q.y),6,"#ffb454","#2b1a0c")}
 disc(X(p.x),Y(p.y),7,"#fff","#2b1a0c");
 say(T("dots",f(beat(F.T),3)),cw-10,20,{al:"r",s:13})}
const viewExplore=()=>{const s=shot(),l=[s,...S.old].map(P.facts);if(S.pair&&!s.h)l.push(P.facts({...s,a:90-s.a}));let x=Math.max(...l.map(k=>k.R)),y=Math.max(...l.map(k=>k.H));if(S.fan){x=Math.max(x,s.u*Math.sqrt(s.u**2+2*s.g*s.h)/s.g);y=Math.max(y,s.h+s.u**2/2/s.g)}
 view={x0:0,x1:up(Math.max(x*1.03,2)),y1:up(Math.max(y*1.03,1.5))}};
const sl=(k,a,b,st)=>`<label class="sl">${T({u:"speed",a:"angle",h:"height"}[k])}<output id="o-${k}"></output><input type="range" data-s="${k}" min="${a}" max="${b}" step="${st}" value="${S[k]}"></label>`;
const tick=k=>`<label class="tick"><input type="checkbox" data-c="${k}"${S[k]?" checked":""}>${T(k)}</label>`;
function panelExplore(){$("#ask").innerHTML="";$("#panel").innerHTML=`<div class="cols"><div>${sl("u",1,40,1)}${sl("a",0,90,1)}${sl("h",0,60,1)}<div class="row" style="margin:8px 0 12px"><button class="gold" data-a="fire">${T("fire")}</button><button data-a="clear">${T("clear")}</button></div>
<label class="sl">${T("time")}<output id="o-t"></output><input type="range" id="tm" min="0" max="1000" value="0"></label>
<div class="row" role="group" aria-label="${T("where")}">${["earth","moon","mars"].map(w=>`<button data-w="${w}">${T(w)}</button>`).join("")}</div>
${tick("arrows")}${tick("pair")}${tick("fan")}${tick("air")}<label class="sl" id="ballrow">${T("ball")} <select id="ball">${Object.keys(P.BALLS).map(b=>`<option value="${b}"${b===S.ball?" selected":""}>${T(b)}</option>`).join("")}</select></label></div>
<div><div class="facts" id="now"></div><div class="facts" id="facts"></div><div id="notes"></div><h2>${T("work")}</h2><ul class="work" id="work"></ul></div></div>`;refresh()}
function moment(){const F=P.facts(shot()),t=Math.min(S.t||0,F.T),p=P.at(shot(),t),d=(x,n=1)=>(x<-.04?"−":"")+Math.abs(x).toFixed(n);$("#tm").value=F.T?t/F.T*1000:0;$("#o-t").textContent=d(t,2)+" s";$("#tm").setAttribute("aria-valuetext",d(t,2)+" s");$("#now").innerHTML=[["nt",d(t,2)+" s"],["nx",d(p.x)+" m"],["ny",d(Math.max(0,p.y))+" m"],["nvx",d(p.vx)+" m/s"],["nvy",d(p.vy)+" m/s"]].map(([k,v])=>`<div><span>${T(k)}</span><b>${v}</b></div>`).join("")}
function refresh(){const s=shot(),F=P.facts(s);viewExplore();size();
 $("#o-u").textContent=S.u+" m/s";$("#o-a").textContent=S.a+"°";$("#o-h").textContent=S.h+" m";
 main.querySelectorAll("[data-w]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.w===S.where));$("#ballrow").hidden=!S.air||S.where!=="earth";
 $("#facts").innerHTML=[["T",f(F.T)+" s"],["R",f(F.R,1)+" m"],["H",f(F.H,1)+" m"]].map(([k,v])=>`<div><span>${T(k)}</span><b>${v}</b></div>`).join("");
 const n=[];if(S.pair)n.push(S.h?T("pairno"):S.a===45?T("pairsame"):T("pairnote",90-S.a));if(S.fan)n.push(T("fannote",S.u));if(S.air){if(S.where!=="earth")n.push(T("airoff"));else{const A=P.air(s,P.kOf(P.BALLS[S.ball]));n.push(T("airnote",A.R.toFixed(1),Math.abs(F.R-A.R).toFixed(1)))}}
 $("#notes").innerHTML=n.map(x=>`<p class="note">${x}</p>`).join("");
 const vx=f(S.u*P.cos(S.a)),vy=f(S.u*P.sin(S.a)),hh=S.h?S.h+" + ":"",g=s.g;
 $("#work").innerHTML=[T("w1",S.u,S.a,vx),T("w2",S.u,S.a,vy),T("w3",vy,g,f(F.H),hh),T("w4",vy,f(g/2,3),f(F.T),hh),T("w5",vx,f(F.T),f(F.R,1))].map(x=>`<li>${M(x)}</li>`).join("");
 moment()}

/* ---- challenges ---- */
/* the numbers as they appear in the question and the steps */
const SHOW={drop:n=>({u:n.u,H:f(n.H,1),t:n.t,t2:n.t**2,ans:n.ans}),
roof:n=>({u:n.u,H:n.H,u2:n.u**2,top:f(19.6*n.H,1),s:f(P.sin(n.ans),4),ans:f(n.ans,1)}),
apple:n=>({u:n.u,H:n.H,d:n.d,ans:f(n.ans,1)}),
castle:n=>{const y=a=>n.W*P.tan(a)-9.8*n.W**2/2/(n.u*P.cos(a))**2;return{u:n.u,R:n.R,W:n.W,w:n.w,s:f(P.sin(2*n.low),4),b1:f(2*n.low,2),b2:f(180-2*n.low,2),low:f(n.low,1),ans:f(n.ans,1),y1:f(y(n.low),1),y2:f(y(n.ans),1)}},
bar:n=>{const m=n.d*P.tan(n.a);return{d:n.d,a:n.a,m:f(m),k:f(m-2.5),t:f(Math.sqrt((m-2.5)/4.9),3),ans:f(n.ans,1)}},
hoop:n=>({u:n.u,A:f(n.A,3),c:f(n.A+.95,3),t1:f(n.t1,3),t2:f(n.t2,3),low:f(n.low,1),ans:f(n.ans,1),d1:f(P.C.hoop.cross(n,n.low).down,0),d2:f(P.C.hoop.cross(n,n.ans).down,0)})};
const setQ=id=>{Q={id,n:P.C[id].make(),tries:0,hints:0,won:false,shot:null}};
const off=()=>Q.id==="drop"?-(Q.shot?Q.shot.v:0):0;
function viewChal(){const n=Q.n,s=Q.shot,F=s&&P.facts(s.s);let v;
 if(Q.id==="drop")v={x0:-Math.max(n.ans*1.5,s?s.v*1.06:0),x1:Math.max(n.ans*.3,s?(n.ans-s.v)*1.08:0),y1:n.H*1.12};
 else if(Q.id==="roof")v={x0:-1.5,x1:P.facts(P.C.roof.shot(n,n.ans)).R*1.06,y1:n.H*1.12};
 else if(Q.id==="apple")v={x0:-1.2,x1:n.d+3,y1:n.H+3};
 else if(Q.id==="castle")v={x0:-4,x1:n.R*1.14,y1:P.facts(P.C.castle.shot(n,n.ans)).H*1.06};
 else if(Q.id==="bar")v={x0:-2,x1:n.d*1.3,y1:Math.max(8.5,P.facts(P.C.bar.shot(n,n.ans)).H*1.15)};
 else v={x0:-.7,x1:6.1,y1:5.6};
 if(s&&Q.id!=="drop"&&Q.id!=="hoop"){v.x1=Math.max(v.x1,Math.min(P.at(s.s,s.end).x*1.05,v.x1*2.2));v.y1=Math.max(v.y1,Math.min(F.H*1.05,v.y1*1.8))}
 view=v}
function drawChal(){const n=Q.n,id=Q.id,s=Q.shot,t=s?(fly?fly.t:s.end):0,G=Y(0),o=SHOW[id](n);sky("earth");
 if(id==="drop"){box(0,G,cw,GROUND,"#1c5f86");for(let i=0;i*46<cw;i++)box(i*46+(i%3)*9,G+9+(i%2)*11,18,2,"#ffffff66");
  const r=Math.max(13,3*sc);box(X(0)-r,G-5,2*r,9,"#d98a2b",4);person(X(0)-r*.45,G-4,24,"#c0392b",[2.4,9.5]);person(X(0)+r*.45,G-4,24,"#f4d35e",[-2.4,9.5]);
  /* the plane flies in, lets go, and carries on */
  const lead=fly&&fly.lead!==undefined?fly.lead:0,rel=s?-s.v:view.x0+(view.x1-view.x0)*.07,px=X(s?rel+n.u*t-n.u*lead:rel),py=Y(n.H);
  if(!s)dimY(X(0)+r+12>cw-70?X(0)-r-14:X(0)+r+12,py,G,o.H+" m",X(0)+r+12>cw-70?"r":"l");if(!s||fly&&t<=0)say(o.u+" m/s",px+24,py-20);
  if(s&&t>0){path(s.s,t,"#fff",3,null,rel);dots(s.s,t,rel)}
  c.save();c.translate(px,py-6);box(-24,-6,46,11,"#e8edef",6);c.fillStyle="#c0392b";c.beginPath();c.moveTo(-24,-3);c.lineTo(-31,-15);c.lineTo(-22,-15);c.lineTo(-14,-4);c.fill();box(-9,-2,18,4,"#8b999e",2);box(12,-4,6,4,"#2f7fb8",1);c.restore();
  {const p=s?P.at(s.s,Math.max(0,t)):{x:0,y:n.H},bx=s&&t>0?X(p.x+rel):px,by=s&&t>0?Y(p.y):py+3;box(bx-6,by-6,12,12,"#b07a3e",2);ln(bx-6,by,bx+6,by,"#5e3d17",2)}}
 else{land("earth");
 if(id==="roof"){const a=0,b=cw,y=Y(n.H);box(0,G,cw,GROUND,"#8a5a30");box(0,G,cw,5,"#c98d53");box(a,0,b,y,"#22333a");box(a,y-7,b,7,"#aeb9bd");for(let x=a;x<b;x+=44){ln(x,y-7,x+22,y-24,"#5b7a8c",3);ln(x+22,y-24,x+44,y-7,"#5b7a8c",3)}ln(a,y-24,b,y-24,"#5b7a8c",3);dimY(cw-70,y,G,o.H+" m");person(X(0)-12,G,Math.max(30,1.7*sc),"#2f7fb8")}
 if(id==="apple"){const x=X(n.d);box(x+1.1*sc,Y(n.H*.95),Math.max(9,.5*sc),G-Y(n.H*.95),"#6b4423");for(const[a,b,r]of[[.9,1,1.25],[2.1,.7,1.15],[1.5,1.7,1.35],[.35,1.35,.8]])disc(x+a*sc,Y(n.H+b),r*sc,"#2f7d3f");ln(x,Y(n.H),x,Y(n.H+.75),"#6b4423",2);
  dimX(X(0),x,o.d+" m");ln(x,G,x,Y(n.H),"#ffe29a",1.5,[4,5]);if(!s)say(o.H+" m",x-8,(G+Y(n.H))/2+5,{al:"r",c:"#ffe29a"})}
 if(id==="castle"){const x=X(n.W),w=Math.max(8,1.6*sc),y=Y(n.w);box(x,y+5,w,G-y-5,"#9aa3a6");for(let i=0;i<3;i++)box(x+i*(w-w/5)/2,y,w/5,6,"#9aa3a6");for(let k=y+14;k<G-3;k+=10)ln(x,k,x+w,k,"#6d777a",1);
  const r=Math.max(9,1.1*sc);c.fillStyle="#1d2326";c.beginPath();c.arc(X(n.R),G-r*.7,r,0,7);c.fill();box(X(n.R)-r*1.05,G-r*1.75,r*2.1,5,"#3b464b",2);if(Q.won&&!fly)for(let i=0;i<3;i++)disc(X(n.R)+(i-1)*7,G-r*2-6-(i%2)*7,4,"#ffb454");
  dimX(X(0),x,o.W+" m",G+13);ln(X(0),G+13,X(n.R),G+13,"#ffe29a",1.5);ln(X(n.R),G+8,X(n.R),G+18,"#ffe29a",1.5);say(o.R+" m",X(n.R),G+33,{c:"#ffe29a"});if(!s)say(o.w+" m",x-7,y+4,{al:"r",c:"#ffe29a"});
  const L=30,arm=s&&(fly?t>0:true)?70:150;box(X(0)-20,G-8,40,7,"#7a4a22",2);ln(X(0)-12,G-6,X(0),G-24,"#7a4a22",4);ln(X(0)+12,G-6,X(0),G-24,"#7a4a22",4);ln(X(0),G-22,X(0)+L*P.cos(arm),G-22-L*P.sin(arm),"#b07a3e",5)}
 if(id==="bar"){const x=X(n.d),y=Y(2.5),top=Y(6.8),dx=11;for(let i=1;i<5;i++)ln(x+dx/2,y+(G-y)*i/5,x+dx+14*i/5+4,y+(G-y)*i/5,"#ffffff55",1);ln(x+dx,y,x+dx+22,G,"#ffffff77",1.5);ln(x+dx,top-5,x+dx,G-5,"#dfe6e8",3);ln(x,top,x,G,"#fff",4);ln(x,y,x+dx,y-5,"#fff",4);
  dimX(X(0),x,o.d+" m");if(!s)say("2.5 m",x-9,y+4,{al:"r",c:"#ffe29a"});const h=Math.max(30,1.8*sc);person(X(0)-9,G,h,"#1f7a4d",[2.6,5]);ln(X(0)-9+h*.24,G-h*.5,X(0)+1,G-3,"#d9a566",4)}
 if(id==="hoop"){const x=X(n.d),y=Y(n.H),r=.23*sc,b=X(n.d+.39);box(0,G,cw,GROUND,"#9a6535");box(0,G,cw,5,"#d29a63");ln(b+.55*sc,G,b+.55*sc,Y(3.3),"#5b7a8c",8);ln(b+.55*sc,Y(3.3),b,Y(3.3),"#5b7a8c",6);box(b,Y(3.95),5,1.05*sc,"#fff",1);ln(x-r,y,b,y,"#e4572e",4);
  for(const k of[-1,-.5,0,.5,1])ln(x+k*r,y,x+k*r*.6,y+.42*sc,"#ffffffaa",1.5);ln(x-r*.8,y+.2*sc,x+r*.8,y+.2*sc,"#ffffffaa",1.5);
  dimX(X(0),x,"4.2 m");dimY(Math.min(cw-62,b+.55*sc+14),y,G,"3.05 m");person(X(0)-.22*sc,G,1.75*sc,"#2f7fb8",[1.6,11.6]);say("2.1 m",X(0)+16,Y(2.1)+18,{al:"l",c:"#ffe29a"})}
 if(id==="apple")gun(X(0),G-6,s?s.s.a:20,28);
 if(s){if(id==="apple"&&Q.won&&!fly)ln(X(0),G,X(n.d),Y(n.H),"#ffc83d",2,[7,6]);if(t>0){path(s.s,t,"#fff",3);dots(s.s,t)}}
 const p=s?P.at(s.s,Math.max(t,0)):{x:0,y:id==="hoop"?2.1:0};let x=X(p.x),y=Y(p.y);
 if(id==="apple"){const ay=s?Math.max(0,n.H-4.9*t*t):n.H;disc(X(n.d),Y(ay)-(ay?0:6),8,"#d0312d","#4d0f0d");ln(X(n.d),Y(ay)-(ay?0:6)-8,X(n.d)+3,Y(ay)-(ay?0:6)-13,"#2f7d3f",3);if(s){const v=P.at(s.s,t),a=Math.atan2(-v.vy,v.vx);c.save();c.translate(x,y);c.rotate(a);box(-18,-4,18,8,"#ff9d3c",4);c.restore()}}
 else if(id==="hoop")disc(x,y,Math.max(8,.12*sc),"#e07b2f","#4d2409");
 else if(id==="castle"){disc(x,y-(s?0:24),8,"#ef7d1a","#6b3205");}
 else disc(x,Math.min(y,G-5),id==="roof"?7:6,"#fff","#2b1a0c")}
 if(s&&!fly&&s.stop)mark(X(P.at(s.s,s.end).x+off()),Y(P.at(s.s,s.end).y))}
/* when the throw ends: where it lands, or what it hits first */
function ending(id,n,s,r){const F=P.facts(s),v=s.u*P.sin(s.a),vx=s.u*P.cos(s.a);let end=F.T,stop=false;
 if(id==="roof"&&r==="hit"){end=(v-Math.sqrt(Math.max(0,v*v-19.6*n.H)))/9.8;stop=true}
 if(id==="castle"&&r==="wall"){end=n.W/vx;if(P.at(s,end).y>n.w)end=(v+Math.sqrt(v*v-19.6*n.w))/9.8;stop=true}
 if(id==="apple"&&r==="yes")end=n.d/vx;
 if(id==="hoop"){const k=P.C.hoop.cross(n,s.a);if(r==="flat"||r==="rim"){end=k.t;stop=true}else if(r==="yes")end=P.facts({...s,h:n.h-2.45}).T;else{const t=(n.d+.39)/vx,y=P.at(s,t).y;if(t<F.T&&y>2.9&&y<3.95){end=t;stop="board"}}}
 return{end,stop}}
function panelChal(){const d=D.chal[Q.id],o=SHOW[Q.id](Q.n),u=P.C[Q.id].unit;$("#ask").innerHTML=`<h2>${d.name[ga]}</h2><p class="q">${M(fill(d.q,o))}</p><p>${T("takeg")} ${T(Q.id==="drop"?"whole":"one")}</p>`;
$("#panel").innerHTML=`<form class="ans"><label>${T("your")}<span><input type="text" inputmode="decimal" autocomplete="off" id="v">${u}</span></label><button class="gold">${T("go")}</button><button type="button" data-a="hint">${T("hint")}</button><button type="button" data-a="fresh">${T("fresh")}</button></form><p class="msg" role="status"></p><div id="steps"></div><p class="note" id="score"></p>`;stepsUp();scoreUp();viewChal();size()}
function stepsUp(){const d=D.chal[Q.id],o=SHOW[Q.id](Q.n);$("#steps").innerHTML=Q.hints?`<h3>${T("steps")}</h3><ol class="steps">${d.steps.slice(0,Q.hints).map(s=>`<li>${M(fill(s,o))}</li>`).join("")}</ol>`:"";const b=$("[data-a=hint]");if(b)b.disabled=Q.hints>=d.steps.length}
const scoreUp=()=>{const q=$("#score");if(q)q.textContent=T("score",IDS.filter(i=>kept.done[i]).length,IDS.filter(i=>kept.star[i]).length)};
const tell=(s,k="")=>{const m=$(".msg");m.className="msg "+k;m.textContent=s};
function attempt(){if(fly)return;const raw=$("#v").value.trim().replace(",",".").replace(/[°\sa-z/]+$/i,"").replace("−","-");if(!/^-?(\d+\.?\d*|\.\d+)$/.test(raw))return tell(T("type"),"n");
 const id=Q.id,C=P.C[id],n=Q.n,v=Number(raw);let[r,x]=id==="drop"&&(v<0||v>n.ans*4)?["type",0]:C.judge(n,v);
 if(r==="type")return tell(T("type"),"n");if(r==="silly")return tell(T("silly"),"n");if(r==="fast")return tell(D.chal[id].fast[ga],"n");
 const val=r==="yes"?n.ans:v,s=C.shot(n,val),e=ending(id,n,s,r);if(e.stop==="board")r="board";
 Q.shot={s,v:val,...e};tell("");viewChal();size();cv.scrollIntoView({block:"nearest",behavior:still?"auto":"smooth"});
 $("[data-a=hint]").disabled=$("[data-a=fresh]").disabled=true;
 run(e.end,id==="drop"?1.1:0,()=>{$("[data-a=fresh]").disabled=false;const first=!Q.tries&&!Q.hints&&!Q.won;
  if(r==="yes"){const star=first;Q.won=true;Q.hints=D.chal[id].steps.length;kept.done[id]=1;if(star)kept.star[id]=1;keep();tell(D.chal[id].yes[ga]+(star?" ⭐ "+T("star"):""),"y");navUp();scoreUp();party()}
  else{Q.tries++;tell(fill(D.chal[id][r],[f(x,r==="flat"||r==="rim"?0:x<.1?2:1)]),"n")}
  stepsUp();draw()})}
/* flies the ball: at real speed, or sped up so that it never takes more than about 3.5 s */
function run(end,lead,done){cancelAnimationFrame(frame);if(still){fly=null;done();return}const rate=Math.max(1,end/3.5),t0=performance.now();fly={t:0,lead};
 const go=now=>{const k=(now-t0)/1000;if(lead&&k<lead){fly.t=0;fly.lead=(lead-k)*rate}else{fly.lead=0;fly.t=Math.max(0,(k-lead)*rate)}if(fly.t>=end){fly=null;done();return}if(mode==="explore"){S.t=fly.t;moment()}draw();frame=requestAnimationFrame(go)};frame=requestAnimationFrame(go)}
function party(){if(still)return;const col=["#ffc83d","#7fe3a4","#ff8a75","#a8dcff","#fff"];bits=Array.from({length:60},(_,i)=>({x:cw/2+(Math.random()-.5)*cw*.5,y:ch*.45,vx:(Math.random()-.5)*7,vy:-3-Math.random()*6,c:col[i%5]}));const go=()=>{if(!bits.length)return;for(const b of bits){b.x+=b.vx;b.y+=b.vy;b.vy+=.25}bits=bits.filter(b=>b.y<ch);draw();requestAnimationFrame(go)};go()}

/* ---- getting around ---- */
function navUp(){$(".nav").innerHTML=[["explore",T("explore"),""],...IDS.map(i=>[i,D.chal[i].name[ga],kept.star[i]?` <span role="img" aria-label="${T("starA")}">⭐</span>`:kept.done[i]?` <span role="img" aria-label="${T("doneA")}">✓</span>`:""])].map(([i,n,m])=>`<button data-m="${i}" aria-pressed="${i===mode}">${n}${m}</button>`).join("")}
function open(id){cancelAnimationFrame(frame);fly=null;bits=[];mode=IDS.includes(id)?id:"explore";if(id==="air")S.air=true;if(mode!=="explore")setQ(mode);navUp();mode==="explore"?panelExplore():panelChal()}
main.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.m){const same=location.hash.slice(1)===d.m;if(same)open(d.m);else location.hash=d.m;const n=$(`[data-m="${d.m}"]`);if(n)n.focus()}
 else if(d.w){S.where=d.w;S.old=[];S.t=null;stopFly();refresh()}
 else if(d.a==="fire"){stopFly();const s=shot(),e=P.facts(s).T;if(e<=0)return;S.t=0;cv.scrollIntoView({block:"nearest",behavior:still?"auto":"smooth"});run(e,0,()=>{S.t=e;S.old=S.old.filter(o=>JSON.stringify(o)!==JSON.stringify(s));S.old.push(s);if(S.old.length>6)S.old.shift();moment();draw()})}
 else if(d.a==="clear"){S.old=[];S.t=null;stopFly();refresh()}
 else if(d.a==="hint"){Q.hints++;stepsUp()}
 else if(d.a==="fresh"){setQ(Q.id);panelChal();$("#v").focus({preventScroll:true})}});
const stopFly=()=>{cancelAnimationFrame(frame);fly=null};
main.addEventListener("input",e=>{const d=e.target.dataset;if(d.s){stopFly();S[d.s]=Number(e.target.value);S.t=null;refresh()}else if(e.target.id==="tm"){stopFly();S.t=e.target.value/1000*P.facts(shot()).T;moment();draw()}});
main.addEventListener("change",e=>{const d=e.target.dataset;if(d.c){S[d.c]=e.target.checked;refresh()}else if(e.target.id==="ball"){S.ball=e.target.value;refresh()}});
main.addEventListener("submit",e=>{e.preventDefault();attempt()});
addEventListener("hashchange",()=>open(location.hash.slice(1)));
let was=0;new ResizeObserver(()=>{if(main.clientWidth!==was){was=main.clientWidth;size()}}).observe(main);
open(location.hash.slice(1));document.fonts&&document.fonts.ready.then(draw)})();

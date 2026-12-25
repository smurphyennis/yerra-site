/* The critical path lab's screen: drawing a network, filling in times and floats, the Gantt chart, the workers and the delays.
   engine.js does the sums, data.js has the words. The page address keeps the place: #half is a puzzle, #musical-gantt a project's step. */
(()=>{"use strict";
const E=window.CPA,D=window.CPA_DATA,ga=/[?&]ga\b/.test(location.search)?1:0,main=document.getElementById("app-cpa"),$=(s,b=main)=>b.querySelector(s),$$=(s,b=main)=>[...b.querySelectorAll(s)];
const T=(k,...a)=>D.t[k][ga].replace(/\{(\d)\}/g,(_,i)=>a[i]),days=n=>n===1?T("day1"):T("days",n);
const list=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" "+T("and")+" "+a.at(-1);
if(ga){document.documentElement.lang="ga";document.title=T("title")+" - Yerra";const s=(i,t,h,l)=>{const a=document.getElementById(i);a.textContent=t;a.href=h;if(l)a.lang=l};s("n0","Baile Yerra","../");s("n1","Matamaitic Fheidhmeach","../matamaitic-fheidhmeach/#scheduling");s("n2","English","?en","en")}
document.getElementById("n2").addEventListener("click",e=>{e.currentTarget.hash=location.hash});
/* what's kept on this device: which steps are done */
const KEY="yerra-critical-path";let kept={};try{const k=JSON.parse(localStorage.getItem(KEY));if(k&&typeof k==="object")kept=k}catch{}
const STEPS=["net","times","float","gantt","workers","late"];
const tidy=(p,z)=>{const mx=Math.max(...Object.values(p.nodes).map(n=>n[0])),h=p.h||2,at=([x,y])=>[x/mx,y/h];
 return{...p,z,mx,h,acts:p.acts.map(([id,what,dep,t])=>({id,what,after:[...dep],t})),nodes:Object.fromEntries(Object.entries(p.nodes).map(([k,n])=>[k,at(n)])),arrows:p.arrows.map(([a,u,v,c,side],i)=>({a,u,v,i,side,...(c?{c:at(c)}:{})}))}};
const PZ=D.PUZZLES.map(p=>tidy(p,1)),PJ=D.PROJECTS.map(p=>tidy(p,0)),ALL=[...PZ,...PJ],S={};
let P=ALL[0],step="net",redraw=()=>{};
/* everything the student has done on a project so far. New times wipe all but the drawing */
const state=p=>S[p.id]||(S[p.id]={draw:null,len:Object.fromEntries(p.acts.map(a=>[a.id,a.t||0])),...blank()});
const blank=()=>({box:{},pick:new Set(),pathok:0,fl:{},gantt:null,gok:0,day:null,work:null,ask:null});
const mark=()=>{kept[P.z?P.id:P.id+"-"+step]=1;try{localStorage.setItem(KEY,JSON.stringify(kept))}catch{}nav()};

main.innerHTML=`<h1>${T("title")}</h1><p class="lead">${T("lead")}</p><div class="nav"></div><div id="panel"></div>
<section class="more"><h2>${T("ideas")}</h2>${D.ask.map(([q,a])=>`<details><summary>${q[ga]}</summary><p>${a[ga]}</p></details>`).join("")}<p class="about">${T("about")}</p></section>`;
const panel=$("#panel"),tick=k=>kept[k]?" ✓":"";
function nav(){$(".nav").innerHTML=`<select aria-label="${T("choose")}">${[["pz",PZ],["pj",PJ]].map(([k,a])=>`<optgroup label="${T(k)}">${a.map(p=>`<option value="${p.id}"${p===P?" selected":""}>${p.name[ga]}${(p.z?kept[p.id]:STEPS.every(s=>kept[p.id+"-"+s]))?" ✓":""}</option>`).join("")}</optgroup>`).join("")}</select><h3>${T("pz")}</h3><div class="row">${PZ.map(p=>`<button data-p="${p.id}" aria-pressed="${p===P}">${p.name[ga]}${tick(p.id)}</button>`).join("")}</div><h3 style="margin-top:14px">${T("pj")}</h3><div class="row">${PJ.map(p=>`<button data-p="${p.id}" aria-pressed="${p===P}">${p.name[ga]}${STEPS.every(s=>kept[p.id+"-"+s])?" ✓":""}</button>`).join("")}</div>`;
 for(const b of $$(".steps button"))b.textContent=T(b.dataset.s)+tick(P.id+"-"+b.dataset.s)}
$(".nav").addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(b){go(b.dataset.p);$(`[data-p="${P.id}"]`).focus()}});
$(".nav").addEventListener("change",e=>{go(e.target.value);$(".nav select").focus()});
function go(id,s){const p=ALL.find(p=>p.id===id)||ALL[0];if(p!==P&&!s)s="net";P=p;step=!P.z&&STEPS.includes(s)?s:"net";const h="#"+P.id+(step==="net"?"":"-"+step);if(location.hash!==h)history.replaceState(null,"",location.pathname+location.search+h);nav();show()}
const fromHash=()=>{const[id,s]=location.hash.slice(1).split("-");go(id,s)};

/* ---- drawing a network ---- */
const BW=56,BH=66;
/* turns a place [along, across] into pixels. The time line runs across a wide screen, and down a narrow one */
function frame(host,H){const W=host.clientWidth,v=W<700,h=H||(v?84+P.mx*112:100+P.h*118),mx=v?44:48,my=v?42:50;
 return{W,H:h,v,px:([x,y])=>v?[mx+y*(W-2*mx),my+x*(h-2*my)]:[mx+x*(W-2*mx),my+y*(h-2*my)],un:([a,b])=>v?[(b-my)/(h-2*my),(a-mx)/(W-2*mx)]:[(a-mx)/(W-2*mx),(b-my)/(h-2*my)]}}
/* one arrow from p to q, bent towards c, stopping at the edge of each box (or circle, when r is given) */
function arrow(p,q,c,text,cls,data,r,flip){const m=c||[(p[0]+q[0])/2,(p[1]+q[1])/2],at=t=>[0,1].map(i=>(1-t)*(1-t)*p[i]+2*t*(1-t)*m[i]+t*t*q[i]);
 const clear=(s,o)=>r?Math.hypot(s[0]-o[0],s[1]-o[1])>r:Math.abs(s[0]-o[0])>BW/2+1||Math.abs(s[1]-o[1])>BH/2+1;
 const pts=Array.from({length:81},(_,i)=>at(i/80)).filter(s=>clear(s,p)&&clear(s,q));if(pts.length<4)return"";
 const k=Math.floor(pts.length/2),a=pts[k],b=pts[k-1],L=Math.hypot(a[0]-b[0],a[1]-b[1])||1,ux=(a[0]-b[0])/L,uy=(a[1]-b[1])/L;
 let nx=uy,ny=-ux;if(Math.abs(ux)<.35?nx<0:ny>0){nx=-nx;ny=-ny}if(flip){nx=-nx;ny=-ny}
 const off=Math.abs(nx)*(text.length*4.8)+Math.abs(ny)*9+7,f=n=>n.toFixed(1),d="M"+pts.map(s=>s.map(f).join(" ")).join("L"),h=[[7,0],[-6,6.5],[-6,-6.5]].map(([x,y])=>f(a[0]+x*ux-y*uy)+","+f(a[1]+x*uy+y*ux)).join(" ");
 return`<g class="e${text?"":" d"} ${cls}" ${data}><path class="hit" d="${d}"/><path d="${d}"/><polygon points="${h}"/>${text?`<text x="${f(a[0]+nx*off)}" y="${f(a[1]+ny*off+5.5)}" text-anchor="middle">${text}</text>`:""}</g>`}
const caps=(F,s,z)=>[[s,"start"],[z,"end"]].map(([p,k])=>p?`<text class="cap" ${F.v?`x="${p[0]-BW/2-8}" y="${p[1]+5}" text-anchor="end"`:`x="${p[0]}" y="${p[1]+BH/2+17}" text-anchor="middle"`}>${T(k)}</text>`:"").join("");
const first=t=>t.ns[0],last=t=>t.ns.find(n=>!P.arrows.some(e=>e.u===n));
/* the lab's own network, with a box of two times at every event. o.crit colours the critical path, o.inputs makes the boxes blank */
function net(host,t,len,o={}){const F=frame(host),at=n=>F.px(P.nodes[n]),t0=E.times(P.arrows,len);
 host.innerHTML=`<svg viewBox="0 0 ${F.W} ${F.H}" height="${F.H}" role="img" aria-label="${T("network")}">${P.arrows.map(e=>arrow(at(e.u),at(e.v),e.c&&F.px(e.c),e.a?`${e.a}(${len[e.a]})`:"",o.crit&&t0.crit(e)||o.on&&o.on.has(e.a)?"crit":"",`data-a="${e.a}"`,0,e.side===(F.v?"v":"h"))).join("")}
 ${t.ns.map(n=>{const[x,y]=at(n);return`<g class="n ${o.crit&&t.early[n]===t.late[n]?"crit":""}"><rect x="${x-BW/2}" y="${y-BH/2}" width="${BW}" height="${BH}"/><line x1="${x-BW/2}" x2="${x+BW/2}" y1="${y}" y2="${y}"/>${o.inputs?"":`<text x="${x}" y="${y-10}">${t.early[n]}</text><text x="${x}" y="${y+23}">${t.late[n]}</text>`}</g>`}).join("")}${caps(F,at(first(t)),at(last(t)))}</svg>`;
 if(o.inputs)t.ns.forEach((n,i)=>["e","l"].forEach(k=>{const[x,y]=at(n),b=document.createElement("input");b.type="text";b.inputMode="numeric";b.autocomplete="off";b.maxLength=3;b.dataset.k=n+"-"+k;b.setAttribute("aria-label",T("evn",i+1)+", "+T("l"+k));b.style.left=x-BW/2+"px";b.style.top=y-(k==="e"?33:0)+"px";host.append(b)}));
 return F}

/* ---- the parts of the panel ---- */
const table=()=>`<table><thead><tr><th>${T("act")}</th>${P.z?"":`<th>${T("what")}</th>`}<th>${T("dep")}</th>${P.z?"":`<th>${T("time")}</th>`}</tr></thead><tbody>${P.acts.map(a=>`<tr><td><b>${a.id}</b></td>${P.z?"":`<td>${a.what[ga]}</td>`}<td>${a.after.join(", ")||T("none")}</td>${P.z?"":`<td>${state(P).len[a.id]}</td>`}</tr>`).join("")}</tbody></table>`;
const say=(s,ok,box=$(".msg",panel))=>{box.className="msg"+(ok===1?" y":ok===0?" n":"");box.textContent=s};
const btn=(id,k,c="")=>`<button id="${id}" class="${c}">${T(k)}</button>`,MSG=`<p class="msg" role="status"></p>`;
function show(){redraw=()=>{};const st=state(P);
 const head=P.z?"":`<div class="steps" role="group" aria-label="${T("steps")}">${STEPS.map(s=>`<button data-s="${s}" aria-pressed="${s===step}">${T(s)}${tick(P.id+"-"+s)}</button>`).join("")}</div><div class="row">${btn("fresh","newt")}${btn("orig","oldt")}</div>`;
 panel.innerHTML=head+`<div id="body"></div>`+(P.z||step==="net"?"":`<details><summary>${T("table")}</summary>${table()}</details>`);
 if(!P.z){$(".steps").onclick=e=>{const b=e.target.closest("[data-s]");if(b){go(P.id,b.dataset.s);$(`[data-s="${step}"]`).focus()}};
  const set=len=>{Object.assign(st,blank());st.len=len;show()};$("#fresh").onclick=()=>{set(E.fresh(P.acts,P.arrows,st.len));$("#fresh").focus()};$("#orig").onclick=()=>{set(Object.fromEntries(P.acts.map(a=>[a.id,a.t])));$("#orig").focus()}}
 SHOW[step]($("#body"),st,E.times(P.arrows,st.len))}
const SHOW={
/* 1. draw the network from its table */
net(body,st){const b=st.draw||(st.draw={nodes:{s:[0,.5]},edges:[],n:1,hist:[],done:0});let tool=(P.acts.find(a=>!b.edges.some(e=>e.a===a.id))||{}).id,from=null,sel=null,bad=[],tmp=null,F,down=null;
 if(tool===undefined)tool=null;
 body.innerHTML=`<p class="q">${T("nask")}</p><p>${T("nhow")}</p>${P.from?`<p>${P.from[ga]}</p>`:""}${table()}<div class="row chips">${P.acts.map(a=>`<button class="chip" data-t="${a.id}">${a.id}</button>`).join("")}<button class="chip" data-t="">${T("dummy")}</button><button class="chip" data-t="-">${T("move")}</button></div>${MSG}<div class="stage build"></div><div class="row">${btn("ok","check","gold")}${btn("undo","undo")}${btn("del","del")}${btn("add","addev")}${btn("clear","clear")}${btn("showme","show")}</div><div id="after"></div>`;
 const stage=$(".stage",body),keep=()=>{const{hist,...r}=b;hist.push(JSON.stringify(r));if(hist.length>60)hist.shift()};
 const tell=()=>say(b.done?"":sel?T("msel",sel.a||T("dummy")):tool===null?P.acts.every(a=>b.edges.some(e=>e.a===a.id))?T("mall"):T("m0"):T(from?"m2":"m1",tool||T("dummy")));
 const after=()=>{$("#after").innerHTML=b.done?`<div class="done"><b>${b.done===2?T("nshow"):T("nok")}</b> ${P.why?P.why[ga]:T("nown")}</div><button id="next">${T(P.z?"nextp":"next")}</button>`:"";
  if(b.done)$("#next").onclick=()=>{P.z?go(ALL[ALL.indexOf(P)+1].id):go(P.id,"times");$("#panel").scrollIntoView({block:"start"})}};
 const draw=()=>{F=frame(stage,stage.clientWidth<700?(P.z?430:560):P.z?330:400);const at=n=>F.px(b.nodes[n]),focus=document.activeElement&&document.activeElement.dataset.n;
  const bend=(e,i)=>{if(e.c)return F.px(e.c);const tw=b.edges.filter(d=>[d.u,d.v].sort().join()===[e.u,e.v].sort().join());if(tw.length<2)return null;const p=at(e.u),q=at(e.v),L=Math.hypot(q[0]-p[0],q[1]-p[1])||1,k=(tw.indexOf(e)-(tw.length-1)/2)*90*(e.u<e.v?1:-1);return[(p[0]+q[0])/2-(q[1]-p[1])/L*k,(p[1]+q[1])/2+(q[0]-p[0])/L*k]};
  const ids=Object.keys(b.nodes);
  stage.innerHTML=`<svg viewBox="0 0 ${F.W} ${F.H}" height="${F.H}" role="group" aria-label="${T("stage")}">${b.edges.map((e,i)=>arrow(at(e.u),at(e.v),bend(e),e.a||"",bad.includes(e)?"bad":sel===e?"sel":"",`data-i="${i}"`,18)).join("")}${tmp?`<line x1="${at(tmp.u)[0]}" y1="${at(tmp.u)[1]}" x2="${tmp.x}" y2="${tmp.y}" stroke="#d9a000" stroke-width="3" stroke-dasharray="${tool?"":"6 6"}"/>`:""}
  ${ids.map((n,i)=>{const[x,y]=at(n);return`<g class="n ${from===n?"from":""}" data-n="${n}" tabindex="0" role="button" aria-label="${T("evn",i+1)}"><circle cx="${x}" cy="${y}" r="16"/></g>`}).join("")}<text class="cap" x="${at("s")[0]}" y="${at("s")[1]+(F.v?-22:34)}" text-anchor="middle">${T("start")}</text></svg>`;
  if(focus){const g=$(`[data-n="${focus}"]`,stage);if(g)g.focus()}
  stage.classList.toggle("mv",tool===null);for(const c of $$(".chip",body)){const t=c.dataset.t==="-"?null:c.dataset.t;c.setAttribute("aria-pressed",t===tool);c.classList.toggle("in",!!t&&b.edges.some(e=>e.a===t))}
  $("#del").disabled=!sel;$("#undo").disabled=!b.hist.length};
 const prune=()=>{for(const n in b.nodes)if(n!=="s"&&!b.nodes[n][2]&&!b.edges.some(e=>e.u===n||e.v===n))delete b.nodes[n]};
 const fresh=()=>{bad=[];sel=null;b.done=0;after()};
 const add=([x,y],loose)=>{const id="n"+b.n++;b.nodes[id]=[Math.max(0,Math.min(1,x)),Math.max(0,Math.min(1,y)),loose?1:0];return id};
 /* put the chosen arrow in from event u to event v (or to a new event at a place), then move on to the next letter */
 const join=(u,v)=>{keep();if(typeof v!=="string")v=add(v);if(tool)b.edges=b.edges.filter(e=>e.a!==tool);b.edges.push({a:tool,u,v});for(const n of[u,v])if(b.nodes[n])b.nodes[n].length=2;prune();fresh();from=null;
  const left=P.acts.find(a=>!b.edges.some(e=>e.a===a.id));tool=left?left.id:null;draw();tell()};
 const tap=(n,place,e)=>{if(tool===null){sel=e===undefined?null:b.edges[e];bad=[];draw();tell();return}
  if(!from){if(n){from=n;bad=[]}draw();tell();return}
  if(n===from){from=null;draw();tell();return}
  if(n||place)join(from,n||place)};
 const spot=e=>{const r=stage.firstChild.getBoundingClientRect();return[(e.clientX-r.left)*F.W/r.width,(e.clientY-r.top)*F.H/r.height]},near=p=>{let best=null,d=30;for(const n in b.nodes){const q=F.px(b.nodes[n]),k=Math.hypot(p[0]-q[0],p[1]-q[1]);if(k<d){d=k;best=n}}return best};
 stage.onpointerdown=e=>{if(e.button)return;const p=spot(e),n=near(p),i=e.target.closest("[data-i]");down={p,n,i:i&&i.dataset.i,far:0,was:JSON.stringify({nodes:b.nodes})};try{stage.setPointerCapture(e.pointerId)}catch{}};
 stage.onpointermove=e=>{if(!down)return;const p=spot(e);if(!down.far&&Math.hypot(p[0]-down.p[0],p[1]-down.p[1])<10)return;if(!down.n){down.far=1;return}
  if(tool===null){if(!down.far)keep();const[x,y]=F.un(p),z=b.nodes[down.n];z[0]=Math.max(0,Math.min(1,x));z[1]=Math.max(0,Math.min(1,y));for(const d of b.edges)if(d.u===down.n||d.v===down.n)delete d.c}else tmp={u:down.n,x:p[0],y:p[1]};down.far=1;draw()};
 stage.onpointerup=e=>{if(!down)return;const d=down,p=spot(e),n=near(p);down=null;tmp=null;
  if(d.far&&d.n){if(tool===null)return;if(n===d.n)draw();else{from=null;join(d.n,n||F.un(p))}return}
  if(d.far)return;tap(d.n,F.un(p),d.i===null?undefined:d.i)};
 stage.onpointercancel=()=>{down=tmp=null;draw()};
 stage.onkeydown=e=>{const g=e.target.closest("[data-n]");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();tap(g.dataset.n)}};
 $(".chips",body).onclick=e=>{const c=e.target.closest("[data-t]");if(!c)return;tool=c.dataset.t==="-"?null:c.dataset.t;from=sel=null;draw();tell()};
 $("#undo").onclick=()=>{const h=b.hist.pop();if(!h)return;Object.assign(b,JSON.parse(h));from=null;fresh();const left=P.acts.find(a=>!b.edges.some(e=>e.a===a.id));tool=left?left.id:null;draw();tell()};
 $("#del").onclick=()=>{keep();b.edges=b.edges.filter(e=>e!==sel);prune();fresh();draw();tell()};
 $("#add").onclick=()=>{keep();const spots=[[.35,.15],[.35,.85],[.65,.15],[.65,.85],[.5,.5],[.95,.5],[.8,.5],[.2,.3],[.2,.7]],free=q=>Object.values(b.nodes).every(z=>Math.hypot(z[0]-q[0],z[1]-q[1])>.12);add(spots.find(free)||[Math.random(),Math.random()],1);b.done=0;after();draw();tell()};
 $("#clear").onclick=()=>{keep();b.nodes={s:[0,.5]};b.edges=[];from=null;fresh();tool=P.acts[0].id;draw();tell()};
 $("#showme").onclick=()=>{keep();b.nodes=Object.fromEntries(Object.entries(P.nodes).map(([k,n])=>[k,[...n]]));b.edges=P.arrows.map(({a,u,v,c})=>({a,u,v,...(c?{c}:{})}));from=null;tool=null;fresh();b.done=2;draw();tell();after()};
 $("#ok").onclick=()=>{const r=E.check(b.edges,P.acts,"s");from=null;sel=null;bad=[];b.done=0;
  if(!r){const mine=b.edges.filter(e=>!e.a).length,best=P.arrows.filter(e=>!e.a).length;b.done=1;tool=null;mark();draw();after();say(mine>best?T("nmany",mine,best):"",1);return}
  const[k,x,y]=r;if(k==="miss"){tool=x[0];say(T("e_miss",x.join(", ")),0)}else{if(k==="wait"||k==="free"){bad=y;say(T("e_"+k,x[0],x[1]),0)}else{bad=x;say(T("e_"+k,...x.map(e=>e.a||T("dummy"))),0)}}draw();after()};
 redraw=draw;draw();tell();after()},
/* 2. fill in the early and late times */
times(body,st,t){body.innerHTML=`<p class="q">${T("task")}</p><p>${T("thow")}</p><div class="stage"></div>${MSG}<div class="row">${btn("ok","check","gold")}${btn("hint","hint")}${btn("showme","show")}${btn("clear","clear")}${btn("next","next")}</div>`;
 const stage=$(".stage",body),right=k=>{const[n,w]=k.split("-");return w==="e"?t.early[n]:t.late[n]},inp=k=>$(`[data-k="${k}"]`,stage);
 const colour=()=>{for(const b of $$("input",stage)){const v=b.value.trim();b.className=v===""?"":+v===right(b.dataset.k)?"y":"n"}};
 const draw=()=>{net(stage,t,st.len,{inputs:1});for(const b of $$("input",stage)){b.value=st.box[b.dataset.k]??"";b.oninput=()=>{st.box[b.dataset.k]=b.value;b.className=""}}if(st.seen)colour()};
 const all=[...t.ns.map(n=>n+"-e"),...[...t.ns].reverse().map(n=>n+"-l")],good=k=>(st.box[k]??"").trim()!==""&&+st.box[k]===right(k);
 $("#ok").onclick=()=>{st.seen=1;colour();const y=all.filter(good).length,e=all.filter(k=>!(st.box[k]??"").trim()).length;if(y===all.length){mark();say(T("tok",days(t.end)),1)}else say(T("tno",y,all.length-y-e,e),0)};
 $("#hint").onclick=()=>{const k=all.find(k=>!good(k));if(!k){$("#ok").click();return}const[n,w]=k.split("-"),L=e=>e.a?st.len[e.a]:0,ins=P.arrows.filter(e=>e.v===n),outs=P.arrows.filter(e=>e.u===n),v=right(k);
  st.box[k]=String(v);inp(k).value=v;$$("input",stage).forEach(b=>b.classList.remove("now"));inp(k).className="now";
  const ways=w==="e"?ins.map(e=>`${t.early[e.u]} + ${L(e)} = ${t.early[e.u]+L(e)}`):outs.map(e=>`${t.late[e.v]} − ${L(e)} = ${t.late[e.v]-L(e)}`);
  say(w==="e"?!ins.length?T("h0"):T(ins.length>1?"h2":"h1",list(ways),v):!outs.length?T("h3",v):T(outs.length>1?"h5":"h4",list(ways),v))};
 $("#showme").onclick=()=>{all.forEach(k=>st.box[k]=String(right(k)));st.seen=1;draw();say(T("tall"))};
 $("#clear").onclick=()=>{st.box={};st.seen=0;draw();say("")};$("#next").onclick=()=>go(P.id,"float");
 redraw=draw;draw()},
/* 3. pick the critical path, then work out the floats */
float(body,st,t){const ids=P.acts.map(a=>a.id),crit=ids.filter(i=>!t.A[i].f),sum=i=>{const x=t.A[i];return[i,x.lf,x.es,x.t,x.f]};
 body.innerHTML=`<p class="q">${T("cask")}</p><div class="stage pick"></div><div class="row chips">${ids.map(i=>`<button class="chip" data-t="${i}">${i}</button>`).join("")}</div>${MSG}<div class="row">${btn("ok","check","gold")}${btn("showme","show")}</div><hr><p class="q">${T("fask")}</p><p>${T("frule")}</p>
 <table class="ft"><thead><tr><th>${T("act")}</th><th>${T("flf")}</th><th>${T("fes")}</th><th>${T("ft")}</th><th>${T("ff")}</th></tr></thead><tbody>${ids.map(i=>`<tr data-r="${i}"><td><b>${i}</b></td><td></td><td></td><td>${st.len[i]}</td><td><input type="text" inputmode="numeric" autocomplete="off" maxlength="3" aria-label="${T("ff")}, ${i}"></td></tr>`).join("")}</tbody></table>${MSG}<div class="row">${btn("ok2","check","gold")}${btn("hint","hint")}${btn("show2","show")}${btn("next","next")}</div>`;
 const stage=$(".stage",body),m2=$$(".msg",body)[1],row=i=>$(`[data-r="${i}"]`,body);
 const draw=()=>{net(stage,t,st.len,st.pathok?{crit:1}:{on:st.pick});for(const c of $$(".chip",body))c.setAttribute("aria-pressed",st.pick.has(c.dataset.t))};
 const flip=i=>{st.pathok=0;st.pick.has(i)?st.pick.delete(i):st.pick.add(i);draw();say("")};
 stage.onclick=e=>{const g=e.target.closest("[data-a]");if(g&&g.dataset.a)flip(g.dataset.a)};$(".chips",body).onclick=e=>{const c=e.target.closest("[data-t]");if(c)flip(c.dataset.t)};
 const won=()=>{st.pathok=1;draw();const p=t.paths.map(p=>p.join(" → "));say(p.length>1?T("cmany",list(p)):T("cok",p[0]),1)};
 const both=()=>{if(st.pathok&&st.flok)mark()};
 $("#ok").onclick=()=>{const x=[...st.pick].find(i=>t.A[i].f);if(x){const e=P.arrows.find(e=>e.a===x);say(T(t.early[e.u]===t.late[e.u]&&t.early[e.v]===t.late[e.v]?"ctrap":"cextra",...sum(x)),0);return}
  if(crit.some(i=>!st.pick.has(i))){say(T(st.pick.size?"cmiss":"cask"),0);return}won();both()};
 $("#showme").onclick=()=>{st.pick=new Set(crit);won()};
 const fill=i=>{row(i).cells[1].textContent=t.A[i].lf;row(i).cells[2].textContent=t.A[i].es};
 const good=i=>(st.fl[i]??"").trim()!==""&&+st.fl[i]===t.A[i].f;
 ids.forEach(i=>{const b=$("input",row(i));b.value=st.fl[i]??"";b.oninput=()=>{st.fl[i]=b.value;st.flok=0;row(i).className=""}});
 const look=()=>{for(const i of ids){const v=(st.fl[i]??"").trim();row(i).className=v===""?"":good(i)?"y":"n";if(good(i))fill(i)}};
 $("#ok2").onclick=()=>{look();const y=ids.filter(good).length,e=ids.filter(i=>!(st.fl[i]??"").trim()).length;if(y===ids.length){st.flok=1;both();say(T("fok",t.end),1,m2)}else say(T("tno",y,ids.length-y-e,e),0,m2)};
 $("#hint").onclick=()=>{const i=ids.find(i=>!good(i));if(!i){$("#ok2").click();return}st.fl[i]=String(t.A[i].f);$("input",row(i)).value=t.A[i].f;look();say(T("fhint",...sum(i)),2,m2)};
 $("#show2").onclick=()=>{ids.forEach(i=>{st.fl[i]=String(t.A[i].f);$("input",row(i)).value=t.A[i].f});look();say(T("frule"),2,m2)};
 $("#next").onclick=()=>go(P.id,"gantt");redraw=draw;draw()},
/* 4. build the Gantt chart, then read it */
gantt(body,st,t){const rows=lanes(t),free=rows.slice(1).flat().filter(i=>t.A[i].f),g=st.gantt||(st.gantt=Object.fromEntries(free.map(i=>[i,{s:0,e:st.len[i]}])));let on=free[0];
 body.innerHTML=`<p class="q">${T("gask")}</p><p>${T("ghow")}</p><div class="stage chart"></div><div class="row chips">${free.map(i=>`<button class="chip" data-t="${i}">${i}</button>`).join("")}${stepper("s")}${stepper("e")}</div>${MSG}<div class="row">${btn("ok","check","gold")}${btn("showme","show")}${btn("clear","clear")}${btn("next","next")}</div><div id="after"></div><details open><summary>${T("network")}</summary><div class="stage" id="ref"></div></details>`;
 const stage=$(".stage",body);
 const move=(i,w,v)=>{const L=st.len[i],x=g[i],tight=x.e===x.s+L;if(w==="s"){x.s=Math.max(0,Math.min(t.end-L,v));if(tight||x.e<x.s+L)x.e=x.s+L}else x.e=Math.max(x.s+L,Math.min(t.end,v));st.gok=0;draw();after()};
 const draw=()=>{chart(stage,t,st.len,rows,{start:i=>g[i]?g[i].s:t.A[i].es,box:i=>g[i]&&g[i].e,on,knob:1,grab:(i,w)=>{on=i;const from=g[i][w];return d=>move(i,w,from+d)},span:st.gok&&st.day?st.day.x:null});
  for(const c of $$(".chips .chip",body))c.setAttribute("aria-pressed",c.dataset.t===on);if(on){stepSet("s",T("bs",on),g[on].s);stepSet("e",T("be",on),g[on].e)}};
 $(".chips",body).onclick=e=>{const c=e.target.closest(".chip"),b=e.target.closest("[data-d]");if(c){on=c.dataset.t;draw()}else if(b)move(on,b.dataset.w,g[on][b.dataset.w]+ +b.dataset.d)};
 /* reading the chart: which activities could be on in one day of the time line */
 const may=x=>P.acts.map(a=>a.id).filter(i=>t.A[i].es<=x&&t.A[i].lf>x);
 const pickDay=()=>{const c=Array.from({length:t.end},(_,x)=>x).filter(x=>may(x).length>1&&(!st.day||st.day.x!==x));st.day={x:c[Math.floor(Math.random()*c.length)]??0,pick:new Set(),ok:0}};
 const after=()=>{const box=$("#after");if(!st.gok){box.innerHTML="";return}if(!st.day)pickDay();const d=st.day;
  box.innerHTML=`<hr><p class="q">${T("dask",d.x,d.x+1)}</p><div class="row">${P.acts.map(a=>`<button class="chip" data-t="${a.id}" aria-pressed="${d.pick.has(a.id)}">${a.id}</button>`).join("")}</div>${MSG}<div class="row">${btn("ok2","check","gold")}${btn("again","dnew")}</div>`;
  const m=$(".msg",box);box.onclick=e=>{const c=e.target.closest(".chip");if(!c)return;const i=c.dataset.t;d.pick.has(i)?d.pick.delete(i):d.pick.add(i);c.setAttribute("aria-pressed",d.pick.has(i));say("",2,m)};
  $("#ok2").onclick=()=>{const w=may(d.x),y=w.length===d.pick.size&&w.every(i=>d.pick.has(i));say(T(y?"dok":"dno"),y?1:0,m)};$("#again").onclick=()=>{pickDay();draw();after();$("#again").focus()}};
 const won=s=>{st.gok=1;draw();after();draw();say(s,1)};
 $("#ok").onclick=()=>{const a=free.find(i=>g[i].s!==t.A[i].es),b=free.find(i=>g[i].e!==t.A[i].lf);if(a||b){on=a||b;draw();say(T(a?"gs":"ge",on),0)}else{mark();won(T("gok"))}};
 $("#showme").onclick=()=>{free.forEach(i=>g[i]={s:t.A[i].es,e:t.A[i].lf});won(T("gok"))};
 $("#clear").onclick=()=>{free.forEach(i=>g[i]={s:0,e:st.len[i]});st.gok=0;draw();after();say("")};$("#next").onclick=()=>go(P.id,"workers");
 const ref=()=>net($("#ref"),t,st.len,{crit:1});redraw=()=>{draw();ref()};draw();ref();after();draw()},
/* 5. slide the bars to need fewer workers */
workers(body,st,t){const rows=lanes(t),es=()=>Object.fromEntries(P.acts.map(a=>[a.id,t.A[a.id].es])),w=st.work||(st.work=es()),free=rows.slice(1).flat().filter(i=>t.A[i].f),best=E.level(P.acts,t,st.len);let on=free[0];
 body.innerHTML=`<p class="q">${T("wask")}</p><div class="stage chart"></div><div class="row chips">${free.map(i=>`<button class="chip" data-t="${i}">${i}</button>`).join("")}${stepper("s")}</div>${MSG}<div class="row">${btn("clear","reset")}${btn("showme","show")}${btn("next","next")}</div><div id="after"></div>`;
 const stage=$(".stage",body);
 const draw=()=>{const bad=E.clash(P.acts,w,st.len),day=E.load(w,st.len,t.end),top=Math.max(...day);
  chart(stage,t,st.len,rows,{start:i=>w[i],box:i=>t.A[i].f?t.A[i].lf:0,from:i=>t.A[i].es,on,bad:new Set(bad.flat().filter(i=>t.A[i].f)),load:day,goal:best.k,grab:i=>{on=i;const from=w[i];return d=>move(i,from+d)}});
  for(const c of $$(".chip",body))c.setAttribute("aria-pressed",c.dataset.t===on);stepSet("s",T("bs",on),w[on]);
  const won=!bad.length&&top===best.k;say(bad.length?T("wclash",...bad[0]):won?T("wdone",top,days(t.end)):T("wnow",top)+" "+T("wgoal",best.k),bad.length?0:won?1:2);
  $("#after").innerHTML=won?`<div class="done">${T("wlow",best.total,t.end,(Math.round(best.total/t.end*100)/100),best.low)}${best.low<best.k?" "+T("wlow2",best.low):""}</div>`:"";return won};
 const move=(i,v)=>{const a=t.A[i];w[i]=Math.max(a.es,Math.min(a.lf-a.t,v));if(draw())mark()};
 $(".chips",body).onclick=e=>{const c=e.target.closest(".chip"),b=e.target.closest("[data-d]");if(c){on=c.dataset.t;draw()}else if(b)move(on,w[on]+ +b.dataset.d)};
 $("#clear").onclick=()=>{Object.assign(w,es());draw()};$("#showme").onclick=()=>{Object.assign(w,best.s);draw()};$("#next").onclick=()=>go(P.id,"late");
 redraw=draw;draw()},
/* 6. make one activity late and see what happens to the finish */
late(body,st,t){const ids=P.acts.map(a=>a.id),pick=()=>{const free=ids.filter(i=>t.A[i].f),i=(Math.random()<.75?free:ids)[Math.floor(Math.random()*(Math.random()<.75?free.length:ids.length))]||free[0];return{a:i,d:1+Math.floor(Math.random()*(Math.min(t.A[i].f,9)+4)),ok:0}};
 const q=st.ask||(st.ask=pick());let a=q.a,d=q.ok?q.d:0;
 body.innerHTML=`<p class="q">${T("lask",q.a,days(q.d))}</p><div class="ans"><label>${T("lday")}<span><input type="text" id="fin" inputmode="numeric" autocomplete="off" maxlength="3"></span></label>${btn("ok","check","gold")}${btn("again","dnew")}</div>${MSG}<div class="stage"></div><p class="note" id="path"></p><hr><h3>${T("lexp")}</h3><div class="row chips">${ids.map(i=>`<button class="chip" data-t="${i}">${i}</button>`).join("")}</div><div style="max-width:420px;margin-top:12px"><label class="sl" for="by">${T("lby")} <output></output></label><input type="range" id="by" min="0" max="20" step="1"></div><p class="msg" role="status"></p>`;
 const stage=$(".stage",body),m2=$$(".msg",body)[1],len=()=>({...st.len,[a]:st.len[a]+d});
 const words=(i,n)=>{const f=t.A[i].f,end=t.end+Math.max(0,n-f);return!f?T("l2",i,end):n<=f?T("l0",i,f,days(n),end):T("l1",i,f,days(n-f),end)};
 const draw=()=>{const L=len(),n=E.times(P.arrows,L);net(stage,n,L,{crit:1});$("#path").textContent=T("lpath",n.paths.map(p=>p.join(" → ")).join(", "));for(const c of $$(".chip",body))c.setAttribute("aria-pressed",c.dataset.t===a);$("#by").value=d;$(".sl output").textContent=d};
 const tell=()=>say(d?words(a,d):T("lnone",t.end),2,m2);
 $("#ok").onclick=()=>{const v=$("#fin").value.trim();if(!v){$("#fin").focus();return}const end=t.end+Math.max(0,q.d-t.A[q.a].f);if(+v===end){q.ok=1;a=q.a;d=q.d;mark();draw();tell();say(words(q.a,q.d),1)}else say(T("lno",q.a,t.A[q.a].f),0)};
 $("#fin").onkeydown=e=>{if(e.key==="Enter")$("#ok").click()};$("#again").onclick=()=>{st.ask=pick();show();$("#fin").focus({preventScroll:true})};
 $(".chips",body).onclick=e=>{const c=e.target.closest(".chip");if(c){a=c.dataset.t;draw();tell()}};$("#by").oninput=e=>{d=+e.target.value;draw();tell()};
 redraw=draw;draw();tell()}};

/* ---- the Gantt chart ---- */
/* its rows: one critical path along the top, then every other activity by its early start */
function lanes(t){const top=t.paths[0];return[top,...P.acts.map(a=>a.id).filter(i=>!top.includes(i)).sort((a,b)=>t.A[a].es-t.A[b].es).map(i=>[i])]}
const stepper=w=>`<span class="step"><span id="st-${w}"></span><button data-w="${w}" data-d="-1" aria-label="${T("less")}">−</button><output></output><button data-w="${w}" data-d="1" aria-label="${T("more")}">+</button></span>`;
const stepSet=(w,name,v)=>{const s=$("#st-"+w);s.textContent=name;s.parentNode.querySelector("output").textContent=v};
/* o.start gives where each bar begins, o.box where its dotted box ends, o.from where that box begins, o.load the workers each day and o.goal how many would do */
function chart(host,t,len,rows,o){const W=host.clientWidth,x0=W<700?34:46,k=(W-x0-22)/t.end,RH=46,top=26,H0=top+rows.length*RH,lh=26,most=o.load?Math.max(3,...o.load):0,H=H0+26+(o.load?46+most*lh:0),X=d=>x0+d*k,gap=[1,2,5,10].find(s=>s*k>=26)||10;
 const ticks=Array.from({length:Math.floor(t.end/gap)+1},(_,i)=>i*gap);if(t.end-ticks.at(-1)>0)(t.end-ticks.at(-1))*k<24?ticks.splice(-1,1,t.end):ticks.push(t.end);
 const axis=y=>ticks.map(d=>`<text class="ax" x="${X(d)}" y="${y}" text-anchor="middle">${d}</text>`).join(""),bot=o.load?H0+26+40+most*lh:H0;
 const bar=(i,r)=>{const s=o.start(i),w=len[i]*k,y=top+r*RH+7,e=o.box&&o.box(i),b=o.from?o.from(i):s+len[i],go=!!t.A[i].f,E0=e&&(o.from||e>s+len[i]);
  return`${E0?`<rect class="fl" x="${X(b)}" y="${y+3}" width="${(e-b)*k}" height="${RH-20}"/>`:""}<g class="b ${t.A[i].f?"":"crit"} ${go?"go":""} ${o.on===i?"on":""} ${o.bad&&o.bad.has(i)?"bad":""}" ${go?`data-b="${i}"`:""}><rect x="${X(s)+1}" y="${y}" width="${Math.max(3,w-2)}" height="${RH-14}" rx="4"/>${w>15?`<text x="${X(s)+w/2}" y="${y+22}">${i}</text>`:""}</g>${o.knob&&go?`<circle class="knob" data-k="${i}" cx="${X(e)}" cy="${y+16}" r="9"/>`:""}`};
 host.innerHTML=`<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="${T("gantt").slice(3)}">${o.span!=null?`<rect class="span" x="${X(o.span)}" y="${top}" width="${k}" height="${H0-top}"/>`:""}${ticks.map(d=>`<line class="grid" x1="${X(d)}" x2="${X(d)}" y1="${top}" y2="${bot}"/>`).join("")}${axis(18)}
 ${rows.map((r,i)=>`<line class="grid" x1="${x0}" x2="${X(t.end)}" y1="${top+(i+1)*RH}" y2="${top+(i+1)*RH}"/>${i?`<text x="${x0/2}" y="${top+i*RH+29}" text-anchor="middle">${r[0]}</text>`:""}${r.map(a=>bar(a,i)).join("")}`).join("")}${axis(H0+18)}
 ${o.load?`<text x="${x0}" y="${H0+50}">${T("wn")}</text><g class="wk">${o.load.map((n,d)=>Array.from({length:n},(_,j)=>`<rect class="${j>=o.goal?"top":""}" x="${X(d)+.5}" y="${bot-(j+1)*lh+1}" width="${k-1}" height="${lh-2}"/>`).join("")).join("")}</g>${Array.from({length:most},(_,j)=>`<text class="ax" x="${x0-8}" y="${bot-j*lh-lh/2+5}" text-anchor="end">${j+1}</text>`).join("")}`:""}</svg>`;
 host.onpointerdown=e=>{const n=e.target.closest("[data-k]"),b=e.target.closest("[data-b]");if(!n&&!b)return;const x=e.clientX,f=o.grab(n?n.dataset.k:b.dataset.b,n?"e":"s");try{host.setPointerCapture(e.pointerId)}catch{}f(0);
  host.onpointermove=m=>f(Math.round((m.clientX-x)/k));host.onpointerup=host.onpointercancel=()=>{host.onpointermove=host.onpointerup=host.onpointercancel=null}}}

let wide=0;new ResizeObserver(()=>{const w=panel.clientWidth;if(w&&w!==wide){wide=w;redraw()}}).observe(panel);
addEventListener("hashchange",fromHash);fromHash()})();

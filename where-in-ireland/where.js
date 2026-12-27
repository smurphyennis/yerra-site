/* Where in Ireland?: look at a photo, pin it on the map, name the feature. The places and words are in data.js, the map in map.js.
   The best score for each round is kept on the student's own device (localStorage "where-best"). */
(()=>{"use strict";
const ga=/[?&]ga\b/.test(location.search)?1:0,T=p=>p[ga],P=window.PLACES,F=window.FEATURES,R=window.ROUNDS,W=window.WORDS,M=window.WMAP,app=document.getElementById("app");
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const L=(k,o={})=>T(W[k]).replace(/\{(\w+)\}/g,(m,x)=>o[x]);
const shuffle=a=>{a=a.slice();for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const SIZE=8,MAX=5,KM=1.28;/* photos in a round, points for each photo, km in one unit of the map */
/* latitude and longitude to a point on this drawing of the map, fitted to 12 known places (within about 1 km) */
const xy=(a,o)=>[1165.68478+113.832458*o-12.9812121*a-1.16079243*o*a+.0337580060*a*a,6404.5308+10.1495275*o-144.527327*a-.190086863*o*a+.526352588*a*a];
P.forEach(p=>{[p.x,p.y]=xy(p.at[0],p.at[1])});
const inRound=id=>id==="mix"?P:P.filter(p=>p.in===id);
let best={};try{const b=JSON.parse(localStorage.getItem("where-best"));if(b&&typeof b==="object")best=b}catch(e){}
const pic=(p,a)=>`<img src="photos/${p.id}.webp" alt="${E(a)}" width="1200" height="800">`;
const credit=p=>`${L("photo")} <a href="${E(p.c[0])}" target="_blank" rel="noopener">${E(p.c[1])}</a>, ${E(p.c[2])}`;
const top=()=>{const h=app.querySelector("h1");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}scrollTo(0,0)};
const links=p=>[[p.jc,ga?"tireolaiocht":"junior-cycle-geography","jc"],[p.lc,ga?"tireolaiocht-ardteist-5":"leaving-cert-geography-5th-year","lc"]].filter(l=>l[0]).map(l=>`<a href="../${l[1]}/#${l[0]}">${L(l[2])}</a>`).join(" · ");

function home(){document.title=L("h1")+" - Yerra";
 const card=r=>{const n=Math.min(SIZE,inRound(r.id).length)*MAX,b=best[r.id];return`<a class="rd${r.id==="mix"?" mix":""}" href="#${r.id}"><img src="photos/${r.pic}.webp" alt=""><span><b>${E(T(r.t))}</b>${E(T(r.d))}${b?`<i>${L("best",{n:Math.min(b,n),m:n})}</i>`:""}</span></a>`};
 app.innerHTML=`<header class="intro"><h1>${L("h1")}</h1><p>${L("in1")}</p></header><div class="rounds">${R.map(card).join("")}</div><p class="row"><a class="btn" href="#places">${L("study")}</a></p><p class="note">${L("score")}</p>`}

/* the map. opt.live: taps move the pin. opt.show: the real place */
const mapSvg=()=>`<svg viewBox="5 8 288 358" role="img" aria-label="${L("map")}"><g class="co">${M.co.map((c,i)=>`<path d="${c[2]}" data-c="${i}"/>`).join("")}</g><g class="la">${M.la.map(d=>`<path d="${d}"/>`).join("")}</g><g class="ans"></g></svg>`;
const PIN='<g class="pin"><path d="M0 0C-2-6-7-9-7-15a7 7 0 0 1 14 0C7-9 2-6 0 0z"/><circle cy="-15" r="2.6"/></g>';
const at=(x,y)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${PIN}</g>`;
const county=(svg,x,y)=>{const q=svg.createSVGPoint();q.x=x;q.y=y;svg.querySelectorAll(".co .in").forEach(e=>e.classList.remove("in"));for(const e of svg.querySelectorAll(".co path"))if(e.isPointInFill(q)){e.classList.add("in");return M.co[+e.dataset.c]}return null};

let G=null;
function start(id){G={id,q:shuffle(inRound(id)).slice(0,SIZE),i:0,a:[]};pinStep();top()}
const bar=()=>`<div class="bar"><a class="back" href="#">${L("quit")}</a><ol class="dots" aria-label="${L("n",{n:G.i+1,m:G.q.length})}">${G.q.map((p,j)=>`<li class="${j<G.i?"was":j===G.i?"now":""}"></li>`).join("")}</ol></div>`;

function pinStep(){const p=G.q[G.i];
 app.innerHTML=`${bar()}<div class="play first"><div><figure class="ph">${pic(p,T(p.alt))}</figure><div class="say"><h1>${L("where")}</h1><p class="lead">${L("tap")}</p></div></div>
<div class="map live">${mapSvg()}<div class="under"><p role="status">${L("nopin")}</p><button class="go" disabled>${L("check")}</button></div></div></div>`;
 const svg=app.querySelector("svg"),st=app.querySelector(".under p"),b=app.querySelector(".under button");let x,y;
 const put=(a,o)=>{x=Math.max(8,Math.min(290,a));y=Math.max(18,Math.min(362,o));svg.querySelector(".ans").innerHTML=at(x,y);const c=county(svg,x,y);st.textContent=c?L("incounty",{c:c[ga]}):L("sea");b.disabled=false};
 svg.setAttribute("tabindex","0");svg.setAttribute("role","application");svg.setAttribute("aria-label",L("mapkeys"));
 svg.onclick=e=>{const m=svg.getScreenCTM();put((e.clientX-m.e)/m.a,(e.clientY-m.f)/m.d)};
 svg.onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(e.key==="Enter"&&!b.disabled)return b.click();if(!d)return;e.preventDefault();const s=e.shiftKey?1.5:6;x===undefined?put(150,190):put(x+d[0]*s,y+d[1]*s)};
 b.onclick=()=>{const km=Math.hypot(x-p.x,y-p.y)*KM,off=Math.max(0,km-p.r);G.a.push({p,x,y,km,pin:off<=15?3:off<=40?2:off<=90?1:0});nameStep();if(matchMedia("(max-width:820px)").matches)top();else app.querySelector("h1").focus()}}

function nameStep(){const p=G.q[G.i],a=G.a[G.i],o=shuffle([p.f,...p.w]);
 app.querySelector(".play").className="play name";app.querySelector(".map").classList.remove("live");
 const s=app.querySelector("svg");s.onclick=s.onkeydown=null;s.removeAttribute("tabindex");s.setAttribute("role","img");s.setAttribute("aria-label",L("map"));app.querySelector(".under").remove();
 const say=app.querySelector(".say");say.innerHTML=`<h1 tabindex="-1">${L("what")}</h1><div class="opts">${o.map(k=>`<button data-k="${k}">${E(T(F[k][0]))}</button>`).join("")}</div>`;
 say.querySelectorAll("button").forEach(b=>b.onclick=()=>{a.f=b.dataset.k;a.name=a.f===p.f?2:0;reveal()})}

const near=a=>{const k=a.km<10?Math.max(1,Math.round(a.km)):Math.round(a.km/5)*5;return a.pin===3?L("spoton"):L("away",{k})};
function reveal(){const p=G.q[G.i],a=G.a[G.i],ok=a.f===p.f,last=G.i===G.q.length-1;
 app.querySelector(".play").className="play";
 const f=app.querySelector(".ph");f.querySelector("img").alt=T(p.n)+". "+T(p.alt);f.insertAdjacentHTML("beforeend",`<figcaption>${credit(p)}</figcaption>`);
 const s=app.querySelector("svg"),g=s.querySelector(".ans");
 g.innerHTML=`<path class="gap" d="M${a.x} ${a.y}L${p.x} ${p.y}"/>${at(a.x,a.y)}<g class="spot"><circle cx="${p.x}" cy="${p.y}" r="5"/></g><text text-anchor="middle">${E(T(p.n))}</text>`;
 const t=g.querySelector("text"),w=t.getComputedTextLength()/2+5;t.setAttribute("x",Math.max(5+w,Math.min(293-w,p.x)));t.setAttribute("y",a.y>p.y||p.y>345?p.y-10:p.y+19);
 app.querySelector(".say").innerHTML=`<div class="res"><h1 tabindex="-1">${E(T(p.n))}, ${E(T(p.co))}</h1><ul class="pts"><li><span>${near(a)}</span><b>${a.pin} / 3</b></li><li><span>${ok?L("right",{f:E(T(F[p.f][0]))}):L("wrong",{f:E(T(F[p.f][0]))})}</span><b>${a.name} / 2</b></li></ul>
<p>${E(T(p.t))}</p>${ok?"":`<p>${L("you",{f:E(T(F[a.f][0])),d:E(T(F[a.f][1]))})}</p>`}<button class="go">${last?L("finish"):L("next")}</button></div>`;
 /* on a phone the map goes inside the answer, so nobody taps on without seeing where the place is */
 if(matchMedia("(max-width:820px)").matches)app.querySelector(".pts").after(app.querySelector(".map"));
 app.querySelector(".res button").onclick=()=>{if(last)end();else{G.i++;pinStep()}top()};
 const h=app.querySelector("h1");h.focus({preventScroll:true});if(matchMedia("(max-width:820px)").matches)scrollTo(0,0)}

const item=(p,a)=>`<li>${pic(p,T(p.alt)).replace("<img","<img loading=lazy")}<h2>${E(T(p.n))}, ${E(T(p.co))}</h2>${a?`<p><b>${a.pin+a.name} / ${MAX}</b></p>`:""}<p><b>${E(T(F[p.f][0]))}.</b> ${E(T(p.t))}</p>${links(p)?`<p>${links(p)}</p>`:""}<small>${credit(p)}</small></li>`;
function end(){const n=G.a.reduce((s,a)=>s+a.pin+a.name,0),m=G.a.length*MAX,was=best[G.id]||0,id=G.id;
 if(n>was){best[id]=n;try{localStorage.setItem("where-best",JSON.stringify(best))}catch(e){}}
 app.innerHTML=`<a class="back" href="#">${L("quit")}</a><h1>${L(n>=m*.8?"great":n>=m*.5?"good":"start")}</h1><p class="big">${n} / ${m}</p><p>${was&&n>was?L("newbest"):was?L("best",{n:Math.min(was,m),m}):""}</p><div class="row"><button class="go">${L("again")}</button><a class="btn" href="#">${L("other")}</a></div><ul class="list">${G.a.map(a=>item(a.p,a)).join("")}</ul>`;
 app.querySelector("button.go").onclick=()=>start(id)}

function places(){document.title=L("list")+" - "+L("h1");let f="mix";
 app.innerHTML=`<a class="back" href="#">${L("quit")}</a><h1>${L("list")}</h1><div class="fil">${R.map(r=>`<button data-f="${r.id}">${E(T(r.id==="mix"?W.allof:r.t))}</button>`).join("")}</div><ul class="list"></ul><p class="note">${L("mapby")} <a href="https://commons.wikimedia.org/wiki/File:Ireland_trad_counties_named.svg" target="_blank" rel="noopener">Sswonk, Wikimedia Commons</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>)${L("mapby2")}</p>`;
 const draw=()=>{app.querySelectorAll(".fil button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.f===f));app.querySelector(".list").innerHTML=inRound(f).map(p=>item(p)).join("")};
 app.querySelector(".fil").onclick=e=>{const b=e.target.closest("button");if(b){f=b.dataset.f;draw()}};draw()}

function route(){const id=location.hash.slice(1);G=null;
 document.querySelectorAll("nav [data-l]").forEach(a=>a.href=(ga?"./":"?ga")+(id?"#"+id:""));
 const r=R.find(r=>r.id===id);if(r){document.title=T(r.t)+" - "+L("h1");start(id)}else{id==="places"?places():home();id?top():scrollTo(0,0)}}
if(ga){document.documentElement.lang="ga";const n=["Baile Yerra","An tSraith Shóisearach","An Ardteist","English"],h=["../","../tireolaiocht/","../tireolaiocht-ardteist-5/","./"];document.querySelectorAll("nav a").forEach((a,i)=>{a.textContent=n[i];a.href=h[i]});document.querySelector("nav [data-l]").lang="en"}
addEventListener("hashchange",route);route()})();

/* The screens. Results are kept in this browser only, under "yerra-testyourself": {s:[{d:"2026-12-30",k:"jump",v:[31.2,30.4]}],p:{plan choices}}. */
(()=>{"use strict";
const M=Motion,ga=/[?&]ga\b/.test(location.search)?1:0,T=(p,...a)=>p[ga].replace(/\{(\d)\}/g,(_,i)=>a[i]),$=s=>document.querySelector(s);
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const app=$("#app"),stage=$("#stage");
if(ga){document.documentElement.lang="ga";document.title=T(W.title)+" - Yerra";const s=(i,t,h,l)=>{const a=$("#"+i);a.textContent=t;a.href=h;if(l)a.lang=l};s("n0","Baile Yerra","../");s("n1","Corpoideachas 5ú Bliain","../corpoideachas-5/");s("n2","Corpoideachas 6ú Bliain","../corpoideachas-6/");s("n3","English","./","en")}
$("header h1").textContent=T(W.title);$("header p").textContent=T(W.intro)+" "+T(W.stays);

/* what is measured: unit, whether lower is better, which go counts, how it is rounded */
const bal=(t,f)=>["oL","oR","cL","cR"].map(q=>[t+q,{t:"bal",u:f?" s":"",low:!f,best:f,n:f?1:0,name:[0,1].map(g=>`${f?["Balance time","Am cothromaíochta"][g]:["Sway","Luascadh"][g]}, ${[["left leg","cos chlé"],["right leg","cos dheas"]][+(q[1]=="R")][g]}, ${[["eyes open","súile oscailte"],["eyes closed","súile dúnta"]][+(q[0]=="c")][g]}`)}]);
const K={react:{t:"react",u:" ms",low:1,name:["Reaction time, one signal","Aga freagartha, comhartha amháin"]},choice:{t:"react",u:" ms",low:1,name:["Reaction time, four signals","Aga freagartha, ceithre chomhartha"]},ruler:{t:"react",u:" ms",low:1,name:["Reaction time, ruler drop","Aga freagartha, titim rialóra"]},
 jump:{t:"jump",u:" cm",best:1,name:["Jump height, phone","Airde léime, guthán"]},wall:{t:"jump",u:" cm",best:1,name:["Jump height, wall","Airde léime, balla"]},...Object.fromEntries([...bal("time",1),...bal("sway",0)])};
const num=(k,v)=>v.toFixed(K[k].n||0),f=(k,v)=>num(k,v)+K[k].u,top=(k,v)=>K[k].best?(K[k].low?Math.min(...v):Math.max(...v)):M.median(v),range=v=>Math.max(...v)-Math.min(...v);
const KEY="yerra-testyourself";let db={s:[],p:{}};try{const j=JSON.parse(localStorage.getItem(KEY));if(j&&Array.isArray(j.s))db={s:j.s.filter(s=>K[s.k]&&Array.isArray(s.v)&&s.v.length&&s.v.every(Number.isFinite)&&/^\d{4}-\d\d-\d\d$/.test(s.d)),p:j.p||{}}}catch{}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(db));return true}catch{return false}};
const iso=(d=new Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const MG=["Ean","Feabh","Márta","Aib","Beal","Meith","Iúil","Lún","MFómh","DFómh","Samh","Noll"],ME=["Jan","Feb","Mar","Apr","May","June","July","Aug","Sept","Oct","Nov","Dec"];
const day=(s,y)=>{const[a,b,c]=s.split("-");return`${+c} ${(ga?MG:ME)[b-1]}${y?" "+a:""}`};

const SIM=[["2027-01-11","react",[402,371,388,365,410]],["2027-02-08","react",[381,362,350,377,369]],["2027-03-08","react",[352,349,366,341,358]],["2027-01-11","jump",[27.1,25.4,28.3]],["2027-02-08","jump",[29.6,28.2,28.8]],["2027-03-08","jump",[31.5,33.4,32.2]],["2027-01-11","timecL",[6.2,9.1,7.4]],["2027-02-08","timecL",[11.8,9.6,13.3]],["2027-03-08","timecL",[15.2,19.4,17.7]]].map(([d,k,v])=>({d,k,v}));
let tab="tests",test=null,mode={react:"react",jump:"phone",leg:"L",eye:"o"},set={},demo=false,shown=null,flash="",last=null;
const rows=k=>(demo?SIM:db.s).filter(s=>s.k===k).sort((a,b)=>a.d<b.d?-1:1);
const seg=(id,items,on)=>`<div class="seg" role="group">${items.map(([v,l])=>`<button type="button" data-${id}="${v}" aria-pressed="${v===on}">${l}</button>`).join("")}</div>`;

/* ---------- full-screen stage: sound, screen lock, focus ---------- */
let ac,lock,stop=null;
const beep=(hz=880,len=.16,at=0)=>{try{const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.frequency.value=hz;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.5,t+.01);g.gain.setValueAtTime(.5,t+len-.03);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len)}catch{}};
function open(cls,bar,mid){stage.className=cls;stage.innerHTML=`<div class="bar"><span>${bar}</span><button type="button" data-x>${T(W.cancel)}</button></div>${mid}`;if(stage.hidden){stage.hidden=false;document.body.style.overflow="hidden";for(const e of [app,$("header"),$(".top")])e.inert=true;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch{}try{navigator.wakeLock&&navigator.wakeLock.request("screen").then(l=>stage.hidden?l.release():lock=l,()=>{})}catch{}}stage.setAttribute("aria-label",T(W.title))}
function close(){if(stop){const s=stop;stop=null;s()}stage.hidden=true;stage.innerHTML="";document.body.style.overflow="";for(const e of [app,$("header"),$(".top")])e.inert=false;if(lock){lock.release().catch(()=>{});lock=null}}
stage.addEventListener("click",e=>{if(e.target.closest("[data-x]")){close();draw()}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!stage.hidden){close();draw()}});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&!stage.hidden){close();draw()}});
stage.addEventListener("contextmenu",e=>e.preventDefault());
const mid=(b,p="",more="")=>`<div class="mid" role="status"><b>${b}</b><p>${p}</p>${more}</div>`;

/* ---------- reaction ---------- */
function runReact(k){const N=5,got=[];let t0=0,timer=0,raf=0,lit=-1,live=false,pause=false;
 const bar=()=>T(W.goN,got.length+1,N);
 function arm(){t0=0;pause=false;live=true;lit=-1;
  if(k==="react")open("",bar(),mid(T(W.wait)));else open("",bar(),`<div class="pads">${[0,1,2,3].map(i=>`<button type="button" data-p="${i}" aria-label="${i+1}">${i+1}</button>`).join("")}</div>`);
  timer=setTimeout(()=>{raf=requestAnimationFrame(ts=>{t0=ts;if(k==="react"){stage.className="hit";stage.querySelector(".mid b").textContent=T(W.tap)}else{lit=Math.random()*4|0;stage.querySelectorAll(".pads button")[lit].classList.add("lit")}})},1500+Math.random()*3000)}
 function foul(h,p){live=false;clearTimeout(timer);cancelAnimationFrame(raf);pause=true;open("",bar(),mid(h,p,`<button type="button" class="go" data-n>${T(W.next)}</button>`))}
 function hit(at,pad){if(!live)return;if(!t0)return pad===-1?0:foul(T(W.early),T(W.earlyT));const ms=at-t0;if(ms<100)return foul(T(W.early),T(W.earlyT));if(k==="choice"&&pad!==lit)return foul(T(W.wrong),T(W.wrongT));
  live=false;got.push(Math.round(ms));if(got.length<N){stage.className="";const m=stage.querySelector(".mid,.pads");m.outerHTML=mid(ms.toFixed(0)+" ms");timer=setTimeout(arm,1100)}else{stop=null;off();close();set[k]=(set[k]||[]).concat(got);draw()}}
 const pd=e=>{if(e.target.closest("[data-x]"))return;if(pause)return;const p=e.target.closest("[data-p]");if(k==="choice"&&!p)return;e.preventDefault();hit(e.timeStamp,p?+p.dataset.p:0)};
 const ck=e=>{if(pause&&e.target.closest("[data-n]"))arm()};
 const kd=e=>{if(e.repeat||pause||e.target.closest("[data-x]"))return;if(k==="react"&&e.code==="Space"){e.preventDefault();hit(e.timeStamp,0)}if(k==="choice"&&/^[1-4]$/.test(e.key)){e.preventDefault();hit(e.timeStamp,e.key-1)}};
 const off=()=>{clearTimeout(timer);cancelAnimationFrame(raf);stage.removeEventListener("pointerdown",pd);stage.removeEventListener("click",ck);document.removeEventListener("keydown",kd)};
 stage.addEventListener("pointerdown",pd);stage.addEventListener("click",ck);document.addEventListener("keydown",kd);stop=off;arm()}

/* ---------- motion sensor ---------- */
/* resolves to {S, off} once readings arrive, or {err}. It must be called straight from a tap, because iPhones ask permission only then. */
async function sensor(){if(typeof DeviceMotionEvent==="undefined")return{err:"sensor"};
 if(typeof DeviceMotionEvent.requestPermission==="function"){let r;try{r=await DeviceMotionEvent.requestPermission()}catch{r="denied"}if(r!=="granted")return{err:"denied"}}
 const S=[],on=e=>{const a=e.accelerationIncludingGravity;if(!a||a.x==null||a.y==null||a.z==null)return;const t=e.timeStamp;if(S.length&&t<=S[S.length-1].t)return;S.push({t,x:a.x,y:a.y,z:a.z});if(S.length>9000)S.splice(0,3000)};
 addEventListener("devicemotion",on);const off=()=>removeEventListener("devicemotion",on);
 for(let i=0;i<15;i++){await new Promise(r=>setTimeout(r,100));if(S.length>4)return{S,off}}off();return{err:"sensor"}}

async function runJump(){let dead=false,h={off(){}},iv=0;last=null;open("",T(W.phone),mid(T(W.still),T(W.stillT)));stop=()=>{dead=true;clearInterval(iv);h.off()};
 h=await sensor();if(dead)return h.off&&h.off();if(h.err){h.off=()=>{};close();last={err:h.err};return draw()}
 const S=h.S,t0=performance.now();let ready=0,badAt=0;
 const end=r=>{const keep=S.slice();close();beep(660,.12);beep(660,.12,.18);last=r;if(!r.err){last.S=keep.filter(s=>s.t>r.up-900&&s.t<r.down+650);(set.jump=set.jump||[]).push(r.cm)}draw()};
 iv=setInterval(()=>{const now=performance.now();
  if(!ready){if(M.still(S)||now-t0>9000){ready=S.length?S[S.length-1].t:0;beep(988,.3);open("jmp",T(W.phone),mid(T(W.jumpNow),T(W.jumpNowT)))}return}
  const U=S.filter(s=>s.t>ready-300),r=M.findJump(U),e=S[S.length-1].t;
  if(!r.err){if(e>r.down+600)end(r)}else if(e-ready>12000||now-t0>26000)end(r);
  else if(r.err!=="none"){/* a bad jump: let the landing finish, then say what went wrong */badAt=badAt||now;if(now-badAt>900)end(r)}},80)}

async function runBal(){let dead=false,h={},iv=0,tm=[],k=mode.eye+mode.leg;last=null;const lift=mode.leg==="L"?W.Rl:W.Ll;open("",T(W.bal),mid(T(W.lift),T(W.liftT,T(lift))));stop=()=>{dead=true;clearInterval(iv);tm.forEach(clearTimeout);h.off&&h.off()};
 h=await sensor();if(dead)return h.off&&h.off();
 for(let i=0;i<3;i++)tm.push(setTimeout(()=>{beep(660);const b=stage.querySelector(".mid b");if(b)b.textContent=3-i},1000+i*1000));
 tm.push(setTimeout(()=>{beep(988,.4);const b0=performance.now();open("",T(W.bal),`<div class="mid"><b id="ck">0</b><button type="button" class="foot">${T(W.down)}</button></div>`);
  const fin=()=>{const s=Math.min(30,(performance.now()-b0)/1000);const sw=h.S?M.wobble(h.S.filter(q=>q.t>=b0)):null;close();if(s>=30){beep(988,.2);beep(1318,.4,.22)}last={s,sw,no:!h.S};(set["time"+k]=set["time"+k]||[]).push(Math.round(s*10)/10);if(sw!=null)(set["sway"+k]=set["sway"+k]||[]).push(Math.round(sw));draw()};
  stage.querySelector(".foot").addEventListener("pointerdown",fin);stage.querySelector(".foot").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();fin()}});
  iv=setInterval(()=>{const s=(performance.now()-b0)/1000;$("#ck").textContent=Math.floor(s);if(s>=30)fin()},100)},4000))}

/* ---------- pictures ---------- */
/* drawn at the width of the page, so the words in them stay readable on a phone */
const wide=()=>Math.max(280,Math.min(760,app.clientWidth-32));
function trace(r){const S=r.S,w=wide(),h=230,L=44,B=34,a=r.up-800,b=r.down+600,X=t=>L+(t-a)/(b-a)*(w-L-8),mx=Math.min(6,Math.max(3,Math.ceil(Math.max(...S.map(M.mag))))),Y=g=>h-B-Math.min(g,mx)/mx*(h-B-26);
 const lab=(x,t,an="middle")=>`<text class="v" x="${x}" y="16" text-anchor="${an}">${t}</text>`;
 return`<h3>${T(W.trace)}</h3><svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${T(W.traceT)}"><rect x="${X(r.up)}" y="22" width="${X(r.down)-X(r.up)}" height="${h-B-22}" fill="#ffe9ac"/>${[...Array(mx+1).keys()].filter(g=>mx<5||g%2<1||g===1).map(g=>`<path d="M${L} ${Y(g)}H${w-8}" stroke="${g?"#e2d6db":"#8f7a84"}"/><text x="${L-8}" y="${Y(g)+5}" text-anchor="end">${g} g</text>`).join("")}<path d="M${S.filter(s=>s.t>a&&s.t<b).map(s=>X(s.t).toFixed(1)+" "+Y(M.mag(s)).toFixed(1)).join("L")}" fill="none" stroke="#b03a5b" stroke-width="2.5" stroke-linejoin="round"/>${lab((X(r.up)+X(r.down))/2,T(W.inair))}${lab(X(r.up)-8,T(W.push),"end")}${lab(X(r.down)+8,T(W.landing),"start")}<text x="${w-8}" y="${h-8}" text-anchor="end">${T(W.secs)}</text>${[0,.5,1,1.5].filter(s=>X(a+s*1000)<w-(ga?85:95)).map(s=>`<text x="${X(a+s*1000)}" y="${h-8}" text-anchor="${s?"middle":"start"}">${s}</text>`).join("")}</svg><p class="quiet">${T(W.traceT)}</p>`}
function chart(k){const D=rows(k),w=wide(),h=300,L=58,R=30,B=36,Tp=26,all=D.flatMap(s=>s.v),pad=Math.max(range(all)*.2,K[k].n?1:K[k].u===" ms"?15:3);let lo=Math.max(0,Math.min(...all)-pad),hi=Math.max(...all)+pad;
 const raw=(hi-lo)/4,p=10**Math.floor(Math.log10(raw)),st=[1,2,5,10].map(x=>x*p).find(x=>x>=raw);lo=Math.floor(lo/st)*st;hi=Math.ceil(hi/st)*st;
 const X=i=>D.length===1?(L+w-R)/2:L+34+i*(w-L-R-68)/(D.length-1),Y=v=>h-B-(v-lo)/(hi-lo)*(h-B-Tp),every=Math.ceil(D.length/(w<500?4:6)),lbl=i=>(D.length-1-i)%every===0;
 let g="";for(let v=lo;v<=hi+st/2;v+=st)g+=`<path d="M${L} ${Y(v)}H${w-8}" stroke="#e2d6db"/><text x="${L-8}" y="${Y(v)+5}" text-anchor="end">${+v.toFixed(1)}</text>`;
 return`<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="${E(T(K[k].name))}: ${D.map(s=>day(s.d)+" "+f(k,top(k,s.v))).join(", ")}">${g}${D.map((s,i)=>s.v.map(v=>`<circle cx="${X(i)}" cy="${Y(v)}" r="5" fill="#b03a5b" opacity=".35"><title>${day(s.d)}: ${f(k,v)}</title></circle>`).join("")).join("")}<path d="M${D.map((s,i)=>X(i)+" "+Y(top(k,s.v))).join("L")}" fill="none" stroke="#b03a5b" stroke-width="2.5"/>${D.map((s,i)=>{const v=top(k,s.v);return`<circle cx="${X(i)}" cy="${Y(v)}" r="6.5" fill="#b03a5b" stroke="#fffdf9" stroke-width="2"><title>${day(s.d)}: ${f(k,v)}</title></circle>${lbl(i)?`<text class="v" x="${X(i)}" y="${Y(v)-13}" text-anchor="middle">${f(k,v)}</text><text x="${X(i)}" y="${h-10}" text-anchor="middle">${day(s.d)}</text>`:""}`}).join("")}</svg>`}

/* ---------- pages ---------- */
const how=a=>`<ol class="how">${a.map(x=>`<li>${T(x)}</li>`).join("")}</ol>`;
function pTests(){if(!test)return`<div class="tests">${["react","jump","bal"].map(k=>`<button type="button" class="test" data-test="${k}">${FIG[k]()}<b>${T(W[k])}</b><span>${T(W[k+"S"])}</span><i>${T(W.start)}</i></button>`).join("")}</div><p>${T(W.safe)}</p><p class="quiet">${T(W.notrank)}</p>`;
 const back=`<button type="button" class="lnk noprint" data-back>← ${T(W.back)}</button>`,go=`<div class="row"><button type="button" class="go" data-go>${T(W.start)}</button></div>`;let b="",ks=[],cur;
 if(test==="react"){cur=mode.react;ks=[cur];b=`<div class="opt">${seg("react",["react","choice","ruler"].map(k=>[k,T(W[k==="react"?"simple":k])]),cur)}</div>`+
  (cur==="ruler"?`<p>${T(W.rulerT)}</p><form class="row" data-ruler><label>${T(W.rulerIn)}<input type="number" name="cm" min="1" max="50" step="0.5" inputmode="decimal" required></label><button class="go">${T(W.add)}</button></form><p role="alert" class="er"></p>`:`<p>${T(W[cur==="react"?"simpleT":"choiceT"])} <span class="quiet">${T(W[cur==="react"?"key1":"key4"])}</span></p>${go}`)}
 if(test==="jump"){const w=mode.jump==="wall";ks=[w?"wall":"jump"];b=`<div class="opt">${seg("jump",[["phone",T(W.phone)],["wall",T(W.wall)]],mode.jump)}</div>`+(w?how(W.wallHow)+`<form class="row" data-wall><label>${T(W.reach)}<input type="number" name="a" min="50" max="350" step="0.5" inputmode="decimal" required value="${mode.reach||""}"></label><label>${T(W.top)}<input type="number" name="b" min="50" max="450" step="0.5" inputmode="decimal" required></label><button class="go">${T(W.add)}</button></form><p role="alert" class="er"></p><p class="quiet">${T(W.wallNote)}</p>`:how(W.jumpHow)+`<p>${T(W.grip)}</p>`+go)}
 if(test==="bal"){const q=mode.eye+mode.leg;ks=["time"+q,"sway"+q];b=`<div class="opt"><div><b>${T(W.leg)}</b>${seg("leg",["L","R"].map(x=>[x,T(W[x])]),mode.leg)}</div><div><b>${T(W.eyes)}</b>${seg("eye",["o","c"].map(x=>[x,T(W[x])]),mode.eye)}</div></div>${how(W.balHow)}${go}`}
 return`${back}<h2 tabindex="-1">${T(W[test])}</h2><div class="two"><div>${b}</div>${FIG[test]()}</div><div id="out">${out(ks)}</div>`}
function out(ks){let h="";const l=last;
 if(test==="jump"&&mode.jump==="phone"&&l){h+=l.err?`<div class="msg" role="alert"><h3>${T(W.err[l.err])}</h3><p>${T(W.errT[l.err])}</p>${/sensor|denied|slow/.test(l.err)?`<p><button type="button" class="alt" data-jump="wall">${T(W.useWall)}</button></p>`:""}</div>`:`<div role="status"><p class="big">${l.cm.toFixed(0)}<small>cm</small></p><p>${T(W.give,Math.ceil(l.give))}. ${T(W.air,l.ms.toFixed(0))}.</p></div>${trace(l)}`}
 if(test==="bal"&&l)h+=`<div role="status"><div class="pair"><div><p>${T(W.lasted)}</p><p class="big">${l.s.toFixed(1)}<small>s</small></p></div>${l.sw!=null?`<div><p>${T(W.sway)}</p><p class="big">${l.sw.toFixed(0)}</p></div>`:""}</div><p>${l.s>=30?T(W.full)+" "+(mode.eye==="o"?T(W.harder):""):""}</p><p class="quiet">${l.sw!=null?T(W.swayT):l.no?T(W.noSens):T(W.noSway)}</p></div>`;
 const have=ks.filter(k=>(set[k]||[]).length);
 if(have.length){h+=have.map(k=>`<h3>${ks.length>1?E(T(K[k].name)):T(W.goes)}</h3><ul class="goes">${set[k].map((v,i)=>`<li>${f(k,v)}<button type="button" data-rm="${k}|${i}" aria-label="${T(W.remove)} ${f(k,v)}">×</button></li>`).join("")}</ul><p>${T(W.headline[K[k].best?"best":"median"])}: <b>${f(k,top(k,set[k]))}</b></p>`).join("")+(test==="react"&&mode.react!=="ruler"?`<p class="quiet">${T(W.reactNote)}</p>`:"")+`<div class="row"><button type="button" class="go" data-save="${have}">${T(W.keep)}</button><button type="button" class="alt" data-bin="${have}">${T(W.bin)}</button></div>`}
 if(flash)h+=`<div class="msg good" role="status"><p>${flash} <button type="button" class="lnk" data-tab="results">${T(W.seeRes)}</button></p></div>`;
 return h?`<div class="set">${h}</div>`:""}
function verdict(k,D){if(D.length<2)return D.length?T(W.one):"";const a=top(k,D[0].v),b=top(k,D[D.length-1].v),r=x=>+num(k,x),ch=Math.abs(r(a)-r(b));if(!ch)return T(W.nochange);const up=(b>a)!==!!K[k].low,sp=Math.max(range(D[0].v),range(D[D.length-1].v));if(ch<=sp||D[0].v.length<2||D[D.length-1].v.length<2)return T(W.same,f(k,ch),f(k,sp));return T(up?W.better:W.worse,f(k,ch))}
function pResults(){const ks=Object.keys(K).filter(k=>rows(k).length);let h=`<h2 tabindex="-1">${T(W.tabs[1])}</h2>`;
 if(!ks.length)return h+`<p><b>${T(W.none)}.</b> ${T(W.noneT)}</p><div class="row"><button type="button" class="go" data-tab="tests">${T(W.toTests)}</button><button type="button" class="alt" data-demo="1">${T(W.example)}</button></div>`;
 if(!ks.includes(shown))shown=ks.includes("jump")?"jump":ks[0];const k=shown,D=rows(k);
 if(demo)h+=`<div class="msg"><p>${T(W.exNote)} <button type="button" class="lnk" data-demo="">${T(W.exOff)}</button></p></div>`;
 return h+`<label style="max-width:420px">${T(W.choose)}<select id="pick">${ks.map(x=>`<option value="${x}"${x===k?" selected":""}>${E(T(K[x].name))}</option>`).join("")}</select></label><h3>${E(T(K[k].name))}${K[k].u?" ("+K[k].u.trim()+")":""}</h3><p class="quiet">${T(K[k].low?W.lower:W.higher)}. ${T(W.legend,T(K[k].best?W.bline:W.mline))}</p>${chart(k)}<p>${verdict(k,D)}</p>
 <table><thead><tr><th scope="col">${T(W.day)}</th><th scope="col">${T(W.headline[K[k].best?"best":"median"])}</th><th scope="col">${T(W.goes)}</th><th scope="col">${T(W.spread)}</th></tr></thead><tbody>${[...D].reverse().map(s=>`<tr><th scope="row">${day(s.d)}</th><td><b>${f(k,top(k,s.v))}</b></td><td>${s.v.map(v=>num(k,v)).join(", ")}</td><td>${f(k,range(s.v))}</td></tr>`).join("")}</tbody></table><p class="quiet">${T(W.notrank)}</p>`+(demo?"":`<h3>${T(W.wipe)}</h3><p>${T(W.shared)}</p><div class="row" id="wipe"><button type="button" class="alt" data-wipe>${T(W.wipe)}</button></div>`)}

const MEAS={react:["choice","react","ruler"],jump:["jump","wall"],bal:Object.keys(K).filter(k=>K[k].t==="bal")};
function goalFor(k,b){const c=K[k];if(c.u===" ms")return Math.round(b*.95);if(c.u===" cm")return Math.round(b+Math.max(2,b*.08));if(c.u===" s")return Math.min(30,Math.round(b+Math.max(3,b*.3)));return Math.max(1,Math.round(b*.85))}
const hasData=k=>db.s.some(s=>s.k===k),latest=k=>db.s.filter(s=>s.k===k).sort((a,b)=>a.d<b.d?-1:1).pop();
function pPlan(){const p=db.p,c=MEAS[p.c]?p.c:(p.c=["jump","react","bal"].find(c=>MEAS[c].some(hasData))||"jump");if(!MEAS[c].includes(p.k))p.k=MEAS[c].find(hasData)||MEAS[c][0];const k=p.k,L=latest(k);
 if(p.for!==k){p.for=k;p.b=L?+num(k,top(k,L.v)):"";p.t=p.b?goalFor(k,p.b):""}if(![4,6,8].includes(p.w))p.w=6;
 return`<h2 tabindex="-1">${T(W.tabs[2])}</h2><p class="noprint">${T(W.planT)}</p><div class="opt noprint"><div><b>${T(W.work)}</b>${seg("c",["react","jump","bal"].map(x=>[x,T(W.mine[x])]),c)}</div></div>
 <div class="form"><label>${T(W.measure)}<select data-pl="k">${MEAS[c].map(x=>`<option value="${x}"${x===k?" selected":""}>${E(T(K[x].name))}</option>`).join("")}</select></label><label>${T(W.basel)}${K[k].u?" ("+K[k].u.trim()+")":""}<input type="number" step="any" min="0" inputmode="decimal" data-pl="b" value="${p.b}"></label><label>${T(W.target)}${K[k].u?" ("+K[k].u.trim()+")":""}<input type="number" step="any" min="0" inputmode="decimal" data-pl="t" value="${p.t}"></label><label>${T(W.weeks)}<select data-pl="w">${[4,6,8].map(n=>`<option${n===p.w?" selected":""}>${n}</option>`).join("")}</select></label><label>${T(W.activity)}<input type="text" maxlength="40" data-pl="a" value="${E(p.a||"")}" placeholder="${T(W.actPh)}"></label></div><div id="plan">${planOut()}</div>`}
function planOut(){const p=db.p,k=p.k,Q=W.P[p.c],L=latest(k),low=K[k].low,b=+p.b,t=+p.t;
 if(!b)return`<div class="msg"><p>${T(W.needBase)}</p><p><button type="button" class="alt" data-test="${p.c}">${T(W[p.c])}</button></p></div>`;
 if(/^time/.test(k)&&b>=30)return`<div class="msg"><p>${T(W.cap)}</p></div>`;
 if(!t||(low?t>=b:t<=b))return`<div class="msg"><p>${T(W.badT)}</p></div>`;
 const n=p.w,end=new Date;end.setDate(end.getDate()+n*7);const by=day(iso(end),1),ch=Math.abs(t-b),sp=L&&L.v.length>1?range(L.v):0,r1=x=>+x.toFixed(1)+K[k].u;
 /* four stages shared over the weeks; week 4 and the last week are lighter */
 const loads=n===4?[0,1,2,7]:n===6?[0,1,2,3,4,7]:[0,1,2,3,4,5,6,7];
 return`${ch<sp?`<div class="msg noprint"><p>${T(W.noise,f(k,sp),r1(ch))}</p></div>`:""}<h3>${T(W.goalH)}</h3><p class="goal">${T(W.goalS,n,by,E(T(K[k].name)).replace(/^./,x=>x.toLowerCase()),r1(b),r1(t),T(Q.often))}${p.a?" "+T(W.goalA,E(p.a)):""}</p><p>${T(Q.note)}</p><h3>FITT</h3><dl class="fitt">${W.fitt.map((x,i)=>`<dt>${T(x)}</dt><dd>${T(Q.fitt[i])}</dd>`).join("")}</dl>
 <table><thead><tr><th scope="col">${T(W.week)}</th><th scope="col">${T(W.doit)}</th><th scope="col">${T(W.load)}</th></tr></thead><tbody>${loads.map((l,i)=>{const ez=l===3||l===7,q=Math.min(3,Math.floor(i*4/n));return`<tr${ez?' class="easy"':""}><th scope="row">${i+1}</th><td>${T(Q.stages[q])}</td><td>${T(Q.unit,Q.loads[l])}${ez?`<small>${T(W.easy)}</small>`:""}</td></tr>`}).join("")}</tbody></table><p><b>${T(W.retest,by)}</b></p><p>${T(W.check)}</p><p class="quiet">${T(W.proj)}</p><div class="row"><button type="button" class="go" data-print>${T(W.print)}</button></div>`}

function airLine(ms){return`<b>${T(W.airOut,ms,M.height(ms).toFixed(0))}</b> ${T(W.airErr,M.height(ms+20).toFixed(0))}`}
function pTrust(){const mine=Object.keys(K).map(k=>[k,latest(k)]).filter(([,s])=>s&&s.v.length>1),pr=[...new Set(db.s.map(s=>s.d))].sort().map(d=>[d,...["jump","wall"].map(k=>{const s=db.s.find(s=>s.d===d&&s.k===k);return s&&top(k,s.v)})]).filter(r=>r[1]&&r[2]);
 return`<h2 tabindex="-1">${T(W.tabs[3])}</h2><p>${T(W.trustT)}</p><h3>${T(W.relH)}</h3><p>${T(W.relT)}</p>${mine.length?`<ul>${mine.map(([k,s])=>`<li>${T(W.relMine,E(T(K[k].name)),f(k,range(s.v)))}</li>`).join("")}</ul>`:`<p class="quiet">${T(W.relNone)}</p>`}
 <h3>${T(W.valH)}</h3><p>${T(W.valT)}</p>${pr.length?`<table><thead><tr>${W.valTable.map(x=>`<th scope="col">${T(x)}</th>`).join("")}</tr></thead><tbody>${pr.map(r=>`<tr><th scope="row">${day(r[0])}</th><td>${f("jump",r[1])}</td><td>${f("wall",r[2])}</td><td>${f("wall",Math.round(r[2])-Math.round(r[1]))}</td></tr>`).join("")}</tbody></table>`:""}
 <h2 style="margin-top:36px">${T(W.how)}</h2>${[0,2,4].map(i=>`<h3>${T(W.howT[i])}</h3><p>${T(W.howT[i+1])}</p>`).join("")}
 <h3>${T(W.airH)}</h3><p>${T(W.airT)}</p><label style="max-width:460px">${T(W.airL)}<input type="range" id="air" min="250" max="700" step="10" value="500"></label><p id="airo" aria-live="polite">${airLine(500)}</p>
 <h2 style="margin-top:36px">${T(W.exH)}</h2>${W.ex.map(([q,a])=>`<details><summary>${T(q)}</summary><p>${T(a)}</p></details>`).join("")}
 <h3>${T(W.srcH)}</h3><ul>${["https://pmc.ncbi.nlm.nih.gov/articles/PMC7280355/","https://pmc.ncbi.nlm.nih.gov/articles/PMC9316197/","https://www.biorxiv.org/content/10.1101/2024.10.01.616202v1.full"].map((u,i)=>`<li><a href="${u}">${T(W.src[i])}</a></li>`).join("")}</ul>`}

function draw(top){$("header p").hidden=tab!=="tests"||!!test;$("#tabs").innerHTML=["tests","results","plan","trust"].map((t,i)=>`<button type="button" data-tab="${t}" aria-pressed="${t===tab}">${T(W.tabs[i])}</button>`).join("");app.innerHTML={tests:pTests,results:pResults,plan:pPlan,trust:pTrust}[tab]();
 if(top){const y=$("#tabs").getBoundingClientRect().top+scrollY-8;if(scrollY>y)scrollTo(0,y);const h=app.querySelector("h2");(h&&h.hasAttribute("tabindex")?h:app).focus({preventScroll:true})}
 else if(tab==="tests"&&test){const o=$("#out .set");if(o&&(last||flash||Object.keys(set).some(k=>set[k].length)))o.scrollIntoView({block:"nearest"})}
 flash=""}
const route=()=>{const h=location.hash.slice(1);last=null;if(["react","jump","balance"].includes(h)){tab="tests";test=h==="balance"?"bal":h}else{tab=["results","plan","trust"].includes(h)?h:"tests";test=null}demo=false;draw(true)};
const to=h=>{if(location.hash.slice(1)===h)route();else location.hash=h};
addEventListener("hashchange",()=>{if(!stage.hidden)close();route()});
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||stage.contains(b))return;const d=b.dataset;
 if(d.tab)return to(d.tab==="tests"?"":d.tab);if(d.test)return to(d.test==="bal"?"balance":d.test);if("back"in d)return to("");
 if("go"in d){if(test==="react")runReact(mode.react);else if(test==="jump")runJump();else runBal();return}
 for(const m of ["react","jump","leg","eye"])if(d[m]){mode[m]=d[m];last=null;draw();const n=app.querySelector(`[data-${m}="${d[m]}"]`);if(n)n.focus();return}
 if(d.rm){const[k,i]=d.rm.split("|");set[k].splice(i,1);last=null;return draw()}
 if(d.bin){for(const k of d.bin.split(","))delete set[k];last=null;return draw()}
 if(d.save){for(const k of d.save.split(",")){const t=iso(),s=db.s.find(s=>s.d===t&&s.k===k),v=set[k].map(x=>Math.round(x*10)/10);if(s)s.v.push(...v);else db.s.push({d:t,k,v});delete set[k];shown=k}if(d.save.includes("time"))shown=d.save.split(",")[0];db.p.for=null;last=null;flash=T(store()?W.saved:W.nosave);return draw()}
 if("demo"in d){demo=!!d.demo;return draw()}
 if("wipe"in d){$("#wipe").innerHTML=`<b>${T(W.wipeQ)}</b><button type="button" class="go" data-yes>${T(W.yes)}</button><button type="button" class="alt" data-no>${T(W.no)}</button>`;$("[data-no]").focus();return}
 if("yes"in d){db={s:[],p:{}};set={};try{localStorage.removeItem(KEY)}catch{}return draw(true)}if("no"in d)return draw();
 if(d.c){db.p.c=d.c;store();draw();return app.querySelector(`[data-c="${d.c}"]`).focus()}
 if("print"in d)print()});
document.addEventListener("submit",e=>{e.preventDefault();const F=e.target,er=app.querySelector(".er");if("ruler"in F.dataset){const c=+F.cm.value;if(!(c>=1&&c<=50))return er.textContent=T(W.rulerErr);(set.ruler=set.ruler||[]).push(Math.round(M.rulerMs(c)));draw();$("[name=cm]").focus({preventScroll:true})}
 else{const a=+F.a.value,j=+F.b.value-a;if(!(j>=1&&j<=120))return er.textContent=T(W.wallErr);mode.reach=a;(set.wall=set.wall||[]).push(j);draw();$("[name=b]").focus({preventScroll:true})}});
document.addEventListener("invalid",e=>{const er=app.querySelector(".er");if(!er)return;e.preventDefault();er.textContent=T(e.target.name==="cm"?W.rulerErr:W.wallErr)},true);
document.addEventListener("input",e=>{const n=e.target;if(n.id==="pick"){shown=n.value;draw();return $("#pick").focus()}if(n.id==="air")return $("#airo").innerHTML=airLine(+n.value);
 const p=n.dataset.pl;if(!p)return;db.p[p]=p==="w"?+n.value:n.value;if(p==="k"){draw();app.querySelector("[data-pl=k]").focus()}else{if(p==="b"&&+n.value){db.p.t=goalFor(db.p.k,+n.value);app.querySelector("[data-pl=t]").value=db.p.t}$("#plan").innerHTML=planOut()}store()});
let was=innerWidth;addEventListener("resize",()=>{if(innerWidth===was||!stage.hidden)return;was=innerWidth;if(app.querySelector(".chart"))draw()});
route()})();

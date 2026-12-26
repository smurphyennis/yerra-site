/* The page: questions, answers, captions, the voice and the buttons. The 3D figure lives in figure.js. */
const {ui:U,groups:G,qs:Q}=DAN,$=s=>document.querySelector(s),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
let ga=/[?&]ga\b/.test(location.search)?1:0,cur=null,sound=true,fig=null,run=0,flat=false;const T=k=>U[k][ga],done=new Set;
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]),cut=t=>(t.match(/[^.!?]+[.!?]+/g)||[t]).map(x=>x.trim());
/* ---- the page ---- */
const ICON={left:'<path d="M9 5 4 10l5 5"/><path d="M4 10h10a6 6 0 0 1 0 9h-3"/>',right:'<path d="m15 5 5 5-5 5"/><path d="M20 10H10a6 6 0 0 0 0 9h3"/>',near:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8M10.5 7.8v5.400M7.8 10.5h5.400"/>',far:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8M7.8 10.5h5.400"/>',look:'<path d="M12 3v18M12 3a9 9 0 0 1 0 18"/><circle cx="12" cy="12" r="9"/>',on:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.500 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',off:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>'};
const btn=(id,label,ic)=>`<button type="button" id="${id}" aria-label="${label}" title="${label}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[ic||id]}</svg></button>`;
function tools(){$("#tools").innerHTML=(flat?"":btn("left",T("left"))+btn("right",T("right"))+btn("near",T("near"))+btn("far",T("far"))+btn("look",T(!fig||fig.st.holo?"colour":"holo")))+btn("sound",T(sound?"mute":"unmute"),sound?"on":"off")}
function draw(){document.documentElement.lang=ga?"ga-IE":"en-IE";document.title=T("title")+" - Yerra";$("#h1").textContent=T("title");$("#who").textContent=T("who");$("#made").textContent=T("made");$("#c").setAttribute("aria-label",T("alt")+" "+T("turn"));
 const l=$("[data-l]");l.textContent=ga?"English":"Gaeilge";l.lang=ga?"en":"ga";l.href=ga?"./":"?ga";$("[data-jc]").href=ga?"../stair/":"../junior-cycle-history/";$("[data-jc]").textContent=ga?"Stair na Sraithe Sóisearaí":"Junior Cycle History";$("[data-lc]").href=ga?"../stair-ardteist/":"../leaving-cert-history/";$("[data-lc]").textContent=ga?"Stair na hArdteiste":"Leaving Cert History";
 tools();$("#panel").innerHTML=`<h2>${T("ask")}</h2><p class="soft" id="vn"></p>`+G.map((g,i)=>`<h3>${g[ga]}</h3>`+Q.filter(q=>q.g===i).map(q=>`<div class="q" id="q-${q.id}"><button type="button" data-q="${q.id}" aria-expanded="false">${q.q[ga]}</button></div>`).join("")).join("")+`<div class="hist"><h3>${T("hist")}</h3><p>${T("histp")}</p></div><p class="soft" style="margin-top:18px">${T("credit")}</p>`;
 mark();vnote();if(!cur)say0(flat?T("flat"):fig?T("turn"):T("load"))}
const say0=t=>$("#line").textContent=t;
function mark(){for(const q of Q){const e=$("#q-"+q.id);e.classList.toggle("done",done.has(q.id));e.classList.toggle("on",cur===q.id);e.firstElementChild.setAttribute("aria-expanded",cur===q.id);const a=e.querySelector(".ans");if(a&&cur!==q.id)a.remove()}}
function open(q){cur=q.id;done.add(q.id);mark();const e=$("#q-"+q.id);if(!e.querySelector(".ans")){const i=Q.indexOf(q);e.insertAdjacentHTML("beforeend",`<div class="ans"><p class="say">${cut(q.a[ga]).map(s=>`<span>${esc(s)}</span>`).join(" ")}</p><div class="rec"><b>${T("know")}</b><p>${esc(q.e[ga])}</p><p>${T("more")} ${q.l.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${esc(n)}</a>`).join(" ")}</p></div><div class="row"><button type="button" data-again>${T("again")}</button>${i<Q.length-1?`<button type="button" data-next="${Q[i+1].id}">${T("next")}</button>`:""}</div></div>`)}}
/* ---- the voice: a recording where there is one (English), else whatever the device has.
   Many app browsers, Android's among them, have no voice of their own, so the recording comes first. ---- */
const synth=window.speechSynthesis||null;let kept=null,CUES={};
fetch("audio/cues.json").then(r=>r.ok?r.json():{}).then(c=>{CUES=c}).catch(()=>{});
const tape=new Audio;tape.preload="none";
function voice(){if(!synth)return null;const v=synth.getVoices();for(const c of ga?["ga"]:["en-ie","en-gb","en"]){const m=v.find(x=>x.lang.replace("_","-").toLowerCase().startsWith(c));if(m)return m}return null}
/* Some phones list no voices at all but still speak, so only a list without this language counts as "no". */
const canSay=()=>!!synth&&(!!voice()||(!synth.getVoices().length&&!ga));
function vnote(bad){const e=$("#vn");if(e)e.textContent=T(ga?(canSay()?"voice":"novoice"):bad===true?"novoice":"voice")}
if(synth)synth.addEventListener?.("voiceschanged",()=>vnote());
/* ---- lips: each letter near the one being spoken gives a mouth shape ---- */
const SH={a:{jaw:.72},"á":{jaw:.85},e:{ee:.6,jaw:.32},"é":{ee:.75,jaw:.34},i:{ee:.7,jaw:.18},"í":{ee:.85,jaw:.18},y:{ee:.6,jaw:.2},o:{oo:.6,jaw:.45},"ó":{oo:.75,jaw:.45},u:{oo:.75,jaw:.25},"ú":{oo:.95,jaw:.22},w:{oo:.85,jaw:.12},m:{mm:.9},b:{mm:.95},p:{mm:.95},f:{ff:.9,jaw:.06},v:{ff:.9,jaw:.06},l:{jaw:.3,ee:.15},r:{jaw:.22,oo:.25},s:{ee:.45,jaw:.07},c:{ee:.2,jaw:.16},t:{ee:.25,jaw:.14},d:{ee:.2,jaw:.16},n:{ee:.18,jaw:.16},g:{jaw:.24},h:{jaw:.3},k:{jaw:.2}};
const lips={text:"",i:0,cps:14,on:false,loud:1};
function mouth(dt){if(!fig)return;const m={jaw:0,oo:0,ee:0,mm:0,ff:0};if(lips.on){lips.i+=lips.cps*dt;const t=lips.text,i=Math.floor(lips.i),f=lips.i-i;for(const[j,w]of[[i,1-f],[i+1,f]]){const s=SH[(t[j]||"").toLowerCase()];if(s)for(const k in s)m[k]+=s[k]*w}m.jaw*=.8;for(const k in m)m[k]*=lips.loud}
 fig.mouth=m;fig.st.talk+=((lips.on?1:0)-fig.st.talk)*Math.min(1,dt*4)}
const flip=on=>{const b=$("[data-again]");if(b){b.textContent=T(on?"stop":"again");b.dataset.again=on?"stop":""}};
function hush(){run++;lips.on=false;if(fig)fig.st.mood="calm";flip(false);document.querySelectorAll(".say .now").forEach(e=>e.classList.remove("now"));kept=null;tape.pause();lips.loud=1;if(synth)synth.cancel()}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const show=(q,S,i)=>{$("#line").textContent=S[i];document.querySelectorAll(`#q-${q.id} .say span`).forEach((e,k)=>e.classList.toggle("now",k===i))};
/* the recording: play() has to be called straight from the press, or phones refuse it */
function play(q,S){const me=run,c=CUES[q.id];tape.src=`audio/${q.id}.mp3`;tape.muted=!sound;return new Promise(ok=>{let last=-1,ended=false;
  const end=good=>{if(ended)return;ended=true;lips.on=false;lips.loud=1;ok(good)};tape.onended=()=>end(true);tape.onerror=()=>end(false);tape.play().catch(()=>end(me!==run));
  const tick=()=>{if(ended)return;if(me!==run)return end(true);requestAnimationFrame(tick);if(tape.paused||!c)return;const t=tape.currentTime;let i=c.s.findIndex(x=>t<x[1]+.12);if(i<0)i=S.length-1;if(i!==last){last=i;lips.text=S[i];show(q,S,i)}
   const[a,b]=c.s[i];lips.on=t>=a-.05&&t<=b;lips.cps=0;lips.i=Math.max(0,(t-a)/(b-a))*S[i].length;const l=(c.l.charCodeAt(Math.floor((t+.04)*25))-48)/9;lips.loud=l>=0?Math.min(1.25,.15+1.25*l):1};if(!c)show(q,S,0);tick()})}
async function speak(q){hush();flip(true);const me=run,S=cut(q.a[ga]);if(fig){fig.st.mood=q.m;if(fig.st.zoom<1)fig.zoom(1)}
 if(!ga){if(await play(q,S)){if(me===run){await wait(300);if(me===run)hush()}return}if(me!==run)return;vnote(!canSay())}
 lips.cps=14;await wait(120);
 /* one sentence at a time: Chrome stops long passages part way, and the caption follows along */
 for(let i=0;i<S.length;i++){if(me!==run)return;const t=S[i];show(q,S,i);lips.text=t;lips.i=0;
  await new Promise(ok=>{const read=()=>{lips.on=true;setTimeout(ok,700+t.length*(ga?74:66))};if(!sound||!canSay())return read();
   const u=kept=new SpeechSynthesisUtterance(t),v=voice();if(v)u.voice=v;u.lang=v?v.lang:ga?"ga-IE":"en-IE";u.rate=.92;let t0=0,started=false;
   u.onstart=()=>{if(me!==run)return;started=true;t0=performance.now();lips.i=0;lips.on=true};u.onboundary=e=>{if(me===run&&e.charIndex>=0)lips.i=e.charIndex};
   u.onend=()=>{if(started&&t.length>25){const c=t.length/((performance.now()-t0)/1000);if(c>6&&c<28)lips.cps=c}ok()};u.onerror=()=>{started||me!==run?ok():read()};synth.speak(u);
   setTimeout(()=>{if(!started&&me===run){synth.cancel();read()}},4000)});
  lips.on=false;if(me!==run)return;await wait(i<S.length-1?230:500)}
 if(me===run)hush()}
function ask(id,scroll){const q=Q.find(x=>x.id===id);if(!q)return;open(q);speak(q);if(scroll)$("#q-"+id).scrollIntoView({block:"nearest",behavior:calm?"auto":"smooth"})}
/* ---- buttons, dragging, keys ---- */
$("#panel").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.q)ask(b.dataset.q,1);else if("again"in b.dataset){if(b.dataset.again==="stop")hush();else ask(cur)}else if(b.dataset.next){const n=b.dataset.next;ask(n,1);$(`[data-q="${n}"]`).focus({preventScroll:true})}});
$("#tools").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const k=b.id;if(k==="sound"){sound=!sound;tape.muted=!sound;if(!sound&&synth&&tape.paused){const q=Q.find(x=>x.id===cur);if(lips.on&&q)speak(q);else synth.cancel()}}else if(!fig)return;else if(k==="left")fig.turn(-Math.PI/4);else if(k==="right")fig.turn(Math.PI/4);else if(k==="near")fig.zoom(1);else if(k==="far")fig.zoom(-1);else fig.setHolo(!fig.st.holo);
 if(k==="sound"||k==="look"){tools();$("#"+k).focus()}});
$("[data-l]").addEventListener("click",e=>{e.preventDefault();hush();ga=1-ga;const c=cur;cur=null;try{history.replaceState(null,"",(ga?"?ga":location.pathname)+location.hash)}catch{}draw();if(c){open(Q.find(q=>q.id===c));say0(cut(Q.find(q=>q.id===c).a[ga])[0])}});
{const c=$("#c");let x=null,last=0;c.addEventListener("pointerdown",e=>{if(!fig)return;x=e.clientX;last=e.timeStamp;fig.st.spin=0;c.setPointerCapture(e.pointerId)});
 c.addEventListener("pointermove",e=>{if(x===null||!fig)return;const d=(e.clientX-x)/c.clientWidth*4.2,dt=Math.max(8,e.timeStamp-last)/1000;fig.turn(d);fig.st.spin=calm?0:Math.max(-3,Math.min(3,d/dt*.35));x=e.clientX;last=e.timeStamp});
 for(const n of["pointerup","pointercancel"])c.addEventListener(n,()=>x=null);
 c.addEventListener("keydown",e=>{if(!fig)return;const k=e.key;if(k==="ArrowLeft")fig.turn(-.35);else if(k==="ArrowRight")fig.turn(.35);else if(k==="+"||k==="=")fig.zoom(1);else if(k==="-")fig.zoom(-1);else return;e.preventDefault()})}
addEventListener("pagehide",hush);
draw();
/* ---- bring him up ---- */
try{const{figure}=await import("./figure.js");fig=await figure($("#c"),{calm,progress:p=>{if(!cur&&!fig)say0(T("load")+" "+Math.round(p*100)+"%")}});window.__fig=fig;
 $("#c").classList.add("on");$("#poster").classList.add("off");tools();if(!cur)say0(T("turn"));
 let seen=true,t=0,slow=0;new IntersectionObserver(e=>seen=e[0].isIntersecting).observe($("#stage"));new ResizeObserver(()=>{fig.size();fig.draw()}).observe($("#stage"));
 if(!/[?&]still\b/.test(location.search)){const loop=n=>{requestAnimationFrame(loop);const dt=Math.min(.1,(n-t)/1000||.016);t=n;if(!seen||document.hidden)return;mouth(dt);fig.step(dt);fig.draw();
  /* a slow phone gets a softer picture so that he still moves smoothly */
  slow=slow*.96+(dt>.03?1:0)*.04;if(slow>.7&&fig.st.dpr>1){fig.st.dpr=Math.max(1,fig.st.dpr-.5);slow=0;fig.size()}};requestAnimationFrame(loop)}else window.__mouth=(d,text,i)=>{lips.text=text;lips.i=i;lips.on=true;mouth(d)}}
catch(e){console.error(e);flat=true;tools();if(!cur)say0(T("flat"))}

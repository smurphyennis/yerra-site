/* Study zone: streaks and badges, daily challenge, 60-second quick-fire, progress, revision planner,
   60-second cards, themes and avatars. Everything is saved in this browser only. */
(()=>{
const doc=document,m=doc.querySelector("main"),B=globalThis.ECS_BANK,CARDS=globalThis.ECS_CARDS||[];if(!m||!B)return;
const A="https://claude.ai/artifact/",SUB=(globalThis.ECS_SUBJ||[]).filter(s=>!/^\(/.test(s[0]));
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const dk=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const today=dk(new Date());
const G=Object.keys(B);
const favNames=()=>get("ecs-fav",[]).map(id=>(SUB.find(s=>s[1]===id)||[])[0]).filter(Boolean);
const myGroups=()=>{const f=favNames();const g=G.filter(k=>f.some(n=>B[k].re.test(n)));return g.length?g:G};

/* ---------- visits and streak ---------- */
let days=get("ecs-z-days",[]);if(!days.includes(today)){days.push(today);days=days.slice(-400);put("ecs-z-days",days)}
const streakOf=set=>{let n=0;const d=new Date();for(;;){if(set.has(dk(d))){n++;d.setDate(d.getDate()-1)}else break}return n};
const bestStreak=list=>{const s=[...new Set(list)].sort();let b=0,c=0,prev=null;for(const k of s){const d=new Date(k+"T12:00");if(prev&&(d-prev)/864e5<1.5)c++;else c=1;b=Math.max(b,c);prev=d}return b};
const streak=()=>streakOf(new Set(days));

/* opens per subject, counted from links on this page */
doc.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest(`a[href^="${A}"]`);if(!a)return;const id=a.href.slice(A.length).split(/[#?]/)[0];if(!SUB.some(s=>s[1]===id))return;const o=get("ecs-z-opens",{});o[id]=(o[id]||0)+1;put("ecs-z-opens",o)},true);

/* ---------- themes and avatars ---------- */
const THEMES={teal:["Teal","#10343d"],night:["Midnight","#141b38"],forest:["Forest","#173a26"],plum:["Plum","#3b1d3d"],ember:["Ember","#3d2116"],slate:["Slate","#22272e"]};
const AV=["🦊","🐼","🐙","🦉","🐢","🐝","🚀","🎸","⚽","🎨","🌟","🔬","🧩","🌍","🏐","🎧"];
const applyTheme=()=>{const t=THEMES[get("ecs-z-theme","teal")]||THEMES.teal;doc.body.style.background=t[1];doc.documentElement.style.setProperty("--deep",t[1])};applyTheme();

/* ---------- badges ---------- */
const st=()=>({days:days.length,streak:streak(),best:Math.max(bestStreak(days),streak()),ch:Object.values(get("ecs-z-ch",{})).filter(x=>x===1).length,
 qf:get("ecs-z-qfn",0),top:Math.max(0,...Object.values(get("ecs-z-best",{}))),groups:Object.keys(get("ecs-z-best",{})).length,
 plan:!!get("ecs-z-plan",null),cards:get("ecs-z-cards",0),fav:get("ecs-fav",[]).length,theme:get("ecs-z-themed",0),opens:Object.values(get("ecs-z-opens",{})).reduce((a,b)=>a+b,0),
 /* Conquer Ireland (conquer-ireland/): the best map so far */
 co:Math.max(0,...maps().map(m=>m[1].n)),pr:Math.max(0,...maps().map(m=>m[1].p))});
const maps=()=>Object.entries(get("yerra-conquer",{})).filter(m=>m[1]&&m[1].n>=0).sort((a,b)=>(b[1].at||0)-(a[1].at||0));
const BADGES=[["👋","First visit","Open the Study zone",s=>s.days>=1],["🔥","On fire","3-day streak",s=>s.best>=3],["⚡","Week warrior","7-day streak",s=>s.best>=7],["🏆","Unstoppable","30-day streak",s=>s.best>=30],
["✅","Challenger","Get a daily challenge right",s=>s.ch>=1],["🎯","Sharp shooter","7 daily challenges right",s=>s.ch>=7],["⏱️","Quick off the mark","Play a quick-fire round",s=>s.qf>=1],["💯","Double figures","Score 10 in a quick-fire round",s=>s.top>=10],
["🚀","Speed demon","Score 15 in a quick-fire round",s=>s.top>=15],["🌈","All-rounder","Play quick-fire in 6 subjects",s=>s.groups>=6],["🗓️","Planner","Make a revision plan",s=>s.plan],["🃏","Card shark","Read 10 cards",s=>s.cards>=10],
["📚","My subjects","Choose your subjects",s=>s.fav>=1],["🎨","Style","Pick a theme or avatar",s=>s.theme>=1],["🧭","Explorer","Open 20 subject pages from here",s=>s.opens>=20],
["🚩","First county","Win a county in Conquer Ireland",s=>s.co>=1],["🛡️","Province champion","Win every county in one province",s=>s.pr>=1],["🗺️","All-Ireland champion","Win all 32 counties in one subject",s=>s.co>=32]];
const earned=()=>{const s=st();return BADGES.filter(b=>b[3](s))};
let lastCount=get("ecs-z-badgen",0);
const toast=t=>{const d=doc.createElement("div");d.className="ztoast";d.setAttribute("role","status");d.textContent=t;doc.body.append(d);setTimeout(()=>d.remove(),3800)};
const checkNew=()=>{const e=earned();if(e.length>lastCount){toast(`New badge: ${e[e.length-1][0]} ${e[e.length-1][1]}`);lastCount=e.length;put("ecs-z-badgen",lastCount)}drawTop()};

/* ---------- styles ---------- */
const css=doc.createElement("style");css.textContent=`
.zone{margin:0 0 34px;padding:20px clamp(16px,3.5vw,28px) 24px;border-radius:22px;background:#ffffff10;border:1px solid #ffffff2e}
.ztop{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin-bottom:14px}
.ztop h2{font:600 clamp(24px,3.4vw,32px)/1.1 Fredoka,Lexend,sans-serif;margin:0 auto 0 0}
.zpill{display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:16px;padding:7px 14px;border-radius:999px;background:#ffffff1a;border:2px solid #ffffff40;color:#fff;cursor:pointer;font-family:inherit;min-height:44px}
.zav{font-size:26px;line-height:1;padding:4px 10px}
.ztabs{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}
.ztabs button{font:600 15px Lexend,sans-serif;min-height:44px;padding:6px 14px;border-radius:12px;border:2px solid #ffffff4d;background:transparent;color:#fff;cursor:pointer}
.ztabs button[aria-selected=true]{background:#ffc83d;border-color:#ffc83d;color:#221a1f}
.zp{background:#fffdf6;color:#1b2326;border-radius:16px;padding:18px clamp(14px,3vw,24px);min-height:200px}
.zp h3{font:600 22px Fredoka,Lexend,sans-serif;margin:0 0 6px}.zp p{color:#3d4a4e;margin:0 0 12px;font-size:16px}
.zq{font-size:19px;font-weight:600;margin:6px 0 14px}
.zopts{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px}
.zopts button,.zbtn{font:600 16px Lexend,sans-serif;min-height:48px;padding:8px 14px;border-radius:12px;border:2px solid #d3dcde;background:#fff;color:#1b2326;cursor:pointer;text-align:left}
.zopts button:hover{border-color:#0e6a78}.zopts .ok{background:#d3f9d8;border-color:#2f9e44}.zopts .no{background:#ffe3e3;border-color:#e03131}
.zbtn.go{background:#0e6a78;border-color:#0e6a78;color:#fff;text-align:center}
.zrow{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0}
.zbig{font:600 44px Fredoka,Lexend,sans-serif;color:#0e6a78}
.zbar{height:14px;border-radius:999px;background:#e9eef0;overflow:hidden;margin:4px 0 2px}.zbar i{display:block;height:100%;background:linear-gradient(90deg,#2f9e44,#ffc83d)}
.zgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
.zitem{border:1px solid #e3e9eb;border-radius:12px;padding:10px 12px}.zitem b{display:block}.zitem small{color:#5c6b70}
.zbadge{display:flex;gap:10px;align-items:center;border-radius:12px;padding:10px;border:1px solid #e3e9eb}.zbadge span{font-size:30px}.zbadge.off{opacity:.4;filter:grayscale(1)}.zbadge small,.zitem small{display:block}
.zcard{border-radius:18px;padding:22px;background:linear-gradient(140deg,#0e6a78,#1a8f4c);color:#fff;min-height:220px}
.zcard h4{font:600 26px Fredoka,Lexend,sans-serif;margin:4px 0 12px}.zcard ul{margin:0;padding-left:22px;font-size:18px}.zcard li{margin:6px 0}.zcard small{opacity:.85;font-weight:700}
.zplan{width:100%;border-collapse:collapse;font-size:15px}.zplan td,.zplan th{border-bottom:1px solid #e3e9eb;padding:6px;text-align:left;vertical-align:top}
.zsubs{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:4px;max-height:220px;overflow:auto;border:1px solid #e3e9eb;border-radius:10px;padding:6px}
.zsubs label{display:flex;gap:8px;align-items:center;font-size:15px;min-height:36px}
.ztoast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#ffc83d;color:#221a1f;font-weight:700;padding:12px 20px;border-radius:999px;z-index:99;box-shadow:0 8px 20px #0006}
.zsel{font:600 16px Lexend,sans-serif;min-height:44px;border-radius:10px;padding:6px 10px}
.zpanel :focus-visible,.zone :focus-visible{outline:3px solid #ffc83d;outline-offset:2px}
@media print{.zone{display:none}}`;doc.head.append(css);

/* ---------- shell ---------- */
const z=doc.createElement("section");z.className="zone";z.id="study";z.setAttribute("aria-labelledby","z-h");
z.innerHTML=`<div class="ztop"><h2 id="z-h">Study zone</h2><button class="zpill zav" data-av aria-label="Choose your avatar"></button><span class="zpill" data-st></span><button class="zpill" data-bd></button><button class="zpill" data-th aria-label="Change theme colour">🎨 Theme</button></div>
<div class="ztabs" role="tablist">${[["ch","⭐ Daily challenge"],["qf","⏱️ Quick-fire"],["pr","📈 My progress"],["pl","🗓️ Revision planner"],["cd","🃏 60-second cards"],["ci","🗺️ Conquer Ireland"],["bg","🏅 Badges"]].map(([k,t],i)=>`<button role="tab" data-t="${k}" aria-selected="${i?"false":"true"}">${t}</button>`).join("")}</div><div class="zp" role="tabpanel" aria-live="polite"></div>`;
{const nv=m.querySelector(".srch")||m.querySelector("nav");nv?nv.after(z):m.append(z)}
const P=z.querySelector(".zp");
const drawTop=()=>{const s=streak();z.querySelector("[data-av]").textContent=get("ecs-z-av","🦊");z.querySelector("[data-st]").textContent=`🔥 ${s}-day streak`;z.querySelector("[data-bd]").textContent=`🏅 ${earned().length}/${BADGES.length} badges`};
z.querySelector("[data-bd]").onclick=()=>show("bg");
z.querySelector("[data-av]").onclick=()=>{P.innerHTML=`<h3>Choose your avatar</h3><div class="zrow">${AV.map(a=>`<button class="zbtn" style="font-size:28px;text-align:center" data-a="${a}" aria-label="Avatar ${a}">${a}</button>`).join("")}</div>`;P.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{put("ecs-z-av",b.dataset.a);put("ecs-z-themed",1);checkNew();show(cur)})};
z.querySelector("[data-th]").onclick=()=>{P.innerHTML=`<h3>Theme colour</h3><p>Changes the background of this page on this device.</p><div class="zrow">${Object.entries(THEMES).map(([k,[n,c]])=>`<button class="zbtn" data-k="${k}" style="background:${c};color:#fff;border-color:${c}">${n}</button>`).join("")}</div>`;P.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{put("ecs-z-theme",b.dataset.k);put("ecs-z-themed",1);applyTheme();checkNew()})};
let cur="ch";
const show=k=>{cur=k;z.querySelectorAll("[data-t]").forEach(b=>b.setAttribute("aria-selected",b.dataset.t===k));clearInterval(timer);V[k]()};
z.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>show(b.dataset.t));
let timer;

/* maths questions made up on the spot, so quick-fire never runs out */
const mathsQ=()=>{const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),t=r(0,3);let q,a;
 if(t===0){const x=r(6,15),y=r(3,12);q=`${x} × ${y} = ?`;a=x*y}else if(t===1){const x=r(2,9),b=r(1,20),c=x*r(2,6)+b;const k=(c-b)/x;q=`Solve ${x}x + ${b} = ${c}`;a=k;q+="  (x = ?)"}
 else if(t===2){const p=[10,20,25,50][r(0,3)],n=r(2,20)*20;q=`${p}% of ${n} = ?`;a=p*n/100}else{const n=r(2,15);q=`${n}² = ?`;a=n*n}
 const w=new Set();while(w.size<3){const d=a+[-3,-2,-1,1,2,3,10,-10][r(0,7)];if(d!==a)w.add(d)}return[q,String(a),...[...w].map(String)]};
const pickQ=(g,used)=>{if(g==="Maths"&&Math.random()<.5)return mathsQ();const L=B[g].q;let i,tries=0;do{i=Math.floor(Math.random()*L.length)}while(used.has(g+i)&&tries++<40);used.add(g+i);return L[i]};
const ask=(box,q,done)=>{const opts=sh(q.slice(1));box.innerHTML=`<p class="zq">${E(q[0])}</p><div class="zopts">${opts.map(o=>`<button data-o="${E(o)}">${E(o)}</button>`).join("")}</div>`;
 box.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{const ok=b.dataset.o===q[1];box.querySelectorAll("[data-o]").forEach(x=>{x.disabled=true;if(x.dataset.o===q[1])x.classList.add("ok")});if(!ok)b.classList.add("no");done(ok)})};

const V={
/* ---------- daily challenge ---------- */
ch(){const h=[...today].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7),gs=myGroups(),g=gs[h%gs.length],L=B[g].q,q=L[(h>>>5)%L.length],rec=get("ecs-z-ch",{});
 const right=Object.values(rec).filter(x=>x===1).length;
 P.innerHTML=`<h3>Today's challenge: ${E(g)}</h3><p>One question a day${get("ecs-fav",[]).length?", from your subjects":""}. ${right} right so far.</p><div data-q></div><p data-r style="margin-top:12px;font-weight:600"></p>`;
 const box=P.querySelector("[data-q]"),r=P.querySelector("[data-r]");
 const cd=()=>{const n=new Date(),t=new Date(n);t.setHours(24,0,0,0);const s=Math.floor((t-n)/1e3);return `${Math.floor(s/3600)}h ${Math.floor(s%3600/60)}m`};
 const after=()=>{r.textContent=(rec[today]===1?"✅ Correct! ":"❌ Not this time. ")+`Next challenge in ${cd()}.`};
 if(today in rec){box.innerHTML=`<p class="zq">${E(q[0])}</p><p>The answer: <b>${E(q[1])}</b></p>`;after()}
 else ask(box,q,ok=>{rec[today]=ok?1:0;put("ecs-z-ch",rec);after();checkNew()});
 timer=setInterval(()=>{if(today in rec)after()},30000)},
/* ---------- quick-fire ---------- */
qf(){const best=get("ecs-z-best",{}),gs=[...new Set([...myGroups(),...G])];
 P.innerHTML=`<h3>60-second quick-fire</h3><p>Answer as many as you can in 60 seconds. Beat your best!</p><div class="zrow">${gs.map(g=>`<button class="zbtn" data-g="${E(g)}">${E(g)}${best[g]!=null?` · best ${best[g]}`:""}</button>`).join("")}</div>`;
 P.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>run(b.dataset.g));
 const run=g=>{let score=0,left=60,used=new Set(),over=false;P.innerHTML=`<div class="zrow"><span class="zbig" data-tm>60</span><span style="font-size:20px;font-weight:700">Score: <span data-sc>0</span></span><span style="margin-left:auto;color:#5c6b70">${E(g)}</span></div><div data-q></div>`;
  const box=P.querySelector("[data-q]"),next=()=>{if(over)return;ask(box,pickQ(g,used),ok=>{if(ok)score++;P.querySelector("[data-sc]").textContent=score;setTimeout(next,ok?250:900)})};next();
  timer=setInterval(()=>{left--;const t=P.querySelector("[data-tm]");if(t)t.textContent=left;if(left<=0){clearInterval(timer);over=true;const b=get("ecs-z-best",{}),pb=score>(b[g]||0);if(b[g]==null||pb)b[g]=score;put("ecs-z-best",b);put("ecs-z-qfn",get("ecs-z-qfn",0)+1);
   P.innerHTML=`<h3>Time's up!</h3><p class="zbig">${score}</p><p>${pb?"🎉 New personal best!":`Your best in ${E(g)} is ${b[g]}.`}</p><div class="zrow"><button class="zbtn go" data-a>Play again</button><button class="zbtn" data-o>Other subject</button></div>`;
   P.querySelector("[data-a]").onclick=()=>run(g);P.querySelector("[data-o]").onclick=()=>V.qf();checkNew()}},1000)}},
/* ---------- progress ---------- */
pr(){const best=get("ecs-z-best",{}),opens=get("ecs-z-opens",{}),fav=get("ecs-fav",[]),ids=fav.length?fav:[...new Set(get("ecs-recent",[]))].slice(0,8),s=st();
 const grp=n=>G.find(g=>B[g].re.test(n));
 P.innerHTML=`<h3>My progress</h3><p>${s.days} days visited · best streak ${s.best} days · ${s.ch} daily challenges right · ${s.qf} quick-fire rounds.</p>
 ${ids.length?`<div class="zgrid">${ids.map(id=>{const n=(SUB.find(x=>x[1]===id)||[])[0];if(!n)return"";const o=opens[id]||0,g=grp(n),b=g&&best[g]!=null?best[g]:null;
  return `<div class="zitem"><b>${E(n)}</b><small>Opened ${o} time${o===1?"":"s"} from here</small><div class="zbar"><i style="width:${Math.min(100,o*10)}%"></i></div>${g?`<small>Quick-fire best: ${b??"not played yet"}</small><div class="zbar"><i style="width:${Math.min(100,(b||0)/15*100)}%"></i></div>`:""}</div>`}).join("")}</div>`:`<p>Choose your subjects above to see a progress bar for each one.</p>`}
 <p style="margin-top:12px;font-size:14px">This tracks what you do on this page. Quizzes inside each subject site are saved on that site.</p>`},
/* ---------- planner ---------- */
pl(){const saved=get("ecs-z-plan",null),fav=new Set(saved?saved.subs:get("ecs-fav",[]));
 const list=SUB.filter(s=>/^(LC|JC)\b|^Junior|^Leaving/.test(s[0])).sort((a,b)=>a[0].localeCompare(b[0]));
 P.innerHTML=`<h3>Revision planner</h3><p>Tick your exam subjects and how many study sessions you can do each week. You get a week-by-week plan up to the exams.</p>
 <div class="zsubs">${list.map(s=>`<label><input type="checkbox" value="${E(s[1])}" ${fav.has(s[1])?"checked":""}>${E(s[0])}</label>`).join("")}</div>
 <div class="zrow"><label>Exams start <input class="zsel" type="date" data-ex value="${saved?saved.ex:"2027-06-09"}"></label><label>Sessions a week <input class="zsel" type="number" min="2" max="21" data-n value="${saved?saved.n:6}" style="width:5em"></label><button class="zbtn go" data-mk>Make my plan</button></div><div data-out></div>`;
 const mk=()=>{const subs=[...P.querySelectorAll(".zsubs input:checked")].map(i=>i.value),ex=P.querySelector("[data-ex]").value,n=Math.max(2,Math.min(21,+P.querySelector("[data-n]").value||6));
  const out=P.querySelector("[data-out]");if(!subs.length){out.innerHTML="<p>Tick at least one subject.</p>";return}
  put("ecs-z-plan",{subs,ex,n});checkNew();
  const nm=id=>(SUB.find(s=>s[1]===id)||[])[0].replace(/^(LC|JC) /,""),start=new Date();start.setHours(0,0,0,0);start.setDate(start.getDate()+((8-start.getDay())%7||7));
  const end=new Date(ex+"T00:00");let w=0,k=0,rows="";
  for(let d=new Date(start);d<end&&w<60;d.setDate(d.getDate()+7),w++){const left=Math.round((end-d)/6048e5),focus=left<=2?" (past papers)":"";const items=[];for(let i=0;i<n;i++){items.push(nm(subs[k%subs.length]));k++}
   const cnt={};items.forEach(x=>cnt[x]=(cnt[x]||0)+1);rows+=`<tr><td><b>Week ${w+1}</b><br><small>${d.toLocaleDateString("en-IE",{day:"numeric",month:"short"})}</small></td><td>${Object.entries(cnt).map(([s,c])=>`${E(s)} × ${c}`).join(", ")}${focus}</td></tr>`}
  out.innerHTML=rows?`<div class="zrow"><button class="zbtn" data-pr>Print</button></div><table class="zplan"><tr><th>Week</th><th>Sessions</th></tr>${rows}</table><p style="font-size:14px;margin-top:8px">A session is about 40 minutes. Use the subject sites' quizzes and practice questions, and do past papers in the last weeks.</p>`:"<p>The exam date has already passed.</p>";
  const pr=out.querySelector("[data-pr]");if(pr)pr.onclick=()=>{const w=open("","_blank");if(!w)return;w.document.write(`<title>My revision plan</title><style>body{font:14px Arial;margin:20px}td,th{border:1px solid #999;padding:6px;text-align:left}table{border-collapse:collapse;width:100%}</style><h1>My revision plan</h1>${out.querySelector("table").outerHTML}`);w.document.close();w.print()}};
 P.querySelector("[data-mk]").onclick=mk;if(saved)mk()},
/* ---------- 60-second cards ---------- */
cd(){const gs=myGroups(),pool=CARDS.filter(c=>gs.includes(c[0])),L=pool.length?pool:CARDS;let i=Math.floor(Math.random()*L.length);
 const draw=()=>{const c=L[i%L.length];P.innerHTML=`<div class="zcard"><small>${E(c[0])} · 60-second card ${i%L.length+1} of ${L.length}</small><h4>${E(c[1])}</h4><ul>${c[2].map(x=>`<li>${E(x)}</li>`).join("")}</ul></div><div class="zrow"><button class="zbtn" data-p>← Back</button><button class="zbtn go" data-n>Next card →</button></div>`;
  put("ecs-z-cards",get("ecs-z-cards",0)+1);checkNew();P.querySelector("[data-n]").onclick=()=>{i++;draw()};P.querySelector("[data-p]").onclick=()=>{i=(i-1+L.length)%L.length;draw()}};draw()},
/* ---------- Conquer Ireland ---------- */
ci(){const M=maps(),nm=d=>d.replace(/-/g," ").replace(/\b[a-z]/g,c=>c.toUpperCase()).replace(/\b(And|Of)\b/g,c=>c.toLowerCase());
 P.innerHTML=`<h3>Conquer Ireland</h3><p>Master a topic to win its county. Every subject has its own map, and the goal is all 32 counties.</p>${M.length?`<div class="zgrid">${M.map(([d,m])=>`<a class="zitem" style="color:inherit" href="conquer-ireland/?s=${E(d)}"><b>${E(nm(d))}</b><small>${m.n} of 32 counties</small><div class="zbar"><i style="width:${m.n/.32}%"></i></div></a>`).join("")}</div>`:""}<div class="zrow"><a class="zbtn go" style="text-decoration:none;display:inline-flex;align-items:center" href="conquer-ireland/">${M.length?"Start another map":"Pick a subject"}</a></div>`},
/* ---------- badges ---------- */
bg(){const s=st();P.innerHTML=`<h3>Badges</h3><p>You have ${earned().length} of ${BADGES.length}. Keep your streak going by visiting every day.</p><div class="zgrid">${BADGES.map(b=>`<div class="zbadge${b[3](s)?"":" off"}"><span aria-hidden="true">${b[0]}</span><div><b>${E(b[1])}</b><small>${E(b[2])}</small></div></div>`).join("")}</div>`}
};
drawTop();show("ch");setTimeout(checkNew,600);
})();

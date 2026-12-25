/* The virtual dissection: the page itself. draw.js and data.js are loaded first.
   DISS.mount(element, {ga, level, open}) puts it in a page: dissection/ does, and yerra-dissect.js does in the tabs on the
   heart topics. A step of kind cut goes: choose a tool, trace the yellow line, watch it open, then the labels appear. */
(()=>{"use strict";
const{draw,PATHS,TOOLS,PARTS,TOOL,ORGANS,U,REAL,sm,along,cl}=DISS;let G=0,opt={},lv="j",root,box,org=null,at=0,raf=0,done={},seen={},cleanup=null;
const L=p=>p[G],u=k=>U[k][G],P=(a,b)=>G?b:a,$=s=>box.querySelector(s),$$=s=>[...box.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const quiet=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const CSS=`:host{display:block;color-scheme:inherit;container-type:inline-size;text-align:left}
.lab{--bg:light-dark(#fff,#0f2026);--card:light-dark(#f1f6f7,#152b32);--ink:light-dark(#122127,#e6eff1);--soft:light-dark(#4d6067,#a9bdc2);--line:light-dark(#cbd9dd,#2f4a53);--c1:light-dark(#006f92,#4fb9cf);--ok:light-dark(#1b6e3a,#7fd49a);--no:light-dark(#a8321c,#ffab91);color:var(--ink);background:var(--bg);font:16px/1.5 Lexend,system-ui,sans-serif;border:1px solid var(--line);border-radius:18px;padding:clamp(12px,2.4cqw,24px)}
*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}h2,h3,p,ul,ol{margin:0}h2{font-size:24px;line-height:1.2;outline:0}h3{font-size:18px;line-height:1.35;outline:0}
button{font:inherit;color:inherit;min-height:46px;border:2px solid var(--line);border-radius:12px;background:var(--bg);padding:6px 14px;font-weight:600;cursor:pointer;line-height:1.3}button:hover:enabled{border-color:var(--c1)}button:disabled{opacity:.45;cursor:default}button:disabled[aria-pressed=true]{opacity:1}:focus-visible{outline:3px solid #ffc83d;outline-offset:2px}
.go{background:#ffc83d;border-color:#ffc83d;color:#1b1503}.sel{font-weight:400;text-align:left}.sel[aria-pressed=true]{background:#10343d;border-color:#ffc83d;color:#fff}
.hd{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:space-between;margin-bottom:12px}.rw{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.gd{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));margin:14px 0 20px}.gd button{text-align:left;padding:14px;display:grid;gap:8px;align-content:start;background:var(--card);font-weight:400}.gd svg{display:block;width:100%;max-height:260px;border-radius:10px}.gd b{font-size:20px}
.top{display:grid;gap:16px;grid-template-columns:minmax(0,1fr)}.stage{position:relative;border-radius:14px;overflow:hidden;align-self:start;background:#cfdde2}.stage svg{display:block;width:100%;height:auto;user-select:none;-webkit-user-select:none}.stage text{font-family:Lexend,system-ui,sans-serif}.hit{touch-action:none;cursor:crosshair}
.pin{cursor:pointer}.pin:focus-visible{outline:none}.pin:focus-visible .rg{stroke:#0b6f8f;stroke-width:6}
.ctl{display:grid;gap:14px;align-content:start}.box{background:var(--card);border-radius:14px;padding:12px 16px;display:grid;gap:6px}.box:empty{display:none}.ok{color:var(--ok);font-weight:600}.bad{color:var(--no);font-weight:600}.soft{color:var(--soft)}
.tools{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:8px}.tools button{display:grid;justify-items:center;gap:2px;padding:6px 2px;font-size:15px}.tools svg{width:52px;height:60px}.pl{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.pl button{min-height:44px;padding:4px 12px 4px 6px;display:inline-flex;gap:8px;align-items:center}.pl i{font-style:normal;font-weight:700;flex:none;width:28px;height:28px;border-radius:50%;background:#ffc83d;color:#16272e;display:grid;place-items:center}
.qz{display:grid;gap:8px}.op{display:grid;gap:8px}.nav{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}.bar{height:8px;border-radius:4px;background:var(--line);overflow:hidden;margin:0 0 14px}.bar i{display:block;height:100%;background:#ffc83d}
input[type=range]{width:100%;min-height:36px;margin:0;accent-color:var(--c1)}label{font-weight:600}.foot{color:var(--soft);font-size:14px;margin-top:20px}details{margin-top:16px;border:1px solid var(--line);border-radius:12px;padding:0 14px}summary{min-height:46px;display:flex;align-items:center;font-weight:600;cursor:pointer}summary:before{content:"▸";margin-right:8px}details[open] summary:before{content:"▾"}details ul{padding:0 0 14px 20px;display:grid;gap:6px}
@container(min-width:760px){.top{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)}}@container(max-width:420px){.tools{grid-template-columns:1fr 1fr}.tools button{grid-template-columns:auto 1fr;justify-items:start;align-items:center;padding:4px 8px}.tools svg{width:36px;height:42px}}`;
const VB='viewBox="0 -14 440 434"';
const stop=()=>{cancelAnimationFrame(raf);if(cleanup){cleanup();cleanup=null}};
const count=n=>{if(globalThis.goatcounter&&goatcounter.count)goatcounter.count({path:"Dissection: "+n,title:"Dissection: "+n,event:true})};
const steps=()=>org.steps.filter(s=>!s.lv||s.lv===lv);
/* ids of gradients and clips must differ between the two pictures on the first screen */
const uniq=(s,k)=>s.replace(/id="(\w+)"/g,`id="$1${k}"`).replace(/url\(#(\w+)\)/g,`url(#$1${k})`);
function home(focus){stop();org=null;
box.innerHTML=`<div class="hd"><h2 tabindex="-1">${u("title")}</h2><div class="rw" role="group" aria-label="${P("Course","Cúrsa")}">${["j","l"].map(k=>`<button class="sel" data-lv="${k}" aria-pressed="${lv===k}">${u(k==="j"?"jc":"lc")}</button>`).join("")}</div></div><p>${u("pick")}</p><div class="gd">${ORGANS.map((o,i)=>`<button data-o="${o.id}"><svg ${VB} aria-hidden="true">${uniq(draw[o.thumb[0]](o.thumb[1]),"h"+i)}</svg><b>${L(o.t)}</b><span>${L(o.d)}</span></button>`).join("")}</div>${real()}`;
$$("[data-lv]").forEach(b=>b.onclick=()=>{lv=b.dataset.lv;try{localStorage.setItem("yerra-dissect-level",lv)}catch(e){}home();$(`[data-lv="${lv}"]`).focus()});$$("[data-o]").forEach(b=>b.onclick=()=>open(b.dataset.o,1));if(focus)$("h2").focus()}
const real=()=>`<details><summary>${u("real")}</summary><ul>${REAL.map(x=>`<li>${L(x)}</li>`).join("")}</ul></details><p class="foot">${u("foot")}</p>`;
function open(id,focus){const o=ORGANS.find(x=>x.id===id);if(!o)return home();org=o;done={};if(opt.onopen)opt.onopen(id);if(!seen[id]){seen[id]=1;count(o.count)}go(0,focus)}
function go(i,focus){stop();const S=steps(),s=S[at=cl(i,0,S.length-1)],last=at===S.length-1;
box.innerHTML=`<div class="hd"><h2>${L(org.t)}</h2><button class="home">${u("all")}</button></div><div class="bar"><i style="width:${(at+1)/S.length*100}%"></i></div>${at===0&&org.note?`<p class="soft" style="margin-bottom:12px">${L(org.note)}</p>`:""}<div class="top"><div class="stage"></div><div class="ctl"><div><p class="soft">${u("step")} ${at+1} ${u("of")} ${S.length}</p><h3 tabindex="-1">${L(s.t)}</h3>${s.say?`<p>${L(s.say)}</p>`:""}</div><div class="act"></div><div class="box info" role="status"></div><div class="parts"></div><div class="quiz"></div><div class="nav">${at?`<button class="bk">${u("back")}</button>`:""}${last?"":`<button class="nx go">${u("next")}</button>`}</div></div></div>${last?real():`<p class="foot">${u("foot")}</p>`}`;
$(".home").onclick=()=>{home(1);if(opt.onopen)opt.onopen("")};if($(".bk"))$(".bk").onclick=()=>go(at-1,1);if($(".nx"))$(".nx").onclick=()=>go(at+1,1);
K[s.k](s);if(focus){$("h3").focus({preventScroll:true});const r=root.host.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.5)root.host.scrollIntoView({block:"start"})}}
/* ---------- the picture and its labels ---------- */
const put=(view,st,over="")=>{$(".stage").innerHTML=`<svg ${VB} role="group" aria-label="${esc(L(org.t))}">${draw[view]({...st,ga:G})}${over}</svg>`};
const pinSvg=(x,y,lx,ly,txt,on)=>{const off=lx!=null&&(lx!==x||ly!==y),X=off?lx:x,Y=off?ly:y;return(off?`<path d="M${X} ${Y}L${x} ${y}" stroke="#fff" stroke-width="6"/><path d="M${X} ${Y}L${x} ${y}" stroke="#16272e" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="5" fill="#ffc83d" stroke="#16272e" stroke-width="2.5"/>`:"")+`<circle cx="${X}" cy="${Y}" r="22" fill="transparent"/><circle class="rg" cx="${X}" cy="${Y}" r="14" fill="${on?"#10343d":"#ffc83d"}" stroke="${on?"#ffc83d":"#16272e"}" stroke-width="${on?4:2.5}"/><text x="${X}" y="${Y+.5}" text-anchor="middle" dominant-baseline="central" font-size="17" font-weight="700" fill="${on?"#fff":"#16272e"}">${txt}</text>`};
const labs=s=>(s.labels||[]).filter(l=>l[5]!=="l"||lv==="l");
const pins=(s,on)=>labs(s).map(([id,x,y,lx,ly],i)=>`<g class="pin" data-p="${id}" role="button" tabindex="-1" aria-label="${esc(L(PARTS[id][0]))}">${pinSvg(x,y,lx,ly,i+1,on===id)}</g>`).join("");
/* labels and their list; paint(over) redraws the picture with the labels on top */
function label(s,paint){let on=null;const l=labs(s),show=id=>{on=id;$(".info").innerHTML=`<p><b>${L(PARTS[id][0])}</b></p><p>${L(PARTS[id][1])}</p>`;upd()},upd=()=>{paint(pins(s,on));$$(".pl button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.p===on))};
if(!l.length)return paint("");
$(".parts").innerHTML=`<h3>${u("parts")}</h3><p class="soft">${u("press")}</p><div class="pl">${l.map(([id],i)=>`<button class="sel" data-p="${id}" aria-pressed="false"><i>${i+1}</i>${L(PARTS[id][0])}</button>`).join("")}</div>`;
$$(".pl button").forEach(b=>b.onclick=()=>show(b.dataset.p));$(".stage").onclick=e=>{const g=e.target.closest(".pin");if(g)show(g.dataset.p)};upd();return{on:()=>on,upd}}
function ask(q){if(!q)return;$(".quiz").innerHTML=`<div class="qz"><h3>${u("q")}</h3><p>${L(q[0])}</p><div class="op">${shuf([1,2,3]).map(k=>`<button class="sel" data-k="${k}">${L(q[k])}</button>`).join("")}</div><p class="ans" role="status"></p></div>`;
$$(".qz button").forEach(b=>b.onclick=()=>{const r=b.dataset.k==="1",a=$(".ans");$$(".qz button").forEach(z=>z.setAttribute("aria-pressed",z===b));a.className="ans "+(r?"ok":"bad");a.textContent=u(r?"right":"wrong")})}
const segs=(cls,label,items,on)=>`<div class="${cls}" role="group" aria-label="${esc(label)}"><p><b>${label}</b></p><div class="rw">${items.map(([k,n])=>`<button class="sel" data-k="${k}" aria-pressed="${k===on}">${n}</button>`).join("")}</div></div>`;
/* move the numbers from a to b over ms */
function glide(a,b,ms,f,end){cancelAnimationFrame(raf);const keys=[...new Set([...Object.keys(a),...Object.keys(b)])],mixAt=q=>Object.fromEntries(keys.map(k=>[k,(a[k]||0)+((b[k]||0)-(a[k]||0))*q]));if(quiet()||!ms){f(mixAt(1));if(end)end();return}const t0=performance.now(),n=t=>{const q=cl((t-t0)/ms);f(mixAt(q*q*(3-2*q)));if(q<1)raf=requestAnimationFrame(n);else if(end)end()};raf=requestAnimationFrame(n)}
const K={
look(s){label(s,o=>put(s.view,s.from,o));ask(s.q)},
cut(s){const key=org.id+s.t[0];if(done[key])return after(s,0);
const D=PATHS[s.path],d="M"+D.map(p=>p.map(n=>n.toFixed(1)).join(" ")).join("L");let tool=null;put(s.view,s.from);$(".nx").hidden=true;
$(".act").innerHTML=`<div class="tl"><p><b>${u("tool")}</b></p><div class="tools">${Object.keys(TOOL).map(k=>`<button data-t="${k}"><svg viewBox="-4 -106 84 112" aria-hidden="true">${TOOLS[k]}</svg>${L(TOOL[k])}</button>`).join("")}</div></div>`;
$$("[data-t]").forEach(b=>b.onclick=()=>{if(!s.tool.includes(b.dataset.t)){$(".info").innerHTML=`<p class="bad">${u("not")}</p><p>${L(s.hint)}</p>`;return}
 tool=b.dataset.t;$(".act").innerHTML=`<p class="ok">${L(TOOL[tool])}</p><p>${u("trace")}</p><div class="rw" style="margin-top:8px"><button class="auto">${u("auto")}</button></div>`;$(".info").innerHTML="";$(".auto").focus({preventScroll:true});
 const r=$(".stage").getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)$(".stage").scrollIntoView({block:"center",behavior:quiet()?"auto":"smooth"});trace()});
function trace(){let q=0,held=false;const N=60,pts=Array.from({length:N+1},(_,i)=>along(D,i/N));
 const paint=()=>{const st=s.live?{...s.from,[s.live]:q/N}:s.from,p=pts[q];/* the hit area is kept, as a finger is on it */
  const art=draw[s.view]({...st,ga:G})+`<path d="${d}" fill="none" stroke="#16272e" stroke-width="7" stroke-linecap="round" opacity=".55"/><path d="${d}" fill="none" stroke="#ffd23f" stroke-width="4" stroke-dasharray="10 8" stroke-linecap="round"/>${!s.live&&q?`<path d="M${pts.slice(0,q+1).map(a=>a.map(n=>n.toFixed(1)).join(" ")).join("L")}" fill="none" stroke="#3a0f0f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`:""}<circle cx="${p[0]}" cy="${p[1]}" r="12" fill="#ffd23f" stroke="#16272e" stroke-width="3"/><g transform="translate(${p[0]} ${p[1]})">${TOOLS[tool]}</g>`;$(".art").innerHTML=art};
 $(".stage").innerHTML=`<svg ${VB} role="group" aria-label="${esc(L(org.t))}"><g class="art"></g><path class="hit" d="${d}" fill="none" stroke="transparent" stroke-width="64" stroke-linecap="round" stroke-linejoin="round" pointer-events="stroke"/></svg>`;paint();
 const svg=$(".stage svg"),hit=$(".hit"),xy=e=>{const m=svg.getScreenCTM().inverse(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);return[p.x,p.y]};
 const move=e=>{if(!held)return;const[x,y]=xy(e);let to=q;for(let i=q;i<=Math.min(N,q+14);i++)if(Math.hypot(pts[i][0]-x,pts[i][1]-y)<30&&(i===q||Math.hypot(pts[i][0]-x,pts[i][1]-y)<=Math.hypot(pts[to][0]-x,pts[to][1]-y)))to=i;if(to>q){q=to;if(q>=N-2)finish();else paint()}};
 hit.onpointerdown=e=>{e.preventDefault();held=true;try{hit.setPointerCapture(e.pointerId)}catch(z){}move(e)};hit.onpointermove=move;hit.onpointerup=hit.onpointercancel=()=>{held=false};
 const finish=()=>{held=false;hit.onpointermove=null;q=N;paint();after(s,1)};
 $(".auto").onclick=()=>{hit.onpointerdown=null;$(".auto").disabled=true;if(quiet())return finish();const t0=performance.now(),f=t=>{q=Math.min(N,Math.floor((t-t0)/1100*N));if(q>=N)return finish();paint();raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}}
function after(s,anim){done[key]=1;$(".act").innerHTML="";const view=s.then?s.then[0]:s.view,st={...(s.then?s.then[1]:s.to)};
 const end=()=>{$(".info").innerHTML=`<p><b>${u("see")}</b></p><p>${L(s.see)}</p>`;$(".nx").hidden=false;let l;const paint=o=>put(view,st,o);l=label(s,paint);ask(s.q);
  if(s.fill){$(".act").innerHTML=`<button class="fl go">${u("fill")}</button>`;$(".fl").onclick=()=>{const on=!(st.fill>.5);$(".fl").textContent=u(on?"empty":"fill");$(".info").innerHTML=`<p>${u(on?"filled":"emptied")}</p>`;glide({fill:st.fill||0},{fill:on?1:0},700,v=>{st.fill=v.fill;l.upd()})}}
  if(s.slider){$(".act").innerHTML=`<label>${u("up")}<input type="range" min="0" max="100" value="0"></label><p class="soft lt" role="status">${u("near0")}</p>`;$("input").oninput=e=>{st.up=e.target.value/100;const x=st.up;$(".lt").textContent=u(x<.28?"near0":x<.5?"mid":"far0");l.upd()}}
  if(anim)$("h3").focus({preventScroll:true})};
 if(!anim)return end();if(s.live){put(s.view,s.to);end();return}
 glide(s.from,s.to,s.then&&JSON.stringify(s.from)===JSON.stringify(s.to)?250:1100,v=>put(s.view,v),()=>{if(s.then&&!quiet())cleanup=(t=>()=>clearTimeout(t))(setTimeout(()=>{cleanup=null;end()},600));else end()})}
},
probe(s){const got={};let now=null;put(s.view,s.from);
$(".act").innerHTML=`<p><b>${u("vessel")}</b></p><div class="pl">${shuf(s.rods).map(r=>`<button class="sel" data-r="${r[0]}" aria-pressed="false">${L(PARTS[r[1]][0])}</button>`).join("")}</div><div class="rm"></div>`;$$(".pl button").forEach(b=>b.style.paddingLeft="12px");
$$("[data-r]").forEach(b=>b.onclick=()=>{now=s.rods.find(r=>r[0]===b.dataset.r);$$("[data-r]").forEach(z=>z.setAttribute("aria-pressed",z===b));$(".info").innerHTML="";$(".rm").innerHTML="";const mine=now;
 glide({rodq:0},{rodq:1},900,v=>put(s.view,{rod:mine[0],rodq:v.rodq}),()=>{$(".rm").innerHTML=`<p style="margin-top:12px"><b>${u("room")}</b></p><div class="rw" style="margin-top:8px">${s.rooms.map(r=>`<button class="sel" data-m="${r}">${L(PARTS[r][0])}</button>`).join("")}</div>`;
 $$("[data-m]").forEach(m=>m.onclick=()=>{const ok=m.dataset.m===mine[2];$$("[data-m]").forEach(z=>z.setAttribute("aria-pressed",z===m));if(ok)got[mine[0]]=1;const all=s.rods.every(r=>got[r[0]]);$(".info").innerHTML=ok?`<p class="ok">${u("right")}</p><p>${L(PARTS[mine[1]][1])}</p>${all?`<p><b>${u("found")}</b> ${L(s.see)}</p>`:""}`:`<p class="bad">${u("wrong")}</p>`;if(ok&&!b.textContent.includes("✓"))b.textContent+=" ✓"})})})},
flow(s){let t=s.from.t,run=!quiet(),last=0;const cap=()=>{const r=(t%1)<.5,h=L(r?s.rest:s.beat);if($(".cap").textContent!==h)$(".cap").textContent=h};
$(".act").innerHTML=`<div class="rw"><button class="pp go"></button><button class="hb">${u("half")}</button></div>`;$(".info").removeAttribute("role");$(".info").innerHTML=`<p class="cap" style="min-height:7.5em"></p>`;
const lab=()=>$(".pp").textContent=u(run?"pause":"play"),show=()=>{put(s.view,{t});cap()},tick=n=>{if(!run)return;if(last)t+=Math.min(60,n-last)/5200;last=n;show();raf=requestAnimationFrame(tick)};
const start=()=>{last=0;cancelAnimationFrame(raf);if(run)raf=requestAnimationFrame(tick)};
$(".pp").onclick=()=>{run=!run;lab();start()};$(".hb").onclick=()=>{run=false;lab();cancelAnimationFrame(raf);const a=Math.floor(t*2)/2+.5;t=a;glide({t:a+.02},{t:a+.4},1500,v=>{t=v.t;show()})};
lab();show();start();ask(s.q)},
focus(s){const st={dim:0,near:0};let l=label(s,o=>put(s.view,st,o));$(".act").innerHTML=`<div style="display:grid;gap:10px">${segs("li",u("light"),[["0",u("bright")],["1",u("dimm")]],"0")}${segs("lo",u("lookat"),[["0",u("far")],["1",u("near")]],"0")}</div>`;
[["li","dim",["brightT","dimT"]],["lo","near",["farT","nearT"]]].forEach(([c,k,w])=>$$("."+c+" button").forEach(b=>b.onclick=()=>{$$("."+c+" button").forEach(z=>z.setAttribute("aria-pressed",z===b));$(".info").innerHTML=`<p>${u(w[+b.dataset.k])}</p>`;glide({...st},{...st,[k]:+b.dataset.k},700,v=>{Object.assign(st,v);l.upd()},()=>{})}));ask(s.q)},
spot(s){const set=shuf(s.pins.filter(p=>s.pool.includes(p[2])&&(lv==="l"||!["cil","chor"].includes(p[2])))).slice(0,8);let i=0,good=0;
const one=()=>{const[v,st,id,x,y]=set[i];let miss=false;put(v,st,`<g>${`<path d="M${x} ${y}V${y-52}" stroke="#16272e" stroke-width="4" stroke-linecap="round"/><path d="M${x} ${y-54}h44v30h-44z" fill="#ffc83d" stroke="#16272e" stroke-width="3" stroke-linejoin="round"/><text x="${x+22}" y="${y-38}" text-anchor="middle" dominant-baseline="central" font-size="22" font-weight="700" fill="#16272e">?</text><circle cx="${x}" cy="${y}" r="6" fill="#ffc83d" stroke="#16272e" stroke-width="3"/>`}</g>`);
 const o=shuf([id,...shuf(s.pool.filter(p=>p!==id&&(lv==="l"||!["cil","chor"].includes(p)))).slice(0,3)]);
 $(".info").innerHTML="";$(".act").innerHTML=`<p><b>${i+1}/${set.length}. ${u("spot")}</b></p><div class="op" style="margin-top:8px">${o.map(k=>`<button class="sel" data-a="${k}">${L(PARTS[k][0])}</button>`).join("")}</div>`;
 $$("[data-a]").forEach(b=>b.onclick=()=>{if(b.dataset.a!==id){miss=true;b.disabled=true;$(".info").innerHTML=`<p class="bad">${u("wrong")}</p>`;return}
  b.setAttribute("aria-pressed","true");if(!miss)good++;$$("[data-a]").forEach(z=>z.disabled=true);$(".info").innerHTML=`<p class="ok">${u("right")}</p><p>${L(PARTS[id][1])}</p>`;const n=document.createElement("button");n.className="go";n.style.marginTop="10px";
  if(i<set.length-1){n.textContent=u("nq");n.onclick=()=>{i++;one();$(".op button").focus({preventScroll:true})}}else{$(".info").innerHTML+=`<p><b>${u("score")} ${good}/${set.length} ${u("first")}</b></p>`;n.textContent=u("again");n.onclick=()=>go(at,1)}
  $(".act").append(n);n.focus({preventScroll:true})})};one()}
};
DISS.mount=(el,o={})=>{opt=o;G=o.ga?1:0;try{lv=o.level||localStorage.getItem("yerra-dissect-level")||"j"}catch(e){lv=o.level||"j"}if(lv!=="l")lv="j";const h=document.createElement("div");h.className="yerra-dissect";root=h.attachShadow({mode:"open"});root.innerHTML=`<style>${CSS}</style><section class="lab" aria-label="${u("title")}"></section>`;box=root.querySelector(".lab");el.append(h);if(o.open)open(o.open);else home();return{el:h,open,home,step:i=>go(i),close:()=>{stop();h.remove()}}};
})();

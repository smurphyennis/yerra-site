/* Virtual theatre: the screens. The front page, the director's book beside the stage, playing the scene, and the notes page.
   A student's choices stay on their own device (localStorage "vtheatre"). #romeo opens a scene and #romeo/notes its notes. */
(()=>{"use strict";
const D=VTDATA,M=VTMOOD,S=VTSOUND,$=(q,r=document)=>r.querySelector(q),app=$("#app"),E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const KEY="vtheatre",copy=o=>JSON.parse(JSON.stringify(o)),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
let all={};try{all=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(all))}catch(e){}};
const TABS=[["light","Light"],["snd","Sound"],["act","Actors"],["say","Voices"],["look","Set"]],SEATN={stalls:"Stalls",front:"Front row",gods:"Balcony",wings:"Backstage"};
let G=null,noGL=false,id=null,s=null,st=null,k=0,tab="light",who=null,openLn=0,mode="intro",playing=null,seat="stalls",why="",bedT=0;
const cv=document.createElement("canvas");cv.tabIndex=0;cv.setAttribute("role","img");

/* a saved scene, or a fresh one. `own` lists what the student set for the second part only, so changes to the first part carry over until then */
const fresh=q=>{const z=D.scenes[q].start;return{look:z.look,say:z.say.slice(),pics:[copy(z.pic),copy(z.pic)],own:{},brief:"",done:{},notes:{}}};
const good=(q,o)=>{try{const z=D.scenes[q];return o&&D.look[o.look]&&o.say.length===z.lines.length&&o.say.every(v=>D.say[v])&&o.pics.length===2&&o.own&&o.done&&o.notes&&o.pics.every(p=>D.light.col[p.col]&&D.light.ang[p.ang]&&D.light.lvl[p.lvl]&&D.light.haze[p.haze]&&D.snd[p.snd]&&Object.keys(z.cast).every(a=>D.pose[p.act[a].pose]&&D.face[p.act[a].face]&&isFinite(p.act[a].x)&&isFinite(p.act[a].z)))}catch(e){return false}};
const set=(q,v)=>{st.pics[k][q]=v;if(k===0){if(!st.own[q])st.pics[1][q]=v}else st.own[q]=1};
const setA=(a,o)=>{for(const q in o){st.pics[k].act[a][q]=o[q];const n=a+"."+(q==="z"?"x":q);if(k===0){if(!st.own[n])st.pics[1].act[a][q]=o[q]}else st.own[n]=1}};
const brief=()=>s.briefs.find(b=>b.id===st.brief);

/* ---- front page ---- */
function home(){leave();document.title="Virtual theatre - Yerra";$("[data-all]").hidden=true;
app.innerHTML=`<div class="home"><header><h1 tabindex="-1">You're the director</h1><p>The words were written over 400 years ago. The light, the sound, where the actors stand and how they speak are up to you. Change one thing and watch how the audience feels.</p></header>
<div class="bills">${Object.entries(D.scenes).map(([q,z])=>{const n=all[q]&&all[q].done?Object.keys(all[q].done).length:0;return`<a class="bill" href="#${q}"><img src="cards/${q}.webp" alt="" width="800" height="500"><div><small>${z.play}, ${z.ref}</small><h2>${z.t}</h2><p>${z.card}</p><i>${n?`${n} of ${z.briefs.length} briefs done. Keep going`:"Direct this scene"}</i></div></a>`}).join("")}</div>
<div class="under"><section><h2>Why it helps in English</h2><p>Questions on drama often ask how you would stage a scene. A strong answer names a choice, says how it would look or sound, and explains its effect on the audience. Your director's notes help you to practise exactly that.</p></section>
<section><h2>In class</h2><p>Give two groups the same scene and opposite briefs, then play both versions on the whiteboard. Afterwards, let students act the lines themselves, since a real voice can do far more than these computer voices.</p></section></div></div>`}

/* ---- the theatre ---- */
function openScene(q){leave();id=q;s=D.scenes[q];if(!good(q,all[q]))all[q]=fresh(q);st=all[q];k=0;tab="light";who=s.pair[0];openLn=0;why="";mode=st.brief||st.free?"desk":"intro";document.title=`${s.t}: ${s.play} - Yerra`;$("[data-all]").hidden=false;
app.innerHTML=`<div class="desk"><section class="house" aria-label="The stage"><div class="view"><div class="tags"></div><p class="cap" hidden></p></div>
<div class="feel"><p><b data-word></b><span data-part></span></p><dl class="bars">${Object.entries(D.feel).map(([f,[n,c]])=>`<div><dt>${n}</dt><dd data-f="${f}" role="img"><i style="background:${c}"></i></dd></div>`).join("")}</dl><p class="why" aria-live="polite"></p></div><div class="bar"><button class="go" data-play>▶ Play the scene</button><div class="seats" role="group" aria-label="Where you are sitting">Sit in: ${Object.keys(SEATN).map(n=>`<button data-seat="${n}" aria-pressed="${n===seat}">${SEATN[n]}</button>`).join("")}</div></div></section>
<section class="book" aria-label="Director's book"></section></div>`;
const v=$(".view");v.prepend(cv);cv.setAttribute("aria-label",`A 3D theatre stage showing ${s.t}, from ${s.play}`);
if(!G&&!noGL){try{G=VTSTAGE(cv)}catch(e){console.error(e);G=null}noGL=!G;if(G)S.flash(()=>G.flash())}
if(noGL){cv.hidden=true;v.insertAdjacentHTML("beforeend",`<p class="nogl">This device can't draw the 3D stage. You can still make every choice, hear the lines and see how the audience feels.</p>`)}
else{G.load(id,st.look);G.size();G.seat(seat);G.curtain(1,true);G.house(0);G.react(null);G.speak(null);G.show(st.pics[0],{jump:true,ghosty:id==="caesar"&&k===1});G.start()}
book();feel()}
function leave(){halt();clearTimeout(bedT);S.bed(null);if(G){G.stop();G.mark(null)}id=null}

/* the book: the story first, then the choices, then what the audience said */
const btn=(on,attr,html,cls="opt")=>`<button class="${cls}" ${attr} aria-pressed="${!!on}">${html}</button>`;
function book(focus){const b=$(".book");if(!b)return;const top=b.scrollTop;b.innerHTML=mode==="intro"?intro():mode==="said"?said():desk();
 cv.classList.toggle("act",mode==="desk"&&tab==="act"&&!playing);if(G)G.mark(mode==="desk"&&tab==="act"&&!playing?who:null);
 if(focus){b.scrollTop=0;const h=$("h1,h2",b);h&&(h.tabIndex=-1,h.focus({preventScroll:true}));if(innerWidth<861)b.scrollIntoView({behavior:calm?"auto":"smooth"})}else b.scrollTop=top}
const briefs=()=>s.briefs.map(x=>btn(st.brief===x.id,`data-brief="${x.id}"`,`<span>${st.done[x.id]?"✓ ":""}${x.n}<small>${x.d}</small></span>`)).join("")+btn(!st.brief&&st.free,`data-brief=""`,`<span>No brief<small>Try things out and see what happens.</small></span>`);
const intro=()=>`<h1>${s.t}</h1><p class="sub">${s.play}, ${s.ref}</p><p>${s.story}</p><p class="ask">${s.ask}</p><h2>Choose your brief</h2><p class="sub">Every production starts with an idea. What do you want the audience to feel?</p><div class="opts one">${briefs()}</div>`;
function desk(){const b=brief(),p=st.pics[k],T={light,snd,act,say,look};
return`<h1>${s.t}</h1><div class="brief" style="margin-top:12px">${b?`<b>Your brief: ${b.n}</b>${b.d}`:`<b>No brief</b>Try things out and see what happens.`}<br><button data-intro>Change brief or read the story</button></div>
<div class="tabs" role="tablist">${TABS.map(([t,n])=>`<button role="tab" data-tab="${t}" aria-selected="${t===tab}">${n}</button>`).join("")}</div>
${tab==="say"||tab==="look"?"":`<div class="two" role="group" aria-label="Which part of the scene">${[s.openName,s.turnName].map((n,i)=>btn(k===i,`data-k="${i}"`,`<span>${n}<small>${i?"Second part":"First part"}</small></span>`,"")).join("")}</div>`}
${T[tab](p)}<div class="foot"><a class="alt" href="#${id}/notes">Write your director's notes</a></div>`}
const light=p=>`<h2>Colour</h2><div class="opts">${Object.entries(D.light.col).map(([q,o])=>btn(p.col===q,`data-set="col:${q}"`,`<u style="background:${o.c}"></u>${o.n}`)).join("")}</div>
<h3>Where it comes from</h3><div class="opts">${Object.entries(D.light.ang).map(([q,o])=>btn(p.ang===q,`data-set="ang:${q}"`,o.n)).join("")}</div>
<h3>How bright</h3><div class="opts" style="grid-template-columns:repeat(3,1fr)">${Object.entries(D.light.lvl).map(([q,o])=>btn(p.lvl===q,`data-set="lvl:${q}"`,o.n)).join("")}</div>
<h3>The air</h3><div class="opts">${Object.entries(D.light.haze).map(([q,o])=>btn(p.haze===q,`data-set="haze:${q}"`,o.n)).join("")}</div>`;
const snd=p=>`<h2>Under the words</h2><p class="sub">Tap a sound to hear it.</p><div class="opts">${Object.entries(D.snd).map(([q,o])=>btn(p.snd===q,`data-set="snd:${q}"`,o.n)).join("")}</div>`;
function act(p){const q=p.act[who],fix=(s.fixed||[]).includes(who),Z=["Upstage","Centre","Downstage"],X=["right","centre","left"],at=a=>M.area(p.act[a].x,p.act[a].z);
return`<div class="opts" style="grid-template-columns:repeat(${Object.keys(s.cast).length},1fr)">${Object.entries(s.cast).map(([a,o])=>btn(a===who,`data-who="${a}"`,o.n)).join("")}</div>
<h3>Where ${s.cast[who].n.replace(/^The /,"the ")} stands</h3>${fix?`<p>${s.cast[who].n} stays up on the balcony. Move Romeo closer or further away.</p>`:`<p class="sub">Drag ${s.cast[who].n.replace(/^The /,"the ")} on the stage, or tap a place on this plan.</p><div class="plan">${Z.map((z,i)=>X.map((x,j)=>{const n=i===1&&j===1?"Centre stage":z==="Centre"?`Centre ${x}`:`${z} ${x}`,A=z==="Centre"?"Centre stage":z,here=Object.keys(s.cast).filter(a=>!(s.fixed||[]).includes(a)&&at(a)[0]===A&&at(a)[1]===x);return btn(here.includes(who),`data-spot="${j}:${i}"`,`${n}${here.map(a=>`<em>${s.cast[a].n}</em>`).join("")}`,"")}).join("")).join("")}</div><p class="aud">The audience sits here. Left and right are the actor's left and right.</p>`}
<h3>Body</h3><div class="opts">${Object.entries(D.pose).map(([n,o])=>btn(q.pose===n,`data-act="pose:${n}"`,o.n)).join("")}</div>
<h3>Facing</h3><div class="opts" style="grid-template-columns:repeat(3,1fr)">${Object.entries(D.face).map(([n,o])=>btn(q.face===n,`data-act="face:${n}"`,o.n)).join("")}</div>`}
const say=()=>`<h2>How each line is said</h2><p class="sub">Open a line, tap a way of saying it and listen. The scene is shortened, but every word here is Shakespeare's.</p><ol class="lines">${s.lines.map(([a,l,m],i)=>`<li>${i===s.turn?`<p class="cut">${s.turnName}</p>`:""}<button class="ln" data-ln="${i}" aria-expanded="${i===openLn}"><b>${s.cast[a].n}</b><q>${l.join("<br>")}</q><small>${D.say[st.say[i]].n}</small></button>${i===openLn?`<div class="say"><p>In today's English: ${m}</p><div class="opts">${Object.entries(D.say).map(([n,o])=>btn(st.say[i]===n,`data-say="${n}"`,o.n)).join("")}</div></div>`:""}</li>`).join("")}</ol><p class="sub" style="margin-top:14px">These are computer voices. Say the line aloud yourself. Can you do it better?</p>`;
const look=()=>`<h2>Set and costumes</h2><div class="opts one">${Object.entries(D.look).map(([n,o])=>btn(st.look===n,`data-look="${n}"`,`<span>${o.n}: ${s.looks[n].replace(/^An? /,m=>m.toLowerCase())}<small>${o.w}</small></span>`)).join("")}</div><p class="sub" style="margin-top:14px">The set doesn't change the bars. It changes what the story seems to be about, so think about which one suits your brief.</p>`;
const li=p=>`<li><b>${E(p.name)}</b>${p.w}</li>`,list=(a,z)=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+` ${z} `+a.at(-1);
function said(){const b=brief(),low=f=>D.feel[f][0].toLowerCase();
 if(!b){const a=M.mood(id,st,0),c=M.mood(id,st,1),big=x=>x.parts.slice().sort((p,q)=>w(q)-w(p)).slice(0,3),w=p=>Object.values(p.m).reduce((t,v)=>t+Math.abs(v),0);return`<h2>What the audience felt</h2><p class="big">First ${M.words(a.m)}. Then ${M.words(c.m)}.</p><h3>What they noticed most</h3><ul class="res">${big(c).map(li).join("")}</ul><p class="ask">${s.think}</p>${end()}`}
 const j=M.judge(id,st,b);if(j.met&&!st.done[b.id]){st.done[b.id]=1;save()}
 const up=j.miss.filter(x=>x[1]>0).map(x=>low(x[0])),dn=j.miss.filter(x=>x[1]<0).map(x=>low(x[0]));
 return`<h2>What the audience said</h2><p class="big">${j.met?"You did it. They felt exactly what you wanted.":j.near?"Very close. They nearly felt it.":"Not yet. They didn't feel what you wanted."}</p><p>In the ${b.pic?"second":"first"} part they were ${M.words(j.m)}.${up.length?` They needed to feel more ${list(up,"and")}.`:""}${dn.length?` There was too much ${list(dn,"and")}.`:""}</p>
${j.good.length?`<h3>What helped</h3><ul class="res">${j.good.map(li).join("")}</ul>`:""}${j.bad.length?`<h3>What worked against you</h3><ul class="res">${j.bad.map(li).join("")}</ul>`:""}${j.met?`<p class="ask">${s.think}</p>`:""}<p class="sub">These reactions follow common theatre habits. Another director could break every one of them and still be right, if they had a good reason.</p>${end(j.met)}`}
const end=met=>`<div class="row"><button class="go" data-desk>${met===false?"Change something":"Back to your choices"}</button><a class="alt" href="#${id}/notes">Write your director's notes</a></div>`;

/* the bars under the stage */
function feel(kk=k){const x=M.mood(id,st,kk),w=$("[data-word]");if(!w)return;w.textContent="The audience is "+M.words(x.m).replace("not sure what to feel","not sure how to feel");$("[data-part]").textContent=(kk?"Second part: ":"First part: ")+[s.openName,s.turnName][kk];
 for(const f in x.m){const d=$(`[data-f=${f}]`);d.firstChild.style.width=x.m[f]*10+"%";d.setAttribute("aria-label",`${Math.round(x.m[f])} out of 10`)}$(".why").textContent=why}
const reason=q=>{const p=M.parts(id,st,k).find(q);return p?p.w:""};
function changed(re,o={}){save();why=re||"";if(G&&!playing)G.show(st.pics[k],{ghosty:id==="caesar"&&k===1});if(!o.quiet)book();feel()}

/* ---- playing the scene ---- */
const wait=(ms,me)=>new Promise(y=>{me.t=setTimeout(()=>y(playing===me),ms);me.y=y});
function halt(){if(playing){const me=playing;playing=null;clearTimeout(me.t);me.y&&me.y(false)}S.stop();S.bed(null,.6);if(G){G.speak(null);G.react(null);G.house(0);G.curtain(1,true)}const c=$(".cap");if(c)c.hidden=true;const b=$("[data-play]");if(b)b.textContent="▶ Play the scene"}
const caption=(a,l)=>{const c=$(".cap");if(!c)return;c.hidden=!l;if(l){c.innerHTML=`<b style="color:${s.cast[a].c}">${s.cast[a].n}</b>`+l.map(x=>`<span>${x}</span>`).join("")}};
async function play(){if(playing){halt();mode="desk";book();G&&G.show(st.pics[k]);return}
 clearTimeout(bedT);S.wake();const me=playing={},on=()=>playing===me;$("[data-play]").textContent="■ Stop";why="";$(".tags").innerHTML="";cv.classList.remove("act");if(G)G.mark(null);
 s.lines.forEach((_,i)=>S.load(id+i,st.say[i]));
 const part=i=>{if(G)G.show(st.pics[i],{ghosty:id==="caesar"&&i===1});S.bed(st.pics[i].snd,1);feel(i);const m=M.mood(id,st,i).m;if(G)G.react(m.laughter>=5?"laugh":m.suspense>=6||m.fear>=6?"tense":null)};
 if(innerWidth<861)$(".view").scrollIntoView({block:"start"});
 if(G){G.curtain(0,true);G.show(st.pics[0],{jump:true});G.house(1)}S.bed(null,.2);
 if(!await wait(700,me))return;if(G){G.house(0);G.curtain(1)}part(0);if(!await wait(calm?600:2300,me))return;
 for(let i=0;i<s.lines.length;i++){if(i===s.turn){part(1);if(!await wait(1900,me))return}
  const[a,l]=s.lines[i],v=st.say[i],r=await S.line(id+i,v,a==="ghost");if(!on())return;caption(a,l);if(r&&G)G.speak(a,id+i,v,r.t0);if(!await wait((r?r.len:2)*1000+(v==="slow"?650:320),me))return;if(G)G.speak(null)}
 caption();if(!await wait(1300,me))return;if(G){G.curtain(0);G.react("clap");G.house(1)}S.bed(null,1.4);S.clap(3.6);if(!await wait(calm?1500:3300,me))return;
 playing=null;S.bed(null);if(G){G.react(null);G.house(0);G.curtain(1)}$("[data-play]").textContent="▶ Play it again";const b=brief();k=b?b.pic:1;if(G)G.show(st.pics[k],{ghosty:id==="caesar"&&k===1});mode="said";book(true);feel()}

/* ---- presses ---- */
app.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||!id)return;const d=b.dataset;
 if("play"in d)return void play();if(d.seat){seat=d.seat;if(G)G.seat(seat);document.querySelectorAll("[data-seat]").forEach(x=>x.setAttribute("aria-pressed",x.dataset.seat===seat));return}
 if(playing){halt();if(G)G.show(st.pics[k])}
 if("brief"in d){st.brief=d.brief;st.free=!d.brief;save();mode="desk";k=0;if(G)G.show(st.pics[0]);book(true);feel();return}
 if("intro"in d){mode="intro";return book(true)}if("desk"in d){mode="desk";return book(true)}
 if(d.tab){tab=d.tab;S.stop();S.bed(null);book();$(`[data-tab=${tab}]`).focus({preventScroll:true});return}
 if(d.k){k=+d.k;changed("");$(`[data-k="${k}"]`).focus({preventScroll:true});return}
 if(d.set){const[q,v]=d.set.split(":");set(q,v);if(q==="snd"){S.wake();S.bed(v,.5);clearTimeout(bedT);bedT=setTimeout(()=>{if(!playing)S.bed(null,2)},9000)}
  const n=q==="snd"?D.snd[v].n:q==="col"?D.light.col[v].n+" light":q==="ang"?"Light "+D.light.ang[v].n.toLowerCase():q==="lvl"?D.light.lvl[v].n+" light":"Mist";changed(reason(p=>p.name===n));$(`[data-set="${d.set}"]`).focus({preventScroll:true});return}
 if(d.who){who=d.who;book();$(`[data-who="${who}"]`).focus({preventScroll:true});return}
 if(d.act){const[q,v]=d.act.split(":");setA(who,{[q]:v});const n=s.cast[who].n;changed(q==="pose"?reason(p=>p.name===`${n}: ${D.pose[v].n.toLowerCase()}`):reason(p=>p.g==="act"&&(p.name===`${n} faces the audience`||p.name===`${n} looks away`)));$(`[data-act="${d.act}"]`).focus({preventScroll:true});return}
 if(d.spot){const[i,j]=d.spot.split(":").map(Number);move(who,(i-1)*3,[-2,0,1.8][j]);changed(where());$(`[data-spot="${d.spot}"]`).focus({preventScroll:true});return}
 if(d.ln){openLn=+d.ln===openLn?-1:+d.ln;S.stop();if(G)G.speak(null);if(openLn>=0){k=openLn>=s.turn?1:0;if(G)G.show(st.pics[k],{ghosty:id==="caesar"&&k===1});feel()}book();$(`[data-ln="${d.ln}"]`).focus({preventScroll:true});return}
 if(d.say){st.say[openLn]=d.say;hear(openLn);changed(D.scenes[id].own["say."+d.say]?.w||D.say[d.say].w);$(`[data-say=${d.say}]`).focus({preventScroll:true});return}
 if(d.look){st.look=d.look;if(G)G.load(id,st.look);changed(D.look[d.look].w);if(G)G.show(st.pics[k],{jump:true,ghosty:id==="caesar"&&k===1});$(`[data-look=${d.look}]`).focus({preventScroll:true})}});
async function hear(i){S.wake();S.bed(null,.2);const[a]=s.lines[i],q=id,r=await S.line(id+i,st.say[i],a==="ghost");if(!r||id!==q||!G)return;G.speak(a,id+i,st.say[i],r.t0);setTimeout(()=>{if(!playing&&id===q)G.speak(null)},r.len*1000+60);if(r.quiet){why="The sound didn't load. Check your connection and try again.";feel()}}

/* moving an actor: keep on the stage, and don't stand inside anyone else */
function move(a,x,z){x=Math.max(-4.3,Math.min(4.3,x));z=Math.max(-2.3,Math.min(2.5,z));for(const o in s.cast)if(o!==a&&!(s.fixed||[]).includes(o)){const q=st.pics[k].act[o],d=Math.hypot(x-q.x,z-q.z);if(d<.95){const u=d<.05?[1,0]:[(x-q.x)/d,(z-q.z)/d];x=q.x+u[0]*.95;z=q.z+u[1]*.95;if(Math.abs(x)>4.3)x=q.x-u[0]*.95}}setA(a,{x:Math.round(x*100)/100,z:Math.round(z*100)/100})}
const where=()=>{const p=st.pics[k].act[who];return M.areaName(p.x,p.z)+". "+(reason(q=>q.g==="act"&&/ (close together|far apart)$/.test(q.name)&&q.name.includes(s.cast[who].n.replace(/^The /,"")))||"")};
let drag=null;
cv.addEventListener("pointerdown",e=>{if(!id||playing||!G||mode!=="desk"||tab!=="act")return;const a=G.pick(e.clientX,e.clientY);if(!a)return;e.preventDefault();who=a;cv.setPointerCapture(e.pointerId);/* the finger may be on the head, so follow the feet */const f=G.foot(a);drag={a,fix:(s.fixed||[]).includes(a),dx:f[0]-e.clientX,dy:f[1]-e.clientY,m:0};G.hold(a,true);G.mark(a);book()});
cv.addEventListener("pointermove",e=>{if(!drag||drag.fix)return;const g=G.ground(e.clientX+drag.dx,e.clientY+drag.dy);if(!g||g.z>8||g.z<-9)return;drag.m=1;move(drag.a,g.x,g.z);G.show(st.pics[k],{ghosty:id==="caesar"&&k===1});why=where();feel()});
const up=()=>{if(!drag)return;G.hold(drag.a,false);const m=drag.m;drag=null;changed(m?where():"")};cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
cv.addEventListener("keydown",e=>{const v={ArrowLeft:[-.4,0],ArrowRight:[.4,0],ArrowUp:[0,-.4],ArrowDown:[0,.4]}[e.key];if(!v||!id||playing||mode!=="desk"||tab!=="act"||(s.fixed||[]).includes(who))return;e.preventDefault();const p=st.pics[k].act[who];move(who,p.x+v[0],p.z+v[1]);changed(where())});
/* name labels above the actors while the Actors tab is open */
setInterval(()=>{const t=$(".tags");if(!t||!G||!id)return;if(mode!=="desk"||tab!=="act"||playing){if(t.innerHTML)t.innerHTML="";return}if(t.childElementCount!==Object.keys(s.cast).length)t.innerHTML=Object.entries(s.cast).map(([a,o])=>`<span class="tag" data-t="${a}">${o.n}</span>`).join("");for(const x of t.children){const p=G.place(x.dataset.t);x.style.left=(p.x+1)*50+"%";x.style.top=Math.max(8,(1-p.y)*50)+"%";x.classList.toggle("on",x.dataset.t===who)}},60);

/* ---- the notes page ---- */
const Q=[["light","Light and sound","I would light the stage with … because … This would make the audience feel … when …"],["act","The actors","I would place … so that … When the line “…” is spoken, … would … to show …"],["say","One line","The most important line is “…”. I would ask the actor to say it … because …"]];
function notes(q){leave();const z=D.scenes[q];if(!good(q,all[q]))all[q]=fresh(q);const t=all[q],b=z.briefs.find(x=>x.id===t.brief);document.title=`Director's notes: ${z.t} - Yerra`;$("[data-all]").hidden=false;
 const pic=p=>[`${D.light.col[p.col].n}, ${D.light.ang[p.ang].n.toLowerCase()}, ${D.light.lvl[p.lvl].n.toLowerCase()}${p.haze==="yes"?", with mist":""}`,D.snd[p.snd].n,Object.entries(z.cast).map(([a,o])=>{const c=p.act[a];return`${o.n}: ${(z.fixed||[]).includes(a)?"on the balcony":M.areaName(c.x,c.z).toLowerCase()}, ${{stand:"standing tall",kneel:"kneeling",reach:"reaching out",back:"shrinking back"}[c.pose]}, ${{to:"facing the other person",out:"facing the audience",away:"looking away"}[c.face]}`}).join("<br>")],A=pic(t.pics[0]),B=pic(t.pics[1]);
 app.innerHTML=`<div class="notes"><p class="noprint"><a href="#${q}">Back to the stage</a></p><h1 tabindex="-1">Director's notes: ${z.t}</h1><p>${z.play}, ${z.ref}${b?`. My brief: ${b.n}.`:""}</p>
<h2>My choices</h2><table><thead><tr><th></th><th>${z.openName}</th><th>${z.turnName}</th></tr></thead><tbody>${["Light","Sound","Actors"].map((n,i)=>`<tr><th>${n}</th><td>${A[i]}</td><td>${B[i]}</td></tr>`).join("")}<tr><th>Set</th><td colspan="2">${D.look[t.look].n}: ${z.looks[t.look].replace(/^An? /,m=>m.toLowerCase())}</td></tr></tbody></table>
<h2>How the lines are said</h2><table><tbody>${z.lines.map(([a,l],i)=>`<tr><td>${z.cast[a].n}: ${l.join(" / ")}</td><td>${D.say[t.say[i]].n}</td></tr>`).join("")}</tbody></table>
<h2>Explain yourself</h2><p>Name the choice, say how it looks or sounds, then explain its effect. Use a quotation from the scene where you can.</p>
${Q.map(([n,h,m])=>`<label for="n-${n}">${h}</label><p class="hint noprint" id="h-${n}">You could start like this: ${m}</p><textarea id="n-${n}" data-n="${n}" aria-describedby="h-${n}">${E(t.notes[n]||"")}</textarea><p class="prn">${E(t.notes[n]||"")}</p>`).join("")}
<h2>Think about it</h2><p>${z.think}</p><div class="row noprint"><button class="go" data-print>Print or save as PDF</button><button class="alt" data-copy>Copy my notes</button><button class="alt" data-reset>Start this scene again</button></div><p class="hint noprint" role="status" data-ok></p><p class="hint noprint">Your notes are saved on this device only. Nobody else can see them.</p></div>`;
 const r=$(".notes");r.oninput=e=>{const n=e.target.dataset.n;if(n){t.notes[n]=e.target.value;e.target.nextElementSibling.textContent=e.target.value;save()}};let sure=0;
 r.onclick=async e=>{const d=e.target.closest("button")?.dataset;if(!d)return;const ok=$("[data-ok]");if("print"in d)print();if("copy"in d){const x=`Director's notes: ${z.t} (${z.play}, ${z.ref})\n\n`+Q.map(([n,h])=>`${h}\n${t.notes[n]||""}`).join("\n\n");try{await navigator.clipboard.writeText(x);ok.textContent="Copied. You can paste your notes anywhere."}catch(_){ok.textContent="This browser didn't allow copying. Select the text and copy it yourself."}}
  if("reset"in d){if(!sure){sure=1;e.target.closest("button").textContent="Press again to clear everything";ok.textContent="This clears your choices and your notes for this scene.";return}all[q]=fresh(q);save();location.hash=q}}}

/* ---- where we are ---- */
function route(){const[q,p]=decodeURIComponent(location.hash.slice(1)).split("/");if(!Object.hasOwn(D.scenes,q))home();else if(p==="notes")notes(q);else openScene(q);scrollTo(0,0);if(routed){const h=$("h1",app);h&&(h.tabIndex=-1,h.focus({preventScroll:true}))}routed=1}
let routed=0;addEventListener("hashchange",route);$("[data-all]").onclick=e=>{e.preventDefault();location.hash=""};
addEventListener("resize",()=>G&&id&&G.size());new ResizeObserver(()=>G&&id&&G.size()).observe(cv);
document.addEventListener("visibilitychange",()=>{if(document.hidden&&playing){halt();mode="desk";book();if(G)G.show(st.pics[k])}});addEventListener("pagehide",()=>S.bed(null,.1));
/* ?test lets a script drive the page */if(/[?&]test\b/.test(location.search))window.VT={G:()=>G,st:()=>st};
route()})();

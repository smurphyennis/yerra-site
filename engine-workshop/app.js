/* Engine workshop: the screens, shared by both engines. Modes: strip (take apart and rebuild), run (the four strokes), fix
   (six repair jobs, small engine only) and sys (the see-through view, car engine only).
   The wording is in data.js and data-car.js, the engines in model.js and car.js and the sounds in sound.js. ?ga gives Irish; #run, #fix and #sys open a mode;
   ?test gives a script the engine as window.EW. Solved repair jobs are kept on the student's own device. */
(()=>{"use strict";
const D=EWDATA,CAR=!!D.SYS,ROOT=CAR?"../../":"../",MODES=["strip","run",CAR?"sys":"fix"],q=new URLSearchParams(location.search),ga=q.has("ga")?1:0,$=(s,r=document)=>r.querySelector(s),T=(p,o={})=>p[ga].replace(/\{(\w)\}/g,(_,k)=>o[k]),U=(k,o)=>T(D.UI[k],o);
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,app=$("#app"),KEY="yerra-engine";
document.documentElement.lang=ga?"ga":"en-IE";document.title=U("title")+" - Yerra";
if(ga){const a=document.querySelectorAll(".top a");a[0].textContent="Baile";a[1].textContent="An tSraith Shóisearach";a[2].textContent="An Ardteist";a[2].href=ROOT+"innealtoireacht-6/"}
const L=$("[data-l]");const lang=()=>{L.href=(ga?"./":"?ga")+(mode==="strip"?"":"#"+mode)};if(ga){L.textContent="English";L.lang="en"}
let fixed=[];try{const k=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(k))fixed=k}catch{}
app.innerHTML=`<div id="tabs"><h1>${U("title")}</h1>${MODES.map(m=>`<button data-m="${m}">${U(m)}</button>`).join("")}</div><div id="stage"><canvas id="view" tabindex="0" role="img" aria-label="${U("view")}"></canvas><div class="tl"><button data-a="cut" aria-pressed="false">${U("cut")}</button><button data-a="expl" aria-pressed="false">${U("expl")}</button><button data-a="snd" aria-pressed="true">${U("sound")}</button></div><div class="zm"><button data-a="in" aria-label="${U("in")}">+</button><button data-a="out" aria-label="${U("out")}">−</button><button data-a="home" aria-label="${U("reset")}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4v6h6M4.6 10A8 8 0 1 1 4 13"/></svg></button></div><div id="tag" hidden></div>${CAR?`<div id="cyl" hidden>${[1,2,3,4].map(()=>"<span></span>").join("")}</div>`:""}<p id="cap" hidden></p></div><div id="panel" aria-live="polite"></div>`;
const view=$("#view"),panel=$("#panel"),tag=$("#tag"),cap=$("#cap"),X=globalThis.EWMODEL(view),S=globalThis.EWSOUND();if(CAR)S.cylinders(4);
const COL=["#1c66b5","#5b3fa8","#c2410c","#5f5a55"],JOBS=Object.keys(D.JOBS),byName=a=>a.slice().sort((x,y)=>T(D.JOBS[x].n).localeCompare(T(D.JOBS[y].n),ga?"ga":"en"));
let mode="strip";
/* no 3D: every part, in words */
if(!X){$("#stage").innerHTML=`<p class="nogl">${U("no3d")}</p>`;$("#tabs").querySelectorAll("button").forEach(b=>b.remove());panel.innerHTML=Object.entries(D.PARTS).filter(([k])=>k!=="springEx").map(([,p])=>`<h3>${T(p.n)}</h3><p>${T(p.d)}</p><p>${T(p.m)}</p>`).join("");return}
if(q.has("test"))globalThis.EW={X,S};

/* ---- shared ---- */
const show=(html,head=true)=>{panel.innerHTML=html;panel.scrollTop=0;if(head&&started){const h=$("h2",panel);if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}};let started=false;
const press=()=>{for(const b of document.querySelectorAll("#tabs button"))b.setAttribute("aria-pressed",b.dataset.m===mode);$("[data-a=cut]").setAttribute("aria-pressed",X.st.cutTo<1);$("[data-a=expl]").setAttribute("aria-pressed",X.st.exTo>0)};
const caption=(b,t)=>{cap.hidden=!b&&!t;cap.innerHTML=(b?`<b>${b}</b>`:"")+(t||"")};
let timers=[];const later=(f,ms)=>timers.push(setTimeout(f,ms)),quiet=()=>{timers.forEach(clearTimeout);timers=[];S.run(0);X.st.shake=0;X.st.smoke=null;X.st.smokeAt=null;spin=0};
let spin=0;/* degrees of crankshaft a second */
const isOut=u=>X.isOut(u),outs=()=>JOBS.filter(isOut);

/* ---- take it apart ---- */
let sel=null,wrong=0,stripped=false,timing=null,kept=null;
const home=()=>X.st.exTo?"exploded":outs().length?"bench":X.st.cutTo<1?"cut":"engine";
const jobOf=id=>JOBS.find(j=>D.JOBS[j].p.includes(id));
const names=a=>`<ul>${byName(a).map(j=>`<li>${T(D.JOBS[j].n)}</li>`).join("")}</ul>`;
const list=a=>`<ul class="jobs">${byName(a).map(j=>`<li><button data-j="${j}">${T(D.JOBS[j].n)}</button></li>`).join("")}</ul>`;
function strip(){peek(false);sel=null;timing=null;X.st.pick=null;if(X.pointers)X.pointers.visible=false;caption();const o=outs(),n=o.length,on=JOBS.filter(j=>!isOut(j));let h=n?`<h2>${U("strip")}</h2>`:`<nav class="eng" aria-label="${U("which2")}">${["small","car"].map((k,i)=>`<a href="${i===+CAR?"":i?"car/":"../"}${ga?"?ga":i===+CAR?"./":""}"${i===+CAR?` aria-current="page"`:""}>${U(k)}</a>`).join("")}</nav><h2>${U("strip")}</h2>`;
 if(!n)h+=stripped?`<div class="msg good"><p>${wrong?U("ready"):U("perfect")+" "+U("ready")}</p>${wrong?`<p>${U("wrong",{n:wrong})}</p>`:""}</div><button class="go red" data-a="start">${U("start")}</button>`:`<p>${U("lead")}</p><p>${U("how")}</p>`;
 else h+=`<div class="bar"><i style="width:${n/JOBS.length*100}%"></i></div><p>${U("done",{n,t:JOBS.length})}</p>${n===JOBS.length?`<div class="msg"><p>${U("bits")}</p></div>`:""}`;
 if(n)h+=`<h3>${U("bench")}</h3>${list(o)}`;if(on.length)h+=`<h3>${U("on")}</h3>${list(on)}`;
 h+=`<div class="row">${on.length?`<button class="alt" data-a="allOff">${U("allOff")}</button>`:""}${n?`<button class="alt" data-a="allOn">${U("allOn")}</button>`:!stripped?`<button class="alt" data-a="start">${U("start")}</button>`:""}</div>`;show(h);press()}
/* parts you can't see from outside: the engine is cut open while one of them is being looked at */
let auto=false;const peek=on=>{if(on&&X.st.cutTo>1){X.cut(1);auto=true}else if(!on&&auto){X.cut(0);auto=false}press()};
function part(id,note=""){const p=D.PARTS[id],j=jobOf(id);sel=id;peek(D.INSIDE.includes(id)&&!isOut(j)&&!X.st.exTo);X.st.pick=[id];X.wake();let h=`<button class="lnk" data-a="list">${U("back")}</button><h2>${T(p.n)}</h2><p>${T(p.d)}</p><h3>${U("made")}</h3><p>${T(p.m)}</p>`;
 if(!j)h+=`<div class="msg"><p>${U("body")}</p></div>`;else{const mates=D.JOBS[j].p.filter(x=>x!==id&&T(D.PARTS[x].n)!==T(p.n)).filter((x,i,a)=>a.findIndex(y=>T(D.PARTS[y].n)===T(D.PARTS[x].n))===i);if(mates.length)h+=`<p class="sm">${U("joins")} ${mates.map(x=>`<button class="lnk" data-p="${x}">${T(D.PARTS[x].n)}</button>`).join(", ")}</p>`;h+=note+`<div class="row"><button class="go" data-a="do">${U(isOut(j)?"fit":"off")}</button></div>`}
 show(h);if(note)$(".msg",panel).scrollIntoView({block:"nearest"});if(D.LOOK[j]&&!isOut(j)&&!X.st.exTo)X.look(D.LOOK[j]);else X.look(home())}
/* the exploded view needs every part, so the ones on the bench are remembered and go back there afterwards */
let stash=null;const explode=on=>{if(on){const o=outs();stash=o.length?{o,i:X.st.camIn,e:X.st.camEx}:null;for(const j of o)X.move(j,0,.8);X.st.camIn=X.st.camEx=0;X.st.th=0}else if(stash){for(const j of stash.o)X.move(j,1,.8);X.st.camIn=stash.i;X.st.camEx=stash.e;stash=null}X.explode(on)};
const busy=()=>X.order.some(i=>X.parts[i].k!==X.parts[i].to);
function doJob(){const j=jobOf(sel);if(busy())return;if(X.st.exTo){const had=stash;explode(0);if(had){part(sel);return}press()}
 if(!isOut(j)){const need=D.JOBS[j].off.filter(x=>!isOut(x));if(need.length){part(sel,`<div class="msg bad"><p>${U("stuck")}</p>${names(need)}</div>`);X.st.pick=need.flatMap(x=>D.JOBS[x].p);return}
  stripped=true;X.move(j,1,calm?.01:1.2);S.clunk(j==="head"||j==="flywheel"||j==="crank");strip();X.look("bench");return}
 const need=JOBS.filter(w=>isOut(w)&&D.JOBS[w].off.includes(j));if(need.length){wrong++;part(sel,`<div class="msg bad"><p>${U("early")}</p>${names(need)}</div>`);return}
 if(j==="belt")return setTiming();fitted(j)}
const fitted=j=>{X.move(j,0,calm?.01:1.2);S.clunk(j==="head"||j==="flywheel"||j==="crank");strip();X.look(home());if(!outs().length)S.good()};
/* the timing: the crankshaft and both camshafts are turned on their own until the marks line up */
function setTiming(){timing={c:-58,i:34,e:-41};X.st.pick=null;X.pointers.visible=true;X.look("back");const sl=(k,n,m)=>`<label class="sl">${U(n)}<span data-o="${k}"></span><input type="range" data-t="${k}" min="${-m}" max="${m}" step="1" value="${timing[k]}"></label>`;
 show(`<button class="lnk" data-a="list">${U("back")}</button><h2>${U("timeH")}</h2><p>${U("timeP")}</p>${sl("i","tI",90)}${sl("e","tE",90)}${sl("c","tC",90)}<div class="row"><button class="go" data-a="fitBelt">${U("fitBelt")}</button></div>`);turnT()}
function turnT(){const t=timing;X.st.th=(t.c+720)%720;X.st.camIn=t.i-X.st.th/2;X.st.camEx=t.e-X.st.th/2;for(const k of"cie"){const o=$(`[data-o=${k}]`,panel);o.textContent=t[k]?"":U("lined");o.className="ok"}X.wake()}
const off=()=>{const n=a=>{a=((a*2)%720+720)%720;return a>360?720-a:a};return Math.max(n(X.st.camIn),n(X.st.camEx))};
function noStart(){show(`<h2>${U("noStartH")}</h2><div class="msg bad"><p>${U("noStart")}</p></div><button class="go" data-a="again">${U("again")}</button>`)}
function key(){S.start();if(off()>10){caption(U("start"));spin=500;S.crank(2.2,true);if(!calm)X.st.shake=.02;later(()=>{quiet();caption();noStart()},2300);return}
 go("run",true)}

/* ---- how it runs ---- */
let how="slow",slow=24,rpm=1500,quiz=null,lastSt=-1;
const stroke=()=>Math.floor(X.st.th/180)%4;
/* a simple model of the pressure, in bar: the gas is squeezed ten to one, burns round the top, then expands */
const vol=th=>1/9+(X.pinY(0)-X.pinY(th))/1.9,bar=th=>{const v0=vol(180),sq=a=>(v0/vol(a))**1.3,P=46*vol(372)**1.3;if(th<180)return .9;if(th<345)return sq(th);if(th<372){const t=(th-345)/27;return sq(th)*(1-t)+46*t}if(th<500)return P/vol(th)**1.3;return 1.1};
function run(){if(CAR)return runCar();quiz=null;lastSt=-1;show(`<h2>${U("runH")}</h2>${kept?`<div class="msg"><p>${U("unfinished")}</p></div>`:""}<div class="str">${D.STROKES.map((s,i)=>`<button data-s="${i}" style="--c:${COL[i]}"><b>${T(s.s)}</b>${T(s.n)}</button>`).join("")}</div><p class="ds" id="ds"></p><div class="seg">${["hand","slow","full"].map(k=>`<button data-h="${k}">${U(k)}</button>`).join("")}</div><div id="ctl"></div><dl id="nums"></dl><div class="row"><button class="alt" data-a="quiz">${U("test")}</button></div><p class="sm">${U("noteP")}</p>`);setHow(how)}
function setHow(h){how=h;if(!calm||h!=="slow")spin=h==="slow"?slow*6:h==="full"?1150:0;else spin=slow*6;for(const b of panel.querySelectorAll("[data-h]"))b.setAttribute("aria-pressed",b.dataset.h===h);
 $("#ctl").innerHTML=h==="hand"?`<label class="sl">${U("turn")}<input type="range" data-r="th" min="0" max="719" step="1" value="${Math.round(X.st.th)}"></label>`:h==="slow"?`<label class="sl">${U("speed")}<input type="range" data-r="slow" min="4" max="70" value="${slow}"></label>`:`<label class="sl">${U("thr")}<span data-o="rpm">${U("rpm",{n:rpm.toLocaleString("en-IE")})}</span><input type="range" data-r="rpm" min="900" max="6000" step="100" value="${rpm}"></label>`;
 S.run(h==="full"?rpm:0);X.st.shake=h==="full"&&!calm?.012:0;X.st.flow=h==="full"?(rpm-900)/5100:.6;nums();X.wake()}
const deg=a=>`${Math.floor(a/360)?"360° + ":""}${Math.round(a%360)}°`;let numT=0;
function nums(){if(CAR)return numsCar();const th=X.st.th,s=stroke();if(quiz)return;if(s!==lastSt){lastSt=s;$("#ds").textContent=how==="full"?U("fullNote"):T(D.STROKES[s].d);for(const b of panel.querySelectorAll("[data-s]"))b.setAttribute("aria-pressed",how!=="full"&&+b.dataset.s===s);if(how==="full")caption(U("full"));else caption(T(D.STROKES[s].s),T(D.STROKES[s].n))}
 const o=v=>U(v>.018?"open":"shut"),n=$("#nums");if(!n)return;const rows=how==="full"?[[U("speed"),U("rpm",{n:rpm.toLocaleString("en-IE")})],[U("bangs"),(rpm/120).toFixed(rpm%120?1:0)]]:[[U("vIn"),o(X.valveLift(-1,th))],[U("vEx"),o(X.valveLift(1,th))],[U("press"),U("bar",{n:bar(th)<10?bar(th).toFixed(1):Math.round(bar(th))})],[U("crankT"),deg(th)],[U("camT"),Math.round(th/2)+"°"]];
 n.innerHTML=rows.map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}
const finished=()=>{show(`<h2>${U("score",{n:quiz.got,t:quiz.t})}</h2><div class="row"><button class="go" data-a="quiz">${U("more")}</button><button class="alt" data-a="unquiz">${U("stop")}</button></div>`);quiz=null;caption()};
function ask(){if(CAR)return askCar();S.run(0);spin=0;X.st.shake=0;if(!quiz)quiz={n:0,got:0,last:-1,t:6};if(quiz.n===quiz.t)return finished();
 let s;do s=Math.random()*4|0;while(s===quiz.last);quiz.last=s;quiz.n++;X.st.th=s*180+45+Math.random()*80;X.wake();caption("",U(s%2?"up":"down")+(s%2?" ↑":" ↓"));
 show(`<h2>${U("test")}</h2><p>${U("qn",{n:quiz.n,t:quiz.t})}</p><p>${U("testQ")}</p><div class="q4">${D.STROKES.map((x,i)=>`<button class="alt" data-q="${i}">${T(x.n)}</button>`).join("")}</div><div id="ans"></div>`)}
function answer(i){if(CAR)return answerCar(i);const s=quiz.last,b=panel.querySelectorAll("[data-q]");if(b[0].disabled)return;b.forEach(x=>x.disabled=true);b[s].classList.add("yes");if(i===s){quiz.got++;S.good()}else b[i].classList.add("bad");$("#ans").innerHTML=`<div class="msg ${i===s?"good":"bad"}"><p><b>${i===s?U("right"):U("no",{n:T(D.STROKES[s].n).toLowerCase()})}</b> ${T(D.STROKES[s].d)}</p></div><button class="go" data-a="ask">${U("next")}</button>`;$("#ans button").focus()}

/* the car engine: four cylinders at once, so the panel shows what each of them is doing */
const FIRE=[0,2,3,1],doing=i=>Math.floor(X.at(i,X.st.th)/180)%4,firing=()=>[0,1,2,3].find(i=>doing(i)===2),labels=$("#cyl");
function runCar(){quiz=null;lastSt=-1;show(`<h2>${U("runH")}</h2>${kept?`<div class="msg"><p>${U("unfinished")}</p></div>`:""}<p>${U("turnP")}</p><div class="str cy">${[0,1,2,3].map(i=>`<button data-c="${i}" aria-label="${U("cyl",{n:i+1})}"><b>${i+1}</b><span></span></button>`).join("")}</div><div class="seg">${["hand","slow","full"].map(k=>`<button data-h="${k}">${U(k)}</button>`).join("")}</div><div id="ctl"></div><h3>${U("order")}</h3><ol class="ord">${FIRE.map(i=>`<li>${i+1}</li>`).join("")}</ol><p class="ds" id="ds">${U("orderP")}</p><dl id="nums"></dl><div class="row"><button class="alt" data-a="quiz">${U("test")}</button></div>`);setHow(how)}
function numsCar(){const th=X.st.th,s=stroke();if(quiz)return;const f=firing();if(s!==lastSt){lastSt=s;panel.querySelectorAll("[data-c]").forEach((b,i)=>{const k=doing(i);b.style.setProperty("--c",COL[k]);b.setAttribute("aria-pressed",how!=="full"&&k===2);$("span",b).textContent=how==="full"?"":T(D.STROKES[k].n)});
  panel.querySelectorAll(".ord li").forEach((l,i)=>l.className=how!=="full"&&FIRE[i]===f?"on":"");$("#ds").textContent=U(how==="full"?"fullNote":"orderP");caption(how==="full"?U("full"):"")}
 const n=$("#nums");if(n)n.innerHTML=(how==="full"?[[U("speed"),U("rpm",{n:rpm.toLocaleString("en-IE")})],[U("bangs"),(rpm/30).toFixed(rpm%30?1:0)]]:[[U("now"),U("cyl",{n:f+1})],[U("crankT"),deg(th)],[U("camOne"),Math.round(th/2)+"°"]]).map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}
/* a tag under each cylinder: its number, and what it is doing unless that is the question */
function label(){const on=mode==="run"&&X.st.cutTo<1&&!(how==="full"&&!quiz);labels.hidden=!on;if(!on)return;[...labels.children].forEach((e,i)=>{const p=X.point(0,-2.15,X.CYL[i]),k=doing(i),t=quiz?`<b>${i+1}</b>`:`<b>${i+1}</b> ${T(D.STROKES[k].s)}`;if(e.dataset.t!==t){e.innerHTML=t;e.dataset.t=t}e.style.background=quiz?"#081f26":COL[k];e.style.transform=`translate(${p[0]}px,${p[1]}px) translate(-50%,-50%)`})}
function askCar(){S.run(0);spin=0;X.st.shake=0;if(!quiz)quiz={n:0,t:6,got:0,last:-1};if(quiz.n===quiz.t)return finished();const k=quiz.n%3;quiz.n++;let th;do th=Math.random()*4|0;while(th===quiz.last);quiz.last=th;X.st.th=th*180+50+Math.random()*60;X.wake();caption();const f=firing();let q,o,note;
 if(k===0){q=U("qNext",{n:f+1});o=[0,1,2,3].filter(i=>i!==f).map(i=>[U("cyl",{n:i+1}),i===FIRE[(FIRE.indexOf(f)+1)%4],i+1]);note=U("aNext")}
 else if(k===1){const c=Math.random()*4|0,s=doing(c);q=U("qStr",{n:c+1});o=D.STROKES.map((x,i)=>[T(x.n),i===s,T(x.n).toLowerCase()]);note=T(D.STROKES[s].d)}
 else{const c=Math.random()*4|0;q=U("qPair",{n:c+1});o=[0,1,2,3].filter(i=>i!==c).map(i=>[U("pis",{n:i+1}),i===3-c,i+1]);note=U("aPair")}
 quiz.o=o;quiz.note=note;show(`<h2>${U("quizH")}</h2><p>${U("qn",{n:quiz.n,t:quiz.t})}</p><p>${q}</p><div class="q4">${o.map((x,i)=>`<button class="alt" data-q="${i}">${x[0]}</button>`).join("")}</div><div id="ans"></div>`)}
function answerCar(i){const b=panel.querySelectorAll("[data-q]");if(b[0].disabled)return;const y=quiz.o.findIndex(x=>x[1]);b.forEach(x=>x.disabled=true);b[y].classList.add("yes");if(i===y){quiz.got++;S.good()}else b[i].classList.add("bad");$("#ans").innerHTML=`<div class="msg ${i===y?"good":"bad"}"><p><b>${i===y?U("right"):U("noN",{n:quiz.o[y][2]})}</b> ${quiz.note}</p></div><button class="go" data-a="ask">${U("next")}</button>`;$("#ans button").focus()}

/* ---- the see-through view ---- */
let sysOn="cool";
function systems(k){if(k)sysOn=k;const s=D.SYS[sysOn];X.cut(0);X.system(sysOn);X.look(sysOn);spin=calm?0:70;caption();show(`<h2>${U("sysH")}</h2><p>${U("sysP")}</p><div class="sys">${Object.keys(D.SYS).map(i=>`<button class="alt" data-y="${i}" aria-pressed="${i===sysOn}">${T(D.SYS[i].n)}</button>`).join("")}</div><h3>${T(s.n)}</h3><p>${T(s.d)}</p><h3>${U("know")}</h3><p>${T(s.k)}</p><div class="msg"><p><b>${U("goes")}</b></p><p>${T(s.w)}</p></div>`,!k);press()}

/* ---- fix it ---- */
let job=null,done=[],loose=false;
const rest=()=>{quiet();loose=false;X.parts.belt.g.visible=true;X.st.camIn=X.st.camEx=0;for(const j of JOBS)if(isOut(j))X.move(j,0,.5);X.st.pick=null;caption()};
function fix(){job=null;rest();X.cut(0);X.look("engine");show(`<h2>${U("fix")}</h2><p>${U("fixP")}</p><ul class="jobs">${D.FAULTS.map((f,i)=>`<li><button data-f="${i}">${T(f.t)}${fixed.includes(f.id)?`<small>${U("fixed")}</small>`:""}</button></li>`).join("")}</ul>`);press()}
function open(i){job=D.FAULTS[i];done=[];rest();X.cut(0);X.look("engine");card()}
function card(note=""){show(`<button class="lnk" data-a="jobs">${U("all")}</button><h2>${T(job.t)}</h2><blockquote>${T(job.q)}</blockquote>${done.length?`<h3>${U("tests")}</h3><ul class="res">${done.map(t=>`<li><b>${T(D.TESTS[t])}</b>${T(job.r[t])}</li>`).join("")}</ul>`:""}<div class="row">${Object.keys(D.TESTS).filter(t=>!done.includes(t)).map(t=>`<button class="alt" data-x="${t}" title="${T(D.TELL[t])}">${T(D.TESTS[t])}</button>`).join("")}</div><h3>${U("which")}</h3>${note}<div class="q4">${Object.entries(D.FIXES).map(([k,n])=>`<button class="alt" data-g="${k}">${T(n)}</button>`).join("")}</div>`,false)}
const AT={rings:[1.55,8.7,0],gasket:[2,4.65,.9],valveEx:[3.3,3,0]};
function test(t){rest();const id=job.id,snap=id==="belt";if(snap){X.parts.belt.g.visible=false;loose=true}const end=ms=>later(()=>{const n=t;quiet();caption();X.st.th=0;if(!done.includes(n))done.push(n);const r=X.st.pick;card();X.st.pick=r;const l=$(".res li:last-child",panel);if(l)l.scrollIntoView({block:"nearest"})},ms);
 show(`<h2>${T(D.TESTS[t])}</h2><p>${T(D.TELL[t])}</p>`);
 if(t==="start"){X.look("engine");S.crank(1.1);spin=400;later(()=>{if(id==="plug"||snap){S.crank(1.6);spin=snap?900:400}else{spin=900;S.run(id==="capRod"?1100:760);if(!calm)X.st.shake=.02;if(id==="rings")X.st.smoke="#6f8fc4";if(id==="gasket"){X.st.smoke="#d8dcdd";X.st.smokeAt=AT.gasket}if(id==="valveEx"){for(let i=0;i<4;i++)later(()=>S.pop(),400+i*430)}if(id==="capRod")for(let i=0;i<8;i++)later(()=>S.clunk(true),200+i*250)}},1100);end(3400)}
 else if(t==="spark"||t==="comp"){X.move("plug",1,.6);X.look("bench");later(()=>{spin=400;S.crank(1.5)},700);end(2500)}
 else if(t==="cover"){X.move("plug",1,.6);later(()=>X.move("cover",1,.7),350);X.look("back");later(()=>{spin=110},1100);end(4200)}
 else{X.move("plug",1,.6);X.look(id==="gasket"||id==="valveEx"?"engine":"top");later(()=>{if(AT[id]){S.air();X.st.smoke="#e8f1f4";X.st.smokeAt=AT[id]}},800);end(2900)}}
function guess(g){if(!done.length)return card(`<div class="msg bad"><p>${U("useT")}</p></div>`);if(g!==job.id){card(`<div class="msg bad"><p>${U("notIt",{n:T(D.FIXES[g])})}</p></div>`);$(".msg",panel).scrollIntoView({block:"center"});return}
 rest();if(!fixed.includes(g))fixed.push(g);try{localStorage.setItem(KEY,JSON.stringify(fixed))}catch{}S.good();X.look(g==="belt"?"back":"cut");X.cut(g!=="belt");X.st.pick=[g];caption("",T(D.PARTS[g].n));const i=D.FAULTS.indexOf(job),left=D.FAULTS.findIndex((f,k)=>k!==i&&!fixed.includes(f.id)),name=T(D.FIXES[g]);
 show(`<h2>${U("yes",{n:ga?name:name.toLowerCase()})}</h2><p>${T(job.w)}</p><p>${U("used",{n:done.length})}</p><div class="row">${left>=0?`<button class="go" data-f="${left}">${U("nextJ")}</button>`:""}<button class="alt" data-a="jobs">${U("all")}</button></div>`);press()}

/* ---- moving between modes ---- */
function go(m,fresh){const from=mode;if(m==="strip"&&from===m){timing=null;strip();X.look(home());return}quiet();caption();loose=false;if(!CAR){X.parts.belt.g.visible=true;X.pointers.visible=false}else X.system(null);X.st.pick=null;X.st.gas=false;
 if(from==="strip"&&m!=="strip"){const o=outs();kept=stash||(o.length||off()>10?{o,i:X.st.camIn,e:X.st.camEx}:null);stash=null;for(const j of JOBS)X.set(j,0);X.explode(0);X.st.camIn=X.st.camEx=0}
 mode=m;if(m==="strip"){for(const j of JOBS)X.set(j,kept&&kept.o.includes(j)?1:0);if(kept){X.st.camIn=kept.i;X.st.camEx=kept.e}kept=null;X.st.th=0;X.cut(0);strip();X.look(home())}
 else if(m==="run"){for(const j of JOBS)X.set(j,0);X.st.camIn=X.st.camEx=0;X.st.gas=true;X.cut(1);X.look("cut");how=fresh?"full":"slow";
  if(fresh){S.crank(1);spin=500;caption(U("start"));show(`<h2>${U("runH")}</h2>`);later(()=>run(),1000)}else run()}
 else if(m==="sys")systems();else fix();
 press();history.replaceState(null,"",location.pathname+location.search+(m==="strip"?"":"#"+m));lang()}
const allMove=out=>{if(X.st.exTo)explode(0);const o=out?D.OUT:D.OUT.slice().reverse();if(!out){X.st.camIn=X.st.camEx=0;X.st.th=0}let i=0;for(const j of o)if(isOut(j)!==out){later(()=>{X.move(j,out,calm?.01:.9);S.clunk(j==="head");if(sel===null)strip()},i++*(calm?10:260))}stripped=true;wrong=0;X.look("bench");later(()=>{strip();X.look(home())},i*260+1000)};
const ACT={cut(){auto=false;X.cut(X.st.cutTo>1);if(mode==="strip"&&!X.st.exTo&&!outs().length)X.look(home());press()},expl(){if(mode!=="strip")go("strip");const on=!X.st.exTo;timers.forEach(clearTimeout);explode(on);strip();X.look(on?"exploded":home());press()},
 snd(e){const v=!S.on;S.set(v);e.setAttribute("aria-pressed",v)},in(){X.zoom(.82)},out(){X.zoom(1.22)},home(){X.look(mode==="run"?"cut":mode==="sys"?sysOn:mode==="fix"?"engine":timing?"back":home())},list(){strip();X.look(home())},do:doJob,start:key,allOff(){allMove(true)},allOn(){allMove(false)},
 fitBelt(){X.pointers.visible=false;const t=timing;timing=null;X.st.th=(t.c+720)%720;X.st.camIn=t.i-t.c/2;X.st.camEx=t.e-t.c/2;fitted("belt")},again(){for(const j of["flywheel","belt"])X.move(j,1,.7);setTiming()},
 quiz:ask,ask,unquiz:run,jobs:fix};
app.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;started=true;S.start();
 if(d.m)go(d.m);else if(d.a)ACT[d.a](b);else if(d.j)part(D.JOBS[d.j].p[0]);else if(d.p)part(d.p);else if(d.s){X.st.th=d.s*180+(+d.s===2?20:80);lastSt=-1;setHow("hand")}else if(d.c){X.st.th=[360,180,540,0][d.c]+25;/* the start of this cylinder's power stroke */lastSt=-1;setHow("hand")}else if(d.y)systems(d.y);else if(d.h){lastSt=-1;setHow(d.h)}else if(d.q)answer(+d.q);else if(d.f)open(+d.f);else if(d.x)test(d.x);else if(d.g)guess(d.g)});
app.addEventListener("input",e=>{const d=e.target.dataset,v=+e.target.value;if(d.t){timing[d.t]=Math.abs(v)<4?0:v;turnT()}else if(d.r==="th"){X.st.th=v;nums();X.wake()}else if(d.r==="slow"){slow=v;spin=v*6}else if(d.r==="rpm"){rpm=v;S.run(v);X.st.flow=(v-900)/5100;$("[data-o=rpm]").textContent=U("rpm",{n:v.toLocaleString("en-IE")});nums()}});

/* ---- looking around and picking parts ---- */
const pts=new Map();let moved=0,pinch=0;
view.addEventListener("pointerdown",e=>{started=true;view.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);moved=pts.size>1?99:0;pinch=0});
view.addEventListener("pointermove",e=>{const p=pts.get(e.pointerId);if(!p){if(e.pointerType==="mouse"&&mode==="strip"&&!timing){const h=X.hit(e.clientX,e.clientY);if(h!==X.st.hover){X.st.hover=h;view.classList.toggle("on",!!h);X.wake()}}return}
 const dx=e.clientX-p[0],dy=e.clientY-p[1];pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)X.zoom(pinch/d);pinch=d;return}moved+=Math.abs(dx)+Math.abs(dy);if(moved>6)X.turn(dx*.008,dy*.006)});
const up=e=>{if(!pts.delete(e.pointerId)||e.type!=="pointerup"||moved>8||mode!=="strip"||timing)return;const h=X.hit(e.clientX,e.clientY);if(h&&!busy())part(h)};view.addEventListener("pointerup",up);view.addEventListener("pointercancel",up);view.addEventListener("pointerleave",()=>{if(X.st.hover){X.st.hover=null;X.wake()}});
view.addEventListener("wheel",e=>{e.preventDefault();X.zoom(Math.exp(e.deltaY*.0011))},{passive:false});
view.addEventListener("keydown",e=>{const k={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];if(k){X.turn(...k);e.preventDefault()}else if(e.key==="+"||e.key==="=")X.zoom(.85);else if(e.key==="-")X.zoom(1.18)});

/* ---- the clock ---- */
const nav=()=>document.documentElement.style.setProperty("--nav",$(".top").offsetHeight+"px");nav();addEventListener("resize",nav);
let was=0,tagT="";const frame=t=>{requestAnimationFrame(frame);const dt=Math.min(.05,(t-was)/1000||0);was=t;if(document.hidden)return;
 if(spin){X.st.th=(X.st.th+spin*dt)%720;if(loose)X.st.camIn=X.st.camEx=-X.st.th/2+20;if(mode==="run"&&!quiz&&$("#ds")&&(t-numT>90||stroke()!==lastSt)){numT=t;nums()}}
 if(X.step(dt)||spin||X.st.smoke||quiz){X.draw(dt);if(CAR)label();const id=mode==="strip"&&!timing?X.st.hover||(sel&&X.st.pick&&X.st.pick.length===1?sel:null):null;if(id){const p=X.spot(id),n=T(D.PARTS[id].n);if(tagT!==n){tag.textContent=n;tagT=n}tag.hidden=false;const w=tag.offsetWidth,W=view.clientWidth;tag.style.transform=`translate(${Math.max(6,Math.min(W-w-6,p[0]-w/2))}px,${Math.max(64,Math.min(view.clientHeight-40,p[1]-54))}px)`}else tag.hidden=true}};
document.addEventListener("visibilitychange",()=>{if(document.hidden)S.run(0);else if(mode==="run"&&how==="full"&&!quiz&&$("#ctl"))S.run(rpm)});new ResizeObserver(()=>X.wake()).observe(view);
const want=location.hash.slice(1);if(want!=="strip"&&MODES.includes(want)){mode="strip";go(want)}else{strip();X.look("engine",true)}lang();requestAnimationFrame(frame);
addEventListener("hashchange",()=>{const h=location.hash.slice(1)||"strip";if(MODES.includes(h)&&h!==mode)go(h)});
})();

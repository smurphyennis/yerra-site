/* History detective. Draws the case files, the five exhibits of a case, and the verdict. The words are in data.js, the drawings in art.js.
   What a student has found is kept on their own device (localStorage "hdetect-<case id>"). */
(()=>{"use strict";
const ga=/[?&]ga\b/.test(location.search)?1:0,T=p=>typeof p==="string"?p:p[ga],S=window.CASES,app=document.getElementById("app");
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const W={
h1:["History detective","Bleachtaire staire"],
in1:["Open a case file of letters, photos, maps and objects. Work out what really happened, and catch the source that can't be trusted.","Oscail comhad cáis lán de litreacha, grianghraif, léarscáileanna agus réada. Oibrigh amach cad a tharla i ndáiríre, agus aimsigh an fhoinse nach féidir muinín a chur inti."],
in2:["Every case is real. Each one takes about ten minutes. In class, give one exhibit to each group and argue it out.","Tharla gach cás i ndáiríre. Tógann gach ceann acu thart ar dheich nóiméad. Sa rang, tugaigí píosa fianaise amháin do gach grúpa agus pléigí é."],
closed:["Case closed","Cás dúnta"],openf:["Open the case file","Oscail an comhad"],cont:["Back to the evidence","Ar ais chuig an bhfianaise"],verd:["See the verdict","Féach ar an mbreith"],all:["All cases","Na cásanna go léir"],
ex:["Exhibit {l}","Fianaise {l}"],solve:["Close the case","Dún an cás"],
tap:["Tap the part of it that gives you a clue.","Brúigh ar an gcuid a thugann leid duit."],tapd:["Tap the line that gives you the best clue.","Brúigh ar an líne a thugann an leid is fearr duit."],
show:["Show me","Taispeáin dom"],nope:["Nothing useful there. Keep looking.","Níl aon rud úsáideach ansin. Lean ort ag cuardach."],
clue:["Clue found","Leid aimsithe"],trust:["How far would you trust it?","Cé mhéad muiníne a chuirfeá ann?"],
t0:["Trust it","Muinín"],t1:["Use it with care","Bí cúramach"],t2:["Don't trust it","Gan muinín"],next:["Next exhibit","An chéad phíosa eile"],
lock:["Find the clue in all five exhibits first. You have {n} to go.","Aimsigh an leid i ngach ceann de na cúig phíosa fianaise ar dtús. Tá {n} fágtha."],
s1:["1. What happened?","1. Cad a tharla?"],s2:["2. Which two exhibits back you up best?","2. Cén dá phíosa fianaise is fearr a thacaíonn leat?"],s3:["3. Which source can't be trusted?","3. Cén fhoinse nach féidir muinín a chur inti?"],s4:["4. Why not?","4. Cén fáth?"],
you:["You said: {t}","Dúirt tú: {t}"],need:["Answer all four parts first.","Freagair na ceithre chuid ar dtús."],
your:["Your verdict","Do bhreith"],r1:["What happened","Cad a tharla"],r2:["Your evidence","D'fhianaise"],r3:["The source you can't trust","An fhoinse nach féidir muinín a chur inti"],
e2:["Two good choices. Both of them support the answer.","Dhá rogha mhaithe. Tacaíonn an dá cheann leis an bhfreagra."],e1:["{g} supports the answer. {b} doesn't tell us as much.","Tacaíonn {g} leis an bhfreagra. Ní insíonn {b} an oiread céanna dúinn."],e0:["Neither of these supports the answer well. Try {g}.","Ní thacaíonn ceachtar acu seo go maith leis an bhfreagra. Bain triail as {g}."],
b1:["Yes, {x}. {s}","Is ea, {x}. {s}"],b0:["Not {y}. The one to watch was {x}. {s}","Ní hí {y}. Ba í {x} an fhoinse ar cheart a bheith amhrasach fúithi. {s}"],
w1:["Your reason holds up.","Tá an chúis a thug tú go maith."],w0:["But the reason isn't right. A better one: {r}.","Ach níl an chúis i gceart. Cúis níos fearr: {r}."],
full:["Solved. You got every part right.","Réitithe. Bhí gach cuid i gceart agat."],some:["{n} of 3 parts right. Look at the evidence again, or read on.","{n} as 3 chuid i gceart. Féach ar an bhfianaise arís, nó léigh ar aghaidh."],
real:["What really happened","Cad a tharla i ndáiríre"],worth:["What each source is worth","Cé mhéad is fiú gach foinse"],
think:["Think about it","Smaoinigh air"],again:["Change my verdict","Athraigh mo bhreith"],fresh:["Start this case again","Tosaigh an cás seo arís"],learn:["Learn the topic","Foghlaim an topaic"],jc:["Junior Cycle History","Stair na Sraithe Sóisearaí"],lc:["Leaving Cert History","Stair na hArdteiste"],src:["Where the facts come from","Cá bhfuarthas na fíricí"],
note:["Words in quotation marks are real quotations. Other lines on the papers are short summaries in our own words. Some objects and all the maps are drawings.","Is fíorshleachta iad na focail idir comharthaí athfhriotail. Is achoimrí gearra inár bhfocail féin iad na línte eile ar na páipéir. Is líníochtaí iad cuid de na réada agus na léarscáileanna go léir."],pic:["Pictures","Pictiúir"]};
const L=(k,o={})=>T(W[k]).replace(/\{(\w)\}/g,(m,x)=>o[x]);
const AB="ABCDE",xl=i=>L("ex",{l:AB[i]});
const key=c=>"hdetect-"+c.id,blank=()=>({f:[],t:{},a:null}),mem={};
const st=c=>{if(mem[c.id])return mem[c.id];let v=null;try{v=JSON.parse(localStorage.getItem(key(c)))}catch(e){}
 const a=v&&v.a,ok=n=>Number.isInteger(n)&&n>=0;
 return mem[c.id]=v&&Array.isArray(v.f)?{f:v.f.filter(n=>ok(n)&&n<5),t:v.t&&typeof v.t==="object"?v.t:{},a:a&&ok(a.th)&&a.th<3&&ok(a.bad)&&a.bad<5&&ok(a.why)&&a.why<3&&Array.isArray(a.back)&&a.back.length===2&&a.back.every(n=>ok(n)&&n<5)?a:null}:blank()};
const save=c=>{try{localStorage.setItem(key(c),JSON.stringify(mem[c.id]))}catch(e){}};
const top=()=>{const h=app.querySelector("h1");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}scrollTo(0,0)};
const cover=c=>`<img src="pics/${c.img}.webp" alt="${E(T(c.alt))}" style="object-position:${c.pos}">`;
const back=`<a class="back" href="#">${L("all")}</a>`;

function home(){document.title=L("h1")+" - Yerra";
app.innerHTML=`<header class="intro"><h1>${L("h1")}</h1><p>${L("in1")}</p><p>${L("in2")}</p></header>
<div class="files">${S.map(c=>`<a class="file" href="#${c.id}" data-y="${E(T(c.year))}">${cover(c)}${st(c).a?`<span class="stamp">${L("closed")}</span>`:""}<b>${E(T(c.title))}</b><span>${E(T(c.q))}</span></a>`).join("")}</div>
<p class="note">${L("note")}</p><details class="note"><summary>${L("pic")}</summary><ul>${window.PICS.map(p=>`<li><a href="${p[1]}">${E(p[0])}</a>, ${E(p[2])}</li>`).join("")}</ul></details>`}

function intro(c){const s=st(c);
app.innerHTML=`${back}<section class="open"><div><span class="yr">${E(T(c.year))}</span><h1>${E(T(c.title))}</h1>${c.brief.map(p=>`<p>${E(T(p))}</p>`).join("")}<p class="q">${E(T(c.q))}</p><div class="row"><button class="go" id="st">${s.a?L("verd"):s.f.length?L("cont"):L("openf")}</button></div></div>${cover(c)}</section>`;
app.querySelector("#st").onclick=()=>{s.a?verdict(c):desk(c,Math.max(0,[0,1,2,3,4].findIndex(i=>!s.f.includes(i))));top()}}

/* the desk: a tab for each exhibit, then one to close the case */
function desk(c,i){const s=st(c);
app.innerHTML=`${back}<div class="head"><h1>${E(T(c.title))}</h1></div><p class="ask1">${E(T(c.q))}</p>
<div class="tabs">${c.ex.map((x,j)=>`<button data-j="${j}" aria-current="${j===i}"><span>${xl(j)}${s.f.includes(j)?` <i aria-label="${L("clue")}">✓</i>`:""}</span><small>${E(T(x.k))}</small></button>`).join("")}<button class="last" data-j="5" aria-current="${i===5}"><span>${L("solve")}</span><small>${s.f.length}/5</small></button></div>
<div class="desk" id="dk"></div>`;
app.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>{const j=+b.dataset.j;desk(c,j);app.querySelector(`.tabs [data-j="${j}"]`).focus({preventScroll:true})});
i===5?solve(c):exhibit(c,i)}

function exhibit(c,i){const x=c.ex[i],s=st(c),d=app.querySelector("#dk"),got=()=>s.f.includes(i);
d.innerHTML=`<div class="ex"><div>${x.doc?`<div class="paper">${x.doc.map((l,j)=>{const q=/^“/.test(l[0]);return`<button data-n="${j}" class="${q?"qt":""}">${q&&ga?`<span lang="en">${E(l[0])}</span><span class="tr">${E(l[1])}</span>`:E(T(l))}</button>`}).join("")}</div>`
:`<figure class="look ${x.tall?"tall":""}"><div class="pic">${x.img?`<img src="pics/${x.img}.webp" alt="${E(T(x.alt))}">`:window.ART[x.art](ga).replace("<svg",`<svg role="img" aria-label="${E(T(x.alt))}"`)}</div></figure>`}
<div class="hint"><span id="tip" role="status"></span><button class="sm" id="sh">${L("show")}</button></div></div>
<div class="side"><p class="kind">${xl(i)}: ${E(T(x.k))}</p><h2>${E(T(x.n))}</h2><p class="by">${E(T(x.m))}</p><div id="cl" aria-live="polite"></div></div></div>`;
const tip=d.querySelector("#tip"),pic=d.querySelector(".pic");
const after=()=>{d.querySelector(".hint").hidden=true;d.querySelector(".hint").style.display="none";
 if(x.doc)d.querySelectorAll("[data-n]").forEach(b=>{b.classList.toggle("hit",+b.dataset.n===x.hot);b.classList.remove("no")});
 else{const h=x.hot,r=document.createElement("span");r.className="ring";r.style.cssText=`left:${h[0]}%;top:${h[1]}%;width:${h[2]}%;height:${h[3]}%`;pic.append(r);pic.style.cursor="default"}
 d.querySelector("#cl").innerHTML=`<p class="clue"><b>${L("clue")}</b>${E(T(x.c))}</p><fieldset class="trust"><legend>${L("trust")}</legend><div>${[0,1,2].map(k=>`<button class="sm" data-t="${k}" aria-pressed="${s.t[i]===k}">${L("t"+k)}</button>`).join("")}</div></fieldset><div class="row"><button class="go" id="nx">${s.f.length<5?L("next"):L("solve")}</button></div>`;
 d.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{s.t[i]=+b.dataset.t;save(c);d.querySelectorAll("[data-t]").forEach(o=>o.setAttribute("aria-pressed",o===b))});
 d.querySelector("#nx").onclick=()=>{let j=5;for(let k=1;k<5;k++){const n=(i+k)%5;if(!s.f.includes(n)){j=n;break}}desk(c,j);const t=app.querySelector(".tabs");app.querySelector(`.tabs [data-j="${j}"]`).focus({preventScroll:true});t.scrollIntoView({block:"start"})}};
const found=()=>{if(got())return;s.f.push(i);save(c);const b=app.querySelector(`.tabs [data-j="${i}"] span`);b.insertAdjacentHTML("beforeend",` <i aria-label="${L("clue")}">✓</i>`);app.querySelector(".tabs .last small").textContent=s.f.length+"/5";after();
 const q=d.querySelector(".clue"),r=q.getBoundingClientRect();if(r.bottom>innerHeight)q.scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})};
if(got()){after();return}
tip.textContent=L(x.doc?"tapd":"tap");
const no=()=>{tip.textContent="";setTimeout(()=>tip.textContent=L("nope"),30)};
if(x.doc)d.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{if(got())return;if(+b.dataset.n===x.hot)found();else{b.classList.add("no");no()}});
else pic.onclick=e=>{if(got())return;const r=pic.getBoundingClientRect(),X=(e.clientX-r.left)/r.width*100,Y=(e.clientY-r.top)/r.height*100,h=x.hot,g=3;
 if(X>=h[0]-g&&X<=h[0]+h[2]+g&&Y>=h[1]-g&&Y<=h[1]+h[3]+g)found();else{const m=document.createElement("span");m.className="miss";m.style.left=X+"%";m.style.top=Y+"%";pic.append(m);setTimeout(()=>m.remove(),800);no()}};
d.querySelector("#sh").onclick=found}

function solve(c){const s=st(c),d=app.querySelector("#dk"),n=5-s.f.length;
if(n){d.innerHTML=`<p class="lock">${L("lock",{n})}</p>`;return}
const a=s.a||{back:[]},p=(t,nm,v,h,sm,on)=>`<label class="pick"><input type="${t}" name="${nm}" value="${v}"${on?" checked":""}><span>${h}${sm?`<small>${sm}</small>`:""}</span></label>`;
const nm=j=>`${xl(j)}: ${E(T(c.ex[j].n))}`;
d.innerHTML=`<form class="solve"><fieldset><legend>${L("s1")}</legend>${c.th.map((t,j)=>p("radio","th",j,E(T(t)),"",a.th===j)).join("")}</fieldset>
<fieldset id="bk"><legend>${L("s2")}</legend>${c.ex.map((x,j)=>p("checkbox","back",j,nm(j),"",a.back.includes(j))).join("")}</fieldset>
<fieldset><legend>${L("s3")}</legend>${c.ex.map((x,j)=>p("radio","bad",j,nm(j),j in s.t?L("you",{t:L("t"+s.t[j])}):"",a.bad===j)).join("")}</fieldset>
<fieldset><legend>${L("s4")}</legend>${c.why.map((t,j)=>p("radio","why",j,E(T(t)),"",a.why===j)).join("")}</fieldset>
<button class="go">${L("solve")}</button><p class="need" role="status"></p></form>`;
const f=d.querySelector("form"),bx=[...f.querySelectorAll("[name=back]")],lim=()=>{const k=bx.filter(b=>b.checked).length;bx.forEach(b=>b.disabled=k>1&&!b.checked)};lim();bx.forEach(b=>b.onchange=lim);
f.onsubmit=e=>{e.preventDefault();const g=k=>{const v=f.querySelector(`[name=${k}]:checked`);return v?+v.value:-1},r={th:g("th"),bad:g("bad"),why:g("why"),back:bx.filter(b=>b.checked).map(b=>+b.value)};
 if(r.th<0||r.bad<0||r.why<0||r.back.length!==2){f.querySelector(".need").textContent=L("need");return}
 s.a=r;save(c);verdict(c);top()}}

const mark=ok=>`<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="21" fill="${ok?"#1f6b38":"#8a4b12"}"/><path d="${ok?"m12 23 7 7 13-15":"M22 11v14M22 31v2"}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function verdict(c){const a=st(c).a,nm=j=>E(T(c.ex[j].n)),lt=j=>xl(j),good=a.back.filter(j=>c.back.includes(j)),badb=a.back.filter(j=>!c.back.includes(j));
const o1=a.th===c.r,o2=good.length===2,okb=a.bad===c.bad,okw=a.why===c.whyr,o3=okb&&okw,n=o1+o2+o3,x=`${lt(c.bad)} (${nm(c.bad)})`,sB=E(T(c.ex[c.bad].s));
const ev=o2?L("e2"):good.length?L("e1",{g:lt(good[0]),b:lt(badb[0])}):L("e0",{g:lt(c.back[0])});
const bd=(okb?L("b1",{x,s:sB}):(c.also||[]).includes(a.bad)?E(T(c.alsot)):L("b0",{y:lt(a.bad),x,s:sB}))+" "+(okb?okw?L("w1"):L("w0",{r:E(T(c.why[c.whyr]))}):"");
const lk=(ids,b,h)=>ids.length?`<a class="btn" href="../${b}/#${ids[0]}">${h}</a>`:"";
app.innerHTML=`${back}<article class="v"><h1>${L("your")}</h1><p>${n===3?L("full"):L("some",{n})}</p>
<ul class="score"><li>${mark(o1)}<div><h3>${L("r1")}</h3><p><b>${E(T(c.th[a.th]))}.</b> ${E(T(c.tr[a.th]))}</p></div></li><li>${mark(o2)}<div><h3>${L("r2")}</h3><p>${ev}</p></div></li><li>${mark(o3)}<div><h3>${L("r3")}</h3><p>${bd}</p></div></li></ul>
<div class="row"><button id="ch">${L("again")}</button></div>
<h2>${L("real")}</h2>${c.end.map(p=>`<p>${E(T(p))}</p>`).join("")}
<h2>${L("worth")}</h2><ul class="worth">${c.ex.map((e,j)=>`<li class="${j===c.bad?"bad":""}"><b>${lt(j)}: ${nm(j)}</b><p>${E(T(e.s))}</p>${j in st(c).t?`<span>${L("you",{t:L("t"+st(c).t[j])})}</span>`:""}</li>`).join("")}</ul>
<h2>${L("think")}</h2><ul>${c.ask.map(p=>`<li>${E(T(p))}</li>`).join("")}</ul>
<div class="row"><a class="btn go" href="#">${L("all")}</a><button id="fr">${L("fresh")}</button></div>
${c.jc.length||c.lc.length?`<h2>${L("learn")}</h2><div class="row">${lk(c.jc,ga?"stair":"junior-cycle-history",L("jc"))}${lk(c.lc,ga?"stair-ardteist":"leaving-cert-history",L("lc"))}</div>`:""}
<h2>${L("src")}</h2><ul>${c.src.map(l=>`<li><a href="${E(l[1])}" lang="en">${E(l[0])}</a></li>`).join("")}</ul></article>`;
app.querySelector("#ch").onclick=()=>{desk(c,5);top()};
app.querySelector("#fr").onclick=()=>{mem[c.id]=blank();save(c);desk(c,0);top()}}

function route(){const c=S.find(x=>x.id===location.hash.slice(1));
document.querySelectorAll("nav [data-l]").forEach(a=>a.href=(ga?"./":"?ga")+(c?"#"+c.id:""));
if(c){document.title=T(c.title)+" - "+L("h1");intro(c);scrollTo(0,0)}else{home();scrollTo(0,0)}}
if(ga){document.documentElement.lang="ga";const n=["Baile Yerra","Stair na Sraithe Sóisearaí","Stair na hArdteiste","English"],h=["../","../stair/","../stair-ardteist/","./"];document.querySelectorAll("nav a").forEach((a,i)=>{a.textContent=n[i];a.href=h[i]});document.querySelector("nav [data-l]").lang="en"}
addEventListener("hashchange",route);route()})();

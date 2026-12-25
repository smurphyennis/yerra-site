/* You decide: History. Draws the list of stories, then one decision at a time. The words are in data.js.
   Choices are kept on the student's own device (localStorage "ydecide-<story id>"). */
(()=>{"use strict";
const ga=/[?&]ga\b/.test(location.search)?1:0,T=p=>p[ga],S=window.STORIES,app=document.getElementById("app");
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const W={
h1:["You decide: History","Fútsa atá sé: Stair"],
in1:["Step into the shoes of a real person at a turning point. Make the choice, then see what really happened and why.","Cuir tú féin in áit duine a mhair go fírinneach, ag nóiméad cinniúnach. Déan an rogha, agus ansin feic cad a tharla i ndáiríre agus cén fáth."],
in2:["Each story has five decisions and takes about ten minutes. In class, you could vote on each one before you tap.","Tá cúig chinneadh i ngach scéal agus tógann sé thart ar dheich nóiméad. Sa rang, d'fhéadfadh sibh vótáil ar gach ceann sula mbrúnn sibh."],
start:["Start","Tosaigh"],go:["Carry on","Lean ar aghaidh"],all:["All stories","Na scéalta go léir"],done:["Finished","Críochnaithe"],part:["Decision {n} of 5","Cinneadh {n} as 5"],
voices:["What people are telling you","Cad atá daoine a rá leat"],ifyou:["What this could have led to","Cad a d'fhéadfadh teacht as seo"],
real:["What really happened","Cad a tharla i ndáiríre"],why:["Why?","Cén fáth?"],same:["You made the same choice as {x}.","Rinne tú an rogha chéanna le {x}."],diff:["{x} chose differently.","Rinne {x} rogha eile."],
others:["What about the other choices?","Cad faoi na roghanna eile?"],next:["Next decision","An chéad chinneadh eile"],end:["See how it ended","Féach conas a chríochnaigh sé"],
endh:["How it ended","Conas a chríochnaigh sé"],cmp:["Your choices and theirs","Do roghanna féin agus na fíor-roghanna"],you:["You","Tusa"],n:["You matched {x} on {n} of 5 decisions. That isn't a score: a different choice may have been just as good.","Bhí tú ar aon intinn le {x} faoi {n} as 5 chinneadh. Ní scór é sin: b'fhéidir go raibh rogha eile chomh maith céanna."],
think:["Think about it","Smaoinigh air"],again:["Start again","Tosaigh arís"],learn:["Learn the topic","Foghlaim an topaic"],jc:["Junior Cycle History","Stair na Sraithe Sóisearaí"],lc:["Leaving Cert History","Stair na hArdteiste"],
src:["Where the facts come from","Cá bhfuarthas na fíricí"],
note:["The advice in each story is in our own words, based on what people argued at the time. Real quotations are in quotation marks. Nobody can know what would have happened if someone had chosen differently, so those parts are careful guesses.","Is inár bhfocail féin atá an chomhairle i ngach scéal, bunaithe ar na hargóintí a rinne daoine ag an am. Tá na fíorshleachta idir comharthaí athfhriotail. Níl a fhios ag aon duine cad a tharlódh dá ndéanfaí rogha eile, mar sin níl sna codanna sin ach buille faoi thuairim cúramach."],
pic:["Pictures","Pictiúir"]};
const L=(k,o={})=>T(W[k]).replace(/\{(\w)\}/g,(m,x)=>o[x]);
const N=s=>ga&&s.nameGa||s.name,q=s=>(ga?"“":"“")+s+"”";
const key=s=>"ydecide-"+s.id,get=s=>{try{const a=JSON.parse(localStorage.getItem(key(s)));return Array.isArray(a)?a.filter(x=>x>=0&&x<3).slice(0,5):[]}catch(e){return[]}},put=(s,a)=>{try{localStorage.setItem(key(s),JSON.stringify(a))}catch(e){}};
const mem={};const picks=s=>mem[s.id]||(mem[s.id]=get(s)),save=s=>put(s,mem[s.id]);
/* the real choice must not always sit in the same place */
const order=(s,i)=>{const k=(S.indexOf(s)+i*2)%3;return[0,1,2].map(x=>(x+k)%3)};
const img=(s,c)=>`<img class="${c}" src="pics/${s.img}.webp" alt="${E(T(s.alt))}" style="object-position:${s.pos}">`;
const top=(sel)=>{const h=app.querySelector(sel||"h1");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}scrollTo(0,0)};

function home(){document.title=L("h1")+" - Yerra";
app.innerHTML=`<header class="intro"><h1>${L("h1")}</h1><p>${L("in1")}</p><p>${L("in2")}</p></header>
<div class="cards">${S.map(s=>{const n=picks(s).length;return`<a class="card" href="#${s.id}">${img(s,"cp")}<span class="yr">${s.year}</span><span class="cb"><b>${E(T(s.title))}</b><span>${E(N(s))}</span>${n?`<i>${n>4?L("done"):L("part",{n:n+1})}</i>`:""}</span></a>`}).join("")}</div>
<p class="note">${L("note")}</p><details class="note"><summary>${L("pic")}</summary><ul>${window.PICS.map(p=>`<li><a href="${p[1]}">${E(p[0])}</a>, ${E(p[2])}</li>`).join("")}</ul></details>`}

function intro(s){const n=picks(s).length;app.innerHTML=`<a class="back" href="#">${L("all")}</a><section class="open"><figure>${img(s,"op")}<figcaption>${E(T(s.cap))}</figcaption></figure><div><p class="big">${s.year}</p><h1>${E(T(s.title))}</h1><p class="role">${E(T(s.role))}</p><div class="row"><button class="go" id="st">${n>4?L("end"):n?L("go"):L("start")}</button>${n?`<button id="ag">${L("again")}</button>`:""}</div></div></section>`;
if(n)app.querySelector("#ag").onclick=()=>again(s);
app.querySelector("#st").onclick=()=>{n>4?fin(s):step(s,n);top()};top()}

const track=(s,i,sh)=>`<ol class="track">${s.steps.map((t,j)=>`<li class="${j<i||j===i&&sh?"was":j===i?"now":""}"${j===i?' aria-current="step"':""}><span>${E(T(t.d))}</span></li>`).join("")}</ol>`;

function step(s,i){const t=s.steps[i],ord=order(s,i);
app.innerHTML=`<a class="back" href="#">${L("all")}</a><div class="play"><aside><img class="sp" src="${s.face}" alt=""><div><b>${E(N(s))}</b><span>${E(T(s.title))}</span></div></aside>
<div class="main">${track(s,i)}<h1><small>${L("part",{n:i+1})}</small>${E(T(t.d))}</h1>${t.p.map(x=>`<p>${E(T(x))}</p>`).join("")}
<h2>${L("voices")}</h2><dl class="voices">${t.v.map(v=>`<div><dt>${E(Array.isArray(v[0])?T(v[0]):v[0])}</dt><dd>${E(T(v[1]))}</dd></div>`).join("")}</dl>
<section class="ask"><h2 id="q">${E(T(t.q))}</h2><div class="opts" role="group" aria-labelledby="q">${ord.map(k=>`<button data-k="${k}">${E(T(t.o[k][0]))}</button>`).join("")}</div></section><div id="res"></div></div></div>`;
app.querySelectorAll(".opts button").forEach(b=>b.onclick=()=>{const k=+b.dataset.k,a=picks(s);a.length=Math.min(a.length,i);a.push(k);save(s);show(s,i,k)})}

function show(s,i,k){const t=s.steps[i],x=N(s),same=k===t.r;
app.querySelectorAll(".opts button").forEach(b=>{b.disabled=true;if(+b.dataset.k===k)b.classList.add("on")});
app.querySelector(".track").outerHTML=track(s,i,1);
const r=app.querySelector("#res");
r.innerHTML=`<div class="could"><h2 tabindex="-1">${L("ifyou")}</h2><p>${E(T(t.o[k][1]))}</p></div>
<div class="real"><h2>${L("real")}</h2><p class="match">${same?L("same",{x:E(x)}):L("diff",{x:E(x)})}</p><p>${E(T(t.t))}</p><h3>${L("why")}</h3><p>${E(T(t.y))}</p>${t.e?`<blockquote><p lang="en">${q(E(t.e[0]))}</p>${ga?`<p class="tr">${q(E(t.e[1]))}</p>`:""}<footer>${E(T(t.e[2]))}</footer></blockquote>`:""}</div>
<details><summary>${L("others")}</summary>${order(s,i).filter(j=>j!==k).map(j=>`<p><b>${E(T(t.o[j][0]))}</b><br>${E(T(t.o[j][1]))}</p>`).join("")}</details>
<button class="go" id="nx">${i<4?L("next"):L("end")}</button>`;
r.querySelector("#nx").onclick=()=>{i<4?step(s,i+1):fin(s);top()};
const h=r.querySelector("h2");h.focus({preventScroll:true});h.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})}

function fin(s){const a=picks(s),x=E(N(s)),n=a.filter((k,i)=>k===s.steps[i].r).length;
const lk=(ids,b,h)=>ids.length?`<a class="btn" href="../${b}/#${ids[0]}">${h}</a>`:"";
app.innerHTML=`<a class="back" href="#">${L("all")}</a><article class="fin"><h1>${L("endh")}</h1>${s.end.map(p=>`<p>${E(T(p))}</p>`).join("")}
<h2>${L("cmp")}</h2><p>${L("n",{x,n})}</p><ol class="cmp">${s.steps.map((t,i)=>`<li><b>${E(T(t.d))}</b><p><span>${L("you")}</span>${E(T(t.o[a[i]][0]))}</p><p class="${a[i]===t.r?"eq":""}"><span>${x}</span>${E(T(t.o[t.r][0]))}</p></li>`).join("")}</ol>
<h2>${L("think")}</h2><ul>${s.ask.map(p=>`<li>${E(T(p))}</li>`).join("")}</ul>
<div class="row"><button id="ag">${L("again")}</button><a class="btn go" href="#">${L("all")}</a></div>
<h2>${L("learn")}</h2><div class="row">${lk(s.jc,ga?"stair":"junior-cycle-history",L("jc"))}${lk(s.lc,ga?"stair-ardteist":"leaving-cert-history",L("lc"))}</div>
<h2>${L("src")}</h2><ul>${s.src.map(l=>`<li><a href="${l[1]}" lang="en">${E(l[0])}</a></li>`).join("")}</ul></article>`;
app.querySelector("#ag").onclick=()=>again(s)}
function again(s){mem[s.id]=[];save(s);step(s,0);top()}

function route(){const s=S.find(x=>x.id===location.hash.slice(1));
document.querySelectorAll("nav [data-l]").forEach(a=>a.href=(ga?"./":"?ga")+(s?"#"+s.id:""));
if(s){document.title=T(s.title)+" - "+L("h1");intro(s)}else{home();scrollTo(0,0)}}
if(ga){document.documentElement.lang="ga";const n=["Baile Yerra","Stair na Sraithe Sóisearaí","Stair na hArdteiste","English"],h=["../","../stair/","../stair-ardteist/","./"];document.querySelectorAll("nav a").forEach((a,i)=>{a.textContent=n[i];a.href=h[i]});document.querySelector("nav [data-l]").lang="en"}
addEventListener("hashchange",route);route()})();

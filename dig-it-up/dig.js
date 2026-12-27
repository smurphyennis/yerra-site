/* Dig it up: the screens. For each layer: dig (trench.js), date the finds, decide who the people were. The words for the digs
   are in data.js. Progress stays on the student's own device (localStorage "ydig-<dig id>"). */
(()=>{"use strict";
const ga=/[?&]ga\b/.test(location.search)?1:0,T=p=>p[ga],S=window.DIGS,app=document.getElementById("app");
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const W={
h1:["Dig it up","Tochail leat!"],
in1:["Run your own archaeological dig. Scrape back the layers, lift what you find, work out how old it is, and decide who lived there.","Stiúir do thochailt seandálaíochta féin. Scríob siar na cisil, tóg a bhfaighidh tú, oibrigh amach cén aois atá sé, agus socraigh cé a bhí ina gcónaí ann."],
in2:["Each dig has three layers and takes about fifteen minutes. In class, one person can dig at the board while everyone else keeps a list of the finds.","Tá trí chiseal i ngach tochailt agus tógann sé thart ar cúig nóiméad déag. Sa rang, is féidir le duine amháin tochailt ag an gclár agus gach duine eile ag coinneáil liosta de na frítheanna."],
note:["The three sites are invented, but they are put together from real digs in Ireland. The dates on the finds are typical ones, not real test results, and the drawings are not to scale.","Láithreáin chumtha iad na trí cinn seo, ach tá siad bunaithe ar fhíorthochailtí in Éirinn. Gnáthdhátaí atá ar na frítheanna, ní fíorthorthaí tástála, agus níl na líníochtaí de réir scála."],
all:["All digs","Na tochailtí go léir"],start:["Start digging","Tosaigh ag tochailt"],go:["Carry on","Lean ar aghaidh"],again:["Start again","Tosaigh arís"],rep:["See the site report","Féach ar thuairisc an láithreáin"],
done:["Finished","Críochnaithe"],part:["Layer {n} of 3","Ciseal {n} as 3"],
how:[["Dig. Use the spade for bare soil, the trowel for careful work and the brush to clean a find.","Date. Choose the right test for each find in the finds hut.","Decide. Use the evidence to work out who was here."],["Tochail. Úsáid an spád don ithir lom, an lián don obair chúramach agus an scuab chun fríth a ghlanadh.","Dátaigh. Roghnaigh an tástáil cheart do gach fríth i mbothán na bhfrítheanna.","Socraigh. Úsáid an fhianaise chun a oibriú amach cé a bhí anseo."]],
layers:["The layers","Na cisil"],unk:["Not dug yet","Gan tochailt fós"],now:["You are here","Tá tú anseo"],
spade:["Spade","Spád"],trowel:["Trowel","Lián"],brush:["Brush","Scuab"],spade2:["Fast and rough","Tapa agus garbh"],trowel2:["Careful","Cúramach"],brush2:["Cleans finds","Glanann sí frítheanna"],tools:["Your tools","Do chuid uirlisí"],
trench:["The trench from above. Drag to scrape away the soil. With a keyboard, use the arrow keys to move and dig.","An trinse ón aer. Tarraing chun an ithir a scríobadh. Le méarchlár, úsáid na saigheadeochracha chun bogadh agus tochailt."],
s0:["Drag your trowel over the soil. Go slowly where it looks darker.","Tarraing do lián thar an ithir. Téigh go mall san áit a bhfuil cuma níos dorcha uirthi."],
chip:["Crunch! Your spade hit something and chipped it. You have the trowel now. Clear the soil around it, then use the brush.","Crac! Bhuail do spád rud éigin agus bhain sé scealp as. Tá an lián agat anois. Glan an ithir timpeall air, agus ansin úsáid an scuab."],
clean:["You found something: {x}. Tap it to lift it out.","Tháinig tú ar rud éigin: {x}. Tapáil é chun é a thógáil amach."],
lift:["Lifted: {x}. {n} still to find in this layer.","Tógtha: {x}. {n} fós le haimsiú sa chiseal seo."],
muck:["See a muddy lump? Use the brush to clean it.","An bhfeiceann tú cnapán salach? Úsáid an scuab chun é a ghlanadh."],
all1:["That's everything. You have marked where each find lay.","Sin an méid. Tá marc curtha agat san áit a raibh gach fríth."],
help:["Get help from the team","Faigh cabhair ón bhfoireann"],hut:["Take the finds to the hut","Tabhair na frítheanna go dtí an bothán"],found:["Lifted so far","Tógtha go dtí seo"],liftb:["Lift the {x}","Tóg: {x}"],
lab:["In the finds hut","I mbothán na bhfrítheanna"],labi:["Choose a find, then choose a test that could tell you its age.","Roghnaigh fríth, agus ansin roghnaigh tástáil a d'fhéadfadh a aois a insint duit."],
style:["Compare its shape and style","Cuir a cruth agus a stíl i gcomparáid"],coin:["Read the coin","Léigh an bonn"],rc:["Radiocarbon dating","Dátú radacarbóin"],tree:["Count the tree rings","Comhair fáinní an chrainn"],
chipd:["The spade chipped this one.","Bhain an spád scealp as an gceann seo."],nextf:["Next find","An chéad fhríth eile"],
tl:["Your finds on a timeline","Do chuid frítheanna ar amlíne"],
no:["Not that one. Look at the dates again and try another.","Ní hé sin é. Féach ar na dátaí arís agus bain triail as ceann eile."],noodd:["That one fits with the others. Look for the bar that is far away from the rest.","Oireann sé sin do na cinn eile. Cuardaigh an barra atá i bhfad ó na cinn eile."],nohow:["That can't be it. Think about what happened to the soil, or to the object.","Ní féidir gurb é sin é. Smaoinigh ar a tharla don ithir, nó don rud féin."],
yes:["Yes.","Is ea."],toWho:["Who were they?","Cérbh iad féin?"],who:["Who lived here?","Cé a bhí ina gcónaí anseo?"],best:["Which find is your best evidence?","Cé acu fríth an fhianaise is fearr atá agat?"],bestn:["There is more than one good answer. Pick one, and say why to someone beside you.","Tá níos mó ná freagra maith amháin ann. Roghnaigh ceann, agus inis an fáth do dhuine in aice leat."],
oddb:["This find ended up in the wrong layer, so it can't tell us about these people. Pick another.","Chríochnaigh an fríth seo sa chiseal mícheart, mar sin ní féidir leis aon rud a insint faoi na daoine seo. Roghnaigh ceann eile."],
real:["What archaeologists have really found","Cad a d'aimsigh seandálaithe i ndáiríre"],gap:["What we still don't know","Cad nach bhfuil ar eolas againn fós"],
deeper:["Dig deeper","Tochail níos doimhne"],report:["Site report","Tuairisc an láithreáin"],reph:["Your site report","Do thuairisc ar an láithreán"],whole:["You lifted {n} of {m} finds without a chip.","Thóg tú {n} as {m} fríth gan scealp a bhaint astu."],
think:["Think about it","Smaoinigh air"],
asks:[["Why does an archaeologist write down which layer each find came from?","Which find told you the most about the people? Which told you the least?","What might people find in 1,000 years where your school is now? What would it get wrong about you?"],["Cén fáth a scríobhann seandálaí síos cén ciseal as ar tháinig gach fríth?","Cé acu fríth a d'inis an méid is mó duit faoi na daoine? Cé acu a d'inis an méid is lú?","Cad a d'fhéadfadh daoine a aimsiú i gceann 1,000 bliain san áit a bhfuil do scoil anois? Cad a chuirfeadh sé in iúl go mícheart fút?"]],
law:["Found something yourself?","An bhfuair tú rud éigin tú féin?"],
law1:["Don't dig. In the Republic of Ireland you must tell the National Museum, or a county museum chosen for this, within 96 hours. Digging for old objects without a licence is against the law. Note exactly where it was, because the place is half the story.","Ná bí ag tochailt. I bPoblacht na hÉireann caithfidh tú é a insint don Ard-Mhúsaem, nó do mhúsaem contae atá ainmnithe chuige sin, laistigh de 96 uair an chloig. Tá sé in aghaidh an dlí tochailt ar thóir seanrudaí gan cheadúnas. Scríobh síos go díreach cá raibh sé, mar is leath den scéal an áit."],
law2:["What to do, from the National Museum","Cad ba cheart a dhéanamh, ón Ard-Mhúsaem"],
print:["Print the report","Priontáil an tuairisc"],learn:["Learn the topic","Foghlaim an topaic"],arch:["Archaeology","Seandálaíocht"],src:["Where the facts come from","Cá bhfuarthas na fíricí"],finds:["Finds","Frítheanna"],date:["Date","Dáta"]};
/* why a test doesn't work: by what the find is made of */
const NO={
coin:["There is no king's name or date on this to read.","Níl ainm rí ná dáta air seo le léamh."],
tree:["You need a big piece of wood with lots of rings. This won't work here.","Teastaíonn píosa mór adhmaid le go leor fáinní. Ní oibreoidh sé seo anseo."],treewood:["It is wood, but it is far too small. You need about a hundred rings to match the pattern.","Adhmad atá ann, ach tá sé i bhfad róbheag. Teastaíonn thart ar chéad fáinne chun an patrún a mheaitseáil."],
rc:["Radiocarbon only works on things that were once alive, like bone, wood or seeds. This never was.","Ní oibríonn radacarbón ach ar rudaí a bhí beo tráth, ar nós cnámh, adhmaid nó síolta. Ní raibh sé seo beo riamh."],
style:["A bone, a nut or a piece of wood looked the same then as it does now. Its shape can't tell you when.","Bhí an chuma chéanna ar chnámh, ar chnó nó ar phíosa adhmaid an uair sin is atá anois. Ní féidir leis an gcruth a insint duit cathain."]};
const L=(k,o={})=>T(W[k]).replace(/\{(\w)\}/g,(m,x)=>o[x]);
const yr=y=>y<0?`${-y} ${ga?"RC":"BC"}`:y<1000&&y>0?`AD ${y}`:String(y);
const span=(a,b)=>a===b?yr(a):a<0&&b<0?`${-a} ${ga?"go":"to"} ${yr(b)}`:`${yr(a)} ${ga?"go":"to"} ${yr(b)}`;
const TESTS=["style","coin","rc","tree"];
const key=d=>"ydig-"+d.id,fresh=()=>({L:0,ph:"dig",bag:[],chip:[],dated:{},odd:0,q:0,who:0,end:0}),mem={};
const get=d=>{if(mem[d.id])return mem[d.id];let s=null;try{s=JSON.parse(localStorage.getItem(key(d)))}catch(e){}return mem[d.id]=s&&Array.isArray(s.bag)&&Array.isArray(s.chip)&&s.dated&&s.L>=0&&s.L<3&&["dig","lab","who"].includes(s.ph)?s:fresh()};
const save=d=>{try{localStorage.setItem(key(d),JSON.stringify(mem[d.id]))}catch(e){}};
const img=(f,c="",alt="")=>`<img src="${DIGART(f)}" alt="${E(alt)}"${c?` class="${c}"`:""}>`;
const low=s=>s.charAt(0).toLowerCase()+s.slice(1);
let trench=null;
const paint=(html)=>{if(trench){trench.stop();trench=null}app.innerHTML=html};
const top=()=>{const h=app.querySelector("h1");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}scrollTo(0,0)};
const soil=l=>{const c=DIGSOIL[l.cover][0];return`background:linear-gradient(#0003,#0003),${c}`};
/* the text is white, so the soil colours are darkened to keep it readable */
const dark=l=>{const c=DIGSOIL[l.cover][0],k={yellow:.6,sand:.55,orange:.66,plough:.78,rubble:.76,sod:.82,packed:.8}[l.cover]||1;return"background:rgb("+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*k)).join()+")"};
const cutArt=d=>`<span class="cut" aria-hidden="true">${d.layers.map(l=>`<i style="${soil(l)}"></i>`).join("")}${d.img.map(f=>img(f)).join("")}</span>`;

function home(){document.title=L("h1")+" - Yerra";
paint(`<header class="intro"><h1>${L("h1")}</h1><p>${L("in1")}</p><p>${L("in2")}</p></header>
<div class="cards">${S.map(d=>{const s=get(d);return`<a class="card" href="#${d.id}">${cutArt(d)}<span class="cb"><b>${E(T(d.title))}</b>${E(T(d.where))}${s.end?`<em>${L("done")}</em>`:s.L||s.bag.length?`<em>${L("part",{n:s.L+1})}</em>`:""}</span></a>`}).join("")}</div><p class="note">${L("note")}</p>`)}

function intro(d){const s=get(d),begun=s.L||s.bag.length;
paint(`<a class="back" href="#">${L("all")}</a><section class="open">${cutArt(d)}<div><h1>${E(T(d.title))}</h1><p class="where">${E(T(d.where))}</p><p>${E(T(d.start))}</p><ol class="how">${T(W.how).map(x=>`<li>${x}</li>`).join("")}</ol><div class="row"><button class="go" id="st">${s.end?L("rep"):begun?L("go"):L("start")}</button>${begun||s.end?`<button id="ag">${L("again")}</button>`:""}</div></div></section>`);
app.querySelector("#st").onclick=()=>play(d);const a=app.querySelector("#ag");if(a)a.onclick=()=>again(d);top()}
function again(d){mem[d.id]=fresh();save(d);play(d)}
function play(d){const s=get(d);(s.end?report:{dig:digging,lab,who}[s.ph])(d,s);top()}

const sect=(d,s)=>`<h2>${L("layers")}</h2><ol class="sect">${d.layers.map((l,i)=>{const known=i<s.L||i===s.L&&(s.q||s.ph==="who");return`<li style="${dark(l)}" class="${i===s.L?"now":i>s.L?"todo":""}"${i===s.L?' aria-current="step"':""}><b>${E(T(l.name))}</b><span>${known?E(T(l.q.label)):i===s.L?L("now"):L("unk")}</span></li>`}).join("")}</ol>`;
const shell=(d,s,h,sub,main)=>`<a class="back" href="#">${L("all")}</a><div class="head"><h1><small>${E(T(d.title))}, ${low(L("part",{n:s.L+1}))}</small>${E(h)}</h1></div>${sub?`<p>${E(sub)}</p>`:""}<div class="work"><div>${main}</div><aside class="side"><div id="sect">${sect(d,s)}</div></aside></div>`;

const ICON={spade:'<path d="M32 4v30M24 4h16M20 32h24v14c0 7-6 12-12 15-6-3-12-8-12-15z"/>',trowel:'<path d="M56 8L44 20" stroke-width="9"/><path d="M42 22v10h-6M36 28L8 56l8-28 14-6zM36 28l6 10L8 56"/>',brush:'<path d="M27 5h10v17c0 5 13 4 13 11v5H14v-5c0-7 13-6 13-11zM14 38v21h36V38M23 47v12M32 45v14M41 47v12"/>'};
function digging(d,s){const l=d.layers[s.L];
paint(shell(d,s,T(l.name),T(l.soil)+".",`<div class="tools" role="group" aria-label="${L("tools")}">${["spade","trowel","brush"].map(k=>`<button type="button" data-t="${k}" aria-pressed="${k==="trowel"}"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg><span>${L(k)}<small>${L(k+"2")}</small></span></button>`).join("")}</div><div class="trench" id="tr"></div>
<p class="say" id="say" role="status">${L("s0")}</p><div class="row"><button type="button" id="hp">${L("help")}</button><button type="button" class="go" id="nx" hidden>${L("hut")}</button></div>`));
app.querySelector(".side").insertAdjacentHTML("beforeend",`<div id="bag"></div>`);
const say=x=>{app.querySelector("#say").textContent=x},pick=k=>{trench.tool(k);app.querySelectorAll("[data-t]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.t===k))};
const mine=()=>l.finds.filter(f=>s.bag.includes(f.id));
const bag=()=>{const m=mine();app.querySelector("#bag").innerHTML=m.length?`<h2 style="margin-top:18px">${L("found")}</h2><div class="tray">${m.map(f=>img(f.art,"",T(f.n))).join("")}</div>`:""};
const full=()=>{const n=l.finds.length-mine().length;if(n)return false;say(L("all1")+" "+T(l.see));trench.finish();app.querySelector("#hp").hidden=true;app.querySelector(".tools").hidden=true;app.querySelector("#nx").hidden=false;return true};
let muck=0;
trench=DIGTRENCH(app.querySelector("#tr"),l,{bag:s.bag,label:L("trench"),lift:f=>L("liftb",{x:low(T(f.n))}),on(e,f){
 if(e==="chip"){if(!s.chip.includes(f.id))s.chip.push(f.id);save(d);pick("trowel");say(L("chip"))}
 if(e==="clean")say(L("clean",{x:low(T(f.n))}));
 if(e==="soil"&&f>.25&&!muck&&!mine().length){muck=1;say(L("muck"))}
 if(e==="lift"){s.bag.push(f.id);save(d);bag();if(!full())say(L("lift",{x:low(T(f.n)),n:l.finds.length-mine().length}))}}});
app.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>pick(b.dataset.t));
app.querySelector("#hp").onclick=()=>trench.help();
app.querySelector("#nx").onclick=()=>{s.ph="lab";save(d);play(d)};
bag();full()}

/* a question with buttons. o.ok(i) says if choice i is right; a wrong choice can be tried again */
function ask(box,o){const e=document.createElement("section");e.className="ask";e.innerHTML=`<h2>${E(o.t)}</h2>${o.n?`<p>${E(o.n)}</p>`:""}<div class="opts${o.pics?" pics":""}">${o.o.map((x,i)=>`<button type="button" data-i="${i}">${o.pics?img(o.pics[i]):""}${E(x)}</button>`).join("")}</div><p class="fb" role="status"></p>`;box.append(e);
const bs=[...e.querySelectorAll("button")],fb=e.querySelector(".fb");
const win=i=>{bs.forEach(b=>b.disabled=true);bs[i].classList.add("yes");fb.innerHTML=o.say(i)};
if(o.past>=0){win(o.past);return e}
bs.forEach((b,i)=>b.onclick=()=>{if(o.ok(i)){win(i);o.done(i)}else{b.disabled=true;fb.innerHTML=o.say(i)}});return e}
const reveal=e=>{const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;e.scrollIntoView({block:"nearest",behavior:calm?"auto":"smooth"})};
const good=t=>`<b>${L("yes")}</b> ${E(t)}`;

function lab(d,s){const l=d.layers[s.L];let cur=l.finds.find(f=>!s.dated[f.id])||l.finds[0],tried={};
paint(shell(d,s,L("lab"),L("labi"),`<div class="pick" role="group" aria-label="${L("finds")}"></div><div class="bench"></div><div id="rest"></div>`));
const pickE=app.querySelector(".pick"),bench=app.querySelector(".bench"),rest=app.querySelector("#rest");
const why=(f,t)=>{if(f.no&&f.no[t])return T(f.no[t]);if(t==="tree"&&f.mat==="wood")return T(NO.treewood);return T(NO[t])};
const tray=()=>{pickE.innerHTML=l.finds.map(f=>`<button type="button" data-f="${f.id}" class="${s.dated[f.id]?"ok":""}" aria-pressed="${f===cur}" aria-label="${E(T(f.n))}${s.dated[f.id]?", "+span(f[s.dated[f.id]][0],f[s.dated[f.id]][1]):""}">${img(f.art)}</button>`).join("");pickE.querySelectorAll("button").forEach(b=>b.onclick=()=>{cur=l.finds.find(f=>f.id===b.dataset.f);tray();draw();pickE.querySelector(`[data-f="${cur.id}"]`).focus({preventScroll:true})})};
const draw=(msg)=>{const f=cur,g=s.dated[f.id];
 bench.innerHTML=`${img(f.art,"",T(f.n))}<div><h2 tabindex="-1">${E(T(f.n))}</h2><p>${E(T(f.see))}</p>${s.chip.includes(f.id)?`<p class="chip">${L("chipd")}</p>`:""}<div class="tests">${TESTS.map(t=>`<button type="button" data-t="${t}" class="${g===t?"hit":""}"${g||(tried[f.id]||[]).includes(t)?" disabled":""}>${L(t)}</button>`).join("")}</div>
 <div role="status">${g?`<div class="res good"><p><span class="date">${span(f[g][0],f[g][1])}</span>${E(T(f[g][2]))}</p><p>${E(T(f.tell))}</p></div>`:msg?`<div class="res"><p>${E(msg)}</p></div>`:""}</div>${g&&l.finds.some(x=>!s.dated[x.id])?`<div class="row"><button type="button" class="go" id="nf">${L("nextf")}</button></div>`:""}</div>`;
 bench.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{const t=b.dataset.t;if(f[t]){s.dated[f.id]=t;save(d);tray();draw();after()}else{(tried[f.id]=tried[f.id]||[]).push(t);draw(why(f,t))}bench.querySelector("h2").focus({preventScroll:true});reveal(bench.querySelector(".res"))});
 const n=bench.querySelector("#nf");if(n)n.onclick=()=>{cur=l.finds.find(x=>!s.dated[x.id]);tray();draw();bench.querySelector("h2").focus({preventScroll:true});bench.scrollIntoView({block:"nearest"})}};
let shown=false;
const after=()=>{if(shown||l.finds.some(f=>!s.dated[f.id]))return;shown=true;
 const R=l.finds.map(f=>[f,...f[s.dated[f.id]].slice(0,2)]),a0=Math.min(...R.map(x=>x[1])),b0=Math.max(...R.map(x=>x[2])),step=b0-a0>3000?1000:b0-a0>900?500:b0-a0>300?100:50,a=Math.floor(a0/step)*step,b=Math.max(a+step,Math.ceil(b0/step)*step),pc=y=>(y-a)/(b-a)*100;
 const bar=()=>`<ul class="tl"><li class="ax"><div><span>${yr(a||1)}</span><span>${yr(b||1)}</span></div></li>${R.map(([f,x,y])=>`<li class="${l.odd&&s.odd>=1&&l.odd.f===f.id?"odd":""}"><div><b>${E(T(f.n))}</b><small>${span(x,y)}</small></div><div class="bar"><i style="left:min(${pc(x)}%,calc(100% - 8px));width:${pc(y)-pc(x)}%"></i></div></li>`).join("")}</ul>`;
 rest.innerHTML=`<section class="block"><h2>${L("tl")}</h2><div id="tl">${bar()}</div></section><div id="qs"></div>`;const qs=rest.querySelector("#qs");
 const whenQ=()=>{const e=ask(qs,{t:T(l.q.t),o:l.q.o.map(T),ok:i=>i===l.q.r,past:s.q?l.q.r:-1,say:i=>i===l.q.r?good(T(l.q.why)):E(L("no")),done(){s.q=1;save(d);app.querySelector("#sect").innerHTML=sect(d,s);nextB()}});if(s.q)nextB();return e};
 const nextB=()=>{const v=document.createElement("div");v.className="row";v.innerHTML=`<button type="button" class="go">${L("toWho")}</button>`;v.firstChild.onclick=()=>{s.ph="who";save(d);play(d)};qs.append(v);reveal(v)};
 const howQ=()=>ask(qs,{t:T(l.odd.q),o:l.odd.o.map(T),ok:i=>i===l.odd.r,past:s.odd>1?l.odd.r:-1,say:i=>i===l.odd.r?good(T(l.odd.why)):E(L("nohow")),done(){s.odd=2;save(d);reveal(whenQ())}});
 if(!l.odd)whenQ();else{const ix=l.finds.findIndex(f=>f.id===l.odd.f);ask(qs,{t:T(l.odd.t),o:l.finds.map(f=>T(f.n)),pics:l.finds.map(f=>f.art),ok:i=>i===ix,past:s.odd?ix:-1,say:i=>i===ix?good(T(l.finds[ix].n)+", "+span(...l.finds[ix][s.dated[l.finds[ix].id]].slice(0,2))+"."):E(L("noodd")),done(){s.odd=1;save(d);rest.querySelector("#tl").innerHTML=bar();reveal(howQ())}});if(s.odd)howQ();if(s.odd>1)whenQ()}};
tray();draw();after()}

function who(d,s){const l=d.layers[s.L];
paint(shell(d,s,T(l.q.label),T(l.see),`<div id="qs"></div>`));const qs=app.querySelector("#qs");
const evid=()=>ask(qs,{t:L("best"),n:L("bestn"),o:l.finds.map(f=>T(f.n)),pics:l.finds.map(f=>f.art),ok:i=>!(l.odd&&l.odd.f===l.finds[i].id&&l.odd.r!==2),past:-1,say:i=>l.odd&&l.odd.f===l.finds[i].id&&l.odd.r!==2?E(L("oddb")):E(T(l.finds[i].tell)),done(){end()}});
const end=()=>{const v=document.createElement("div");v.innerHTML=`<section class="real"><h2>${L("real")}</h2><p>${E(T(l.real))}</p><h2>${L("gap")}</h2><p>${E(T(l.gap))}</p></section><button type="button" class="go">${L(s.L<2?"deeper":"report")}</button>`;v.querySelector("button").onclick=()=>{if(s.L<2){s.L++;s.ph="dig";s.odd=s.q=s.who=0}else s.end=1;save(d);play(d)};qs.append(v);reveal(v.querySelector(".real"))};
ask(qs,{t:T(l.who.t||W.who),o:l.who.o.map(x=>T(x[0])),ok:i=>i===l.who.r,past:s.who?l.who.r:-1,say:i=>i===l.who.r?`<b>${E(T(l.who.o[i][1]))}</b>`:E(T(l.who.o[i][1])),done(){s.who=1;save(d);reveal(evid())}});if(s.who)evid()}

function report(d,s){const all=d.layers.flatMap(l=>l.finds),b=ga?"stair":"junior-cycle-history";
const lk=(id,t)=>`<a class="btn" href="../${b}/#${id}">${E(t)}</a>`;
paint(`<a class="back" href="#">${L("all")}</a><article class="fin"><h1>${L("reph")}</h1><p class="where">${E(T(d.title))}. ${E(T(d.where))}</p><p>${L("whole",{n:all.length-s.chip.length,m:all.length})}</p>
<ol class="rep">${d.layers.map(l=>`<li style="${dark(l)}"><h3>${E(T(l.q.label))}</h3><p>${E(T(l.who.o[l.who.r][0]))}</p><div class="tray">${l.finds.map(f=>img(f.art,"",T(f.n))).join("")}</div></li>`).join("")}</ol>
<div class="row"><button type="button" class="go" id="pr">${L("print")}</button><button type="button" id="ag">${L("again")}</button><a class="btn" href="#">${L("all")}</a></div>
<h2>${L("think")}</h2><ul>${T(W.asks).map(x=>`<li>${x}</li>`).join("")}</ul>
<section class="law"><h2>${L("law")}</h2><p>${L("law1")}</p><p><a href="https://www.museum.ie/${ga?"ga":"en"}-IE/Collections-Research/Irish-Antiquities-Division-Collections/Found-an-artefact-Heres-what-to-do">${L("law2")}</a></p></section>
<div class="noprint"><h2 style="margin:34px 0 10px">${L("learn")}</h2><div class="row">${lk("seandalaiocht",L("arch"))}${d.jc.map(x=>lk(x[0],T(x[1]))).join("")}</div>
<h2 style="margin:34px 0 10px">${L("src")}</h2><ul>${d.src.map(x=>`<li><a href="${x[1]}" lang="en">${E(x[0])}</a></li>`).join("")}</ul></div></article>`);
app.querySelector("#pr").onclick=()=>print();app.querySelector("#ag").onclick=()=>again(d)}

function route(){const d=S.find(x=>x.id===location.hash.slice(1));
document.querySelectorAll("nav [data-l]").forEach(a=>a.href=(ga?"./":"?ga")+(d?"#"+d.id:""));
if(d){document.title=T(d.title)+" - "+L("h1");intro(d)}else{home();scrollTo(0,0)}}
if(ga){document.documentElement.lang="ga";const n=["Baile Yerra","Stair na Sraithe Sóisearaí","English"],h=["../","../stair/","./"];document.querySelectorAll("nav a").forEach((a,i)=>{a.textContent=n[i];a.href=h[i]});document.querySelector("nav [data-l]").lang="en"}
addEventListener("hashchange",route);route()})();

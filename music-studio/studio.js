/* The music studio page: the grid, the sheet music, playing, and saving. The rules about music are in tune.js. */
(()=>{"use strict";
const Y=YMUS,T=Y.T,{P,GA,LO,HI,KEYS}=T,M=()=>Y.METRE[S.m],$=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v));return 1}catch(e){return null}};
const NOW="yerra-studio-now",SAVED="yerra-studio-tunes";
let S,sel=-1,len=4,undo=[],redo=[],cur={t:0,p:33},hintOff=0;
const LENS=[[1,P("Semiquaver","Leathchamán")],[2,P("Quaver","Camán")],[3,P("Dotted quaver","Camán poncaithe")],[4,P("Crotchet","Croisín")],[6,P("Dotted crotchet","Croisín poncaithe")],[8,P("Minim","Minim")],[12,P("Dotted minim","Minim phoncaithe")],[16,P("Semibreve","Seimibhréibh")]];
/* one colour for each note of the scale, so doh is always gold; all take dark text */
const COL=["#ffc83d","#7fd8be","#8ec5ff","#ffab91","#c8a6ff","#b5e07a","#ff9ec4"],SOL=GA?["dó","ré","mí","fá","só","lá","tí"]:["doh","ray","me","fah","soh","lah","te"];
const CSN={off:P("Off","As"),long:P("Long chords","Cordaí fada"),beats:P("On every beat","Ar gach buille"),broken:P("Broken chords","Cordaí briste"),oompah:P("Oom-pah","Úm-pá"),strum:P("Strumming","Straidhmeáil")};
const BSN={off:P("Off","As"),root:P("Long root notes","Fréamhnótaí fada"),fifth:P("Root and fifth","Fréamh agus cúigiú"),walk:P("Walking","Ag siúl")},CIN={piano:T.INST.piano,guitar:T.INST.guitar,harp:T.INST.harp};
const DRN=[P("Bass drum","Olldruma"),P("Snare drum","Sreangdhruma"),P("Hi-hat","Hi-hat"),P("Bodhrán","Bodhrán")],DRK=["kick","snare","hat","bodhran"];
const opt=(l,v)=>l.map(([k,n])=>`<option value="${esc(k)}"${String(k)===String(v)?" selected":""}>${esc(n)}</option>`).join("");
const ico=p=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I={play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor"/>',undo:'<path d="M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12" transform="translate(0 -3)"/>',redo:'<path d="M15 7l5 5-5 5M20 12H10a6 6 0 0 0 0 12" transform="translate(0 -3)"/>',loop:'<path d="M17 3l3 3-3 3M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 0 1-3 3H4"/>'};

/* ---------- the page ---------- */
$("#studio").innerHTML=`<header><h1>${P("Music studio","Stiúideo ceoil")}</h1><p>${P("Tap notes onto the grid to write a tune. Add chords, a bass and drums, and watch it turn into sheet music.","Tapáil nótaí ar an ngreille chun fonn a scríobh. Cuir cordaí, dord agus drumaí leis, agus féach air ag iompú ina cheol scríofa.")}</p></header>
<section class="card start"><label for="st">${P("Start with","Tosaigh le")}</label><select id="st">${T.START.map(s=>`<option value="${s[0]}">${esc(s[1])}</option>`).join("")}</select><button id="stgo">${P("Open it","Oscail é")}</button><p id="sth"></p></section>
<div class="bar" role="group" aria-label="${P("Play controls","Rialtáin seinnte")}"><button id="play" class="gold"></button><button id="loop" class="ic" aria-pressed="false" aria-label="${P("Repeat","Athsheinn")}" title="${P("Repeat","Athsheinn")}">${ico(I.loop)}</button><label class="tempo"><span>${P("Speed","Luas")} <output id="qo"></output></span><input id="q" type="range" min="40" max="200" step="2" aria-label="${P("Beats a minute","Buillí sa nóiméad")}"></label><button id="undo" class="ic" aria-label="${P("Undo","Cealaigh")}" title="${P("Undo","Cealaigh")}">${ico(I.undo)}</button><button id="redo" class="ic" aria-label="${P("Redo","Athdhéan")}" title="${P("Redo","Athdhéan")}">${ico(I.redo)}</button></div>
<p id="snd" class="soft" role="status"></p>
<section class="card"><div class="set"><label>${P("Instrument","Uirlis")}<select id="inst">${opt(Object.entries(T.INST))}</select></label><label>${P("Key","Gléas")}<select id="key"><optgroup label="${P("Major","Mór")}">${opt(Object.keys(KEYS).filter(k=>!T.minor(k)).map(k=>[k,T.keyName(k)]))}</optgroup><optgroup label="${P("Minor","Mion")}">${opt(Object.keys(KEYS).filter(T.minor).map(k=>[k,T.keyName(k)]))}</optgroup></select></label><label>${P("Time","Amchomhartha")}<select id="m">${opt(["4/4","3/4","2/4","6/8"].map(x=>[x,x]))}</select></label><label>${P("Bars","Barraí")}<select id="b">${opt([4,8,12,16].map(x=>[x,x]))}</select></label></div>
<h2 id="ttl"></h2><div id="sheet"></div></section>
<section class="card"><h2>${P("The tune","An fonn")}</h2><p class="soft" id="hint">${P("Pick a note length, then tap the grid. Tap a note once to change it, and again to remove it.","Roghnaigh fad nóta, ansin tapáil an ghreille. Tapáil nóta uair amháin chun é a athrú, agus arís chun é a bhaint.")}</p>
<div id="lens" class="row" role="group" aria-label="${P("Note length","Fad an nóta")}"></div>
<div id="ed" class="row" role="group" aria-label="${P("Change this note","Athraigh an nóta seo")}" hidden><b id="edn"></b><button data-e="up">${P("Higher","Níos airde")}</button><button data-e="dn">${P("Lower","Níos ísle")}</button><button data-e="sh">${P("Longer","Níos faide")}</button><button data-e="st">${P("Shorter","Níos giorra")}</button><button data-e="s">${P("Raise","Ardaigh")} ♯</button><button data-e="f">${P("Flatten","Ísligh")} ♭</button><button data-e="x">${P("Remove","Bain")}</button><button data-e="ok">${P("Done","Déanta")}</button></div>
<div class="gridbox"><div id="names" aria-hidden="true"></div><div id="scr"><div id="inn"><svg id="grid" tabindex="0" role="application"></svg><div id="chs"></div></div></div></div><p id="live" class="vh" role="status"></p>
<div class="row"><label class="ck"><input type="checkbox" id="fine">${P("Show semiquavers","Taispeáin leathchamáin")}</label><button id="clr">${P("Clear the tune","Glan an fonn")}</button></div>
<div class="row chrow"><button id="sug" class="go">${P("Find chords for my tune","Aimsigh cordaí do m'fhonn")}</button><label class="in">${P("or use a pattern","nó úsáid patrún")}<select id="lp"></select></label></div><p id="chm" class="soft" role="status"></p></section>
<div class="two"><section class="card"><h2>${P("The band","An banna")}</h2><div class="band"><label>${P("Chords","Cordaí")}<select id="cs">${opt(Object.entries(CSN))}</select></label><label>${P("Played on","Seinnte ar")}<select id="ci">${opt(Object.entries(CIN))}</select></label><label>${P("Bass","Dord")}<select id="bs">${opt(Object.entries(BSN))}</select></label></div>
<h3>${P("Drums","Drumaí")}</h3><p class="soft">${P("Tap the boxes to build one bar. It repeats all the way through.","Tapáil na boscaí chun barra amháin a dhéanamh. Athsheinntear é an bealach ar fad tríd.")}</p><div class="row" id="dp">${T.DNAME.map((n,i)=>`<button data-d="${i}">${n}</button>`).join("")}<button data-d="-1">${P("Off","As")}</button></div><div id="dr"></div>
<h3>${P("Volume","Airde fuaime")}</h3><div class="band" id="vol">${[["t",P("Tune","Fonn")],["c",P("Chords","Cordaí")],["b",P("Bass","Dord")],["d",P("Drums","Drumaí")]].map(([k,n])=>`<label>${n}<input type="range" min="0" max="3" step="1" data-v="${k}"></label>`).join("")}</div></section>
<div class="col"><section class="card"><h2>${P("Reuse an idea","Athúsáid smaoineamh")}</h2><p class="soft">${P("Good tunes bring ideas back. Copy some bars, or change them as you do.","Tugann foinn mhaithe smaointe ar ais. Cóipeáil roinnt barraí, nó athraigh iad agus tú á dhéanamh.")}</p><div class="band"><label>${P("Take","Tóg")}<select id="rf"></select></label><label>${P("Put it at","Cuir ag")}<select id="rt"></select></label><label>${P("Change it","Athraigh é")}<select id="rh">${opt([["same",P("Same again","Mar an gcéanna")],["up",P("A step higher","Céim níos airde")],["down",P("A step lower","Céim níos ísle")],["flip",P("Upside down","Bunoscionn")],["back",P("Backwards","Droim ar ais")]])}</select></label></div><div class="row"><button id="rg" class="go">${P("Copy it","Cóipeáil é")}</button></div><p id="rm" class="soft" role="status"></p></section>
<section class="card"><h2>${P("Check my tune","Seiceáil m'fhonn")}</h2><p class="soft">${P("Tips based on your course notes. They're advice, not marks, and good composers break rules on purpose.","Leideanna bunaithe ar do nótaí cúrsa. Comhairle iad, ní marcanna, agus briseann cumadóirí maithe rialacha d'aon ghnó.")}</p><button id="ck" class="go">${P("Check it","Seiceáil é")}</button><ul id="ckl" aria-live="polite"></ul></section>
<section class="card"><h2>${P("Save and share","Sábháil agus roinn")}</h2><label>${P("Name of your tune","Ainm d'fhoinn")}<input id="nm" maxlength="60" autocomplete="off"></label><div class="row"><button id="sv" class="go">${P("Save on this device","Sábháil ar an ngléas seo")}</button><button id="lk">${P("Copy a link","Cóipeáil nasc")}</button><button id="wv">${P("Download the sound","Íoslódáil an fhuaim")}</button><button id="mid">${P("Download MIDI","Íoslódáil MIDI")}</button><button id="pr">${P("Print the sheet music","Priontáil an ceol")}</button></div><p id="svm" class="soft" role="status"></p><ul id="mine"></ul></section></div></div>
<p class="soft credit">${P("Real instrument recordings from tonejs-instruments by N. Brosowsky (CC BY 3.0), shortened: VSCO 2 Community Edition, Karoryfer, University of Iowa and flcellogrl on Freesound. The drums are made by the computer.","Fíorthaifeadtaí uirlisí ó tonejs-instruments le N. Brosowsky (CC BY 3.0), giorraithe: VSCO 2 Community Edition, Karoryfer, University of Iowa agus flcellogrl ar Freesound. Déanann an ríomhaire na drumaí.")}</p>`;

/* ---------- changes, undo ---------- */
const snap=()=>JSON.stringify(S);
let last="";
const save=()=>ls(NOW,S);
const changed=(quiet)=>{const s=snap();if(s===last)return;if(!quiet){undo.push(last);if(undo.length>80)undo.shift();redo=[]}last=s;save();EV=null;draw()};
const setTune=(o,keep)=>{if(last&&!keep){undo.push(last);redo=[]}S=T.clean(o);last=snap();sel=-1;cur={t:0,p:33};EV=null;save();form();draw();$("#scr").scrollLeft=0;Y.load(need())};
const need=()=>[S.inst,S.cs!=="off"&&S.ci,S.bs!=="off"&&"bass"].filter(Boolean);
const step=(a,b)=>{if(!a.length)return;b.push(last);S=T.clean(JSON.parse(a.pop()));last=snap();sel=-1;EV=null;save();form();draw()};
$("#undo").onclick=()=>step(undo,redo);$("#redo").onclick=()=>step(redo,undo);

/* ---------- the settings show what the tune says ---------- */
const form=()=>{["inst","key","m","b","cs","ci","bs"].forEach(k=>$("#"+k).value=S[k]);$("#q").value=S.q;$("#fine").checked=!!S.fine;$("#nm").value=S.name;$$("[data-v]").forEach(x=>x.value=S.v[x.dataset.v]);$("#lp").innerHTML=`<option value="">${P("Choose","Roghnaigh")}</option>`+T.LOOPS(S.key).map(([c,n],i)=>`<option value="${i}">${c.length>20?n:c+(n?" ("+n+")":"")}</option>`).join("");
 const o=[];for(const L of[1,2,4])for(let b=0;b+L<=S.b;b+=L)o.push([b+"-"+L,L===1?P("Bar ","Barra ")+(b+1):P(`Bars ${b+1} to ${b+L}`,`Barraí ${b+1} go ${b+L}`)]);const f=$("#rf").value||"0-2",t=$("#rt").value||"4";$("#rf").innerHTML=opt(o,o.some(x=>x[0]===f)?f:"0-2");$("#rt").innerHTML=opt(Array.from({length:S.b},(_,i)=>[i,P("Bar ","Barra ")+(i+1)]),+t<S.b?t:2);if(len>M().bar)len=M().bar};
$("#q").oninput=e=>{retime(()=>{S.q=+e.target.value});$("#qo").textContent=qtext()};$("#q").onchange=()=>changed();
const qtext=()=>S.q+(innerWidth<560?"":P(" beats a minute"," buille sa nóiméad"));
["inst","cs","ci","bs"].forEach(k=>$("#"+k).onchange=e=>{S[k]=e.target.value;Y.load(need());changed();if(k==="inst"&&!PL){Y.wake();Y.load([S.inst]).then(()=>ping([67,2]))}});
$("#key").onchange=e=>{T.toKey(S,e.target.value);sel=-1;changed();form()};$("#m").onchange=e=>{const c=PL;halt();T.toMetre(S,e.target.value);sel=-1;changed();form();if(c)go()};$("#b").onchange=e=>{T.toBars(S,+e.target.value);sel=-1;changed();form()};
$("#fine").onchange=e=>{if(!e.target.checked&&S.n.some(n=>n[0]%2||n[1]%2)){e.target.checked=true;say($("#live"),P("This tune has semiquavers in it.","Tá leathchamáin san fhonn seo."));$("#hint").textContent=P("This tune has semiquavers in it, so they stay showing.","Tá leathchamáin san fhonn seo, mar sin fanann siad ar taispeáint.");return}S.fine=e.target.checked?1:0;if(!S.fine&&(len===1||len===3))len=2;changed()};
const sth=()=>{$("#sth").textContent=T.START.find(s=>s[0]===$("#st").value)[2]};$("#st").onchange=sth;$("#stgo").onclick=()=>{halt();const s=T.START.find(x=>x[0]===$("#st").value);setTune({inst:"piano",...s[3](),name:s[0]==="ode"?P("Ode to Joy","Óid an Áthais"):""})};
const say=(e,t)=>{e.textContent="";setTimeout(()=>e.textContent=t,30)};

/* ---------- the sheet music ---------- */
const label=()=>{const B=M().bar;let s=P("Sheet music: ","Ceol scríofa: ")+T.keyName(S.key)+", "+S.m+". ";for(let b=0;b<S.b;b++){const l=S.n.filter(n=>n[0]>=b*B&&n[0]<b*B+B);s+=P("Bar ","Barra ")+(b+1)+": "+(l.length?l.map(n=>nn(n)+" "+(LENS.find(x=>x[0]===n[1])||["",n[1]/4+P(" beats"," buille")])[1].toLowerCase()).join(", "):P("empty","folamh"))+". "}return esc(s)};
const nn=n=>Y.noteName(n[2],T.alt(S.key,n));
const sheet=(w,sc)=>Y.staff({metre:S.m,sig:KEYS[S.key],bars:S.b,width:w,scale:sc,label:label(),notes:S.n.map(n=>({t:n[0],d:n[1],p:n[2],x:T.alt(S.key,n)})),chords:S.c.some(Boolean)?S.c.map((c,i)=>c&&{t:i*T.slotLen(S),name:T.chord(S.key,c).name}).filter(Boolean):null});

/* ---------- the grid ---------- */
const RH=30,TOP=24;let CW=17;
const draw=()=>{const B=M(),bar=B.bar,N=T.total(S),W=N*(CW=S.fine?26:bar===16||innerWidth<700?17:19),H=TOP+(HI-LO+1)*RH,q=T.slots(S.m);
 $("#qo").textContent=qtext();$("#undo").disabled=!undo.length;$("#redo").disabled=!redo.length;$("#ttl").textContent=S.name||P("Your sheet music","Do cheol scríofa");
 const w=$("#sheet").clientWidth||320;$("#sheet").innerHTML=sheet(w,w<560?.86:1.1);
 $("#names").innerHTML=Array.from({length:HI-LO+1},(_,i)=>{const p=HI-i,d=T.deg(S.key,p);return`<span style="--k:${COL[d]}" class="${d?"":"h"}"><b>${Y.noteName(p,T.base(S.key,p))}</b><i>${SOL[T.minor(S.key)?(d+5)%7:d]}</i></span>`}).join("");
 let s="";for(let p=HI;p>=LO;p--){const y=TOP+(HI-p)*RH,d=T.deg(S.key,p);s+=`<rect x="0" y="${y}" width="${W}" height="${RH}" class="${d?(p%2?"ra":"rb"):"rh"}"/>`}
 const st=S.fine?1:2;for(let t=0;t<=N;t+=st)s+=`<path d="M${t*CW} ${t%bar?TOP:0}V${H}" class="${t%bar===0?"lb":t%B.beat===0?"lt":"lq"}"/>`;
 for(let b=0;b<S.b;b++)s+=`<text x="${b*bar*CW+7}" y="17" class="bn">${P("Bar","Barra")} ${b+1}</text>`;
 S.n.forEach((n,i)=>{const x=n[0]*CW+1.5,y=TOP+(HI-n[2])*RH+2,w=n[1]*CW-3;s+=`<g data-n="${i}" class="nt${i===sel?" on":""}"><rect x="${x}" y="${y}" width="${w}" height="${RH-4}" rx="7" fill="${COL[T.deg(S.key,n[2])]}"/><text x="${x+w/2}" y="${y+18.5}"${w<26?' font-size="12"':""}>${nn(n)}</text></g>`});
 s+=`<rect id="cu" x="${cur.t*CW}" y="${TOP+(HI-cur.p)*RH}" width="${st*CW}" height="${RH}" rx="6"/><path id="ph" d="M0 0V${H}" style="transform:translateX(-9px)"/>`;
 const g=$("#grid");g.setAttribute("width",W);g.setAttribute("height",H);g.setAttribute("viewBox",`0 0 ${W} ${H}`);g.innerHTML=s;g.setAttribute("aria-label",P("Tune grid. Arrow keys move, Enter adds or picks a note, Delete removes it.","Greille an fhoinn. Bogann na saigheada, cuireann Enter nóta leis nó roghnaíonn sé é, baineann Delete é."));$("#inn").style.width=W+"px";
 const snd=T.sounding(S),names=Object.keys(T.chordsIn(S.key)),cw=T.slotLen(S)*CW;
 $("#chs").innerHTML=S.c.map((c,i)=>{const b=(i/q|0)+1,r=c||snd[i];return`<select data-c="${i}" style="width:${cw-4}px${c?`;background:${COL[{I:0,i:0,ii:1,II7:1,iii:2,III:2,IV:3,iv:3,V:4,V7:4,vi:5,VI:5,VII:6}[c]]};color:#1c1424`:""}" aria-label="${P("Chord, bar ","Corda, barra ")+b+(q>1?P(i%2?", second half":", first half",i%2?", an dara leath":", an chéad leath"):"")}"><option value="">${r&&!c?"("+T.chord(S.key,r).name+")":P("Chord","Corda")}</option>${names.map(n=>`<option value="${n}"${n===c?" selected":""}>${T.chord(S.key,n).name} · ${n==="II7"?"V7/V":n}</option>`).join("")}</select>`}).join("");
 $$("#lens button").length&&0;$("#lens").innerHTML=LENS.filter(l=>(S.fine||l[0]!==1&&l[0]!==3)&&l[0]<=bar&&!(bar===12&&B.beat===6&&(l[0]===8||l[0]===16))).map(l=>`<button data-l="${l[0]}" aria-pressed="${l[0]===len}" aria-label="${l[1]}" title="${l[1]}">${Y.noteIcon(l[0])}</button>`).join("")+`<span class="ln">${LENS.find(l=>l[0]===len)[1]}</span>`;
 const n=S.n[sel];$("#ed").hidden=!n;$("#lens").hidden=!!n;if(n){$("#edn").textContent=nn(n);$('[data-e="s"]').disabled=(n[3]||0)>0||T.alt(S.key,n)>=1;$('[data-e="f"]').disabled=(n[3]||0)<0||T.alt(S.key,n)<=-1}
 drumDraw()};
const drumDraw=()=>{const n=T.drums(S.m),bt=M().beat/2;$("#dr").innerHTML=DRN.map((x,r)=>`<div class="dl"><span>${x}</span>${S.dr[r].map((v,j)=>`<button data-r="${r}" data-j="${j}" aria-pressed="${!!v}" class="${(j/bt|0)%2?"a":""}" aria-label="${x}, ${P("quaver","camán")} ${j+1}"></button>`).join("")}</div>`).join("");$("#dr").style.setProperty("--n",n);
 $$("[data-d]").forEach(b=>{const p=T.DRUMS[S.m][b.dataset.d];b.setAttribute("aria-pressed",p?JSON.stringify(p)===JSON.stringify(S.dr):!S.dr.some(r=>r.includes(1)))})};
$("#lens").onclick=e=>{const b=e.target.closest("[data-l]");if(b){len=+b.dataset.l;draw();$(`[data-l="${len}"]`).focus({preventScroll:true})}};
const ping=(n)=>{const c=Y.wake();if(!c||PL)return;Y.strike(Y.bus(),S.inst,n.length>2?T.pitch(S.key,n):n[0],c.currentTime+.02,.5,.9)};
const ready=f=>{Y.wake();Y.load([S.inst]).then(f)};
const add=(t,p)=>{sel=-1;const n=[t,len,p,0];T.put(S,n);cur={t,p};changed();ready(()=>ping(n));return S.n.indexOf(n)};
const del=i=>{S.n.splice(i,1);sel=-1;changed()};
const pickN=i=>{sel=i;const n=S.n[i];cur={t:n[0],p:n[2]};draw();ready(()=>ping(n))};
const at=e=>{const r=$("#grid").getBoundingClientRect(),st=S.fine?1:2;return{t:Math.max(0,Math.min(T.total(S)-st,Math.floor((e.clientX-r.left)/CW/st)*st)),x:(e.clientX-r.left)/CW,p:Math.max(LO,Math.min(HI,HI-Math.floor((e.clientY-r.top-TOP)/RH)))}};
const hit=a=>S.n.findIndex(n=>n[2]===a.p&&a.x>=n[0]&&a.x<n[0]+n[1]);
/* fingers scroll the grid, so on touch screens only a tap counts; a mouse can also drag a note longer or move it */
let dn=null;const G=$("#grid");
G.addEventListener("pointerdown",e=>{if(e.button)return;const a=at(e),i=hit(a);dn={a,i,x:e.clientX,y:e.clientY,mouse:e.pointerType==="mouse"};if(!dn.mouse)return;e.preventDefault();G.focus({preventScroll:true});G.setPointerCapture(e.pointerId);if(i<0){const k=add(a.t,a.p);dn.n=S.n[k]}else dn.o=[...S.n[i]]});
G.addEventListener("pointermove",e=>{if(!dn||!dn.mouse)return;const a=at(e),st=S.fine?1:2;if(dn.n){if(Math.abs(e.clientX-dn.x)<8&&!dn.mv)return;dn.mv=1;const d=Math.max(st,Math.min(M().bar,a.t-dn.n[0]+st));if(d!==dn.n[1]){const n=dn.n;S.n=T.clean(JSON.parse(last)).n.filter(x=>x[0]!==n[0]);n[1]=d;T.put(S,n);draw()}}
 else if(dn.o){if(!dn.mv&&Math.hypot(e.clientX-dn.x,e.clientY-dn.y)<8)return;dn.mv=1;const o=dn.o,t=Math.max(0,Math.min(T.total(S)-st,o[0]+a.t-dn.a.t)),p=Math.max(LO,Math.min(HI,o[2]+a.p-dn.a.p));const b=JSON.parse(last);S.n=b.n.filter((_,i)=>i!==dn.i);const n=[t,o[1],p,p===o[2]?o[3]:0];T.put(S,n);sel=-1;if(p!==dn.lp){dn.lp=p;ping(n)}draw()}});
const up=e=>{if(!dn)return;const d=dn;dn=null;if(d.mouse){if(d.mv)changed();else if(d.o)d.i===sel?del(d.i):pickN(d.i);return}
 if(e.type==="pointercancel"||Math.hypot(e.clientX-d.x,e.clientY-d.y)>10)return;d.i<0?add(d.a.t,d.a.p):d.i===sel?del(d.i):pickN(d.i)};
G.addEventListener("pointerup",up);G.addEventListener("pointercancel",up);
G.addEventListener("keydown",e=>{const st=S.fine?1:2,k=e.key,mv={ArrowLeft:[-st,0],ArrowRight:[st,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[k];
 if((e.ctrlKey||e.metaKey)&&/^[zy]$/i.test(k)){e.preventDefault();e.stopPropagation();(/y/i.test(k)||e.shiftKey?$("#redo"):$("#undo")).click();return}
 if(mv){e.preventDefault();cur.t=Math.max(0,Math.min(T.total(S)-st,cur.t+mv[0]));cur.p=Math.max(LO,Math.min(HI,cur.p+mv[1]));sel=-1;draw();G.classList.add("kb");const x=cur.t*CW,b=$("#scr");if(x<b.scrollLeft||x>b.scrollLeft+b.clientWidth-60)b.scrollLeft=x-b.clientWidth/2;const i=S.n.findIndex(n=>n[2]===cur.p&&n[0]<=cur.t&&n[0]+n[1]>cur.t);say($("#live"),`${Y.noteName(cur.p,T.base(S.key,cur.p))}, ${P("bar","barra")} ${(cur.t/M().bar|0)+1}, ${P("beat","buille")} ${+(cur.t%M().bar/M().beat+1).toFixed(2)}${i>=0?", "+P("note here","nóta anseo"):""}`)}
 else if(k==="Enter"||k===" "||k==="Delete"||k==="Backspace"){e.preventDefault();const i=S.n.findIndex(n=>n[2]===cur.p&&n[0]<=cur.t&&n[0]+n[1]>cur.t);if(k[0]==="D"||k[0]==="B")i>=0&&del(i);else i>=0?pickN(i):add(cur.t,cur.p);say($("#live"),P("Notes: ","Nótaí: ")+S.n.length)}});
$("#ed").onclick=e=>{const b=e.target.closest("[data-e]"),n=S.n[sel];if(!b||!n)return;const k=b.dataset.e,sizes=S.fine?[1,2,3,4,6,8,12,16]:[2,4,6,8,12,16];
 if(k==="ok"){sel=-1;draw();G.focus({preventScroll:true});return}if(k==="x"){del(sel);G.focus({preventScroll:true});return}
 if(k==="up"||k==="dn"){n[2]=Math.max(LO,Math.min(HI,n[2]+(k==="up"?1:-1)));n[3]=0}if(k==="s")n[3]=(n[3]||0)+1;if(k==="f")n[3]=(n[3]||0)-1;
 if(k==="sh"){const d=sizes.find(z=>z>n[1]&&z<=M().bar);if(d){S.n.splice(sel,1);n[1]=d;T.put(S,n)}}if(k==="st"){const d=[...sizes].reverse().find(z=>z<n[1]);if(d)n[1]=d}
 sel=S.n.indexOf(n);cur={t:n[0],p:n[2]};changed();ready(()=>ping(n))};
$("#clr").onclick=()=>{S.n=[];S.c=S.c.map(()=>"");sel=-1;changed();say($("#live"),P("Cleared. Undo brings it back.","Glanta. Tugann Cealaigh ar ais é."));$("#chm").textContent=P("Cleared. The Undo button brings it back.","Glanta. Tugann an cnaipe Cealaigh ar ais é.")};

/* ---------- chords, drums, reuse, check ---------- */
$("#chs").onchange=e=>{const c=e.target.closest("[data-c]");if(!c)return;const i=+c.dataset.c;S.c[i]=c.value;changed();const n=$(`[data-c="${i}"]`);if(n)n.focus({preventScroll:true});if(c.value&&!PL){Y.wake();Y.load([S.ci]).then(()=>{if(PL)return;const T0=Y.ctx.currentTime+.02,b=Y.bus();voice(T.chord(S.key,S.c[i]),null).forEach(m=>Y.strike(b,S.ci,m,T0,1.2,.5))})}};
$("#sug").onclick=()=>{if(S.n.length<3){say($("#chm"),P("Write a few notes first.","Scríobh cúpla nóta ar dtús."));return}T.suggest(S);if(S.cs==="off")S.cs="beats";changed();form();Y.load(need());say($("#chm"),P("These chords fit your main notes. Change any that you don't like.","Oireann na cordaí seo do do phríomhnótaí. Athraigh aon chinn nach maith leat."))};
$("#lp").onchange=e=>{const l=T.LOOPS(S.key)[e.target.value];if(!l)return;const r=l[0].split(" "),q=T.slots(S.m);S.c=S.c.map((_,i)=>i%q?"":r[(i/q|0)%r.length]);if(S.cs==="off")S.cs="beats";changed();form();Y.load(need())};
$("#dp").onclick=e=>{const b=e.target.closest("[data-d]");if(!b)return;const p=T.DRUMS[S.m][b.dataset.d];S.dr=p?p.map(r=>r.slice()):S.dr.map(r=>r.map(()=>0));changed()};
$("#dr").onclick=e=>{const b=e.target.closest("[data-j]");if(!b)return;const r=+b.dataset.r,j=+b.dataset.j;S.dr[r][j]^=1;changed();$(`[data-r="${r}"][data-j="${j}"]`).focus({preventScroll:true});if(S.dr[r][j]&&!PL){const c=Y.wake();c&&Y.drum(Y.bus(),DRK[r],c.currentTime+.02,.9)}};
$$("[data-v]").forEach(x=>{x.oninput=()=>{S.v[x.dataset.v]=+x.value;EV=null};x.onchange=()=>changed()});
$("#rg").onclick=()=>{const[f,l]=$("#rf").value.split("-").map(Number),to=+$("#rt").value,h=$("#rh").value,r=T.reuse(S,f,l,to,h,h==="same"&&S.c.some(Boolean));sel=-1;if(r===1)changed();say($("#rm"),r===1?P("Done. It starts at bar ","Déanta. Tosaíonn sé ag barra ")+(to+1)+".":r?P("That would go off the grid. Try another change.","Rachadh sé sin den ghreille. Bain triail as athrú eile."):P("Those bars are empty.","Tá na barraí sin folamh."))};
$("#ck").onclick=()=>{$("#ckl").innerHTML=T.check(S).map(([k,t])=>`<li class="${["no","ok","in"][k]}"><b aria-hidden="true">${["!","✓","i"][k]}</b><span>${k<2?`<span class="vh">${k?P("Good: ","Go maith: "):P("Look at: ","Féach ar: ")}</span>`:""}${esc(t)}</span></li>`).join("")};

/* ---------- playing ---------- */
/* the notes of a chord, close to the ones before so that the parts move smoothly */
const voice=(c,prev)=>{const mid=prev?prev.reduce((a,b)=>a+b)/prev.length:62;let best=null;for(let inv=0;inv<c.l.length;inv++)for(const o of[-12,0]){const v=c.l.map((z,i)=>z.m%12+60+(i<inv?12:0)+o).map((m,i,a)=>{while(i&&m<a[0]&&i>=inv)m+=12;return m}).sort((a,b)=>a-b);if(v[0]<52||v[v.length-1]>74)continue;const d=Math.abs(v.reduce((a,b)=>a+b)/v.length-mid);if(!best||d<best.d)best={d,v}}return best?best.v:c.l.map(z=>z.m)};
/* every sound in the tune: [start, length, instrument or drum, pitch, loudness] in semiquavers */
let EV=null;
const events=()=>{if(EV)return EV;const B=M(),bar=B.bar,E=[],q=T.slotLen(S),V=S.v,w=T.sounding(S);
 const strong=t=>t%bar===0?1:t%B.beat===0?.88:.76;
 if(V.t)S.n.forEach((n,i)=>E.push([n[0],n[1]*.96,S.inst,T.pitch(S.key,n),[0,.4,.72,1][V.t]*strong(n[0]),i]));
 let pv=null;const cv=[0,.14,.25,.42][V.c]*(S.ci==="piano"?1:1.25),bv=[0,.3,.5,.75][V.b];
 for(let i=0;i<w.length;i++){if(!w[i])continue;let L=q;const s=i*q;const c=T.chord(S.key,w[i]);pv=voice(c,pv);const all=(t,d,v=1,spread=0)=>{const l=spread<0?[...pv].reverse():pv;l.forEach((m,k)=>E.push([s+t+Math.abs(spread)*k,d,S.ci,m,cv*v]))};
  const held=i&&w[i-1]===w[i]&&s%bar!==0;
  if(V.c)switch(S.cs){case"long":if(!held){while(i+L/q<w.length&&(s+L)%bar!==0&&w[i+L/q]===w[i])L+=q;all(0,L*.98)}break;
   case"beats":for(let t=0;t<q;t+=B.beat)all(t,B.beat*.9,(s+t)%bar?.85:1);break;
   case"broken":{const p=B.beat===6?[0,1,2]:[0,2,1,2];for(let t=0,k=0;t<q;t+=2,k++)E.push([s+t,3,S.ci,pv[p[k%p.length]]??pv[0],cv*1.5])}break;
   case"oompah":if(B.beat===6)for(let t=4;t<q;t+=6)all(t,1.8);else if(bar===12)[4,8].forEach(t=>all(t,2.6));else for(let t=bar===8?2:4;t<q;t+=bar===8?4:8)all(t,bar===8?1.7:3);break;
   case"strum":(bar===16?((s/q)%2?[2,4,6]:[0,4,6]):B.beat===6?[0,4]:bar===12?[0,4,6,8,10]:[0,2,3]).forEach((t,k)=>t<q&&all(t,2.6,k?.75:1,k%2?-.09:.09))}
  if(V.b&&S.bs!=="off"){let r=c.l[0].m%12+36;if(r<40)r+=12;const n=(t,d,m,v=1)=>E.push([s+t,d,"bass",m,bv*v]),f=r+(c.l[2].m-c.l[0].m)-(r>45?12:0),th=r+(c.l[1].m-c.l[0].m);
   if(S.bs==="root"){if(!held||s%bar===0){let L2=q;if((s+q)%bar!==0&&w[i+1]===w[i])L2=2*q;n(0,L2*.95,r)}}
   else if(S.bs==="fifth"){if(B.beat===6)n(0,5,(s/q)%2&&held?f:r);else if(bar===16){n(0,3.6,held?f:r);if(!held&&w[i+1]!==w[i])n(4,3.6,f,.8)}else if(bar===12)n(0,4,s/bar%2&&w[i-1]===w[i]?f:r);else{n(0,3.4,r);n(4,3.4,f,.85)}}
   else{const seq=[r,th,f>r?f:f+12,th];for(let t=0,k=held?2:0;t<q;t+=B.beat,k++)n(t,B.beat*.9,seq[k%4])}}}
 if(V.d)S.dr.forEach((r,k)=>r.forEach((v,j)=>{if(v)for(let b=0;b<S.b;b++)E.push([b*bar+j*2,0,DRK[k],-1,[0,.45,.75,1][V.d]*((j*2)%B.beat?.72:1)])}));
 return EV=E.sort((a,b)=>a[0]-b[0])};
const tick=()=>60/S.q/M().beat;
const hitE=(bus,e,t,k)=>e[3]<0?Y.drum(bus,e[2],t,e[4]):Y.strike(bus,e[2],e[3],t,e[1]*k,e[4]);
/* PL: t0 is the clock time of semiquaver 0, upto is how far the sounds have been set */
let PL=null,loop=0;
const pb=()=>{$("#play").innerHTML=ico(PL?I.stop:I.play)+`<span>${PL?P("Stop","Stad"):P("Play","Seinn")}</span>`;$("#play").classList.toggle("on",!!PL)};pb();
const retime=f=>{if(!PL||!PL.go){f();return}const c=Y.ctx,k=tick(),x=(c.currentTime-PL.t0)/k;f();PL.t0=c.currentTime-x*tick()};
const pump=()=>{if(!PL||!PL.go)return;const c=Y.ctx,k=tick(),N=T.total(S),to=(c.currentTime+(document.hidden?1.6:.22)-PL.t0)/k;let g=0;while(PL.upto<to&&g++<9){const end=Math.min(N,to);events().forEach(e=>{if(e[0]>=PL.upto&&e[0]<end)hitE(PL.bus,e,Math.max(c.currentTime,PL.t0+e[0]*k),k)});PL.upto=end;if(end>=N){if(!loop){PL.end=PL.t0+N*k;break}PL.t0+=N*k;PL.upto=0;PL.wrap=1;return pump()}}
 if(PL.end&&c.currentTime>PL.end+.25)halt()};
const go=()=>{const c=Y.wake();if(!c)return;const me=PL={go:0};pb();$("#snd").textContent=P("Loading the instruments…","Uirlisí á lódáil…");sel=-1;draw();
 Y.load(need()).then(()=>{if(PL!==me)return;$("#snd").textContent="";me.bus=Y.bus();me.t0=c.currentTime+.12;me.upto=0;me.go=1;me.tm=setInterval(pump,60);pump();requestAnimationFrame(show);
  setTimeout(()=>{if(PL===me&&c.state!=="running")$("#snd").textContent=P("Your browser is holding the sound back. Press Stop, then Play again.","Tá do bhrabhsálaí ag cosc na fuaime. Brúigh Stad, ansin Seinn arís.")},900)})};
const halt=()=>{if(!PL)return;const p=PL;PL=null;clearInterval(p.tm);$("#snd").textContent="";if(p.bus){const t=Y.ctx.currentTime;p.bus.out.gain.setTargetAtTime(0,t,.03);setTimeout(()=>p.bus.out.disconnect(),400)}pb();const h=$("#ph");if(h)h.style.transform="translateX(-9px)";$$(".now").forEach(x=>x.classList.remove("now"))};
$("#play").onclick=()=>PL?halt():go();$("#loop").onclick=e=>{loop=loop?0:1;$("#loop").setAttribute("aria-pressed",!!loop);if(PL&&PL.end&&loop)PL.end=0};
let lit=-2;const show=()=>{if(!PL)return;requestAnimationFrame(show);const N=T.total(S);let x=(Y.ctx.currentTime-PL.t0)/tick();if(x<0)x=PL.wrap?x+N:0;x=Math.min(x,N);const h=$("#ph");if(h)h.style.transform=`translateX(${x*CW}px)`;
 const i=S.n.findIndex(n=>x>=n[0]&&x<n[0]+n[1]),k=i<0?-1:i;if(k!==lit||!$(".now")&&k>=0){lit=k;$$(".now").forEach(z=>z.classList.remove("now"));if(k>=0)$$(`#sheet [data-i="${k}"],#grid [data-n="${k}"]`).forEach(z=>z.classList.add("now"))}
 const b=$("#scr"),px=x*CW;if(!dn&&(px<b.scrollLeft||px>b.scrollLeft+b.clientWidth-40))b.scrollLeft=Math.max(0,px-30)};
addEventListener("keydown",e=>{if(e.key===" "&&!e.target.closest("button,select,input,textarea,a,#grid")){e.preventDefault();$("#play").click()}if((e.ctrlKey||e.metaKey)&&/^[zy]$/i.test(e.key)&&!e.target.closest("input:not([type=range]):not([type=checkbox])")){e.preventDefault();(/y/i.test(e.key)||e.shiftKey?$("#redo"):$("#undo")).click()}});

/* ---------- saving ---------- */
const file=(b,n)=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3e4)};
const fname=()=>(S.name||P("my-tune","m-fhonn")).normalize("NFD").replace(/[^\w -]/g,"").trim().replace(/\s+/g,"-").toLowerCase()||"tune";
$("#nm").onchange=e=>{S.name=e.target.value.trim();changed()};
const mine=()=>{const l=ls(SAVED);return Array.isArray(l)?l.filter(x=>x&&x.s&&typeof x.s==="object"):[]};
const list=()=>{$("#mine").innerHTML=mine().map((x,i)=>`<li><b>${esc(T.clean(x.s).name||P("Tune","Fonn"))}</b><button data-o="${i}">${P("Open","Oscail")}</button><button data-x="${i}">${P("Delete","Scrios")}</button></li>`).join("")};
$("#sv").onclick=()=>{const l=mine();S.name=$("#nm").value.trim()||P("My tune ","M'fhonn ")+(l.length+1);$("#nm").value=S.name;changed();const i=l.findIndex(x=>x.s.name===S.name),x={s:JSON.parse(snap())};i<0?l.unshift(x):l[i]=x;const ok=ls(SAVED,l);say($("#svm"),ok?(i<0?P("Saved on this device: ","Sábháilte ar an ngléas seo: "):P("Saved over the earlier version of: ","Sábháilte in áit an leagain roimhe de: "))+S.name:P("This browser won't let the page save. Copy a link instead.","Ní ligeann an brabhsálaí seo don leathanach sábháil. Cóipeáil nasc ina áit."));list()};
$("#mine").onclick=e=>{const b=e.target.closest("button");if(!b)return;const l=mine();if(b.dataset.o){halt();setTune(l[b.dataset.o].s);say($("#svm"),P("Opened: ","Oscailte: ")+S.name);return}if(!b.dataset.sure){b.dataset.sure=1;b.textContent=P("Delete it for good?","É a scriosadh go deo?");return}l.splice(b.dataset.x,1);ls(SAVED,l);list()};
const pack=()=>btoa(String.fromCharCode(...new TextEncoder().encode(snap()))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const unpack=s=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0))));
$("#lk").onclick=async()=>{const u=location.origin+location.pathname+(GA?"?ga":"")+"#t="+pack();try{await navigator.clipboard.writeText(u);say($("#svm"),P("Link copied. Anyone who opens it gets their own copy of this tune.","Nasc cóipeáilte. Gheobhaidh aon duine a osclaíonn é a chóip féin den fhonn seo."))}catch(e){$("#svm").innerHTML=`<label>${P("Copy this link","Cóipeáil an nasc seo")}<input readonly></label>`;const i=$("#svm input");i.value=u;i.focus();i.select()}};
$("#wv").onclick=async e=>{const b=e.currentTarget;if(!S.n.length&&!S.c.some(Boolean)&&!S.dr.some(r=>r.includes(1))){say($("#svm"),P("There is nothing to play yet.","Níl aon rud le seinm fós."));return}b.disabled=true;say($("#svm"),P("Making the sound file…","Comhad fuaime á dhéanamh…"));try{await Y.load(need());const k=tick(),buf=await Y.render(T.total(S)*k+1.2,B=>events().forEach(x=>hitE(B,x,.05+x[0]*k,k)));file(Y.wav(buf),fname()+".wav");say($("#svm"),P("The sound file is ready.","Tá an comhad fuaime réidh."))}catch(x){say($("#svm"),P("The sound file couldn't be made in this browser.","Níorbh fhéidir an comhad fuaime a dhéanamh sa bhrabhsálaí seo."))}b.disabled=false};
/* MIDI: one track each for the tune, chords, bass and drums, so it opens in MuseScore and other music programs */
const midiFile=()=>{const v=n=>{const o=[n&127];while(n>>=7)o.unshift(n&127|128);return o},be=(n,k)=>Array.from({length:k},(_,i)=>n>>8*(k-1-i)&255),str=s=>[...new TextEncoder().encode(s)],trk=b=>[...str("MTrk"),...be(b.length+4,4),...b,0,255,47,0];
 const PR={piano:0,violin:40,flute:73,clarinet:71,trumpet:56,sax:65,harp:46,guitar:25,xylophone:13,bass:32},DK={kick:36,snare:38,hat:42,bodhran:41},[a,c]=S.m.split("/").map(Number),us=Math.round(6e7/S.q/(M().beat/4)),K=KEYS[S.key];
 const out=[[0,255,88,4,a,Math.log2(c),24,8,0,255,89,2,K&255,T.minor(S.key)?1:0,0,255,81,3,...be(us,3)]],E=events();
 const part=(l,ch,pr,name)=>{if(!l.length)return;const nm=str(name),m=[];l.forEach(e=>{const s=Math.round(e[0]*120),d=Math.max(30,Math.round((e[1]||1)*120)),p=e[3]<0?DK[e[2]]:e[3];m.push([s,1,[144|ch,p,Math.max(1,Math.min(127,Math.round(55+e[4]*70)))]],[s+d,0,[128|ch,p,0]])});m.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);let t=0;const b=[0,255,3,nm.length,...nm,0,192|ch,pr];m.forEach(x=>{b.push(...v(x[0]-t),...x[2]);t=x[0]});out.push(b)};
 part(E.filter(e=>e.length===6),0,PR[S.inst],"Tune");part(E.filter(e=>e.length===5&&e[3]>=0&&e[2]!=="bass"),1,PR[S.ci],"Chords");part(E.filter(e=>e[2]==="bass"),2,32,"Bass");part(E.filter(e=>e[3]<0),9,0,"Drums");
 return new Blob([new Uint8Array([...str("MThd"),0,0,0,6,0,1,...be(out.length,2),...be(480,2),...out.flatMap(trk)])],{type:"audio/midi"})};
$("#mid").onclick=()=>{file(midiFile(),fname()+".mid");say($("#svm"),P("The MIDI file opens in MuseScore, GarageBand and other music programs.","Osclaítear an comhad MIDI in MuseScore, GarageBand agus bogearraí ceoil eile."))};
/* print just the sheet music, sized for the paper */
addEventListener("beforeprint",()=>{$("#sheet").innerHTML=sheet(680,1)});addEventListener("afterprint",draw);$("#pr").onclick=()=>{halt();$("#sheet").innerHTML=sheet(680,1);print()};
let rw=innerWidth;addEventListener("resize",()=>{if(innerWidth!==rw){rw=innerWidth;draw()}});
addEventListener("pagehide",halt);

/* ---------- opening ---------- */
const open=()=>{const h=location.hash.slice(1);if(h.startsWith("t=")){try{setTune(unpack(h.slice(2)));say($("#snd"),P("This tune came from a link. You have your own copy to change.","Tháinig an fonn seo ó nasc. Tá do chóip féin agat le hathrú."));history.replaceState(null,"",location.pathname+location.search);return 1}catch(e){say($("#snd"),P("That link is broken, so the tune couldn't be opened.","Tá an nasc sin briste, mar sin níorbh fhéidir an fonn a oscailt."));return 0}}
 const s=T.START.find(x=>x[0]===h);if(s){setTune({inst:"piano",...s[3](),name:h==="ode"?P("Ode to Joy","Óid an Áthais"):""});$("#st").value=h;sth();history.replaceState(null,"",location.pathname+location.search);if(undo.length&&undo[undo.length-1])say($("#snd"),P("Working on something else? Press Undo to get your last tune back.","Ag obair ar rud éigin eile? Brúigh Cealaigh chun an fonn deireanach a fháil ar ais."));return 1}return 0};
const old=ls(NOW);if(old)last=JSON.stringify(T.clean(old));if(!open())setTune(old||T.START[0][3](),1);if(!old||last===JSON.stringify(S))undo=undo.filter(Boolean);
sth();list();draw();addEventListener("hashchange",()=>{halt();open()});if(document.fonts)document.fonts.ready.then(draw);
window.YSTUDIO={get state(){return S},events,midiFile}})();

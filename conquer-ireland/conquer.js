/* Conquer Ireland: win a county by mastering its topic, in any subject.
   ?s=leaving-cert-biology opens a subject's map, #kerry picks a county, ?ga for Irish.
   The rules, the march and the saved wins are in ../yerra-conquer.js; the outlines and colours are in counties.js.
   Questions come from the subject's own page, opened in a hidden frame (load()), the same way as class-quiz/quiz.js.
   Nothing is sent anywhere. */
(()=>{"use strict";
const root=document.getElementById("ci"),live=document.getElementById("live"),P=new URLSearchParams(location.search),GA=P.has("ga")?1:0,T=(en,ga)=>GA?ga:en,G=GA?"ga&":"";
if(GA)document.documentElement.lang="ga";
const E=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
/* the same markup as the subject pages: `code` and formulas */
const M=s=>{const c=[];s=String(s).replace(/`([^`]+)`/g,(_,x)=>{c.push(x);return"\u0001"+(c.length-1)+"\u0002"});return YMATH(E(s)).replace(/\u0001(\d+)\u0002/g,(_,i)=>{const x=E(c[i]).replace(/¶/g,"\n");return x.includes("\n")?`<pre>${x}</pre>`:`<code>${x}</code>`})};
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const $=q=>root.querySelector(q),$$=q=>[...root.querySelectorAll(q)];
const say=s=>{live.textContent="";setTimeout(()=>live.textContent=s,50)};
const {MARCH,PROV}=YCQ,SUBS=QZ_SUBJECTS.flatMap(g=>g[3].map(x=>({dir:x[0],name:x[1],group:g[GA?1:0],ga:g[2]})));
const NAME=T("Conquer Ireland","Gabháil Éireann"),N=10;
const nm=i=>MARCH[i][GA],pv=k=>PROV[k][GA],map=i=>CI_MAP[MARCH[i][0]];

/* ---------- drawing ---------- */
/* stripes in the county's colours; w is how wide each stripe is */
const stripes=(i,w,id)=>{const c=map(i)[3],W=w*c.length;return`<pattern id="${id}" width="${W}" height="${W}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">${c.map((x,k)=>`<rect x="${k*w}" width="${w+.05}" height="${W}" fill="${x}"/>`).join("")}</pattern>`};
/* names go on top of every county, and long Irish ones take two lines. SHIFT moves the ones that would touch a neighbour */
const SHIFT={Roscommon:[-4,-5],Longford:[1,2],Leitrim:[3,-1],Louth:[2,0],Dublin:[2,0],Carlow:[1,-1],Kildare:[0,1],Monaghan:[0,-1]};
const label=(i,w)=>{const n=nm(i),k=n.length>8?n.lastIndexOf(" "):-1,L=k>0?[n.slice(0,k),n.slice(k+1)]:[n],[dx,dy]=SHIFT[MARCH[i][0]]||[0,0],x=map(i)[1]+dx,y=map(i)[2]+dy+2-(L.length-1)*3.4;return`<text class="${w?"w":""}" x="${x}" y="${y}">${L.map((t,j)=>`<tspan x="${x}" dy="${j?6.8:0}">${t}</tspan>`).join("")}</text>`};
const PIN=`<path d="M0 0C-1-5-5.5-7-5.5-11.5a5.5 5.5 0 0 1 11 0C5.5-7 1-5 0 0z"/>`;
/* the whole island. st: the state from YCQ, or null to show every county in its colours */
const island=(st,sel)=>`<svg class="map" viewBox="5 8 288 358" ${st?`role="group"`:`role="img"`} aria-label="${T("Map of Ireland","Léarscáil na hÉireann")}"><defs>${MARCH.map((_,i)=>!st||st.c[i].won?stripes(i,5,"p"+i):"").join("")}</defs>${MARCH.map((_,i)=>{const d=map(i)[0],w=!st||st.c[i].won,c=st&&st.c[i];
 return`<g class="c${w?" w":""}" data-c="${i}"><path d="${d}" fill="${w?`url(#p${i})`:c.w?"#f3c969":"#e4dcc6"}"/></g>`}).join("")}${st&&sel!=null?`<path class="sel" d="${map(sel)[0]}"/>`:""}${st?MARCH.map((_,i)=>label(i,st.c[i].won)).join(""):""}${st&&st.next>=0?`<g class="pin" transform="translate(${map(st.next)[1]} ${map(st.next)[2]-7})"><g>${PIN}</g></g>`:""}</svg>`;
/* one county on its own; f from 0 to 1 is how much of it is filled */
const box=i=>{const s=document.createElementNS("http://www.w3.org/2000/svg","svg"),p=document.createElementNS(s.namespaceURI,"path");s.style.cssText="position:absolute;visibility:hidden";p.setAttribute("d",map(i)[0]);s.append(p);document.body.append(s);const b=p.getBBox();s.remove();return b};
const county=(i,f,cls)=>{const b=box(i),d=map(i)[0],y=b.y+b.height*(1-f);return`<svg class="${cls}" viewBox="${b.x-1} ${b.y-1} ${b.width+2} ${b.height+2}" aria-hidden="true"><defs>${stripes(i,Math.max(b.width,b.height)/9,"q"+i)}<clipPath id="k"><path d="${d}"/></clipPath></defs><path d="${d}" fill="#ffffff24"/><rect clip-path="url(#k)" x="${b.x}" width="${b.width}" y="${y}" height="${b.height*f}" fill="url(#q${i})" data-y="${b.y}" data-h="${b.height}"/><path d="${d}" fill="none"/></svg>`};

/* ---------- questions ---------- */
let W=null,TOP=null,frame=null;
const quizOf=b=>b.q||b.u.q||[];
const load=dir=>new Promise((ok,no)=>{if(frame)frame.remove();const f=frame=document.createElement("iframe"),t0=Date.now();f.hidden=true;f.tabIndex=-1;f.setAttribute("aria-hidden","true");f.src="../"+dir+"/";document.body.append(f);
 const look=()=>{let r=null;try{const w=f.contentWindow;if(w.BANK&&w.BANK.uni){const d=w.eval("typeof DATA!=='undefined'&&DATA.t?DATA.t:null"),tops=d||w.JT,ga=/^ga/i.test(w.document.documentElement.lang),nam=x=>Array.isArray(x)?x[ga?0:1]||x[1]||x[0]:x;
   if(tops&&tops.length&&tops.some(t=>quizOf(w.BANK.uni(t)).length)){W=w;r=tops.map(t=>({raw:t,id:String(d?t.id:t.slug||t.id),name:nam(t.t),h:t.h?1:0}))}}}catch(e){}
  if(r)return ok(r);if(Date.now()-t0>30000){f.remove();return no(new Error("load"))}setTimeout(look,120)};look()});
/* Higher or Ordinary: the same setting as the subject page's own switch, so both show the same map */
const setLevel=v=>{W.hl_=v;try{const k=W.eval("DATA.k"),o=JSON.parse(localStorage.getItem(k)||"{}");o.lv=v;localStorage.setItem(k,JSON.stringify(o))}catch(e){}};
/* gaps are left out because two answers can fit, and pictures because they need the subject page's own styles */
const fine=x=>{const o=[x.r,...x.w].map(y=>String(y).trim());return!x.p&&!/_____/.test(x.q)&&x.w.length>1&&new Set(o).size===o.length};
/* the subject page's own mix of questions; the Junior Cycle pages in Irish have none ready, so theirs is made here */
const pool=t=>{if(W.BANK.pick)return W.BANK.pick(t.raw,N+4);
 const b=W.BANK.uni(t.raw),k=(b.u.k||[]).filter((y,i,a)=>a.findIndex(z=>z.k===y.k||z.m===y.m)===i);
 const words=k.length>3?k.map(y=>({q:"Cé acu a oireann dó seo? "+y.m,r:y.k,w:sh(k.filter(z=>z!==y)).slice(0,3).map(z=>z.k)})):[];
 return[...sh(quizOf(b)),...sh(words)]};
const some=(t,n)=>{const out=[],seen=new Set;
 const add=x=>{const q=String(x.q);if(out.length<n&&!seen.has(q)){seen.add(q);out.push({...x,q,t})}};
 const mc=x=>{if(fine(x))add({q:x.q,r:String(x.r),o:sh([x.r,...x.w.slice(0,3)].map(String))})};
 for(let k=0;k<8&&out.length<n;k++)pool(t).forEach(mc);
 /* a topic short of quiz questions (some maths ones) is topped up from its Practice tab, where the answer can be a number to type */
 const g=(W.BANK.uni(t.raw).G||[]).filter(f=>!f.h||W.hl_!==0);
 for(let k=0;k<60&&g.length&&out.length<n;k++){let x=null;try{x=g[k%g.length]()}catch(e){}
  if(!x||x.p)continue;
  if("r" in x)mc({...x,w:[...new Set(x.w)].filter(y=>y!==x.r)});
  else if(isFinite(x.a))add({q:x.q,a:x.a,tol:x.t,r:x.f?String(x.f):String(+(+x.a).toFixed(4))})}
 return out};
/* reads 3/4, 1,200, €5.50, 12%, −3 and 2.5, as the Practice tab does */
const num=s=>{s=s.trim().replace(/[−–]/g,"-").replace(/[€%°,\s]/g,"").replace(/^[a-z]=/i,"").replace(/^\+/,"");
 if(/^-?(\d+\.?\d*|\.\d+)$/.test(s))return+s;
 const m=s.match(/^(-?)\(?(-?\d+\.?\d*)\/(-?\d+\.?\d*)\)?$/);return m&&+m[3]?(m[1]?-1:1)*m[2]/m[3]:NaN};
const questions=ids=>{const ts=sh(ids.map(id=>TOP.find(t=>t.id===id)));if(ts.length===1)return some(ts[0],N);
 const L=ts.slice(0,N).map(t=>some(t,N)),out=[],seen=new Set;while(out.length<N&&L.some(l=>l.length))for(const l of L){const x=l.shift();if(x&&out.length<N&&!seen.has(x.q)){seen.add(x.q);out.push(x)}}return sh(out)};
const need=n=>Math.ceil(n*YCQ.PASS/100-1e-9);

/* ---------- choosing a subject ---------- */
const nav=(...x)=>`<nav class="nav"><a href="../">${T("Yerra home","Baile Yerra")}</a>${x.join("")}</nav>`;
const other=s=>`<a href="?${GA?"":"ga&"}${s?"s="+s:""}" lang="${GA?"en":"ga"}">${GA?"English":"Gaeilge"}</a>`;
function start(){document.title=NAME+" - Yerra";const a=YCQ.all(),mine=Object.keys(a).filter(d=>SUBS.some(s=>s.dir===d)).sort((x,y)=>(a[y].at||0)-(a[x].at||0)),gs=[...new Set(SUBS.map(s=>s.group))];if(GA)gs.push(...gs.splice(0,3));
 root.innerHTML=nav(other())+`<div class="intro"><div><h1 tabindex="-1">${NAME}</h1><p class="lead">${T("Pick a subject and start in Kerry. Master a topic to win its county, then march on until you hold all 32.","Roghnaigh ábhar agus tosaigh i gCiarraí. Foghlaim topaic chun a contae a bhuachan, agus lean ort go dtí go mbeidh na 32 contae agat.")}</p>
<label class="pickl" for="sub">${T("Which subject?","Cén t-ábhar?")}</label><select id="sub"><option value="">${T("Pick a subject","Roghnaigh ábhar")}</option>${gs.map(g=>`<optgroup label="${g}">${SUBS.filter(s=>s.group===g).map(s=>`<option value="${s.dir}">${s.name}</option>`).join("")}</optgroup>`).join("")}</select>
${mine.length?`<div class="mine"><h2>${T("Your maps","Do chuid léarscáileanna")}</h2>${mine.map(d=>{const s=SUBS.find(x=>x.dir===d);return`<a href="?${G}s=${d}"><span>${s.name}, ${s.group.replace(/ \(.*/,"")}</span><span>${T(`${a[d].n} of 32`,`${a[d].n} as 32`)}</span><span class="meter"><i style="width:${a[d].n/.32}%"></i></span></a>`}).join("")}</div>`:""}</div>${island(null)}</div>${credit()}`;
 $("#sub").onchange=e=>{if(e.target.value)location.href="?"+G+"s="+e.target.value}}
const credit=()=>`<p class="credit">${T("Your wins are saved on this device only. County outlines:","Sábháiltear do bhuanna ar an ngléas seo amháin. Imlínte na gcontaetha:")} <a href="https://commons.wikimedia.org/wiki/File:Ireland_trad_counties_named.svg">Sswonk, Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>, ${T("simplified.","simplithe.")}</p>`;

/* ---------- the map of one subject ---------- */
let S=null,sel=0,inFight=false;
const tops=()=>TOP.filter(t=>!t.h||W.hl_!==0),state=()=>YCQ.state(S.dir,tops().map(t=>t.id));
const names=b=>b.t.map(id=>TOP.find(t=>t.id===id).name);
const fromHash=()=>MARCH.findIndex(m=>m[0].toLowerCase()===decodeURIComponent(location.hash.slice(1)).toLowerCase());
function war(focus){inFight=false;const st=state(),lv=TOP.some(t=>t.h);
 document.title=`${S.name}: ${NAME} - Yerra`;
 root.innerHTML=nav(`<a href="../${S.dir}/">${S.name}</a>`,`<a href="?${GA?"ga":""}">${T("Change subject","Athraigh an t-ábhar")}</a>`,other(S.dir))+`<div class="war"><div class="sea">${island(st,sel)}<p class="tap">${T("Tap a county to see its topic.","Tapáil contae chun a thopaic a fheiceáil.")}</p></div><div class="side"><div class="hd"><h1 tabindex="-1">${NAME}: ${S.name}</h1><p class="big">${st.n}<small> ${T("of 32 counties","as 32 contae")}</small></p></div><div id="card"></div>
<div><ul class="prov">${Object.entries(st.P).map(([k,p])=>`<li><span>${pv(k)}</span><span>${p.n} / ${p.of}</span><span class="meter"><i style="width:${100*p.n/p.of}%"></i></span></li>`).join("")}</ul>
${lv?`<div class="lev" role="group" aria-label="${T("Level","Leibhéal")}"><button data-l="1" aria-pressed="${W.hl_!==0}">${T("Higher Level","Ardleibhéal")}</button><button data-l="0" aria-pressed="${W.hl_===0}">${T("Ordinary Level only","Gnáthleibhéal amháin")}</button></div>`:""}
<details class="all"><summary>${T("All 32 counties and their topics","Na 32 contae agus a dtopaicí")}</summary>${Object.keys(PROV).map(k=>`<h3>${pv(k)}</h3><ul>${MARCH.map((m,i)=>m[2]!==k?"":`<li><button data-g="${i}"><span class="sw" style="background:${st.c[i].won?`linear-gradient(90deg,${map(i)[3].map((c,j,a)=>`${c} ${100*j/a.length}% ${100*(j+1)/a.length}%`).join(",")})`:"#e4dcc6"}"></span><span>${nm(i)}<br><small${S.ga?` lang="ga"`:""}>${st.c[i].b.map(b=>names(b).map(M).join(" + ")).join("; ")}</small></span><small>${st.c[i].won?T("Won","Buaite"):st.c[i].w?`${st.c[i].w} / ${st.c[i].b.length}`:""}</small></button></li>`).join("")}</ul>`).join("")}</details>${credit()}</div></div></div>`;
 const pick=(i,go)=>{sel=i;history.replaceState(null,"","#"+MARCH[i][0].toLowerCase());$(".sel").setAttribute("d",map(i)[0]);card(st);if(go)$("#card").firstElementChild.scrollIntoView({block:innerWidth<861?"nearest":"center",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})};
 $$("[data-c]").forEach(g=>g.onclick=()=>pick(+g.dataset.c,1));$$("[data-g]").forEach(b=>b.onclick=()=>{pick(+b.dataset.g,1);$("#card h2").focus({preventScroll:true})});
 $$("[data-l]").forEach(b=>b.onclick=()=>{setLevel(+b.dataset.l);const n=state().next;sel=n<0?0:n;war();$(`[data-l="${W.hl_}"]`).focus()});
 card(st);if(focus)$("h1").focus({preventScroll:true})}
function card(st){const c=st.c[sel],one=c.b.length===1;
 $("#card").innerHTML=`<section class="card" aria-live="polite"><h2 tabindex="-1">${nm(sel)}</h2><p class="st">${c.won?T("You hold this county.","Is leatsa an contae seo."):sel===st.next?T("Next on the march.","An chéad chontae eile ar an mórshiúl."):c.w?T(`${c.w} of ${c.b.length} topics mastered.`,`Topaicí buaite: ${c.w} as ${c.b.length}.`):T("Not won yet.","Gan bhuachan fós.")}</p><ul>${c.b.map((b,k)=>{const n=names(b),s=YCQ.score(S.dir,b.k),w=s>=YCQ.PASS,L=S.ga?' lang="ga"':"";
  return`<li>${n.length>1?`<small>${T("Revision battle, mixing","Cath athbhreithnithe, measctha as")}</small>`:""}<b${L}>${n.map(M).join("<br>")}</b><small>${s?T(`Best score: ${s}%`,`An scór is fearr: ${s}%`)+(w?T(". Won",". Buaite"):""):""}</small><div class="row"><button class="b${w?"":" go"}" data-b="${k}">${w?T("Battle again","Troid arís"):one?T(`Battle for ${nm(sel)}`,`Troid ar son an chontae`):T("Battle for this topic","Troid ar son na topaice")}</button>${n.length>1?"":`<a class="b" href="../${S.dir}/#${encodeURIComponent(b.t[0])}">${T("Study it first","Déan staidéar air ar dtús")}</a>`}</div></li>`}).join("")}</ul></section>`;
 $$("[data-b]").forEach(x=>x.onclick=()=>fight(c.b[+x.dataset.b]))}

/* ---------- a battle ---------- */
let F=null;
function fight(b,again){const qs=questions(b.t);F={b,qs,i:0,right:0,miss:[],got:[]};if(!again&&!inFight)history.pushState({f:1},"");inFight=true;
 const n=names(b);root.innerHTML=`<div class="fight"><div class="fort">${county(sel,0,"")}<h1>${T("Battle for","Cath ar son")} ${nm(sel)}</h1><p>${T(`Get ${need(qs.length)} of ${qs.length} right to win.`,`Faigh ${need(qs.length)} as ${qs.length} ceart chun an bua a fháil.`)}</p></div><div><div class="dots" aria-hidden="true">${qs.map(()=>"<i></i>").join("")}</div><div id="qa"></div><p class="row"><button class="b" id="quit">${T("Leave the battle","Fág an cath")}</button></p></div></div>`;
 $("#quit").onclick=()=>history.back();scrollTo(0,0);ask()}
function ask(){const q=F.qs[F.i],L=S.ga?' lang="ga"':"";$$(".dots i")[F.i].className="now";
 $("#qa").innerHTML=`<p class="sr">${T(`Question ${F.i+1} of ${F.qs.length}`,`Ceist ${F.i+1} as ${F.qs.length}`)}</p><h2 class="q" tabindex="-1"${L}>${M(q.q)}</h2>${q.o?`<div class="as"${L}>${q.o.map((o,k)=>`<button data-k="${k}"><span>${M(o)}</span></button>`).join("")}</div>`
 :`<form class="type"><label for="an">${HOW()}</label><input id="an" autocomplete="off" enterkeyhint="done"><button class="b go">${T("Check","Seiceáil")}</button></form>`}<div class="msg"></div>`;
 if(!q.o)$(".type").onsubmit=e=>{e.preventDefault();const i=$("#an"),v=num(i.value);if(isNaN(v)){$(".msg").textContent=HOW();return}
  const ok=Math.abs(v-q.a)<=q.tol+1e-9;i.disabled=true;i.className=ok?"yes":"bad";$(".type button").hidden=true;after(q,ok)};
 $("#qa .q").focus({preventScroll:true});
 $$("[data-k]").forEach(b=>b.onclick=()=>{const k=+b.dataset.k,ok=q.o[k]===q.r;$$("[data-k]").forEach((x,j)=>{x.disabled=true;const r=q.o[j]===q.r;x.className=r?"yes":j===k?"bad":"dim";if(r||j===k)x.insertAdjacentHTML("beforeend",`<em>${r?T("Right","Ceart"):T("Wrong","Mícheart")}</em>`)});after(q,ok)})}
const HOW=()=>T("Type a number or a fraction, such as 3/4.","Clóscríobh uimhir nó codán, mar shampla 3/4.");
/* the answer is in: fill the county a little more, or keep the question for the list at the end */
function after(q,ok){$$(".dots i")[F.i].className=ok?"y":"n";if(ok){F.right++;const r=$(".fort [data-h]"),f=Math.min(1,F.right/need(F.qs.length));r.setAttribute("height",r.dataset.h*f);r.setAttribute("y",+r.dataset.y+r.dataset.h*(1-f))}else F.miss.push(q);
  const last=F.i+1===F.qs.length,m=$(".msg");m.innerHTML=`<span>${ok?T("Right. You gain ground.","Ceart. Tá tú ag dul chun cinn."):q.o?T("Not this time. The right answer is in green.","Ní hea an uair seo. Tá an freagra ceart i nglas."):T("Not this time. The answer is ","Ní hea an uair seo. An freagra: ")+M(q.r)}</span><button class="b go">${last?T("See the result","Féach ar an toradh"):T("Next question","An chéad cheist eile")}</button>`;
  say(ok?T("Right","Ceart"):T("Wrong. The answer is ","Mícheart. An freagra: ")+q.r);const nx=m.querySelector("button");nx.onclick=()=>{F.i++;last?result():ask()};nx.focus({preventScroll:true});m.scrollIntoView({block:"nearest"})}
function result(){const before=state(),n=F.qs.length,win=F.right>=need(n);YCQ.record(S.dir,F.b.k,Math.floor(100*F.right/n));const st=state(),c=st.c[sel],k=MARCH[sel][2],left=c.b.length-c.w,took=c.won&&!before.c[sel].won,prov=took&&st.P[k].n===st.P[k].of,isle=took&&st.n===32,nx=st.next,name=nm(sel);
 const head=isle?T("Ireland is yours!","Is leatsa Éire!"):!win?T(`${name} holds out`,`Níor éirigh leat an uair seo`):c.won?T(`${name} is yours!`,`Is leatsa ${name}!`):T("Topic won!","Topaic buaite!");
 const text=isle?T(`You have won all 32 counties in ${S.name}.`,`Tá na 32 contae buaite agat. Ábhar: ${S.name}.`):!win?T(`You got ${F.right} of ${n}. You need ${need(n)} to win. Look at the ones you missed, then try again with new questions.`,`Fuair tú ${F.right} as ${n}. Teastaíonn ${need(n)} chun an bua a fháil. Féach ar na cinn a chaill tú, ansin bain triail eile as le ceisteanna nua.`):T(`You got ${F.right} of ${n}.`,`Fuair tú ${F.right} as ${n}.`)+" "+(c.won?T(`Counties won: ${st.n} of 32.`,`Contaetha buaite: ${st.n} as 32.`):T(`${left===1?"One more topic":left+" more topics"} to win ${name}.`,`Topaicí fágtha chun ${name} a bhuachan: ${left}.`));
 const next=win&&!isle?(c.won?nx>=0?[nx,T(`March on to ${nm(nx)}`,`Ar aghaidh go dtí an chéad chontae eile`)]:null:[sel,T("Next topic","An chéad topaic eile")]):null;
 root.innerHTML=`<div class="end">${isle?island(null).replace('class="map"','class="shape won"'):county(sel,win?c.won?1:c.w/c.b.length:Math.min(.9,F.right/need(n)),"shape"+(win?" won":""))}<h1 tabindex="-1">${head}</h1>${prov&&!isle?`<p class="prize">${T(`${pv(k)} is yours: all ${st.P[k].of} counties.`,`Is leatsa ${pv(k)}: na contaetha go léir.`)}</p>`:""}<p>${text}</p>
<div class="row">${win?next?`<button class="b go" id="nx">${next[1]}</button>`:"":`<button class="b go" id="re">${T("Try again","Bain triail eile as")}</button>`}<button class="b" id="mp">${T("Back to the map","Ar ais chuig an léarscáil")}</button>${!win&&F.b.t.length===1?`<a class="b" href="../${S.dir}/#${encodeURIComponent(F.b.t[0])}">${T("Read the notes","Léigh na nótaí")}</a>`:""}</div>
${F.miss.length?`<section class="miss"><h2>${T("Worth another look","Is fiú féachaint orthu seo arís")}</h2><ul${S.ga?' lang="ga"':""}>${F.miss.map(q=>`<li>${M(q.q)}<b>${M(q.r)}</b></li>`).join("")}</ul></section>`:""}</div>`;
 scrollTo(0,0);$("h1").focus({preventScroll:true});say(head);
 if($("#nx"))$("#nx").onclick=()=>{sel=next[0];history.back()};if($("#re"))$("#re").onclick=()=>fight(F.b,1);$("#mp").onclick=()=>history.back()}
/* a battle is one step in the browser's history, so Back leads to the map */
addEventListener("popstate",()=>{if(!S||!TOP)return;if(inFight){history.replaceState(null,"","#"+MARCH[sel][0].toLowerCase());war(1);scrollTo(0,0)}else{const h=fromHash();if(h>=0){sel=h;war()}}});

/* ---------- start ---------- */
S=SUBS.find(s=>s.dir===P.get("s"));
if(!S)start();else{const go=()=>{root.innerHTML=nav()+`<p class="wait" role="status">${T("Drawing up the map…","An léarscáil á hullmhú…")}</p>`;
 load(S.dir).then(t=>{TOP=t;const n=state().next,h=fromHash();sel=h>=0?h:n<0?0:n;war()}).catch(()=>{root.innerHTML=nav()+`<div class="wait"><p>${T("The questions didn't load. Check the internet connection, then try again.","Níor lódáladh na ceisteanna. Seiceáil an ceangal idirlín, ansin bain triail eile as.")}</p><p class="row" style="justify-content:center"><button class="b go">${T("Try again","Bain triail eile as")}</button></p></div>`;$(".wait button").onclick=go})};go()}
})();

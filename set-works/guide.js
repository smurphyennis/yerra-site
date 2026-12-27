/* The page for the set works listening guide. data.js holds the words, times.js the recordings and when each bar or section starts.
   A piece with a recording here plays on the page. For the others the student opens a recording elsewhere, taps as each section
   arrives, and the page keeps those times on this device (localStorage "yerra-set-works") so that the map can follow along. */
(()=>{"use strict";
const D=SETW,T=window.SETW_T||{},Y=YMUS,GA=/^ga/i.test(document.documentElement.lang),L=a=>a[GA?1:0],P=(e,g)=>GA?g:e,app=document.getElementById("guide");
const $=(q,r=app)=>r.querySelector(q),$$=(q,r=app)=>[...r.querySelectorAll(q)],E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const mix=l=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[l[i],l[j]]=[l[j],l[i]]}return l},any=l=>l[Math.random()*l.length|0];
const mmss=s=>{s=Math.max(0,Math.floor(s));return(s/60|0)+":"+String(s%60).padStart(2,"0")};
const KEY="yerra-set-works";let st={maps:{}};try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&typeof o==="object"&&o.maps&&typeof o.maps==="object")st=o}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const col=s=>D.GROUPS[s.g].c,TOPIC=id=>`../${GA?"ceol-ardteist":"leaving-cert-music"}/#${id}`;
/* a saved map is one start time for each section, always going up */
const goodMap=(id,m)=>Array.isArray(m)&&m.length===D.P[id].S.length+1&&m.every((v,i)=>Number.isFinite(v)&&(!i||v>m[i-1]));
let stop=()=>{};

/* ---------- the stage ---------- */
const stage=(p,w)=>{const W=Math.max(300,Math.min(620,w)),R=p.rows,rh=W<430?66:78,H=R.length*rh+22;let s="";
 R.forEach((row,r)=>{const span=W*(.8+.2*(r+1)/R.length),x0=(W-span)/2,tot=row.reduce((a,z)=>a+Math.max(2.4,Math.sqrt(z[1])*2),0);let x=x0;
  row.forEach(([k,n])=>{const sw=span*Math.max(2.4,Math.sqrt(n)*2)/tot,cx=x+sw/2,dip=t=>12*(1-((t-W/2)/(W/2))**2),big=n===1||k==="p",rad=k==="p"?13:big?10:Math.min(7,sw/11),per=Math.max(1,Math.min(n,Math.floor((sw-10)/(rad*2.5)))),ln=Math.ceil(n/per);let d="";
   for(let i=0;i<n;i++){const q=i/per|0,c=q===ln-1?n-q*per:per,px=cx+(i%per-(c-1)/2)*rad*2.5;d+=`<circle cx="${px.toFixed(1)}" cy="${(r*rh+20+dip(px)+(q-(ln-1)/2)*rad*2.3).toFixed(1)}" r="${rad.toFixed(1)}"/>`}
   const words=L(D.SEATS[k]).split(" "),max=sw/7.2,lines=[];words.forEach(z=>{const l=lines[lines.length-1];if(l!==undefined&&(l+" "+z).length<=max)lines[lines.length-1]=l+" "+z;else lines.push(z)});
   const ty=r*rh+20+dip(cx)+Math.max(rad,(ln-1)/2*rad*2.3+rad)+15;
   s+=`<g class="sw-seat" data-k="${k}">${d}<text>${lines.slice(0,2).map((z,i)=>`<tspan x="${cx.toFixed(1)}" y="${(ty+i*14).toFixed(1)}">${E(z)}</tspan>`).join("")}</text></g>`;x+=sw})});
 return`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${s}</svg>`};

/* ---------- the front ---------- */
const lens=id=>{const p=D.P[id],n=p.S.length;if(T[id])return p.S.map((s,i)=>(i<n-1?startOf(id,i+1):T[id].len)-startOf(id,i));if(p.bars)return p.S.map((s,i)=>(i<n-1?p.S[i+1].b:p.bars+1)-s.b);return p.S.map(()=>1)};
const startOf=(id,i)=>{const t=T[id];return t.st?t.st[i]:t.bt[D.P[id].S[i].b-1]};
const mini=id=>{const l=lens(id);return`<span class="sw-mini" aria-hidden="true">${D.P[id].S.map((s,i)=>`<i style="flex:${l[i].toFixed(1)} 1 0;background:${col(s)}"></i>`).join("")}</span>`};
function home(){stop();document.title=P("Set works listening guide","Treoir éisteachta na saothar dualgais")+" - Yerra";
 app.innerHTML=`<header><h1>${P("Set works listening guide","Treoir éisteachta na saothar dualgais")}</h1><p>${P("Listen to a set work and see where you are in it: which theme, which key, and who is playing. These are the works for the 2027 and 2028 Leaving Cert.","Éist le saothar dualgais agus feic cá bhfuil tú ann: cén téama, cén gléas, agus cé atá ag seinm. Is iad seo na saothair d'Ardteist 2027 agus 2028.")}</p></header>
 <div class="sw-works">${D.WORKS.map(w=>`<section class="sw-work"><h2>${E(w.by)}</h2><p>${E(L(w.n))}, ${w.y}</p><div class="sw-list-p">${w.p.map(id=>`<a href="#${id}"><b>${E(L(D.P[id].t))}</b>${mini(id)}<small>${T[id]?P("Plays on this page","Seinntear ar an leathanach seo é"):P("Opens a recording elsewhere, and you tap along","Osclaíonn sé taifeadadh in áit eile, agus tapálann tú leis")}</small></a>`).join("")}</div></section>`).join("")}</div>
 <p class="soft credit" style="margin-top:20px">${P("Each strip is a map of the piece. The same colour means the same music coming back.","Is léarscáil den phíosa é gach stríoc. Ciallaíonn an dath céanna go bhfuil an ceol céanna ag filleadh.")}</p>`}

/* ---------- a piece ---------- */
function piece(id){stop();const p=D.P[id],S=p.S,n=S.length,A=T[id],w=D.WORKS.find(x=>x.p.includes(id)),hidden={on:false};
 document.title=w.by+", "+L(p.t)+" - Yerra";
 const groups=[...new Set(S.map(s=>s.g))],anyBar=!!p.bars;
 app.innerHTML=`<a class="sw-back" href="#">← ${P("All set works","Gach saothar dualgais")}</a><header><h1>${E(w.by)}, ${E(L(p.t))}</h1></header>
 <ul class="sw-facts">${p.facts.map((f,i)=>i%2?"":`<li><b>${E(L(f))}:</b> ${E(L(p.facts[i+1]))}</li>`).join("")}</ul>
 <section class="sw-hall" aria-label="${P("Follow the music","Lean an ceol")}">
  ${A?"":`<ol class="sw-steps"><li>${P("Open a recording. It plays in its own tab.","Oscail taifeadadh. Seinntear ina chluaisín féin é.")}</li><li>${P("As the music begins, press the yellow button here. It starts a timer and makes no sound itself.","Nuair a thosaíonn an ceol, brúigh an cnaipe buí anseo. Cuireann sé amadóir ar siúl agus ní dhéanann sé féin aon fhuaim.")}</li><li>${P("Tap the big button each time you hear the next section arrive.","Tapáil an cnaipe mór gach uair a chloiseann tú an chéad chuid eile ag teacht.")}</li></ol><div class="sw-row">${(p.rec||[]).map(r=>`<a class="sw-ext" href="${r[1]}" target="_blank" rel="noopener">▶ ${E(L(r[0]))}</a>`).join("")}</div>`}
  <div class="sw-top"><div class="sw-now"><div class="sw-chips" id="chips"></div><h2 id="nm"></h2><p id="ls"></p></div><div class="sw-stage" id="stage"></div></div>
  <div class="sw-ribbon" id="rib" role="group" aria-label="${P("Sections, in order","Codanna, in ord")}"></div>
  ${A?`<label class="vh" for="seek">${P("Place in the recording","Áit sa taifeadadh")}</label><input class="sw-seek" id="seek" type="range" min="0" max="${A.len.toFixed(1)}" step="0.5" value="0">`:""}
  <div class="sw-ctl" id="ctl"></div>
  <ul class="sw-key" id="gk">${groups.map(g=>`<li><i style="background:${D.GROUPS[g].c}"></i>${E(gname(id,g))}</li>`).join("")}</ul>
  <p class="sw-credit">${A?A.credit[GA?1:0]+" ":""}${P("Lit seats show who is playing. The number of dots is only a guide.","Léiríonn na suíocháin lasta cé atá ag seinm. Níl i líon na bponcanna ach treoir.")}</p>
 </section>
 ${p.tunes.length?`<section class="card"><h2>${P("Learn the themes","Foghlaim na téamaí")}</h2><div class="sw-tunes" id="tunes"></div></section>`:""}
 <section class="card"><h2>${P("Then compare","Ansin cuir i gcomparáid")}</h2>${p.cmp.map((c,i)=>`<div class="sw-cmp"><h3>${E(L(c.q))}</h3><div class="sw-row">${A&&c.at?c.at.map((s,j)=>`<button type="button" data-clip="${s}">${P("Play ","Seinn ")}${j?P("the second","an dara ceann"):P("the first","an chéad cheann")}</button>`).join(""):""}<button type="button" data-ans="${i}" aria-expanded="false">${P("Show the answer","Taispeáin an freagra")}</button></div><p hidden id="ans${i}">${E(L(c.a))}</p></div>`).join("")}</section>
 <section class="card" id="quiz"></section>
 <section class="card"><h2>${P("The whole map","An léarscáil iomlán")}</h2><table class="sw-list"><thead><tr><th>${P("Section","Cuid")}</th>${anyBar?`<th>${P("From bar","Ó bharra")}</th>`:""}<th>${id==="deane"?P("Anchor","Ancaire"):P("Key","Gléas")}</th></tr></thead><tbody>${S.map(s=>`<tr><td><i style="background:${col(s)}"></i>${E(L(s.n))}</td>${anyBar?`<td>${s.b}</td>`:""}<td>${E(kname(s.k))}</td></tr>`).join("")}</tbody></table>
 <p style="margin-top:14px"><a href="${TOPIC(p.topic)}">${P("Notes, flashcards and quiz for this topic","Nótaí, luaschártaí agus tráth na gceist don topaic seo")}</a></p></section>
 ${id.startsWith("mozart")?`<p class="soft credit">${P("Themes and bar numbers are from Willow Chargin's score for the Mutopia Project, after the 1879 Breitkopf edition.","Tá na téamaí agus na huimhreacha barra ón scór a rinne Willow Chargin don Mutopia Project, bunaithe ar eagrán Breitkopf 1879.")}</p>`:""}`;
 if(id==="mozart3")$(".credit:last-child").remove();

 /* the section on show */
 const chips=$("#chips"),rib=$("#rib"),box=$("#stage");let cur=-1,shown="";
 const seatsOf=i=>{if(A&&A.who&&anyBar&&A.bt){const a=S[i].b,b=i<n-1?S[i+1].b:p.bars+1,c={};for(let k=a;k<b;k++)barSeats(A,k).forEach(z=>c[z]=(c[z]||0)+1);return Object.keys(c).filter(z=>c[z]>=(b-a)*.25)}return(S[i].who||p.rows.flat().map(z=>z[0]).join(" ")).split(" ")};
 const light=l=>{const k=l.join();if(k===shown)return;shown=k;$$(".sw-seat",box).forEach(g=>g.classList.toggle("on",l.includes(g.dataset.k)))};
 const say=(i,bar)=>{if(i!==cur){cur=i;const s=S[i],h=hidden.on;
   chips.innerHTML=h?`<span style="background:#3c2968">${P("Which section is this?","Cén chuid í seo?")}</span>`:`<span style="background:${col(s)};color:#1c1133">${E(gname(id,s.g))}</span><span class="k">${E(kname(s.k))}</span>${anyBar?'<span class="bno"></span>':""}`;
   $("#nm").textContent=h?P("Work it out by ear","Oibrigh amach é de réir na cluaise"):L(s.n);$("#ls").textContent=h?P("Listen for the tune, the key and the instruments. Press the section on the strip to check.","Éist leis an bhfonn, leis an ngléas agus leis na huirlisí. Brúigh an chuid ar an stríoc chun seiceáil."):L(s.l);
   $$("button",rib).forEach((b,j)=>{b.classList.toggle("on",j===i);b.toggleAttribute("aria-current",j===i)})}
  const b=$(".bno",chips);if(b)b.textContent=P("Bar ","Barra ")+(bar||S[i].b)};
 const drawStage=()=>{box.innerHTML=stage(p,box.clientWidth);shown="";light(lit||seatsOf(Math.max(0,cur)))};let lit=null;
 const ribbon=l=>{rib.innerHTML=S.map((s,i)=>`<button type="button" style="--g:${col(s)};flex-grow:${l[i].toFixed(2)}" data-i="${i}" aria-label="${E(L(s.n))}"><span>${E(short(id,s))}</span></button>`).join("")+'<i class="sw-head" hidden></i>'};
 const fitNames=()=>$$("button",rib).forEach(b=>{const z=b.firstChild;z.style.visibility=z.scrollWidth>z.clientWidth+1||hidden.on?"hidden":""});
 /* the white line: found from the drawn buttons, so that the gaps between them don't push it off */
 const head=(i,f)=>{const h=$(".sw-head",rib),b=$$("button",rib)[i];if(!b)return;h.hidden=false;h.style.left=(b.offsetLeft+b.offsetWidth*Math.min(1,Math.max(0,f))).toFixed(1)+"px"};
 let raf=0,off=[];const on=(t,e,f)=>{t.addEventListener(e,f);off.push(()=>t.removeEventListener(e,f))};
 let halt=()=>{};

 if(A)hosted();else tapped();
 function hosted(){const a=new Audio();a.preload="metadata";a.src=A.src;let until=0;const st0=S.map((s,i)=>startOf(id,i));ribbon(lens(id));
  $("#ctl").innerHTML=`<button type="button" class="go" id="play"></button><button type="button" id="bk">${P("Back 10 s","Siar 10 s")}</button><button type="button" id="ag">${P("Hear this section again","Éist leis an gcuid seo arís")}</button><button type="button" id="hd" aria-pressed="false">${P("Hide the names","Folaigh na hainmneacha")}</button><span class="sw-clock" id="ck"></span>`;
  const at=t=>{let i=n-1;while(i>0&&t<st0[i]-.02)i--;return i},pl=()=>{const b=$("#play");if(b)b.textContent=a.paused?P("Play","Seinn"):P("Pause","Sos")};
  const show=()=>{const t=a.currentTime,i=at(t);let bar=0;if(A.bt){let lo=0,hi=A.bt.length-1;while(lo<hi){const m=(lo+hi+1)>>1;A.bt[m]<=t+.02?lo=m:hi=m-1}bar=lo+1}
   say(i,bar);const e=i<n-1?st0[i+1]:A.len;head(i,(t-st0[i])/(e-st0[i]));lit=!a.paused&&A.who&&bar?barSeats(A,bar):null;light(lit||seatsOf(i));
   $("#seek").value=t;$("#ck").textContent=mmss(t)+" / "+mmss(A.len);if(until&&t>=until){until=0;a.pause()}};
  const loop=()=>{show();if(!a.paused)raf=requestAnimationFrame(loop)};
  const go=(t,to=0)=>{halt();until=to;a.currentTime=Math.max(0,t);show();a.play().catch(()=>{$("#nm").textContent=P("The recording didn't load","Níor lódáil an taifeadadh");$("#ls").textContent=P("Check your connection and try again.","Seiceáil do nasc agus bain triail eile as.")})};
  on(a,"play",()=>{pl();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)});on(a,"pause",()=>{pl();show()});on(a,"ended",()=>{pl();show()});on(a,"seeked",show);
  $("#play").onclick=()=>{if(a.paused)go(a.ended?0:a.currentTime);else a.pause()};$("#bk").onclick=()=>{until=0;a.currentTime=Math.max(0,a.currentTime-10)};$("#ag").onclick=()=>go(st0[at(a.currentTime)]);
  $("#hd").onclick=e=>{hidden.on=!hidden.on;e.currentTarget.setAttribute("aria-pressed",hidden.on);e.currentTarget.textContent=hidden.on?P("Show the names","Taispeáin na hainmneacha"):P("Hide the names","Folaigh na hainmneacha");$("#gk").hidden=hidden.on;$$("button",rib).forEach((b,i)=>{b.style.background=hidden.on?"#8b7fa8":"";b.setAttribute("aria-label",hidden.on?P("Section ","Cuid ")+(i+1):L(S[i].n))});cur=-1;fitNames();show()};
  $("#seek").oninput=e=>{until=0;a.currentTime=+e.target.value};
  rib.onclick=e=>{const b=e.target.closest("button");if(!b)return;const i=+b.dataset.i;if(hidden.on){hidden.peek=i;$("#nm").textContent=L(S[i].n);$("#ls").textContent=L(S[i].l);b.style.background="";if(!a.paused&&i===at(a.currentTime))return}go(st0[i])};
  $$("[data-clip]").forEach(b=>b.onclick=()=>{const i=+b.dataset.clip;$(".sw-hall").scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});go(st0[i],Math.min(st0[i]+22,i<n-1?st0[i+1]:A.len))});
  quiz(id,{clip:(i,f)=>{halt();const e=i<n-1?st0[i+1]:A.len,len=Math.min(12,e-st0[i]-.3),s=st0[i]+Math.min(f,.6)*Math.max(0,Math.min(e-st0[i]-len-.3,20));until=0;a.currentTime=s;until=s+len;a.play().catch(()=>{});},stop:()=>{until=0;a.pause()},mask:v=>{if(v!==hidden.on)$("#hd").click()}});
  onplayTune=()=>a.pause();pl();say(0);show();
  off.push(()=>{a.pause();a.removeAttribute("src");a.load()})}

 function tapped(){let mode="idle",t0=0,taps=[],pausedAt=0,follow=null;const now=()=>(performance.now()-t0)/1000;
  const mapped=()=>goodMap(id,st.maps[id])?st.maps[id]:null;
  const flat=()=>{const m=mapped();ribbon(m?S.map((s,i)=>m[i+1]-m[i]):lens(id));requestAnimationFrame(fitNames)};
  const ctl=()=>{const m=mapped(),c=$("#ctl");
   if(mode==="idle")c.innerHTML=(m?`<button type="button" class="go" id="fo">${P("The music has begun: follow my map","Tá an ceol tosaithe: lean mo léarscáil")}</button><button type="button" id="go">${P("Make the map again","Déan an léarscáil arís")}</button><span>${P("Your map is ready. Start the same recording from the beginning, and press at the same moment.","Tá do léarscáil réidh. Tosaigh an taifeadadh céanna ón tús, agus brúigh ag an nóiméad céanna.")}</span>`:`<button type="button" class="go" id="go">${P("The music has begun: start the timer","Tá an ceol tosaithe: cuir an t-amadóir ar siúl")}</button><span>${P("Or press any section on the strip to read about it first.","Nó brúigh aon chuid ar an stríoc chun léamh fúithi ar dtús.")}</span>`);
   if(mode==="tap")c.innerHTML=`<button type="button" class="go sw-tap" id="nx">${taps.length<n?P("Now I hear: ","Cloisim anois: ")+E(L(S[taps.length].n)):P("The music has ended","Tá an ceol críochnaithe")}</button><button type="button" id="un" ${taps.length>1?"":"disabled"}>${P("Undo the last tap","Cealaigh an tapáil dheireanach")}</button><button type="button" id="ps">${pausedAt?P("Carry on","Lean ar aghaidh"):P("Pause","Sos")}</button><button type="button" id="qt">${P("Stop","Stad")}</button><span class="sw-clock" id="ck">${mmss(pausedAt||now())}</span>`;
   if(mode==="follow")c.innerHTML=`<button type="button" class="go" id="ps">${pausedAt?P("Carry on","Lean ar aghaidh"):P("Pause","Sos")}</button><button type="button" id="er">${P("Map is 1 s early","Tá an léarscáil 1 s chun tosaigh")}</button><button type="button" id="lt">${P("Map is 1 s late","Tá an léarscáil 1 s déanach")}</button><button type="button" id="qt">${P("Stop","Stad")}</button><span class="sw-clock" id="ck">${mmss(pausedAt||now())}</span>`;
   const f=(k,fn)=>{const b=$("#"+k);if(b)b.onclick=fn};
   f("go",()=>{halt();mode="tap";t0=performance.now();pausedAt=0;taps=[0];marks();cur=-1;say(0);light(seatsOf(0));ctl();tick();$("#nx").focus()});
   f("nx",()=>{if(pausedAt)return;const t=now();if(t<=taps[taps.length-1]+.4)return;taps.push(t);if(taps.length>n){st.maps[id]=taps.map(v=>Math.round(v*10)/10);save();end();return}const i=taps.length-1;say(i);light(seatsOf(i));marks();ctl();$("#nx").focus()});
   f("un",()=>{taps.pop();const i=taps.length-1;say(i);light(seatsOf(i));marks();ctl();$("#nx").focus()});
   f("ps",()=>{if(pausedAt){t0=performance.now()-pausedAt*1000;pausedAt=0;tick()}else pausedAt=Math.max(.01,now());ctl();$("#ps").focus()});
   f("qt",end);f("fo",()=>{halt();mode="follow";t0=performance.now();pausedAt=0;cur=-1;ctl();tick()});
   f("er",()=>{t0+=1000;if(pausedAt)pausedAt=Math.max(.01,pausedAt-1)});f("lt",()=>{t0-=1000;if(pausedAt)pausedAt+=1})};
  const marks=()=>{$$("button",rib).forEach((b,i)=>{b.classList.toggle("todo",i>=taps.length);b.classList.toggle("done",i<taps.length-1)})};
  const end=()=>{mode="idle";cancelAnimationFrame(raf);pausedAt=0;flat();cur=-1;say(0);light(seatsOf(0));ctl();const f=$("#fo")||$("#go");if(f)f.focus()};
  const tick=()=>{cancelAnimationFrame(raf);const go=()=>{if(mode==="idle"||pausedAt)return;const t=now(),c=$("#ck");if(c)c.textContent=mmss(t);if(mode==="follow"){const m=mapped();if(t>=m[n]){end();return}let i=n-1;while(i>0&&t<m[i])i--;say(i);light(seatsOf(i));head(i,(t-m[i])/(m[i+1]-m[i]))}raf=requestAnimationFrame(go)};raf=requestAnimationFrame(go)};
  rib.onclick=e=>{const b=e.target.closest("button");if(!b||mode!=="idle")return;const i=+b.dataset.i;say(i);light(seatsOf(i))};
  onplayTune=()=>{};flat();ctl();say(0);quiz(id,null)}

 drawStage();
 $$("[data-ans]").forEach(b=>b.onclick=()=>{const a=$("#ans"+b.dataset.ans);a.hidden=!a.hidden;b.setAttribute("aria-expanded",!a.hidden);b.textContent=a.hidden?P("Show the answer","Taispeáin an freagra"):P("Hide the answer","Folaigh an freagra")});
 const tn=tunes(p);halt=()=>tn.halt();
 let rw=0,wide=innerWidth;const ro=()=>{if(innerWidth===wide)return;wide=innerWidth;clearTimeout(rw);rw=setTimeout(()=>{drawStage();fitNames();tn.draw()},150)};on(window,"resize",ro);requestAnimationFrame(fitNames);if(document.fonts)document.fonts.ready.then(()=>{if(rib.isConnected)fitNames()});
 stop=()=>{cancelAnimationFrame(raf);clearTimeout(rw);tn.halt();off.forEach(f=>f());off=[];stop=()=>{}};
}
let onplayTune=()=>{};
/* the seats that play in one bar: two hex digits for each bar in times.js, one bit for each seat */
const BITS=["fl","cl","bn","hn","p","vn","va","vc"],barSeats=(A,b)=>{const m=parseInt(A.who.substr((b-1)*2,2),16)||0;return BITS.filter((k,i)=>m>>i&1)};
const GN={berlioz2:{t1:["Waltz theme","Téama an válsa"],t2:["Other waltz tunes","Foinn válsa eile"]},mozart2:{dev:["Section B","Cuid B"]},berlioz4:{dev:["Themes together","Téamaí le chéile"]},deane:{t1:["Seagull melody","Séis na faoileáin"],t2:["Danse macabre","Danse macabre"],t3:["Dies irae","Dies irae"]},
 beatles1:{t1:["Verse","Véarsa"],t2:["Chorus","Curfá"],link:["Interlude","Eadarlúid"]},beatles2:{t1:["Verse","Véarsa"],t2:["Chorus","Curfá"]},beatles3:{t1:["Verse","Véarsa"],t2:["Bridge","Droichead"]},mozart3:{t1:["Theme 1 (refrain)","Téama 1 (loinneog)"],t2:["Second subject","An dara hábhar"],t3:["Clarinet theme","Téama na cláirnéide"],dev:["Middle section","Cuid láir"],link:["Piano's idea and runs","Smaoineamh agus reathaí an phianó"]}};
const gname=(id,g)=>L((GN[id]&&GN[id][g])||D.GROUPS[g].n);
const short=(id,s)=>{const n=L(s.n);return n.length<16?n:gname(id,s.g)};
/* "F♯m → A" in words */
const kname=k=>k==="–"?P("no key","gan gléas"):k.replace(/([A-G][♯♭]?)(m?)( \(V\))?/g,(_,a,m,v)=>a+(v?P(" (the dominant)"," (an ceannasach)"):/^(G|D|E♭|C|A)$/.test(a)&&location.hash==="#deane"?"":m?P(" minor"," mion"):P(" major"," mór")));

/* ---------- the themes ---------- */
function tunes(p){const box=$("#tunes");let tm=[],bus=null,busy=-1,turn=0;
 const halt=()=>{tm.forEach(clearTimeout);tm=[];if(bus){const b=bus;bus=null;try{b.out.gain.setTargetAtTime(0,b.c.currentTime,.03);setTimeout(()=>b.out.disconnect(),300)}catch(e){}}busy=-1;if(box)$$("[data-tune]",box).forEach(b=>{b.textContent=P("Play","Seinn");b.classList.add("go")});if(box)$$("g.hit",box).forEach(g=>g.classList.remove("hit"))};
 if(!box)return{halt(){},draw(){}};
 const N=p.tunes.map(t=>D.NOTES[t.id].map(([t,d,p,x])=>({t,d,p,x,m:Y.midi(p,x)})));
 box.innerHTML=p.tunes.map((t,i)=>`<div class="sw-tune"><h3>${E(L(t.n))}</h3><p>${E(L(t.d))}</p><div id="sc${i}"></div><div class="sw-row"><button type="button" class="go" data-tune="${i}">${P("Play","Seinn")}</button><label class="ck"><input type="checkbox" data-slow="${i}">${P("Slow","Mall")}</label></div><p id="nos${i}" role="status"></p></div>`).join("");
 const draw=()=>{const w=Math.max(260,box.clientWidth),z=w<520?.86:1.05;p.tunes.forEach((t,i)=>{$("#sc"+i).innerHTML=Y.staff({metre:t.m,sig:t.sig,bars:t.bars,notes:N[i],width:w,scale:z,clef:t.clef,room:t.room,label:E(L(t.n))+", "+P("sheet music","ceol scríofa")})})};
 box.onclick=e=>{const b=e.target.closest("[data-tune]");if(!b)return;const i=+b.dataset.tune,same=busy===i;halt();if(same)return;onplayTune();const c=Y.wake();if(!c)return;const t=p.tunes[i];busy=i;b.textContent=P("Stop","Stad");
  const run=++turn,say=$("#nos"+i);say.textContent="";tm.push(setTimeout(()=>{if(c.state!=="running")say.textContent=P("Your browser is holding the sound back. Check that this tab isn't muted, then reload the page and press Play again.","Tá an fhuaim á coinneáil siar ag do bhrabhsálaí. Cinntigh nach bhfuil an cluaisín seo balbhaithe, ansin athlódáil an leathanach agus brúigh Seinn arís.")},1500));
  /* on a slow or filtered connection the notes may never arrive: after 3 seconds it plays with what it has, or with plain tones */
  Promise.race([Y.load([t.by]),new Promise(ok=>setTimeout(ok,3000))]).then(()=>{if(busy!==i||run!==turn)return;const beat=t.m==="6/8"||t.m==="3/8"?6:4,q=60/t.bpm/beat*($(`[data-slow="${i}"]`).checked?1.7:1),t0=c.currentTime+.12,z=N[i][0].t;bus=Y.bus();
   N[i].forEach((n,j)=>{Y.strike(bus,t.by,n.m,t0+(n.t-z)*q,n.d*q*.97,.8,n.d*q<.4);tm.push(setTimeout(()=>{$$(`#sc${i} g.hit`).forEach(g=>g.classList.remove("hit"));$$(`#sc${i} g[data-i="${j}"]`).forEach(g=>g.classList.add("hit"))},120+(n.t-z)*q*1000))});
   const l=N[i][N[i].length-1];tm.push(setTimeout(halt,300+(l.t+l.d-z)*q*1000+400))})};
 draw();return{halt,draw}}

/* ---------- test yourself: a clip to name, or a description where there is no recording here ---------- */
function quiz(id,A){const S=D.P[id].S,box=$("#quiz"),LEN=5;let r=0,score=0,order=[];
 /* only ask about music that can be told apart by ear: links are left out when there is a recording */
 const pool=S.map((s,i)=>i).filter(i=>!A||S[i].g!=="link"),gs=[...new Set(S.filter((s,i)=>pool.includes(i)).map(s=>s.g))];
 const head=t=>`<h2>${P("Test yourself","Tástáil tú féin")}</h2>${t}`;
 const start=()=>{box.innerHTML=head(`<p>${A?P("Hear a clip from somewhere in the movement, and say what it is.","Éist le gearrthóg ó áit éigin sa ghluaiseacht, agus abair cad é.")+" "+P("The names are hidden while you play.","Bíonn na hainmneacha folaithe fad a imríonn tú."):P("Read what a listener heard, and say which section it was.","Léigh an méid a chuala éisteoir, agus abair cén chuid a bhí ann.")}</p><div class="sw-row"><button type="button" class="go" id="qs">${P("Start","Tosaigh")}</button></div>`);$("#qs").onclick=()=>{r=score=0;order=[];while(order.length<LEN)order.push(...mix(pool));if(A)A.mask(true);ask()}};
 const ask=()=>{const i=order[r],s=S[i];let opts,right;
  if(A){right=s.g;opts=mix([s.g,...mix(gs.filter(g=>g!==s.g)).slice(0,3)]).map(g=>[g,gname(id,g)])}
  else{right=i;opts=mix([i,...mix(S.map((x,j)=>j).filter(j=>j!==i&&L(S[j].l)!==L(s.l))).slice(0,3)]).map(j=>[j,L(S[j].n)])}
  const f=Math.random();
  box.innerHTML=head(`<p class="soft">${P("Question","Ceist")} ${r+1} / ${LEN}</p>${A?`<p class="sw-clue">${P("What are you hearing?","Cad atá á chloisteáil agat?")}</p><div class="sw-row"><button type="button" class="go" id="qp">${P("Play the clip","Seinn an ghearrthóg")}</button></div>`:`<p class="sw-clue">“${E(clue(s))}”</p>`}<div class="sw-opts">${opts.map(o=>`<button type="button" data-o="${o[0]}">${E(o[1])}</button>`).join("")}</div><div id="qf" role="status"></div>`);
  if(A){$("#qp").onclick=()=>A.clip(i,f);if(r)A.clip(i,f)}
  $$("[data-o]",box).forEach(b=>b.onclick=()=>{const ok=b.dataset.o===String(right);if(ok)score++;if(A)A.stop();$$("[data-o]",box).forEach(z=>{z.disabled=true;if(z.dataset.o===String(right)){z.classList.add("ok");z.style.opacity=1}});if(!ok){b.classList.add("no");b.style.opacity=1}
   $("#qf").innerHTML=`<p><b>${ok?P("Yes.","Sea."):P("Not this time.","Ní hea an uair seo.")}</b> ${E(L(s.n))}${s.b?` (${P("bar","barra")} ${s.b})`:""}. ${A?E(L(s.l)):""}</p><button type="button" class="go" id="qn">${r<LEN-1?P("Next","Ar aghaidh"):P("See my score","Féach mo scór")}</button>`;
   $("#qn").onclick=()=>{r++;if(r<LEN)ask();else{if(A)A.mask(false);box.innerHTML=head(`<p class="sw-clue">${P(`You got ${score} out of ${LEN}.`,`Fuair tú ${score} as ${LEN}.`)}</p><div class="sw-row"><button type="button" class="go" id="qs">${P("Play again","Imir arís")}</button></div>`);$("#qs").onclick=()=>{start();$("#qs").click()}}};$("#qn").focus({preventScroll:true})})};
 const clue=s=>L(s.l);
 start()}

/* ---------- which screen ---------- */
const route=()=>{const id=decodeURIComponent(location.hash.slice(1));if(Object.hasOwn(D.P,id))piece(id);else home();scrollTo(0,0)};
addEventListener("hashchange",route);route();
if(!GA)document.getElementById("n3").addEventListener("click",e=>{e.currentTarget.href="?ga"+location.hash});else document.getElementById("n3").addEventListener("click",e=>{e.currentTarget.href="./"+location.hash});
})();

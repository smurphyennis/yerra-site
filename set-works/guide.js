/* The page for the set works listening guide. Raise ?v= in index.html when these files change, so browsers do not mix old and new. data.js holds the words, times.js the recordings and when each bar or section starts.
   One Play button plays a sound file or a YouTube video, and the strip, words and seats follow it. Where no times are known, the
   student moves the strip along with Next section. */
(()=>{"use strict";
const D=SETW,T=window.SETW_T||{},Y=YMUS,GA=/^ga/i.test(document.documentElement.lang),L=a=>a[GA?1:0],P=(e,g)=>GA?g:e,app=document.getElementById("guide");
const $=(q,r=app)=>r.querySelector(q),$$=(q,r=app)=>[...r.querySelectorAll(q)],E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const mix=l=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[l[i],l[j]]=[l[j],l[i]]}return l},any=l=>l[Math.random()*l.length|0];
const mmss=s=>{s=Math.max(0,Math.floor(s));return(s/60|0)+":"+String(s%60).padStart(2,"0")};
const col=s=>D.GROUPS[s.g].c,TOPIC=id=>`../${GA?"ceol-ardteist":"leaving-cert-music"}/#${id}`;
/* pieces that can follow the music by themselves */
const timed=id=>T[id]&&(T[id].st||T[id].bt)?T[id]:null;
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
const lens=id=>{const p=D.P[id],n=p.S.length;if(timed(id))return p.S.map((s,i)=>(i<n-1?startOf(id,i+1):T[id].len)-startOf(id,i));if(p.bars)return p.S.map((s,i)=>(i<n-1?p.S[i+1].b:p.bars+1)-s.b);return p.S.map(()=>1)};
const startOf=(id,i)=>{const t=T[id];return t.st?t.st[i]:t.bt[D.P[id].S[i].b-1]};
const mini=id=>{const l=lens(id);return`<span class="sw-mini" aria-hidden="true">${D.P[id].S.map((s,i)=>`<i style="flex:${l[i].toFixed(1)} 1 0;background:${col(s)}"></i>`).join("")}</span>`};
function home(){stop();document.title=P("Set works listening guide","Treoir éisteachta na saothar dualgais")+" - Yerra";
 app.innerHTML=`<header><h1>${P("Set works listening guide","Treoir éisteachta na saothar dualgais")}</h1><p>${P("Pick a piece and press Play. The page shows you which section you are hearing, the key, and who is playing. These are the works for the 2027 and 2028 Leaving Cert.","Roghnaigh píosa agus brúigh Seinn. Taispeánann an leathanach cén chuid atá á cloisteáil agat, an gléas, agus cé atá ag seinm. Is iad seo na saothair d'Ardteist 2027 agus 2028.")}</p></header>
 <div class="sw-works">${D.WORKS.map(w=>`<section class="sw-work"><h2>${E(w.by)}</h2><p>${E(L(w.n))}, ${w.y}</p><div class="sw-list-p">${w.p.map(id=>`<a href="#${id}"><b>${E(L(D.P[id].t))}</b>${mini(id)}<small>${T[id]?P("Plays on this page","Seinntear ar an leathanach seo é"):P("Opens a recording elsewhere, and you tap along","Osclaíonn sé taifeadadh in áit eile, agus tapálann tú leis")}</small></a>`).join("")}</div></section>`).join("")}</div>
 <p class="soft credit" style="margin-top:20px">${P("Each strip is a map of the piece. The same colour means the same music coming back.","Is léarscáil den phíosa é gach stríoc. Ciallaíonn an dath céanna go bhfuil an ceol céanna ag filleadh.")}</p>`}

/* ---------- a piece ---------- */
function piece(id){stop();const p=D.P[id],S=p.S,n=S.length,A=timed(id),V=T[id].yt,w=D.WORKS.find(x=>x.p.includes(id)),hidden={on:false};
 document.title=w.by+", "+L(p.t)+" - Yerra";
 const groups=[...new Set(S.map(s=>s.g))],anyBar=!!p.bars;
 app.innerHTML=`<a class="sw-back" href="#">← ${P("All set works","Gach saothar dualgais")}</a><header><h1>${E(w.by)}, ${E(L(p.t))}</h1></header>
 <ul class="sw-facts">${p.facts.map((f,i)=>i%2?"":`<li><b>${E(L(f))}:</b> ${E(L(p.facts[i+1]))}</li>`).join("")}</ul>
 <section class="sw-hall" aria-label="${P("Follow the music","Lean an ceol")}">
  <div class="sw-vid" id="vid" hidden></div>
  <div class="sw-ctl" id="ctl"></div>
  <p class="sw-how" id="how" role="status"></p>
  <div class="sw-ribbon" id="rib" role="group" aria-label="${P("Sections, in order","Codanna, in ord")}"></div>
  ${A?`<label class="vh" for="seek">${P("Place in the recording","Áit sa taifeadadh")}</label><input class="sw-seek" id="seek" type="range" min="0" max="${A.len.toFixed(1)}" step="0.5" value="0">`:""}
  <div class="sw-top"><div class="sw-now"><div class="sw-chips" id="chips"></div><h2 id="nm"></h2><p id="ls"></p></div><div class="sw-stage" id="stage"></div></div>
  <ul class="sw-key" id="gk">${groups.map(g=>`<li><i style="background:${D.GROUPS[g].c}"></i>${E(gname(id,g))}</li>`).join("")}</ul>
  <p class="sw-credit">${A?A.credit[GA?1:0]+" ":""}${P("Lit seats show who is playing. The number of dots is only a guide.","Léiríonn na suíocháin lasta cé atá ag seinm. Níl i líon na bponcanna ach treoir.")}</p>
  <div class="sw-row">${(p.rec||[]).map(r=>`<a class="sw-ext" href="${r[1]}" target="_blank" rel="noopener">${E(L(r[0]))}</a>`).join("")}</div>
 </section>
 ${p.tunes.length?`<section class="card"><h2>${P("Learn the themes","Foghlaim na téamaí")}</h2><div class="sw-tunes" id="tunes"></div><p class="soft">${P("Theme sounds: tonejs-instruments by N. Brosowsky","Fuaimeanna na dtéamaí: tonejs-instruments le N. Brosowsky")} (<a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>).</p></section>`:""}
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
   chips.innerHTML=h?`<span>${P("Which section is this?","Cén chuid í seo?")}</span>`:`<span><i style="background:${col(s)}"></i>${E(gname(id,s.g))}</span><span>${id==="deane"?P("Anchor: ","Ancaire: "):s.k==="–"?"":P("Key: ","Gléas: ")}${E(kname(s.k))}</span>${anyBar?'<span class="bno"></span>':""}`;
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

 const how=t=>{$("#how").textContent=t};
 const lost=()=>{$("#play").textContent=P("Play","Seinn");how(V?P("The recording didn't load here. You can open it on YouTube with the button at the end of this box.","Níor lódáil an taifeadadh anseo. Is féidir é a oscailt ar YouTube leis an gcnaipe ag bun an bhosca seo."):P("The music didn't load. Check your connection and press Play again.","Níor lódáil an ceol. Seiceáil do nasc agus brúigh Seinn arís."))};
 const hint=V?" "+P("The recording comes from YouTube, which loads when you press Play.","Tagann an taifeadadh ó YouTube, a lódálann nuair a bhrúnn tú Seinn."):"";
 const a=V?tube(V,$("#vid"),()=>{$("#play").textContent=P("Play","Seinn");how(P("Press the play sign on the video to start it.","Brúigh an comhartha seinnte ar an bhfíseán chun é a thosú."))}):new Audio();
 if(!V){a.preload="metadata";a.src=A.src}
 off.push(()=>{a.pause();if(V)a.destroy();else{a.removeAttribute("src");a.load()}});
 if(A)follows();else steps();
 function follows(){let until=0;const st0=S.map((s,i)=>startOf(id,i));ribbon(lens(id));
  $("#ctl").innerHTML=`<button type="button" class="go sw-play" id="play"></button><button type="button" id="bk">${P("Back 10 s","Siar 10 s")}</button><button type="button" id="ag">${P("Hear this section again","Éist leis an gcuid seo arís")}</button><button type="button" id="hd" aria-pressed="false">${P("Hide the names","Folaigh na hainmneacha")}</button><span class="sw-clock" id="ck"></span>`;
  const at=t=>{let i=n-1;while(i>0&&t<st0[i]-.02)i--;return i},pl=()=>{const b=$("#play");if(b){b.textContent=a.paused?P("Play","Seinn"):P("Pause","Sos");b.classList.toggle("on",!a.paused)}};
  const show=()=>{const t=a.currentTime,i=at(t);let bar=0;if(A.bt){let lo=0,hi=A.bt.length-1;while(lo<hi){const m=(lo+hi+1)>>1;A.bt[m]<=t+.02?lo=m:hi=m-1}bar=lo+1}
   say(i,bar);const e=i<n-1?st0[i+1]:A.len;head(i,(t-st0[i])/(e-st0[i]));lit=!a.paused&&A.who&&bar?barSeats(A,bar):null;light(lit||seatsOf(i));
   $("#seek").value=t;$("#ck").textContent=mmss(t)+" / "+mmss(A.len);if(until&&t>=until){until=0;a.pause()}};
  const loop=()=>{show();if(!a.paused)raf=requestAnimationFrame(loop)};
  const go=(t,to=0)=>{halt();until=to;a.currentTime=Math.max(0,t);show();start()};
  const start=()=>{if(V&&!a.ready)$("#play").textContent=P("Loading…","Á lódáil…");how(a.paused?HOW:"");a.play().catch(e=>{if(e&&e.name==="AbortError")return;lost()})};
  const HOW=P("Press Play. The strip, the words and the seats follow the music. Press any part of the strip to jump there.","Brúigh Seinn. Leanann an stríoc, na focail agus na suíocháin an ceol. Brúigh aon chuid den stríoc chun léim ann.")+hint;how(HOW);
  on(a,"play",()=>{pl();how("");cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)});on(a,"pause",()=>{pl();show()});on(a,"ended",()=>{pl();show()});on(a,"seeked",show);
  $("#play").onclick=()=>{if(a.paused)go(a.ended?0:a.currentTime);else a.pause()};$("#bk").onclick=()=>{until=0;a.currentTime=Math.max(0,a.currentTime-10)};$("#ag").onclick=()=>go(st0[at(a.currentTime)]);
  $("#hd").onclick=e=>{hidden.on=!hidden.on;e.currentTarget.setAttribute("aria-pressed",hidden.on);e.currentTarget.textContent=hidden.on?P("Show the names","Taispeáin na hainmneacha"):P("Hide the names","Folaigh na hainmneacha");$("#gk").hidden=hidden.on;$$("button",rib).forEach((b,i)=>{b.style.background=hidden.on?"#8b7fa8":"";b.setAttribute("aria-label",hidden.on?P("Section ","Cuid ")+(i+1):L(S[i].n))});cur=-1;fitNames();show()};
  $("#seek").oninput=e=>{until=0;a.currentTime=+e.target.value};
  rib.onclick=e=>{const b=e.target.closest("button");if(!b)return;const i=+b.dataset.i;if(hidden.on){hidden.peek=i;$("#nm").textContent=L(S[i].n);$("#ls").textContent=L(S[i].l);b.style.background="";if(!a.paused&&i===at(a.currentTime))return}go(st0[i])};
  $$("[data-clip]").forEach(b=>b.onclick=()=>{const i=+b.dataset.clip;$(".sw-hall").scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});go(st0[i],Math.min(st0[i]+22,i<n-1?st0[i+1]:A.len))});
  quiz(id,V?null:{clip:(i,f)=>{halt();const e=i<n-1?st0[i+1]:A.len,len=Math.min(12,e-st0[i]-.3),s=st0[i]+Math.min(f,.6)*Math.max(0,Math.min(e-st0[i]-len-.3,20));until=0;a.currentTime=s;until=s+len;start()},stop:()=>{until=0;a.pause()},mask:v=>{if(v!==hidden.on)$("#hd").click()}});
  onplayTune=()=>a.pause();pl();say(0);show()}

/* no times are known for this recording, so the student moves the strip along */
 function steps(){let i=0;ribbon(lens(id));
  $("#ctl").innerHTML=`<button type="button" class="go sw-play" id="play"></button><button type="button" id="nx">${P("Next section","An chéad chuid eile")} ▸</button><button type="button" id="pv">◂ ${P("Back a section","Siar cuid amháin")}</button>`;
  const HOW=P("Press Play. This recording can't move the strip by itself, so press Next section each time you hear the music change.","Brúigh Seinn. Ní féidir leis an taifeadadh seo an stríoc a bhogadh leis féin, mar sin brúigh An chéad chuid eile gach uair a chloiseann tú an ceol ag athrú.")+hint;how(HOW);
  const to=j=>{i=Math.max(0,Math.min(n-1,j));say(i);light(seatsOf(i));$("#nx").disabled=i===n-1;$("#pv").disabled=!i},pl=()=>{const b=$("#play");b.textContent=a.paused?P("Play","Seinn"):P("Pause","Sos");b.classList.toggle("on",!a.paused)};
  $("#play").onclick=()=>{if(!a.paused){a.pause();return}halt();if(a.ended){a.currentTime=0;to(0)}if(!a.ready)$("#play").textContent=P("Loading…","Á lódáil…");how(HOW);a.play().catch(lost)};
  $("#nx").onclick=()=>to(i+1);$("#pv").onclick=()=>to(i-1);rib.onclick=e=>{const b=e.target.closest("button");if(b)to(+b.dataset.i)};
  on(a,"play",pl);on(a,"pause",pl);on(a,"ended",pl);onplayTune=()=>a.pause();pl();to(0);quiz(id,null)}

 drawStage();
 $$("[data-ans]").forEach(b=>b.onclick=()=>{const a=$("#ans"+b.dataset.ans);a.hidden=!a.hidden;b.setAttribute("aria-expanded",!a.hidden);b.textContent=a.hidden?P("Show the answer","Taispeáin an freagra"):P("Hide the answer","Folaigh an freagra")});
 const tn=tunes(p);halt=()=>tn.halt();
 let rw=0,wide=innerWidth;const ro=()=>{if(innerWidth===wide)return;wide=innerWidth;clearTimeout(rw);rw=setTimeout(()=>{drawStage();fitNames();tn.draw()},150)};on(window,"resize",ro);requestAnimationFrame(fitNames);if(document.fonts)document.fonts.ready.then(()=>{if(rib.isConnected)fitNames()});
 stop=()=>{cancelAnimationFrame(raf);clearTimeout(rw);tn.halt();off.forEach(f=>f());off=[];stop=()=>{}};
}
let onplayTune=()=>{};

/* ---------- a YouTube video that answers to the same names as an <audio>. Nothing is fetched from YouTube before play() ---------- */
let YTAPI=null;const ytapi=()=>YTAPI||(YTAPI=new Promise((ok,no)=>{if(window.YT&&YT.Player)return ok();window.onYouTubeIframeAPIReady=ok;const s=document.createElement("script");s.src="https://www.youtube.com/iframe_api";s.onerror=()=>{YTAPI=null;s.remove();no(Error("api"))};document.head.append(s)}));
function tube(vid,box,stuck){const o=new EventTarget(),say=e=>o.dispatchEvent(new Event(e));let y=null,made=null,want=0,held=0,gone=false,nag=0;o.paused=true;o.ended=false;o.ready=false;
 /* after a jump the player reports the old time for a moment */
 Object.defineProperty(o,"currentTime",{get(){if(!o.ready)return want;const t=y.getCurrentTime()||0;if(held){if(Math.abs(t-want)<1.5||performance.now()>held)held=0;else return want}return t},set(t){want=t;o.ended=false;if(o.ready){held=performance.now()+2500;y.seekTo(t,true)}say("seeked")}});
 const make=()=>ytapi().then(()=>new Promise((ok,no)=>{if(gone)return;box.hidden=false;const d=document.createElement("div");box.replaceChildren(d);const slow=setTimeout(()=>no(Error("slow")),15000);
  y=new YT.Player(d,{videoId:vid,width:"100%",height:"100%",playerVars:{autoplay:1,playsinline:1,rel:0,start:Math.floor(want)},events:{
   onReady(){clearTimeout(slow);if(gone)return;o.ready=true;if(want){held=performance.now()+2500;y.seekTo(want,true)}y.playVideo();nag=setTimeout(()=>{if(o.paused&&!gone)stuck()},4000);ok()},
   onError(){clearTimeout(slow);clearTimeout(nag);o.ready=false;no(Error("video"))},
   onStateChange(e){if(gone)return;if(e.data===1){clearTimeout(nag);o.paused=o.ended=false;say("play")}else if(e.data===2){o.paused=true;say("pause")}else if(e.data===0){o.paused=o.ended=true;say("ended")}}}})}));
 o.play=()=>{if(o.ready){y.playVideo();return Promise.resolve()}if(!made)made=make().catch(e=>{made=null;box.hidden=true;box.replaceChildren();y=null;throw e});return made};
 o.pause=()=>{if(o.ready&&!gone)y.pauseVideo()};o.destroy=()=>{gone=true;clearTimeout(nag);try{y&&y.destroy()}catch(e){}y=null;o.ready=false};return o}
/* the seats that play in one bar: two hex digits for each bar in times.js, one bit for each seat */
const BITS=["fl","cl","bn","hn","p","vn","va","vc"],barSeats=(A,b)=>{const m=parseInt(A.who.substr((b-1)*2,2),16)||0;return BITS.filter((k,i)=>m>>i&1)};
const GN={berlioz2:{t1:["Waltz theme","Téama an válsa"],t2:["Other waltz tunes","Foinn válsa eile"]},mozart2:{dev:["Section B","Cuid B"]},berlioz4:{dev:["Themes together","Téamaí le chéile"]},deane:{t1:["Seagull melody","Séis na faoileáin"],t2:["Danse macabre","Danse macabre"],t3:["Dies irae","Dies irae"]},
 beatles1:{t1:["Verse","Véarsa"],t2:["Chorus","Curfá"],link:["Interlude","Eadarlúid"]},beatles2:{t1:["Verse","Véarsa"],t2:["Chorus","Curfá"]},beatles3:{t1:["Verse","Véarsa"],t2:["Bridge","Droichead"]},mozart3:{t1:["Theme 1 (refrain)","Téama 1 (loinneog)"],t2:["Second subject","An dara hábhar"],t3:["Clarinet theme","Téama na cláirnéide"],dev:["Middle section","Cuid láir"],link:["Piano's idea and runs","Smaoineamh agus reathaí an phianó"]}};
const gname=(id,g)=>L((GN[id]&&GN[id][g])||D.GROUPS[g].n);
const short=(id,s)=>{const n=L(s.n);return n.length<16?n:gname(id,s.g)};
/* "F♯m → A" in words */
const kname=k=>k==="–"?P("no key","gan gléas"):k.replace(/([A-G][♯♭]?)(m?)( \(V\))?/g,(_,a,m,v)=>a+(v?P(" (the dominant)"," (an ceannasach)"):/^(G|D|E♭|C|A)$/.test(a)&&location.hash==="#deane"?"":m?P(" minor"," mion"):P(" major"," mór")));

/* ---------- the themes ---------- */
/* each theme is a sound file, audio/<id>.mp3, made with music-studio/sound.js from the notes in data.js. The first note is at 0.1 s */
function tunes(p){const box=$("#tunes");let now=null,busy=-1,raf=0;
 const halt=()=>{cancelAnimationFrame(raf);if(now){now.pause();now=null}busy=-1;if(box){$$("[data-tune]",box).forEach(b=>{b.textContent=P("Play","Seinn")});$$("g.hit",box).forEach(g=>g.classList.remove("hit"))}};
 if(!box)return{halt(){},draw(){}};
 const N=p.tunes.map(t=>D.NOTES[t.id].map(([t,d,p,x])=>({t,d,p,x,m:Y.midi(p,x)})));
 const AU=p.tunes.map(t=>{const a=new Audio();a.preload="auto";a.src=`audio/${t.id}.mp3`;return a});
 box.innerHTML=p.tunes.map((t,i)=>`<div class="sw-tune"><h3>${E(L(t.n))}</h3><p>${E(L(t.d))}</p><div id="sc${i}"></div><div class="sw-row"><button type="button" class="go" data-tune="${i}">${P("Play","Seinn")}</button><label class="ck"><input type="checkbox" data-slow="${i}">${P("Slow","Mall")}</label></div><p id="nos${i}" role="status"></p></div>`).join("");
 const draw=()=>{const w=Math.max(260,box.clientWidth),z=w<520?.86:1.05;p.tunes.forEach((t,i)=>{$("#sc"+i).innerHTML=Y.staff({metre:t.m,sig:t.sig,bars:t.bars,notes:N[i],width:w,scale:z,clef:t.clef,room:t.room,label:E(L(t.n))+", "+P("sheet music","ceol scríofa")})})};
 const rate=i=>$(`[data-slow="${i}"]`).checked?.6:1;
 box.onchange=e=>{const i=e.target.dataset.slow;if(i!==undefined)AU[i].playbackRate=rate(i)};
 box.onclick=e=>{const b=e.target.closest("[data-tune]");if(!b)return;const i=+b.dataset.tune,same=busy===i;halt();if(same)return;onplayTune();
  const t=p.tunes[i],a=AU[i],q=60/t.bpm/(t.m==="6/8"||t.m==="3/8"?6:4),z=N[i][0].t,msg=$("#nos"+i);busy=i;now=a;b.textContent=P("Stop","Stad");msg.textContent="";
  if(a.error)a.load();try{a.currentTime=0}catch(x){}a.playbackRate=rate(i);a.onended=halt;
  a.play().catch(x=>{if(now!==a||x.name==="AbortError")return;halt();msg.textContent=P("The sound didn't load. Check your connection and press Play again.","Níor lódáil an fhuaim. Seiceáil do nasc agus brúigh Seinn arís.")});
  let was=-1;const step=()=>{if(now!==a)return;const at=(a.currentTime-.1)/q+z;let j=N[i].length-1;while(j>=0&&N[i][j].t>at+.01)j--;if(j!==was){was=j;$$(`#sc${i} g.hit`).forEach(g=>g.classList.remove("hit"));if(j>=0)$$(`#sc${i} g[data-i="${j}"]`).forEach(g=>g.classList.add("hit"))}raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)};
 draw();return{halt,draw}}

/* ---------- test yourself: a clip to name, or a description where there is no recording here ---------- */
function quiz(id,A){const S=D.P[id].S,box=$("#quiz"),LEN=5;let r=0,score=0,order=[];
 /* only ask about music that can be told apart by ear: links are left out when there is a recording */
 const pool=S.map((s,i)=>i).filter(i=>!A||S[i].g!=="link"&&S[i].g!=="cad"),gs=[...new Set(S.filter((s,i)=>pool.includes(i)).map(s=>s.g))];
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

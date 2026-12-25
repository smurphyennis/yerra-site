/* Oral practice. Questions are in fr.js, de.js, ga.js and ru.js. ?l=fr picks the language, &y=jc Junior Cycle, &ga the Irish
   wording, and #famille or #mock opens a topic or the mock oral. Recordings stay in this page's memory and are never sent anywhere. */
(()=>{"use strict";
const el=document.getElementById("oral"),qs=new URLSearchParams(location.search),ga=qs.has("ga")?1:0,D=globalThis.ORAL;
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* French puts a space before ? ! : ; which must not break onto a new line */
const N=s=>E(s).replace(/ ([?!:;»])/g,"\u00a0$1");
const W={title:["Oral practice","Cleachtadh don scrúdú cainte"],lead:["Hear a question, answer it against the clock, then play back your recording and compare it with a sample answer. Nothing is marked.","Éist le ceist, freagair í in aghaidh an chloig, ansin éist le do thaifeadadh féin agus cuir i gcomparáid é le freagra samplach. Ní thugtar marcanna."],
lang:["Language","Teanga"],level:["Level","Leibhéal"],lc:["Leaving Cert","Ardteist"],jc:["Junior Cycle","An tSraith Shóisearach"],
time:["Time to answer","Am chun freagra a thabhairt"],secs:["seconds","soicind"],noclock:["No clock","Gan clog"],show:["Always show the question in writing","Taispeáin an cheist i scríbhinn i gcónaí"],
mock:["Mock oral","Scrúdú cainte bréige"],mockd:["%n questions from different topics, one after another. You hear your answers back at the end.","%n ceist ó thopaicí éagsúla, ceann i ndiaidh a chéile. Cloisfidh tú do fhreagraí ag an deireadh."],
pick:["Or practise one topic","Nó cleacht topaic amháin"],nq:["%n questions","%n cheist"],set:["Set topic for 2027","Topaic leagtha síos do 2027"],
novoice:["This device has no %l voice, so each question is shown in writing. Ask a friend to read it out to you, or read it aloud yourself first.","Níl guth %l ar an ngléas seo, mar sin taispeántar gach ceist i scríbhinn. Iarr ar chara í a léamh duit, nó léigh os ard í tú féin ar dtús."],
voice:["The questions are read by your device's own voice, so they can sound a little robotic.","Is é guth do ghléis féin a léann na ceisteanna, mar sin d'fhéadfadh fuaim róbatach a bheith orthu."],
priv:["Your recordings stay on this device. They're never sent anywhere, and they disappear when you leave this page. Save any you want to keep.","Fanann do thaifeadtaí ar an ngléas seo. Ní sheoltar áit ar bith iad, agus imíonn siad nuair a fhágann tú an leathanach. Sábháil aon cheann is mian leat a choinneáil."],
back:["All topics","Na topaicí ar fad"],of:["Question %a of %b","Ceist %a as %b"],ask:["Ask me the question","Cuir an cheist orm"],again:["Hear it again","Éist arís"],slow:["Slower","Níos moille"],see:["Show the question","Taispeáin an cheist"],mean:["What does it mean?","Cad is brí leis?"],
task:["Your task:","Do thasc:"],listen:["Listen to the question.","Éist leis an gceist."],start:["Record my answer","Taifead mo fhreagra"],startno:["Start the clock","Cuir tús leis an gclog"],stop:["I've finished","Tá mé críochnaithe"],left:["seconds left","soicind fágtha"],gone:["seconds","soicind"],wait:["Allow the microphone if your browser asks.","Tabhair cead don mhicreafón má iarrann an brabhsálaí ort é."],
nomic:["The microphone isn't available, so you can still answer aloud against the clock but there will be no recording. To record, allow the microphone for yerra.ie in your browser's settings.","Níl an micreafón ar fáil. Is féidir leat freagra a thabhairt os ard in aghaidh an chloig fós, ach ní bheidh taifeadadh ann. Chun taifeadadh a dhéanamh, tabhair cead don mhicreafón do yerra.ie i socruithe an bhrabhsálaí."],
mine:["Your answer","Do fhreagra"],play:["Play my answer","Seinn mo fhreagra"],stopp:["Stop","Stop"],redo:["Answer again","Freagair arís"],save:["Save recording","Sábháil an taifeadadh"],quiet:["The recording is very quiet or empty. Check that your microphone is on, or move closer to it.","Tá an taifeadadh an-chiúin nó folamh. Cinntigh go bhfuil do mhicreafón ar siúl, nó bog níos gaire dó."],timeup:["Time was up, so the recording stopped.","Bhí an t-am istigh, mar sin stop an taifeadadh."],none:["No recording for this one.","Níl aon taifeadadh ann don cheann seo."],
sample:["A sample answer","Freagra samplach"],samplen:["Use it for ideas, and change the details to suit your own life.","Bain smaointe as, agus athraigh na sonraí le go n-oirfidh siad do do shaol féin."],hear:["Hear it","Éist leis"],eng:["Show the English","Taispeáin an Béarla"],useful:["Phrases to reuse","Frásaí le hathúsáid"],
check:["Listen back for these","Éist arís agus seiceáil"],tips:[["Did you answer the question that was asked?","Did you say more than one sentence, and give a reason or an example?","Were your verbs in the right tense?","Which phrase from the sample could you use next time?"],["Ar fhreagair tú an cheist a cuireadh ort?","An ndúirt tú níos mó ná abairt amháin, agus ar thug tú cúis nó sampla?","An raibh na briathra san aimsir cheart agat?","Cén frása ón sampla a d'fhéadfá a úsáid an chéad uair eile?"]],
next:["Next question","An chéad cheist eile"],fin:["See all my answers","Féach ar mo fhreagraí go léir"],done:["Your answers","Do fhreagraí"],doned:["Play each one back, then open the sample answer and compare.","Seinn gach ceann, ansin oscail an freagra samplach agus déan comparáid."],over:["Start again","Tosaigh arís"],skip:["Skip","Scipeáil"]};
const T=(k,o)=>W[k][ga].replace(/%(\w)/g,(m,c)=>o&&c in o?o[c]:m);
const LS=ga?["Fraincis","Gearmáinis","Gaeilge","Rúisis"]:["French","German","Irish","Russian"],OF=["Fraincise","Gearmáinise","Gaeilge","Rúisise"],KEYS=["fr","de","ga","ru"];
const PAGE={fr:["leaving-cert-french","junior-cycle-french"],de:["leaving-cert-german","junior-cycle-german"],ga:["leaving-cert-irish","junior-cycle-irish"],ru:["leaving-cert-russian"]};
let l=KEYS.includes(qs.get("l"))?qs.get("l"):"fr",y=qs.get("y")==="jc"?"jc":"lc",mic=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
let opt={secs:null,show:false};try{opt={...opt,...JSON.parse(localStorage.getItem("yerra-oral")||"{}")}}catch(e){}
const keep=()=>{try{localStorage.setItem("yerra-oral",JSON.stringify(opt))}catch(e){}};
if(!D[l][y])y="lc";
const secs=()=>opt.secs??(y==="jc"?30:45),topics=()=>D[l][y];

/* ---- speech: the voices already on the device ---- */
const synth=window.speechSynthesis||null;let kept=[];
const voice=()=>{if(!synth)return null;const c=D[l].code,v=synth.getVoices().filter(x=>x.lang.slice(0,2).toLowerCase()===l);return v.find(x=>x.lang.replace("_","-")===c)||v[0]||null};
/* Some phones list no voices at all but still speak, so only a list without this language counts as "no". */
const canSay=()=>!!synth&&(!!voice()||(!synth.getVoices().length&&l!=="ga"));
function say(t,slow){hush();if(!canSay())return;const v=voice();
 /* Chrome stops long passages part way, so send one sentence at a time. */
 kept=(t.match(/[^.!?…]+[.!?…]*["»]?/g)||[t]).map(x=>x.trim()).filter(Boolean).map(x=>{const u=new SpeechSynthesisUtterance(x);u.lang=D[l].code;if(v)u.voice=v;u.rate=slow?.65:.92;return u});kept.forEach(u=>synth.speak(u))}
function hush(){if(synth)synth.cancel();if(player){player.pause();player.onpause&&player.onpause();player=null}}
let player=null;
function playBtn(b,url){const idle=()=>{b.textContent=T("play");b.dataset.on=""};
 b.onclick=()=>{if(b.dataset.on){hush();return}hush();const a=new Audio(url);player=a;b.dataset.on="1";b.textContent=T("stopp");a.onended=a.onpause=()=>{idle();a.onpause=a.onended=null;if(player===a)player=null};a.play().catch(()=>a.onpause&&a.onpause())}}

/* ---- one recording: resolves when it stops ---- */
let live=null;
const drop=()=>{if(live){live.cancel();live=null}};
async function record(onStart,onTick){const me={off:false,cancel(){me.off=true;me.end&&me.end()}};live=me;let stream=null,rec=null,ctx=null,peak=0,buf,an;const parts=[],limit=secs();
 if(mic){try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){mic=false}
  if(me.off){stream&&stream.getTracks().forEach(t=>t.stop());return null}}
 if(stream){try{const type=["audio/webm;codecs=opus","audio/mp4","audio/webm"].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t));rec=new MediaRecorder(stream,type?{mimeType:type}:{});rec.ondataavailable=e=>e.data.size&&parts.push(e.data);
   try{ctx=new(window.AudioContext||window.webkitAudioContext)();an=ctx.createAnalyser();an.fftSize=1024;ctx.createMediaStreamSource(stream).connect(an);buf=new Uint8Array(1024);ctx.resume&&ctx.resume()}catch(e){an=null}
   rec.start()}catch(e){stream.getTracks().forEach(t=>t.stop());stream=rec=null;mic=false}}
 const t0=performance.now();let up=false;onStart(!!rec);
 await new Promise(r=>{let id=0;me.end=()=>{clearInterval(id);r()};
  id=setInterval(()=>{const s=(performance.now()-t0)/1000;let lv=0;if(an){an.getByteTimeDomainData(buf);for(const x of buf)lv=Math.max(lv,Math.abs(x-128)/128);peak=Math.max(peak,lv)}onTick(s,limit,lv);if(limit&&s>=limit){up=true;me.end()}},100)});
 const len=(performance.now()-t0)/1000,heard=!an||ctx.state!=="running"||peak>.03;
 if(rec&&rec.state!=="inactive")await new Promise(r=>{rec.onstop=r;rec.onerror=r;rec.stop()});
 stream&&stream.getTracks().forEach(t=>t.stop());ctx&&ctx.close&&ctx.close().catch(()=>{});
 if(live===me)live=null;if(me.off)return null;
 const blob=rec&&parts.length?new Blob(parts,{type:rec.mimeType||parts[0].type}):null;
 return{url:blob?URL.createObjectURL(blob):null,ext:blob&&/mp4/.test(blob.type)?"m4a":"webm",up,heard,len}}

/* ---- screens ---- */
const top=()=>{scrollTo(0,0);const h=el.querySelector("h1,h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}};
const url=h=>{const p=new URLSearchParams();p.set("l",l);if(y==="jc")p.set("y","jc");if(ga)p.set("ga","");history.replaceState(null,"","?"+p.toString().replace("ga=","ga")+(h?"#"+h:""));links()};
function links(){const i=y==="jc"?1:0,a=document.getElementById("n1"),n=document.getElementById("n3"),o=new URLSearchParams();a.href="../"+(PAGE[l][i]||PAGE[l][0])+"/";a.textContent=(ga?["Ardteist: ","Sraith Shóisearach: "]:["Leaving Cert ","Junior Cycle "])[i]+LS[KEYS.indexOf(l)];o.set("l",l);if(y==="jc")o.set("y","jc");n.href="?"+o+(ga?"":"&ga");n.textContent=ga?"English":"Gaeilge";n.lang=ga?"en":"ga"}
const mockN=()=>Math.min(8,topics().filter(t=>!t.role).length);
function free(){(S?S.q:[]).forEach(x=>x.r&&x.r.url&&URL.revokeObjectURL(x.r.url))}
let S=null;
function home(focus){drop();hush();free();S=null;url();const n=ga?OF[KEYS.indexOf(l)]:LS[KEYS.indexOf(l)];
 const seg=(lab,list,cur)=>`<div class="seg" role="group" aria-label="${lab}">${list.map(([k,t,g])=>`<button type="button" data-k="${k}" aria-pressed="${k===cur}"${g?` lang="${g}"`:""}>${t}</button>`).join("")}</div>`;
 el.innerHTML=`<h1>${T("title")}</h1><p class="lead">${T("lead")}</p>${seg(T("lang"),KEYS.map((k,i)=>[k,LS[i]]),l)}${D[l].jc?seg(T("level"),["lc","jc"].map(k=>[k,T(k)]),y):""}
<div class="set"><label>${T("time")} <select id="tm">${[20,30,45,60,90,0].map(s=>`<option value="${s}"${s===secs()?" selected":""}>${s?s+" "+T("secs"):T("noclock")}</option>`).join("")}</select></label>${canSay()?`<label><input type="checkbox" id="sh"${opt.show?" checked":""}> ${T("show")}</label>`:""}</div>
${canSay()?"":`<p class="note">${T("novoice",{l:n})}</p>`}
<button type="button" class="mock"><b>${T("mock")}</b><span>${T("mockd",{n:mockN()})}</span></button>
<h2>${T("pick")}</h2><ul class="topics">${topics().map((t,i)=>`<li><button type="button" data-t="${i}"><b lang="${l}">${N(t.t[0])}</b>${l==="ga"&&ga?"":`<span${ga?' lang="en"':""}>${E(t.t[1])}</span>`}${t.set?`<i>${T("set")}</i>`:""}</button></li>`).join("")}</ul>
<p class="soft">${canSay()?T("voice")+" ":""}${T("priv")}</p>`;
 el.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(D[k]){l=k;if(!D[l][y])y="lc"}else y=k;home();el.querySelector(`.seg [data-k="${k}"]`).focus()});
 el.querySelector("#tm").onchange=e=>{opt.secs=+e.target.value;keep()};const sh=el.querySelector("#sh");if(sh)sh.onchange=()=>{opt.show=sh.checked;keep()};
 el.querySelector(".mock").onclick=()=>mock(true);el.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>topic(topics()[b.dataset.t],true));
 if(focus)top()}
const begin=(q,id,m,go)=>{free();S={i:0,mock:m,q:q.map(([d,t])=>({d,t,r:null})),id};url(id);question(go)};
const topic=(t,go)=>begin(t.q.map(d=>[d,t]),t.id,false,go);
function mock(go){const ts=topics().filter(t=>!t.role),first=ts[0],pick=t=>t.q[Math.random()*t.q.length|0],rest=ts.slice(1).map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).slice(0,mockN()-1);
 begin([[first.q[0],first],...rest.map(t=>[t.id==="document"?t.q[0]:pick(t),t])],"mock",true,go)}
const bar=()=>`<div class="bar"><button type="button" id="bk">${T("back")}</button><span class="soft">${T("of",{a:S.i+1,b:S.q.length})}</span></div>`;
const bye=()=>{el.querySelector("#bk").onclick=()=>home(true)};

/* go: ask the question straight away. Only after a press, since browsers block speech on a page nobody has touched. */
function question(go){drop();hush();const it=S.q[S.i],d=it.d,can=canSay();let shown=!can||opt.show;
 el.innerHTML=`${bar()}<section class="card ask"><h2 lang="${l}">${S.mock?T("mock"):N(it.t.t[0])}</h2><p class="soft" id="st"></p>${d[5]?`<p class="cue"${ga?' lang="en"':""}><b>${T("task")}</b> ${E(d[5])}</p>`:""}
<p class="q" lang="${l}" id="qt"></p><p class="en" id="qe" lang="en" hidden>${E(d[1])}</p><div id="ctl"></div></section>`;bye();
 if(S.mock)el.querySelector("h2").removeAttribute("lang");
 const $=s=>el.querySelector(s),text=()=>{$("#qt").innerHTML=shown?N(d[0]):"";$("#qt").hidden=!shown};text();
 const ready=asked=>{$("#st").textContent=can?T("listen"):"";
  $("#ctl").innerHTML=asked?`<div class="row">${can?`<button type="button" id="ag">${T("again")}</button><button type="button" id="sl">${T("slow")}</button>`:""}${shown?"":`<button type="button" id="se">${T("see")}</button>`}<button type="button" id="me">${T("mean")}</button></div><div class="row" style="margin-top:22px"><button type="button" class="mic" id="go">${T(mic?"start":"startno")}</button></div>${mic?"":`<p class="note" style="margin:16px 0 0">${T("nomic")}</p>`}`:`<div class="row"><button type="button" class="go" id="as">${T("ask")}</button></div>`;
  const on=(s,f)=>{const b=$(s);if(b)b.onclick=f};
  on("#as",()=>{ready(true);say(d[0]);$("#go").focus()});on("#ag",()=>say(d[0]));on("#sl",()=>say(d[0],true));on("#se",()=>{shown=true;text();$("#se").remove();$("#go").focus()});on("#me",()=>{shown=true;text();$("#qe").hidden=false;$("#me").remove();const s=$("#se");s&&s.remove();$("#go").focus()});on("#go",answer)};
 const answer=async()=>{hush();$("#st").textContent="";$("#ctl").innerHTML=`<p role="status">${mic?T("wait"):""}</p>`;let num,ring,lvl;const C=2*Math.PI*84;
  const r=await record(rec=>{$("#ctl").innerHTML=`<div class="clock"><svg viewBox="0 0 190 190" aria-hidden="true"><circle cx="95" cy="95" r="84"/><circle class="run" cx="95" cy="95" r="84" stroke-dasharray="${C}"/></svg><div role="timer"><span></span><small>${T(secs()?"left":"gone")}</small></div></div>${rec?'<div class="level" aria-hidden="true"><i></i></div>':""}<div class="row"><button type="button" class="mic" id="en">${T("stop")}</button></div>${rec||mic?"":`<p class="note" style="margin:16px 0 0">${T("nomic")}</p>`}`;num=$(".clock span");ring=$(".run");lvl=$(".level i");$("#en").onclick=()=>live&&live.end();$("#en").focus({preventScroll:true});$("#ctl").scrollIntoView({block:"nearest"})},
   (s,lim,lv)=>{const n=lim?Math.max(0,Math.ceil(lim-s)):Math.floor(s);if(num.textContent!==String(n))num.textContent=n;ring.style.strokeDashoffset=lim?C*Math.min(1,s/lim):0;if(lvl)lvl.style.transform=`scaleX(${Math.min(1,lv*1.6)})`});
  if(!r)return;if(it.r&&it.r.url)URL.revokeObjectURL(it.r.url);it.r=r;S.mock?next():review()};
 ready(!!go);top();if(go)say(d[0])}
function next(){if(S.i+1<S.q.length){S.i++;question(true)}else finish()}

const marked=(a,ph)=>{let h=N(a);for(const [p] of ph){const k=N(p),i=h.toLowerCase().indexOf(k.toLowerCase());if(i>=0)h=h.slice(0,i)+"<mark>"+h.slice(i,i+k.length)+"</mark>"+h.slice(i+k.length)}return h};
const own=(it,i)=>`<div class="row">${it.r&&it.r.url?`<button type="button" class="go" data-p="${i}">${T("play")}</button><a href="${it.r.url}" download="${l}-${it.t.id}-${i+1}.${it.r.ext}">${T("save")}</a>`:`<span class="soft">${T("none")}</span>`}</div>${it.r&&it.r.url&&!it.r.heard?`<p class="note" style="margin:12px 0 0">${T("quiet")}</p>`:""}`;
const sample=(it,i)=>`<p class="ans" lang="${l}">${marked(it.d[2],it.d[4])}</p><p class="en" lang="en" data-e="${i}" hidden>${E(it.d[3])}</p><div class="row">${canSay()?`<button type="button" data-h="${i}">${T("hear")}</button><button type="button" data-s="${i}">${T("slow")}</button>`:""}<button type="button" data-g="${i}">${T("eng")}</button></div>`;
const phrases=it=>`<dl class="ph">${it.d[4].map(p=>`<div><dt lang="${l}">${N(p[0])}</dt><dd lang="en">${E(p[1])}</dd></div>`).join("")}</dl>`;
function wire(){el.querySelectorAll("[data-p]").forEach(b=>playBtn(b,S.q[b.dataset.p].r.url));el.querySelectorAll("[data-h]").forEach(b=>b.onclick=()=>say(S.q[b.dataset.h].d[2]));el.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>say(S.q[b.dataset.s].d[2],true));
 el.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{el.querySelector(`[data-e="${b.dataset.g}"]`).hidden=false;b.remove()})}
const asked=it=>`<p class="soft" style="margin:4px 0 0"><span lang="${l}">${N(it.d[0])}</span></p>`;
function review(){const it=S.q[S.i],i=S.i,last=i+1===S.q.length;
 el.innerHTML=`${bar()}<section class="card"><h2>${T("mine")}</h2>${asked(it)}${it.r.up?`<p class="soft" style="margin:8px 0 0">${T("timeup")}</p>`:""}${own(it,i)}<div class="row"><button type="button" id="re">${T("redo")}</button></div></section>
<section class="card"><h2>${T("sample")}</h2><p class="soft">${T("samplen")}</p>${sample(it,i)}<h3 style="margin-top:20px">${T("useful")}</h3>${phrases(it)}</section>
<section class="card"><h3>${T("check")}</h3><ul class="tips">${W.tips[ga].map(t=>`<li>${t}</li>`).join("")}</ul></section><div class="row"><button type="button" class="go" id="nx">${T(last?"fin":"next")}</button></div>`;
 bye();wire();el.querySelector("#re").onclick=()=>question(true);el.querySelector("#nx").onclick=next;top()}
function finish(){hush();const m=S.mock,t=S.q[0].t;
 el.innerHTML=`<div class="bar"><button type="button" id="bk">${T("back")}</button></div><h1>${T("done")}</h1><p class="lead">${T("doned")}</p><ol class="end">${S.q.map((it,i)=>`<li class="card"><h3 lang="${l}">${i+1}. ${N(it.d[0])}</h3>${own(it,i)}<details><summary>${T("sample")}</summary>${sample(it,i)}${phrases(it)}</details></li>`).join("")}</ol><p class="soft">${T("priv")}</p><div class="row"><button type="button" class="go" id="ov">${T("over")}</button></div>`;
 bye();wire();el.querySelector("#ov").onclick=()=>m?mock(true):topic(t,true);top()}

if(ga){document.documentElement.lang="ga";document.title=T("title")+" - Yerra";const h=document.getElementById("n0");h.textContent="Baile Yerra"}
const open=()=>{const h=decodeURIComponent(location.hash.slice(1)),t=topics().find(x=>x.id===h);h==="mock"?mock(false):t?topic(t,false):home()};
addEventListener("hashchange",open);addEventListener("pagehide",()=>{drop();hush()});
/* Voices can arrive a moment after the page does. */
if(synth&&synth.addEventListener){let had=canSay();synth.addEventListener("voiceschanged",()=>{const c=canSay();if(c!==had){had=c;if(!S)home();else if(document.getElementById("as"))question(false)}})}
open()})();

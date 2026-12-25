/* Class quiz battle: a team quiz for the whiteboard, in any subject.
   ?ga for Irish, ?s=leaving-cert-biology picks a subject, &t=enzymes picks one of its topics.
   Questions: the subject's own page is opened in a hidden frame and its quiz questions are read from it (load()).
   Nothing is sent anywhere. The team names, the battle in progress and the list of questions already asked
   are kept in this browser only. */
(()=>{"use strict";
const root=document.getElementById("qz"),live=document.getElementById("live"),P=new URLSearchParams(location.search),GA=P.has("ga"),T=(en,ga)=>GA?ga:en;
if(GA){document.documentElement.lang="ga";document.title="Cath na bhfoirne - Yerra"}
const E=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
/* the same markup as the subject pages: `code` and formulas */
const M=s=>{const c=[];s=String(s).replace(/`([^`]+)`/g,(_,x)=>{c.push(x);return"\u0001"+(c.length-1)+"\u0002"});return YMATH(E(s)).replace(/\u0001(\d+)\u0002/g,(_,i)=>{const x=E(c[i]).replace(/¶/g,"\n");return x.includes("\n")?`<pre>${x}</pre>`:`<code>${x}</code>`})};
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const $=(q,r=root)=>r.querySelector(q),$$=(q,r=root)=>[...r.querySelectorAll(q)];
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},put=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const K={set:"yerra-quiz-set",game:"yerra-quiz-game",seen:"yerra-quiz-seen"},AZ="ABCD",PTS=10,HALF=5,BUZZ=10;
const ALL=QZ_SUBJECTS.flatMap(g=>g[3].map(x=>({dir:x[0],name:x[1],ga:g[2]})));
const names=n=>Array.from({length:n},(_,i)=>T("Team ","Foireann ")+(i+1));
const S=Object.assign({mode:"race",n:10,secs:30,dbl:true,sound:true,teams:3,names:[]},get(K.set,{}));
const save=()=>put(K.set,S);

/* ---------- sound ---------- */
let ac;const beep=(f,t=0,d=.15,type="triangle",v=.18)=>{if(!S.sound)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume();const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d)}catch(e){}};
const snd={buzz:i=>beep([196,247,294,349,415,494][i],0,.4,"sawtooth",.12),right:()=>[523,659,784].forEach((f,i)=>beep(f,i*.09,.28)),wrong:()=>{beep(170,0,.3,"square",.08);beep(120,.16,.4,"square",.08)},tick:()=>beep(900,0,.05,"sine",.1),end:()=>[392,523,659,784,1047].forEach((f,i)=>beep(f,i*.13,.45))};

/* ---------- questions ---------- */
const cache={};let frame=null;
const load=dir=>cache[dir]||(cache[dir]=new Promise((ok,no)=>{if(frame)frame.remove();const f=frame=document.createElement("iframe"),t0=Date.now();f.hidden=true;f.tabIndex=-1;f.setAttribute("aria-hidden","true");f.src="../"+dir+"/";document.body.append(f);
 const look=()=>{let d=null;try{const w=f.contentWindow;if(w.BANK&&w.BANK.uni)d=read(w)}catch(e){}
  if(d&&d.length){f.remove();return ok(d)}
  if(!f.isConnected||Date.now()-t0>30000){f.remove();delete cache[dir];return no(new Error("load"))}setTimeout(look,120)};look()}));
/* fill-the-gap questions are left out: two answers can fit the same gap, which starts arguments between teams */
/* every topic as {id,name,group,h,q:[{q,r,w,h}],x:[the same, made from the topic's key words]} */
function read(w){const data=w.eval("typeof DATA!=='undefined'&&DATA.t?DATA.t:null"),tops=data||w.JT;if(!tops)return null;
 const ga=/^ga/i.test(w.document.documentElement.lang),nm=x=>Array.isArray(x)?x[ga?0:1]||x[1]||x[0]:x;
 const fine=x=>{const o=[x.r,...x.w].map(y=>String(y).trim());return !x.p&&x.w.length>1&&new Set(o).size===o.length};
 const copy=x=>({h:x.h?1:0,q:String(x.q),r:String(x.r),w:x.w.slice(0,3).map(String)});
 return tops.map(t=>{const b=w.BANK.uni(t),u=b.u;let x=b.g;
  if(!x){const k=(u.k||[]).filter((y,i,a)=>a.findIndex(z=>z.k===y.k||z.m===y.m)===i);x=k.length>3?k.map(y=>({k:y.k,q:(ga?"Cé acu a oireann dó seo? ":"Which one matches this? ")+y.m,r:y.k,w:sh(k.filter(z=>z!==y)).slice(0,3).map(z=>z.k)})):[]}
  const used=new Set,extra=[];sh(x).forEach(y=>{if(y.k==="order"||/_____/.test(y.q)||/\?/.test(y.k)||used.has(y.k)||y.q.length>150||[y.r,...y.w].some(z=>String(z).length>70)||!fine(y))return;used.add(y.k);extra.push(copy(y))});
  return{id:String(data?t.id:t.slug||t.id),name:nm(t.t),group:data&&typeof t.s==="string"?t.s:"",h:t.h?1:0,q:(u.q||[]).filter(fine).map(copy),x:extra}}).filter(t=>t.q.length)}
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)};
/* n questions, spread over the topics: ones this browser hasn't asked yet come first, and key word ones only fill a gap */
function choose(tops,n,dir,ord){const seen=get(K.seen,{}),old=new Set(seen[dir]||[]),have=new Set,out=[];
 const lists=tops.map(t=>({t,q:t.q.filter(x=>!(ord&&x.h)),x:t.x.filter(x=>!(ord&&x.h))}));
 const take=(key,fresh)=>{const L=sh(lists).map(l=>[l.t,sh(l[key].filter(x=>!have.has(x.q)&&old.has(hash(x.q))!==fresh))]);
  while(out.length<n&&L.some(l=>l[1].length))for(const l of L){if(out.length>=n)break;const x=l[1].pop();if(!x||have.has(x.q))continue;have.add(x.q);out.push({q:x.q,r:x.r,o:sh([x.r,...x.w]),t:l[0].name,id:l[0].id})}};
 take("q",true);take("x",true);take("q",false);take("x",false);return sh(out)}
const remember=(dir,q)=>{const s=get(K.seen,{}),a=(s[dir]||[]).filter(x=>x!==hash(q));a.push(hash(q));s[dir]=a.slice(-400);put(K.seen,s)};

/* ---------- setting up ---------- */
const MODES=()=>[["race",T("Buzzer race","Rás na ndordánaithe"),T("Every team has a buzzer on the screen. The first team to buzz answers. If they get it wrong, the others can buzz.","Tá dordánaí ar an scáileán ag gach foireann. Freagraíonn an chéad fhoireann a bhrúnn é. Má bhíonn siad mícheart, is féidir leis na foirne eile brú.")],
["turns",T("Take turns","Gach re seal"),T("Each team gets its own question. If they get it wrong, the next team can steal it for half the points.","Faigheann gach foireann a ceist féin. Má bhíonn siad mícheart, is féidir leis an gcéad fhoireann eile í a ghoid ar leath na bpointí.")],
["all",T("Everyone answers","Freagraíonn gach duine"),T("Every team writes A, B, C or D and holds it up. Show the answer, then tap each team that got it right.","Scríobhann gach foireann A, B, C nó D agus ardaíonn siad é. Taispeáin an freagra, ansin tapáil gach foireann a bhí ceart.")]];
const cur={dir:"",tops:null,want:P.get("t"),ord:false,some:false,sel:new Set};
const radios=(name,legend,list,val)=>`<fieldset class="pick"><legend>${legend}</legend>${list.map(([v,l])=>`<label><input type="radio" name="${name}" value="${v}"${String(v)===String(val)?" checked":""}>${l}</label>`).join("")}</fieldset>`;
function setup(){stop();G=null;document.body.className="";
 const g=get(K.game,null),groups=GA?[...QZ_SUBJECTS.slice(3),...QZ_SUBJECTS.slice(0,3)]:QZ_SUBJECTS;
 root.innerHTML=`<div class="set"><nav class="nav"><a href="../">${T("Yerra home","Baile Yerra")}</a><a href="../for-teachers/">${T("For teachers","Do mhúinteoirí (i mBéarla)")}</a><a href="${GA?"./":"?ga"}" lang="${GA?"en":"ga"}">${GA?"English":"Gaeilge"}</a></nav>
<h1 tabindex="-1">${T("Class quiz battle","Cath na bhfoirne")}</h1><p class="lead">${T("Put this on the whiteboard, split the class into teams and play. Students need no phones and no sign-in.","Cuir é seo ar an gclár bán, roinn an rang ina fhoirne agus imir. Ní gá fón ná logáil isteach do na daltaí.")}</p>
${g&&g.v===1&&g.phase!=="over"?`<div class="resume"><p>${T(`You have an unfinished battle: <b>${E(g.name)}</b>, question ${g.i+1} of ${g.qs.length}.`,`Tá cath gan chríoch agat: <b>${E(g.name)}</b>, ceist ${g.i+1} as ${g.qs.length}.`)}</p><button class="b go" id="res">${T("Carry on","Lean ort")}</button><button class="b" id="bin">${T("Delete it","Scrios é")}</button></div>`:""}
<section class="step"><h2>${T("What is the quiz on?","Cad air a mbeidh an cath?")}</h2><label class="sr" for="sub">${T("Subject","Ábhar")}</label><select id="sub"><option value="">${T("Pick a subject","Roghnaigh ábhar")}</option>${groups.map(x=>`<optgroup label="${T(x[0],x[1])}">${x[3].map(y=>`<option value="${y[0]}"${y[0]===cur.dir?" selected":""}>${y[1]}</option>`).join("")}</optgroup>`).join("")}</select><div id="tops" class="sub"></div></section>
<section class="step"><h2 id="mh">${T("How do teams answer?","Conas a fhreagraíonn na foirne?")}</h2><div class="pick modes" role="radiogroup" aria-labelledby="mh">${MODES().map(m=>`<label><input type="radio" name="mode" value="${m[0]}"${m[0]===S.mode?" checked":""}><span style="font-size:inherit"><b>${m[1]}</b><span>${m[2]}</span></span></label>`).join("")}</div></section>
<section class="step"><h2>${T("Who is playing?","Cé atá ag imirt?")}</h2>${radios("teams",T("Number of teams","Líon na bhfoirne"),[2,3,4,5,6].map(n=>[n,n]),S.teams)}<div class="names"></div></section>
<section class="step opts"><h2 style="margin:0">${T("How long is it?","Cé chomh fada is a bheidh sé?")}</h2>${radios("n",T("Questions","Ceisteanna"),[5,10,15,20,30].map(n=>[n,n]),S.n)}${radios("secs",T("Seconds for each question","Soicindí do gach ceist"),[[15,15],[20,20],[30,30],[45,45],[60,60],[0,T("No timer","Gan amadóir")]],S.secs)}
<div><label class="tick"><input type="checkbox" id="dbl"${S.dbl?" checked":""}><span id="dbt"></span></label><label class="tick"><input type="checkbox" id="snd"${S.sound?" checked":""}>${T("Sound","Fuaim")}</label></div></section>
<details class="keys"><summary>${T("Using a keyboard, and other tips","An méarchlár, agus leideanna eile")}</summary><ul>
<li>${T("On an interactive whiteboard, teams tap their own buzzer at the bottom of the screen.","Ar chlár bán idirghníomhach, tapálann na foirne a ndordánaí féin ag bun an scáileáin.")}</li>
<li>${T("With a projector, use the keyboard:","Le teilgeoir, úsáid an méarchlár:")} <kbd>1</kbd> – <kbd>6</kbd> ${T("buzz for a team,","brúnn siad dordánaí d'fhoireann,")} <kbd>A</kbd> – <kbd>D</kbd> ${T("pick an answer,","roghnaíonn siad freagra,")} <kbd>Enter</kbd> ${T("moves on and","téann sé ar aghaidh agus")} <kbd>P</kbd> ${T("pauses.","cuireann sé ar sos.")}</li>
<li>${T("Pressed the wrong thing? Undo takes back the last step. You can change any score from the Pause screen.","Bhrúigh tú an rud mícheart? Cealaíonn Cealaigh an chéim dheireanach. Is féidir aon scór a athrú ón scáileán Sos.")}</li>
<li>${T("The questions come from the subject's own quizzes. This browser remembers which ones it asked, so you get new ones next time while there are any left.","Tagann na ceisteanna ó chuid tráthanna na gceist an ábhair féin. Cuimhníonn an brabhsálaí seo ar na cinn a cuireadh, mar sin gheobhaidh tú cinn nua an chéad uair eile fad is atá cinn fágtha.")}</li></ul></details>
<div class="start"><button class="b go" id="go">${T("Start the battle","Tosaigh an cath")}</button><p id="sm" role="status"></p></div></div>`;
 const nm=()=>{const d=names(6);$(".names").innerHTML=d.slice(0,S.teams).map((x,i)=>`<label class="c${i}"><i aria-hidden="true">${i+1}</i><span class="sr">${T("Name of team","Ainm na foirne")} ${i+1}</span><input maxlength="24" autocomplete="off" placeholder="${x}" value="${E(S.names[i]||"")}"></label>`).join("");$$(".names input").forEach((e,i)=>e.oninput=()=>{S.names[i]=e.value.trim();save()})};
 const rad=(n,f)=>$$(`[name=${n}]`).forEach(e=>e.onchange=()=>{f(e.value);save();tell()});
 rad("mode",v=>S.mode=v);rad("teams",v=>{S.teams=+v;nm()});rad("n",v=>S.n=+v);rad("secs",v=>S.secs=+v);
 $("#dbl").onchange=e=>{S.dbl=e.target.checked;save()};$("#snd").onchange=e=>{S.sound=e.target.checked;save();snd.right()};
 if($("#res"))$("#res").onclick=()=>{G=g;hist=[];paused=true;draw()};if($("#bin"))$("#bin").onclick=()=>{put(K.game,null);$(".resume").remove();$("h1").focus()};
 $("#sub").onchange=e=>{cur.dir=e.target.value;cur.want=null;subject()};$("#go").onclick=begin;nm();
 if(cur.dir)subject();else tell()}
const picked=()=>cur.tops?cur.tops.filter(t=>!(cur.ord&&t.h)&&(!cur.some||cur.sel.has(t.id))):[];
const count=()=>picked().reduce((s,t)=>s+[...t.q,...t.x].filter(x=>!(cur.ord&&x.h)).length,0);
/* in turns, every team gets the same number of questions */
const total=()=>{const want=S.mode==="turns"?Math.ceil(S.n/S.teams)*S.teams:S.n,c=count();return c>=want?want:S.mode==="turns"?Math.floor(c/S.teams)*S.teams:c};
function tell(){const b=$("#go"),m=$("#sm");if(!b)return;$("#dbt").textContent=S.mode==="turns"?T("The last round counts double","Comhaireann an babhta deireanach faoi dhó"):T("The last question counts double","Comhaireann an cheist dheireanach faoi dhó");
 const n=total();b.disabled=!cur.tops||n<1;
 m.textContent=!cur.dir?T("Pick a subject first.","Roghnaigh ábhar ar dtús."):cur.err?"":!cur.tops?T("Getting the questions…","Ag fáil na gceisteanna…"):!picked().length?T("Tick at least one topic.","Cuir tic le topaic amháin ar a laghad."):!n?T("There aren't enough questions for that many teams. Tick another topic.","Níl dóthain ceisteanna ann don líon sin foirne. Cuir tic le topaic eile."):S.mode==="turns"?T(`${n} questions, ${n/S.teams} for each team`,`Ceisteanna: ${n}. Do gach foireann: ${n/S.teams}`):n<S.n?T(`These topics have ${n} questions. Tick more topics for a longer quiz.`,`Ceisteanna sna topaicí seo: ${n}. Cuir tic le tuilleadh topaicí le haghaidh cath níos faide.`):T(`${n} questions, ${S.teams} teams`,`Ceisteanna: ${n}. Foirne: ${S.teams}`)}
async function subject(){const box=$("#tops"),dir=cur.dir;cur.tops=null;cur.err=false;cur.ord=false;cur.some=false;cur.sel=new Set;box.innerHTML="";tell();if(!dir)return;
 let d;try{d=await load(dir)}catch(e){if(cur.dir!==dir||!$("#tops"))return;cur.err=true;tell();$("#tops").innerHTML=`<p>${T("The questions didn't load. Check the internet connection, then try again.","Níor lódáladh na ceisteanna. Seiceáil an ceangal idirlín, ansin bain triail eile as.")}</p><p style="margin-top:12px"><button class="b" id="again">${T("Try again","Bain triail eile as")}</button></p>`;$("#again").onclick=subject;return}
 if(cur.dir!==dir||!$("#tops"))return;cur.tops=d;const w=cur.want;if(w&&d.some(t=>t.id===w)){cur.some=true;cur.sel.add(w)}
 topics()}
function topics(){const box=$("#tops"),d=cur.tops,lv=d.some(t=>t.h||t.q.some(x=>x.h)),gs=[...new Set(d.map(t=>t.group))];
 box.innerHTML=(lv?radios("lev",T("Level","Leibhéal"),[[0,T("Higher Level","Ardleibhéal")],[1,T("Ordinary Level only","Gnáthleibhéal amháin")]],+cur.ord):"")+`<div class="sub">${radios("som",T("Topics","Topaicí"),[[0,T("The whole course","An cúrsa ar fad")],[1,T("Choose topics","Roghnaigh topaicí")]],+cur.some)}</div><div class="topics"${cur.some?"":" hidden"}>${gs.map((g,i)=>{const l=d.filter(t=>t.group===g&&!(cur.ord&&t.h));return l.length?`<h3>${E(g||T("All topics","Gach topaic"))}<button type="button" data-g="${i}">${T("Tick all","Cuir tic le gach ceann")}</button></h3><div class="tl">${l.map(t=>`<label><input type="checkbox" value="${E(t.id)}"${cur.sel.has(t.id)?" checked":""}><span>${M(t.name)}</span></label>`).join("")}</div>`:""}).join("")}</div>`;
 const words=()=>$$("[data-g]",box).forEach(b=>{const c=$$("input",b.parentElement.nextElementSibling);b.textContent=c.every(x=>x.checked)?T("Untick all","Bain na ticeanna"):T("Tick all","Cuir tic le gach ceann")});
 $$("[name=lev]",box).forEach(e=>e.onchange=()=>{cur.ord=e.value==="1";topics();$("[name=lev]:checked").focus()});
 $$("[name=som]",box).forEach(e=>e.onchange=()=>{cur.some=e.value==="1";$(".topics").hidden=!cur.some;tell()});
 $$(".tl input",box).forEach(e=>e.onchange=()=>{e.checked?cur.sel.add(e.value):cur.sel.delete(e.value);words();tell()});
 $$("[data-g]",box).forEach(b=>b.onclick=()=>{const c=$$("input",b.parentElement.nextElementSibling),on=!c.every(x=>x.checked);c.forEach(x=>{x.checked=on;on?cur.sel.add(x.value):cur.sel.delete(x.value)});words();tell()});
 words();const f=$(".tl input:checked");if(f){const b=$(".topics");b.scrollTop=f.getBoundingClientRect().top-b.getBoundingClientRect().top-60}tell()}

/* ---------- the battle ----------
   G.phase: open (waiting for a buzz, or for everyone), ans (team G.cur is answering), done (answer shown), over */
let G=null,hist=[],paused=false,timer=0,last=0,lastSec=0;
function begin(){const n=total();if(!n)return;const s=ALL.find(x=>x.dir===cur.dir),d=names(6),qs=choose(picked(),n+3,cur.dir,cur.ord),spare=qs.splice(n);
 G={v:1,dir:cur.dir,name:s.name,cl:s.ga?"ga":GA?"en":"",mode:S.mode,secs:S.secs,dbl:S.dbl,teams:Array.from({length:S.teams},(_,i)=>({n:S.names[i]||d[i],p:0})),qs,spare,i:-1};hist=[];paused=false;next();
 if(document.documentElement.requestFullscreen&&innerWidth>900)document.documentElement.requestFullscreen().catch(()=>{})}
const Q=()=>G.qs[G.i],worth=()=>G.dbl&&!Q().tb&&(G.mode==="turns"?G.i>=G.qs.length-G.teams.length:G.i===G.qs.length-1)?2:1;
const keep=()=>put(K.game,G),snap=()=>{hist.push(JSON.stringify(G));if(hist.length>40)hist.shift()};
const say=s=>{live.textContent="";setTimeout(()=>live.textContent=s,50)};
function next(){if(G.i>=0)snap();if(G.i+1>=G.qs.length)return over();G.i++;const q=Q();remember(G.dir,q.q);
 Object.assign(G,{phase:"open",cur:null,out:q.tb?G.teams.map((_,i)=>i).filter(i=>!q.tb.includes(i)):[],struck:[],got:[],left:G.secs,max:G.secs,late:false,note:null});
 if(G.mode==="turns"&&!q.tb){G.phase="ans";G.cur=G.first=G.i%G.teams.length}keep();draw();const h=$(".q");h&&h.focus({preventScroll:true})}
const race=()=>G.mode==="race"||!!Q().tb;
function buzz(i){if(paused||G.phase!=="open"||!race()||i>=G.teams.length||G.out.includes(i))return;snap();G.hold=G.left;G.phase="ans";G.cur=i;if(G.secs){G.left=G.max=BUZZ}snd.buzz(i);say(T(`${G.teams[i].n} to answer`,`${G.teams[i].n} ag freagairt`));keep();draw()}
function answer(k){if(paused||G.phase!=="ans"||G.struck.includes(k)||k>=Q().o.length)return;snap();if(Q().o[k]===Q().r){const p=(G.mode==="turns"&&!Q().tb&&G.cur!==G.first?HALF:PTS)*worth();G.teams[G.cur].p+=p;G.got=[G.cur];G.note=["win",G.cur,p];finish();snd.right()}else{G.struck.push(k);miss()}}
/* the team answering was wrong or ran out of time */
function miss(){const i=G.cur;G.out.push(i);snd.wrong();
 if(race()){if(G.out.length>=G.teams.length||G.struck.length>=Q().o.length-1){G.note=["none"];return finish()}G.phase="open";G.cur=null;G.left=G.secs?Math.max(G.hold,6):0;G.max=G.secs}
 else if(G.out.length===1&&G.struck.length<Q().o.length-1){G.cur=(i+1)%G.teams.length;if(G.secs)G.left=G.max=BUZZ}
 else{G.note=["none"];return finish()}
 keep();draw()}
function finish(){G.phase="done";if(G.got.length)Q().ok=1;keep();draw();say(T("The answer is ","Is é an freagra ná ")+Q().r);const b=$("#nx");b&&b.focus({preventScroll:true})}
function reveal(){if(paused||G.phase==="done")return;snap();G.note=G.mode==="all"&&!Q().tb?["mark"]:["none"];finish()}
function mark(i){if(G.phase!=="done"||G.note[0]!=="mark")return;const p=PTS*worth(),on=G.got.includes(i);snap();G.got=on?G.got.filter(x=>x!==i):[...G.got,i];G.teams[i].p+=on?-p:p;Q().ok=G.got.length?1:0;if(!on)snd.right();keep();draw();const b=$$(".t")[i];b&&b.focus({preventScroll:true})}
function undo(){if(!hist.length)return;G=JSON.parse(hist.pop());if(G.left<5)G.left=Math.min(G.max||0,BUZZ);keep();paused=G.phase!=="done"&&!!G.secs;draw()}
const stop=()=>{clearInterval(timer);timer=0};
function run(){stop();if(paused||!G.secs||G.phase==="done"||G.phase==="over")return;last=performance.now();lastSec=Math.ceil(G.left);timer=setInterval(()=>{const now=performance.now();G.left-=(now-last)/1000;last=now;const s=Math.ceil(G.left);
 if(G.left<=0){G.left=0;stop();snap();if(G.phase==="ans")miss();else{G.note=G.mode==="all"&&!Q().tb?["mark"]:["time"];if(G.mode!=="all")snd.wrong();finish()}return}
 if(s!==lastSec){lastSec=s;if(s<=5)snd.tick();keep()}clock()},100)}
function clock(){const c=$(".clock"),s=Math.ceil(G.left);if(!c)return;if(c.textContent!==String(s))c.textContent=s;$(".bar i").style.transform=`scaleX(${Math.max(0,G.left/G.max)})`;$(".play").classList.toggle("low",s<=5&&G.phase!=="done")}
function draw(){stop();if(G.phase==="over")return ending();const q=Q(),done=G.phase==="done",w=worth(),N=i=>`<strong class="c${i}">${E(G.teams[i].n)}</strong>`,L=G.cl?` lang="${G.cl}"`:"",marking=done&&G.note[0]==="mark";
 document.body.className="playing";
 const all=G.mode==="all"&&!q.tb,nx=G.i+1<G.qs.length?T("Next question","An chéad cheist eile"):T("Final scores","Na scóir dheiridh");
 const msg=done?`<span>${G.note[0]==="win"?T(`Correct. ${N(G.note[1])} get ${G.note[2]} points.`,`Ceart. ${N(G.note[1])} +${G.note[2]}`):G.note[0]==="mark"?T("Tap every team that got it right.","Tapáil gach foireann a bhí ceart."):G.note[0]==="time"?T("Time's up.","Tá an t-am istigh."):T("Nobody got that one.","Níor éirigh le haon duine an ceann sin a fháil.")}</span><button class="b go" id="nx">${nx}</button><a class="b" href="../${G.dir}/#${encodeURIComponent(q.id)}" target="_blank" rel="noopener">${T("See the notes","Féach ar na nótaí")}</a>`
 :G.phase==="ans"?`<span>${G.mode==="turns"&&!q.tb&&G.cur!==G.first?T(`${N(G.cur)} can steal it for ${HALF*w} points.`,`Is féidir le ${N(G.cur)} í a ghoid ar ${HALF*w} pointe.`):T(`${N(G.cur)} to answer`,`${N(G.cur)} ag freagairt`)}</span>`
 :all?`<span>${T("Write A, B, C or D and hold it up.","Scríobh A, B, C nó D agus ardaigh é.")}</span><button class="b go" id="sh">${T("Show the answer","Taispeáin an freagra")}</button>`
 :`<span>${G.out.length&&!q.tb?T("Anyone else? Buzz to answer.","Aon duine eile? Brúigh an dordánaí le freagra a thabhairt."):T("Buzz to answer.","Brúigh an dordánaí le freagra a thabhairt.")}</span><button class="b" id="sh">${T("Show the answer","Taispeáin an freagra")}</button>`;
 root.innerHTML=`<div class="play${G.teams.length>4?" many":""}${G.phase==="ans"?" can":""}${done?" done":""}" style="--n:${G.teams.length}"><header><div class="top">${G.secs?`<div class="clock" role="timer"></div>`:""}<div class="where"><b>${q.tb?T("Tie-break","Ceist réitigh"):T(`Question ${G.i+1} of ${G.qs.length}`,`Ceist ${G.i+1} as ${G.qs.length}`)}${w>1?` <span class="x2">${T("Double points","Pointí dúbailte")}</span>`:""}</b><span${L}>${E(G.name)}: ${M(q.t)}</span></div>
<div class="tools"><button class="b" id="un"${hist.length?"":" disabled"}>${T("Undo","Cealaigh")}</button><button class="b" id="pa">${T("Pause","Sos")}</button></div></div>${G.secs?`<div class="bar"><i></i></div>`:""}</header>
<div class="mid"><h1 class="q" tabindex="-1"${L}>${M(q.q)}</h1><div class="as"${L}>${q.o.map((o,k)=>{const r=o===q.r,x=G.struck.includes(k);return`<button class="a${done&&r?" right":x?" wrong":done?" dim":""}" data-k="${k}"${G.phase==="ans"&&!x?"":" disabled"}><b>${AZ[k]}</b><span>${M(o)}</span>${done&&r?`<em>${T("Correct","Ceart")}</em>`:x?`<em>${T("Wrong","Mícheart")}</em>`:""}</button>`}).join("")}</div><div class="msg">${msg}</div></div>
<div class="ts">${G.teams.map((t,i)=>{const can=G.phase==="open"&&race()&&!G.out.includes(i),on=G.phase==="ans"&&G.cur===i,got=done&&G.got.includes(i),st=can?T("Buzz","Brúigh"):on?T("Answering","Ag freagairt"):got?`+${G.note[0]==="win"?G.note[2]:PTS*w}`:marking?T("Tap if right","Tapáil má bhí siad ceart"):!done&&G.out.includes(i)?(q.tb&&!q.tb.includes(i)?T("Not in this one","Níl siad sa cheann seo"):T("Out for this one","As an gceann seo")):"";
 const inner=`<span class="k" aria-hidden="true">${i+1}</span><span class="n">${E(t.n)}</span><span class="p">${t.p}</span><span class="s">${st}</span>`,cl=`t c${i}${on?" on":""}${got?" got":""}${G.phase!=="done"&&!on&&(G.out.includes(i)||G.phase==="ans")?" off":""}`;
 return can||marking?`<button class="${cl}" data-t="${i}"${marking?` aria-pressed="${got}"`:""}>${inner}</button>`:`<div class="${cl}">${inner}</div>`}).join("")}</div></div>`;
 $$(".a").forEach(b=>b.onclick=()=>answer(+b.dataset.k));
 $$("[data-t]").forEach(b=>marking?b.onclick=()=>mark(+b.dataset.t):(b.onpointerdown=e=>{e.preventDefault();buzz(+b.dataset.t)},b.onclick=()=>buzz(+b.dataset.t)));
 if($("#nx"))$("#nx").onclick=next;if($("#sh"))$("#sh").onclick=reveal;$("#un").onclick=undo;$("#pa").onclick=()=>pause(true);
 clock();fit();if(paused)pause(true);else run()}
/* the question and answers are as big as the screen allows, and shrink together until they fit, so nothing is ever cut off */
function fit(){const p=$(".play"),m=$(".mid");if(!p||!m)return;p.style.removeProperty("--f");if(getComputedStyle(p).overflow!=="hidden")return;for(let f=1.3;f>.5;f-=.05){p.style.setProperty("--f",f.toFixed(2));if(m.scrollHeight<=m.clientHeight+1)break}}
function pause(on){const o=$(".pz");if(o)o.remove();if(!G||G.phase==="over")return;paused=on;$(".play").inert=on;if(!on){run();return}stop();keep();
 const d=document.createElement("div");d.className="pz";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-labelledby","pzh");const fs=document.documentElement.requestFullscreen;
 d.innerHTML=`<div><h2 id="pzh" tabindex="-1">${T("Paused","Ar sos")}</h2><div class="fix">${G.teams.map((t,i)=>`<div class="c${i}"><span>${E(t.n)}</span><button class="b" data-i="${i}" data-d="-5" aria-label="${E(t.n)}: −5">−5</button><output>${t.p}</output><button class="b" data-i="${i}" data-d="5" aria-label="${E(t.n)}: +5">+5</button></div>`).join("")}</div>
<div class="row"><button class="b go" id="on">${T("Carry on","Lean ort")}</button>${fs?`<button class="b" id="fs">${T("Full screen on or off","Lánscáileán air nó as")}</button>`:""}<button class="b" id="mu">${S.sound?T("Turn sound off","Múch an fhuaim"):T("Turn sound on","Cuir an fhuaim ar siúl")}</button><button class="b" id="fi">${T("End the battle now","Críochnaigh an cath anois")}</button><button class="b" id="qu">${T("Back to the start page","Ar ais go dtí an leathanach tosaigh")}</button></div></div>`;root.append(d);
 $$("[data-d]",d).forEach(b=>b.onclick=()=>{const t=G.teams[b.dataset.i];snap();t.p+=+b.dataset.d;b.parentElement.querySelector("output").textContent=t.p;$$(".t .p")[b.dataset.i].textContent=t.p;$("#un").disabled=false;keep()});
 $("#on",d).onclick=()=>pause(false);if(fs)$("#fs",d).onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});
 $("#mu",d).onclick=e=>{S.sound=!S.sound;save();e.target.textContent=S.sound?T("Turn sound off","Múch an fhuaim"):T("Turn sound on","Cuir an fhuaim ar siúl")};
 $("#fi",d).onclick=()=>{snap();paused=false;over()};$("#qu",d).onclick=()=>{keep();paused=false;leave();setup();scrollTo(0,0)};$("#pzh",d).focus()}
const leave=()=>{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})};
function over(){G.phase="over";stop();keep();ending(true)}
function ending(fresh){document.body.className="";const best=Math.max(...G.teams.map(t=>t.p)),win=G.teams.map((t,i)=>i).filter(i=>G.teams[i].p===best),low=Math.min(0,...G.teams.map(t=>t.p)),R=[...G.teams.keys()].sort((a,b)=>G.teams[b].p-G.teams[a].p),place=i=>1+G.teams.filter(t=>t.p>G.teams[i].p).length,ORD=T(["1st","2nd","3rd","4th","5th","6th"],["1ú","2ú","3ú","4ú","5ú","6ú"]);
 const asked=G.qs.filter((q,k)=>k<=G.i),missed=asked.filter(q=>!q.ok),L=G.cl?` lang="${G.cl}"`:"",tie=win.length>1&&G.spare.length>0;
 root.innerHTML=`<div class="end"><h1 tabindex="-1">${win.length>1?T("It's a draw!","Tá sé cothrom!"):T(`${E(G.teams[win[0]].n)} win!`,`Tá an bua ag ${E(G.teams[win[0]].n)}!`)}</h1>
<div class="pod">${R.map((i,k)=>`<div class="c${i}" style="--h:${best>low?((G.teams[i].p-low)/(best-low)).toFixed(3):0};animation-delay:${(R.length-1-k)*.18}s"><small>${ORD[place(i)-1]}</small><span>${E(G.teams[i].n)}</span><b>${G.teams[i].p}</b></div>`).join("")}</div>
<div class="row">${tie?`<button class="b go" id="tb">${T("Play a tie-break","Imir ceist réitigh")}</button>`:""}<button class="b${tie?"":" go"}" id="ag">${T("Play again","Imir arís")}</button><button class="b" id="un"${hist.length?"":" hidden"}>${T("Undo","Cealaigh")}</button><a class="b" href="../${G.dir}/">${T("Open the subject page","Oscail leathanach an ábhair")}</a></div>
<section class="rev">${missed.length?`<h2>${T("Worth another look","Is fiú féachaint arís orthu seo")}</h2><p>${T("No team got these.","Níor éirigh le haon fhoireann iad seo a fháil.")}</p><ol>${missed.map(q=>`<li><span${L}>${M(q.q)}</span><span${L}>${M(q.r)}</span><small><a href="../${G.dir}/#${encodeURIComponent(q.id)}" target="_blank" rel="noopener"${L}>${M(q.t)}</a></small></li>`).join("")}</ol>`:`<h2>${T("Every question was answered","Freagraíodh gach ceist")}</h2><p>${T("At least one team got each one right.","Bhí foireann amháin ar a laghad ceart gach uair.")}</p>`}</section></div>`;
 if(tie)$("#tb").onclick=()=>{const q=G.spare.shift();q.tb=win;G.qs=G.qs.slice(0,G.i+1);G.qs.push(q);next()};
 $("#ag").onclick=()=>{leave();cur.dir=G.dir;put(K.game,null);setup();scrollTo(0,0);$("h1").focus()};$("#un").onclick=undo;$("h1").focus({preventScroll:true});scrollTo(0,0);if(fresh){snd.end();if(win.length===1)confetti()}}
function confetti(){if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const c=document.createElement("canvas");c.className="cf";document.body.append(c);const W=c.width=innerWidth,H=c.height=innerHeight,x=c.getContext("2d"),C=["#ffc83d","#ff6b5e","#5aa9ff","#5fd894","#c79bff","#fff"],a=Array.from({length:130},(_,i)=>({x:Math.random()*W,y:-Math.random()*H*.7,v:H*(.25+Math.random()*.3),s:6+Math.random()*9,r:Math.random()*6,w:Math.random()*4,c:C[i%6]}));let t0=performance.now(),p=t0;
 const f=t=>{const d=Math.min(.05,(t-p)/1000);p=t;x.clearRect(0,0,W,H);a.forEach(b=>{b.y+=b.v*d;b.r+=b.w*d;x.save();x.translate(b.x+Math.sin(b.r)*14,b.y);x.rotate(b.r);x.fillStyle=b.c;x.fillRect(-b.s/2,-b.s/4,b.s,b.s/2);x.restore()});t-t0<5000&&c.isConnected?requestAnimationFrame(f):c.remove()};requestAnimationFrame(f)}

addEventListener("keydown",e=>{if(!G||G.phase==="over"||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;const k=e.key.toLowerCase();
 if(paused){if(k==="escape"||k==="p")pause(false);return}
 if(k==="p"){e.preventDefault();pause(true)}
 else if(/^[1-6]$/.test(k)){const i=k-1;if(G.phase==="done"){if(G.note[0]==="mark"&&i<G.teams.length)mark(i)}else buzz(i)}
 else if(/^[a-d]$/.test(k))answer(AZ.toLowerCase().indexOf(k));
 else if((k==="enter"||k===" ")&&!(e.target.closest&&e.target.closest("button,a"))){e.preventDefault();if(G.phase==="done")next();else if(G.phase==="open"&&G.mode==="all"&&!Q().tb)reveal()}});
addEventListener("resize",()=>G&&G.phase!=="over"&&fit());if(document.fonts)document.fonts.ready.then(()=>G&&G.phase!=="over"&&fit());

const want=P.get("s");if(ALL.some(x=>x.dir===want))cur.dir=want;setup()})();

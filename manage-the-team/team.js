/* Manage the team: the screens. Rules are in engine.js, wording in data.js, and the jerseys and the match in match.js.
   Each week goes: a message (some weeks), the training plan, the match (some weeks) and the report. Saved on the device after every step. */
(()=>{"use strict";
const E=MTE,W=MTW,P=MTP,GA=/^ga/i.test(document.documentElement.lang)?1:0,box=document.getElementById("game"),KEY="yerra-manage",BEST="yerra-manage-best",QS=new URLSearchParams(location.search);
const T=p=>p[GA],U=k=>T(W.u[k]),R=Math.round,read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const cn=c=>GA?W.counties[c][0]:c,num=n=>R(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,","),newCode=()=>String(1000+Math.floor(Math.random()*9000));
let S=null,D={},phase="setup",live=null;
const save=()=>write(KEY,{S,D,phase}),q=s=>box.querySelector(s),qa=s=>[...box.querySelectorAll(s)];
const hurl=()=>S.sport==="hurl"||S.sport==="cam",nm=p=>(E.SPORTS[S.sport].w?W.firstw:W.first)[p.fn]+" "+W.last[p.sn],sn=p=>W.last[p.sn],pn=i=>nm(S.pl[i]);
const fill=t=>t.replace(/\{n\}/g,S.evWho===null?"":pn(S.evWho)).replace(/\{f\}/g,GA?(hurl()?"saorphoic":"saorchiceanna"):"frees");
const learn=id=>`${GA?"../corpoideachas-6/#":"../leaving-cert-pe-6th-year/#"}${id}`,score=t=>`${t[0]}-${String(t[1]).padStart(2,"0")}`;
const fw=f=>f<35?0:f<55?1:f<72?2:3,bar=(v,c="")=>`<i class="bar ${c}" aria-hidden="true"><i style="width:${Math.max(2,Math.min(100,v))}%"></i></i>`;
const gname=(k,path)=>k==="g"||k==="ch"?T(W.fix[k]):T((W.rounds[path]&&W.rounds[path][k])||W.fix[k]);

/* ---------- the top of every screen ---------- */
function head(w,o){const v=o||{q:S.q,fresh:E.teamFresh(S),mor:S.mor},out=S.pl.filter(p=>p.out).length;
 return`<div class="mast" style="--k1:${W.counties[S.county][1]};--k2:${W.counties[S.county][2]}"><div class="who">${P.jersey(S.county)}<div><b>${cn(S.county)}</b><span>${T(W.sports[S.sport])}</span></div></div>
 <ol class="strip">${[...Array(E.WEEKS).keys()].map(i=>{const g=S.games.find(g=>g.w===i),k=E.FIX[i];return`<li class="ph${E.phase(i)}${i===w?" now":""}${g?g.res>0?" p":g.res<0?" l":" d":""}"${i===w?' aria-current="step"':""}><b>${i+1}</b><span>${k?`<em>${T(W.fix[k])}</em>`:""}</span></li>`}).join("")}</ol></div>
 <div class="phs" aria-hidden="true">${W.phases.map((p,i)=>`<span class="ph${i}">${T(p)}</span>`).join("")}</div>
 <dl class="facts"><div class="fit"><dt>${U("fit")}</dt><dd>${E.Q.map(c=>`<span><small>${T(W.q[c])}</small>${bar(v.q[c])}<b>${R(v.q[c])}</b></span>`).join("")}</dd></div>
 <div><dt>${U("fr")}</dt><dd>${R(v.fresh)} <small>${U("f"+fw(v.fresh))}</small>${bar(v.fresh,"c"+fw(v.fresh))}</dd></div><div><dt>${U("sp")}</dt><dd>${R(v.mor)} <small>${U("of100")}</small>${bar(v.mor,v.mor<40?"c0":"c3")}</dd></div><div><dt>${U("out")}</dt><dd>${out} <small>${U("players")(out)}</small></dd></div></dl>`}
const foot=()=>`<div class="foot">${phase==="setup"||phase==="end"?"":`<div id="ag" class="noprint"><button class="line" type="button" data-again>${U("again")}</button></div>`}<p class="soft">${phase==="setup"?"":U("codel")(S.code)+" "}${U("foot")}</p></div>`;
function show(html,quiet){if(live){const l=live;live=null;l.stop&&l.stop()}box.innerHTML=html+foot();const a=q("[data-again]");
 if(a)a.onclick=()=>{const g=document.getElementById("ag");g.innerHTML=`<p><b>${U("sure")}</b></p><div class="row"><button class="line" type="button" data-y>${U("sy")}</button><button class="line" type="button" data-n>${U("sn")}</button></div>`;g.querySelector("[data-y]").onclick=()=>setup({});const n=g.querySelector("[data-n]");n.onclick=()=>draw();n.focus()};
 if(quiet)return;const h=q("[data-focus]");if(h){h.tabIndex=-1;h.focus({preventScroll:true});scrollTo(0,0)}}
const draw=quiet=>{save();({msg,plan,pre,h1:()=>half(0),mid,h2:()=>half(1),res,report,end})[phase](quiet)};
const to=(p,d)=>{phase=p;if(d)D=d;draw()};
const newWeek=()=>{D={day:null,who:null};to(S.ev?"msg":"plan")};

/* ---------- set up ---------- */
function setup(o){const p=o||{},was=read(KEY),can=!o&&was&&was.S&&was.S.v===1&&was.phase!=="end",best=read(BEST)||[],last=best[0]||{};phase="setup";
 const c0=p.county||(best.length?last.county:"Clare"),sp=p.sport||last.sport||"foot",list=Object.keys(W.counties).sort((a,b)=>cn(a).replace(/^An /,"").localeCompare(cn(b).replace(/^An /,""),GA?"ga":"en"));
 show(`<div class="hero"><div><h1 data-focus>${U("title")}</h1><p class="lead">${U("lead")}</p>${can?`<p><button class="big" type="button" data-cont>${U("cont")}</button></p>`:""}</div><div class="kit" data-kit>${P.jersey(c0,1)}</div></div>
 <form class="setup"><fieldset><legend>${U("sport")}</legend><div class="cards four">${Object.keys(W.sports).map(k=>`<label><input type="radio" name="sport" value="${k}"${k===sp?" checked":""}><b>${T(W.sports[k])}</b></label>`).join("")}</div></fieldset>
 <div class="pair"><div><label class="lab" for="co">${U("county")}</label><select id="co" name="county">${list.map(c=>`<option value="${c}"${c===c0?" selected":""}>${cn(c)}</option>`).join("")}</select></div>
 <div><label class="lab" for="cd">${U("code")}</label><input class="code" type="text" inputmode="numeric" id="cd" maxlength="6" autocomplete="off" value="${p.code||(/^\d{1,6}$/.test(QS.get("code")||"")?QS.get("code"):newCode())}"></div><p class="soft">${U("coded")}</p></div>
 <div><button class="big">${U("begin")}</button></div></form>${best.length?`<div class="paper"><h2>${T(W.end.mine)}</h2>${bestTable(best)}</div>`:""}`,!o);
 const f=q("form"),c=q("[data-cont]");if(c)c.onclick=()=>{S=was.S;D=was.D;phase=was.phase;draw()};
 f.county.onchange=()=>{q("[data-kit]").innerHTML=P.jersey(f.county.value,1)};
 f.onsubmit=e=>{e.preventDefault();S=E.start({code:q("#cd").value.replace(/\D/g,"")||newCode(),sport:f.sport.value,county:f.county.value,counties:Object.keys(W.counties)});newWeek()}}
const bestTable=b=>`<table class="mid"><tbody>${b.map(x=>`<tr><td>${cn(x.county)}, ${T(W.sports[x.sport])}</td><td>${T(W.end.t[x.top])}</td><td class="n"><b>${T(W.end.of)(x.tot,100)}</b></td></tr>`).join("")}</tbody></table>`;

/* ---------- a message ---------- */
function msg(quiet){const e=W.ev[S.ev],o=S.evOut,ord=o?[]:[0,1,2].sort((a,b)=>E.rnd(S.code,"ord",S.w,a)-E.rnd(S.code,"ord",S.w,b)),v=o&&(o.g===1?["ok","good"]:o.g?["mid","mid"]:["","bad"]);
 show(head(S.w)+`<section class="note"><p class="from">${U("week")(S.w+1)}. ${T(e.f)}</p><h2 data-focus>${fill(T(e.t))}</h2><blockquote>${fill(T(e.s))}</blockquote>
 ${o?`<p class="said">${fill(T(e.c[o.i]))}</p><p class="verdict ${v[0]}">${U(v[1])}</p><p class="lead">${fill(T(e.o[o.o]))}</p><p class="idea">${fill(T(e.k))}</p><div class="row"><button class="big" type="button" data-go>${U("toplan")}</button><a class="line noprint" href="${learn(E.EV[S.ev].at)}">${T(W.at[E.EV[S.ev].at])}</a></div>`
 :`<p><b>${U("dowhat")}</b></p><div class="chs">${ord.map(i=>`<button type="button" data-c="${i}">${fill(T(e.c[i]))}</button>`).join("")}</div>`}</section>`,quiet);
 qa("[data-c]").forEach(b=>b.onclick=()=>{E.choose(S,+b.dataset.c);draw()});const g=q("[data-go]");if(g)g.onclick=()=>to("plan")}

/* ---------- the training plan ---------- */
function plan(quiet){const m=E.FIX[S.w],o=E.cur(S);if(D.day===undefined)D.day=null;
 show(head(S.w)+`<h2 data-focus>${U("week")(S.w+1)}: ${U("plan").charAt(0).toLowerCase()+U("plan").slice(1)}</h2><p>${m?`<b class="mtag">${gname(m,S.path)}: ${U("v")(cn(S.county),cn(o.c))}</b> `:""}${U("planh")}</p>
 <div class="week" data-week></div><div class="two"><div><div class="check" data-chk></div></div><fieldset class="sups"><legend class="lab">${U("sup")}</legend><p class="soft" data-sn role="status"></p><div class="supg">${E.SUP.map(k=>`<label><input type="checkbox" data-s="${k}"${S.sup.includes(k)?" checked":""}><b>${T(W.sup[k].n)}</b><span class="soft">${T(W.sup[k].d)}</span></label>`).join("")}</div></fieldset></div>
 <p class="row act"><button class="big" type="button" data-run>${U(m?"gom":"go")}</button></p>
 <h2>${U("panel")}</h2><p>${U("panelh")}</p><div data-pan></div>`,quiet);
 const week=()=>{const el=q("[data-week]");el.innerHTML=S.plan.map((s,d)=>{const mt=d===6&&m;return`<button type="button" class="day ${mt?"mt":s?"t-"+s.k:"off"}" data-d="${d}"${mt?" disabled":` aria-expanded="${D.day===d}"`}><b><span class="lg">${T(W.days[d])}</span><span class="sm">${T(W.ds[d])}</span></b><span class="ses">${mt?`${U("match")}<small>${U("v")("",cn(o.c)).trim()}</small>`:s?`${T(W.types[s.k].s)}<small>${s.e}/10, ${U("min")(s.t)}</small>`:U("restS")}</span><i class="ld" aria-hidden="true"><i style="--l:${(mt?E.MATCHLOAD(S.sport):E.loadOf(s))/7.2}%"></i></i><em>${mt?num(E.MATCHLOAD(S.sport)):s?num(E.loadOf(s)):""}</em></button>${D.day===d?edit(d):""}`}).join("");
  el.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{const d=+b.dataset.d;D.day=D.day===d?null:d;week();const n=q(`[data-d="${d}"]`);n&&n.focus({preventScroll:true})});
  el.querySelectorAll("[data-e]").forEach(r=>r.onchange=()=>{const s=S.plan[D.day],k=r.dataset.e,v=r.value;if(k==="k")S.plan[D.day]=v==="off"?null:v==="rec"?{...E.REC}:{k:v,e:s&&s.k!=="rec"?s.e:5,t:s&&s.k!=="rec"?s.t:60};else s[k]=+v;week();chk();save();const n=q(`[data-e="${k}"]:checked`);n&&n.focus({preventScroll:true})})};
 const edit=d=>{const s=S.plan[d],rad=(k,v,l,on,sub)=>`<label><input type="radio" name="e-${k}" data-e="${k}" value="${v}"${on?" checked":""}><b>${l}</b>${sub?`<span class="soft">${sub}</span>`:""}</label>`;
  return`<div class="edit"><h3>${T(W.days[d])}</h3><fieldset><legend>${U("type")}</legend><div class="kinds">${rad("k","off",U("rest"),!s)}${Object.keys(W.types).map(k=>rad("k",k,T(W.types[k].n),s&&s.k===k,T(W.types[k].d))).join("")}</div></fieldset>${s&&s.k!=="rec"?`<div class="et"><fieldset><legend>${U("effort")}</legend><div class="chips">${E.EFFORT.map(e=>rad("e",e,T(W.eff[e]),s.e===e)).join("")}</div></fieldset><fieldset><legend>${U("time")}</legend><div class="chips">${E.TIME.map(t=>rad("t",t,U("min")(t),s.t===t)).join("")}</div></fieldset></div><p>${U("sum")(s.e,s.t,num(E.loadOf(s)))}</p>`:s?`<p>${U("recsum")}</p>`:""}</div>`};
 const chk=()=>{const L=E.weekLoad(S.plan),ml=m?E.MATCHLOAD(S.sport):0,ch=E.chronic(S),pc=R(((L+ml)/ch-1)*100),F=E.forecast(S),mx=Math.max(L+ml,ch,1)*1.050;
  q("[data-chk]").innerHTML=`<h3>${U("total")}: ${num(L+ml)}${m?` <small class="soft">${U("incm")}</small>`:""}</h3><div class="lb" aria-hidden="true"><i class="tr" style="width:${L/mx*100}%"></i><i class="ma" style="width:${ml/mx*100}%"></i><b style="left:${ch/mx*100}%"></b></div><p class="soft">${U("usual")}: ${num(ch)}</p><p class="${pc>35?"warn":""}">${U("change")(pc)}</p><h3>${U("fore")}: ${U("f"+fw(F))}</h3><div class="gauge" aria-hidden="true"><i style="left:${F}%"></i></div>`;
  const n=S.sup.length;q("[data-sn]").textContent=U("suph")(n);qa("[data-s]").forEach(i=>{i.disabled=n>=2&&!i.checked})};
 const pan=()=>{const el=q("[data-pan]");el.innerHTML=panel();el.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{const i=+b.dataset.p;D.who=D.who===i?null:i;pan();const n=q(`[data-p="${i}"]`);n&&n.focus({preventScroll:true})});const l=q("[data-light]");if(l)l.onclick=()=>{const i=D.who;S.easy=S.easy.includes(i)?S.easy.filter(x=>x!==i):[...S.easy,i];pan();chk();save();q("[data-light]").focus({preventScroll:true})}};
 week();chk();pan();qa("[data-s]").forEach(i=>i.onchange=()=>{const k=i.dataset.s;S.sup=i.checked?[...S.sup,k].slice(0,2):S.sup.filter(x=>x!==k);chk();save()});
 q("[data-run]").onclick=()=>{E.train(S);if(m)to("pre",{att:D.att||"short",def:D.def||"zone",talk:"job",xv:E.best(S),pick:null});else to("report",{})}}
const pl=(p,no,on,x="")=>`<button type="button" class="pl${p.out?" out":""}${on?" on":""}${S.easy.includes(p.i)&&phase==="plan"?" lt":""}" data-p="${p.i}" aria-pressed="${!!on}">${P.jersey(S.county,no)}<b>${sn(p)}</b>${p.out?`<small>${T(W.inj[p.inj])}</small>`:bar(E.fresh(p),"c"+fw(E.fresh(p)))}<span class="vh">${p.out?U("away")(p.out):`${U("fr")} ${R(E.fresh(p))}`}</span>${x}</button>`;
function rows(ids,on){const r=[[0],[1,2,3],[4,5,6],[7,8],[9,10,11],[12,13,14]];return`<div class="field">${r.map(l=>`<div>${l.map(j=>pl(S.pl[ids[j]],j+1,on===ids[j])).join("")}</div>`).join("")}</div>`}
function who(i){const p=S.pl[i],e=S.easy.includes(i),n=S.easy.length;return`<div class="pinfo"><h3>${nm(p)}</h3><p>${T(W.pos[p.pos])}. ${U("ability")}: ${p.r}. ${p.out?`${T(W.inj[p.inj]).charAt(0).toUpperCase()+T(W.inj[p.inj]).slice(1)}, ${U("away")(p.out)}.`:`${U("fr")}: ${R(E.fresh(p))}, ${U("f"+fw(E.fresh(p))).toLowerCase()}.`}${p.back?" "+U("risk"):""}${p.u20?" "+U("u20")+".":""}</p>${p.out||phase!=="plan"?"":`<p><button class="line" type="button" data-light${!e&&n>=E.EASYMAX?" disabled":""}>${U(e?"unlight":"light")}</button></p><p class="soft">${U("lightw")} ${U("lights")(n,E.EASYMAX)}</p>`}</div>`}
const panel=()=>`<div class="pan">${rows([...Array(15).keys()],D.who)}<div>${D.who!==null&&D.who!==undefined?who(D.who):""}<h3>${U("subs")}</h3><div class="bench">${S.pl.slice(15).map(p=>pl(p,p.i+1,D.who===p.i)).join("")}</div></div></div>`;

/* ---------- before the match ---------- */
const styles=(k,v)=>`<div class="cards">${E[k==="att"?"ATT":"DEF"].map(x=>`<label><input type="radio" name="${k}" value="${x}"${v===x?" checked":""}><b>${T(W[k][x].n)}</b><span class="soft">${T(W[k][x].d)}</span></label>`).join("")}</div>`;
const talks=v=>`<div class="cards">${E.TALK.map(x=>`<label><input type="radio" name="talk" value="${x}"${v===x?" checked":""}><b>${T(W.talk[x].n)}</b><span class="soft">${T(W.talk[x].d)}</span></label>`).join("")}</div>`;
const arous=a=>`<div class="arb"><b>${U("ar")}: ${U(a<40?"ar0":a>70?"ar2":"ar1")}</b><div class="arm" aria-hidden="true"><i style="left:${Math.max(2,Math.min(98,a))}%"></i></div></div>`;
const vs=(o,s)=>{const c=P.strips(S.county,o.c);return`<div class="vs"><div>${P.jersey(c[0])}<b>${cn(S.county)}</b></div><strong>${s||"v"}</strong><div>${P.jersey(c[1])}<b>${cn(o.c)}</b></div></div>`};
const bind=()=>qa("[name=att],[name=def],[name=talk]").forEach(i=>i.onchange=()=>{D[i.name]=i.value;save()});
function pre(quiet){const o=E.cur(S),k=E.FIX[S.w],vid=S.sup.includes("video"),lev=o.s<62?0:o.s<68?1:o.s<74?2:3;
 show(head(S.w,{q:S.q,fresh:S.now.fresh,mor:S.mor})+vs(o)+`<h2 data-focus style="text-align:center">${gname(k,S.path)}</h2>
 <div class="two"><div class="paper"><h3>${U("scout")}: ${cn(o.c)}</h3><p>${U("rate")}: <b>${T(W.u.r[lev])}</b></p>${vid?`<p><b>${U("known")}</b></p>`:`<p class="soft">${U("unk")}</p>`}<p>${U("theyatt")} <b>${T(W.att[o.att].n).toLowerCase()}</b>.${vid?` ${U("theydef")} <b>${T(W.def[o.def].n).toLowerCase()}</b>.`:""}</p><p>${T(W.wx[o.wx])}</p></div>
 <div class="paper"><h3>${U("talk")}</h3>${arous(E.arousal(S))}${talks(D.talk)}</div></div>
 <div class="two"><fieldset><legend class="lab">${U("attack")}</legend>${styles("att",D.att)}</fieldset><fieldset><legend class="lab">${U("defence")}</legend>${styles("def",D.def)}</fieldset></div>
 <p class="row act"><button class="big" type="button" data-go>${U("throwin")}</button></p><h2>${U("xv")}</h2><p>${U("xvh")}</p><div data-pan></div>`,quiet);
 const pan=()=>{const b=S.pl.filter(p=>!p.out&&!D.xv.includes(p.i));q("[data-pan]").innerHTML=`<div class="pan">${rows(D.xv,D.pick)}<div>${D.pick!==null?who(D.pick):""}<h3>${U("subs")}</h3><div class="bench">${b.map(p=>pl(p,p.i<15?0:p.i+1,D.pick===p.i)).join("")}</div></div></div>`;
  qa("[data-p]").forEach(x=>x.onclick=()=>{const i=+x.dataset.p;if(D.pick===null)D.pick=i;else{const a=D.xv.indexOf(D.pick),c=D.xv.indexOf(i);if(a>=0||c>=0){if(a>=0)D.xv[a]=i;if(c>=0)D.xv[c]=D.pick}D.pick=null}save();pan();const n=q(`[data-p="${i}"]`);n&&n.focus({preventScroll:true})})};
 pan();bind();q("[data-go]").onclick=()=>{E.kick(S,D);to("h1",{att:D.att,def:D.def,talk:"job",subs:null})}}

/* ---------- a half of the match ---------- */
const lineOf=(M,f)=>T(W.u.ev[f.r])(f.us?sn(S.pl[f.by]):`${cn(M.o.c)}, ${U("no")(f.by)}`);
const board=(M,s,c,h)=>{const k=P.strips(S.county,M.o.c),side=(n,col,a,b)=>`<div style="--k:${col[0]};--ki:${P.inkOn(col[0])}"><span>${n}</span><b>${score([a,b])}</b><small>${a*3+b}</small></div>`;return`${side(cn(S.county),k[0],s[0],s[1])}<div class="clk"><b>${c}</b><small>${h}</small></div>${side(cn(M.o.c),k[1],s[2],s[3])}`};
function half(h){const M=S.m,F=M.feed.filter(f=>h?f.h>=1:f.h===0),sp=E.SPORTS[S.sport],z=h&&M.feed.filter(f=>f.h===0).slice(-1)[0],s0=z?z.sc:[0,0,0,0],lab=U(h?"h2":"h1"),clock=f=>f?(f.h===2?sp.min*2+f.t:f.t+(f.h?sp.min:0)):h?sp.min:0;
 show(`<div class="board" aria-live="off">${board(M,s0,clock()+"'",lab)}</div><h2 class="vh" data-focus>${lab}</h2><canvas class="pitch" role="img" aria-label="${U("v")(cn(S.county),cn(M.o.c))}, ${lab}"></canvas><p class="line1" data-l>&nbsp;</p><p class="row mid2"><button class="line" type="button" data-skip>${U("skip")}</button></p>`);
 const odef=h?M.o.def:M.o.def0||M.o.def;
 const done=()=>{live=null;to(h?"res":"mid")};
 const feed=F.map(f=>({...f,slot:f.us?Math.max(0,M.xv.indexOf(f.by)):f.by-1}));
 const m=P.run(q("canvas"),{feed,half:h,cols:P.strips(S.county,M.o.c),att:M.att,def:M.def,oatt:M.o.att,odef,foot:sp.two>0,goalText:GA?"CÚL!":"GOAL!",
  onEvent:f=>{q(".board").innerHTML=board(M,f.sc,clock(f)+"'",f.h===2?U("et"):lab);const l=q("[data-l]");l.textContent=lineOf(M,f);l.className="line1 "+(["goal","two","pt"].includes(f.r)?f.us?"pos":"neg":"")},onDone:()=>setTimeout(done,P.still.matches?0:500)});
 q("[data-skip]").onclick=()=>m.finish()}
/* the scores of each half, in a list that opens */
const feedList=(M,h)=>`<details class="slip"><summary>${U(h?"h2":"h1")}</summary><ul class="fl">${M.feed.filter(f=>h?f.h>=1:f.h===0).map(f=>`<li class="${["goal","two","pt"].includes(f.r)?f.us?"pos":"neg":"soft"}"><b>${f.h===2?E.SPORTS[S.sport].min*2+f.t:f.t+(f.h?E.SPORTS[S.sport].min:0)}'</b> ${lineOf(M,f)}</li>`).join("")}</ul></details>`;
const why=(M,def)=>{const a=M.att,o=def,l=[],one=(x,y,mine)=>{const f=E.FIT[x][y];if(f)l.push([mine?f>0:f<0,T(W.why[x][y])])};one(a,o,1);return l.concat((()=>{const f=E.FIT[M.o.att][M.def];return f?[[f<0,`${cn(M.o.c)}: ${T(W.why[M.o.att][M.def])}`]]:[]})())};

function mid(quiet){const M=S.m,sc=M.feed.filter(f=>f.h===0).slice(-1)[0].sc,subs=E.subsFor(S);if(!D.subs)D.subs=[];if(D.talk===undefined)D.talk="job";
 const w=why(M,M.o.def0||M.o.def);
 show(`<div class="board">${board(M,sc,U("half"),"")}</div><h2 data-focus>${U("half")}</h2><p>${U("halfh")}</p>
 <div class="two"><div class="paper"><h3>${U("seen")}</h3><p>${U("theyatt")} <b>${T(W.att[M.o.att].n).toLowerCase()}</b>. ${M.sw?`${U("sw")} <b>${T(W.def[M.o.def].n).toLowerCase()}</b>.`:`${U("theydef")} <b>${T(W.def[M.o.def].n).toLowerCase()}</b>.`}</p>${w.length?`<ul class="tips">${w.map(x=>`<li class="${x[0]?"up":"dn"}">${x[1]}</li>`).join("")}</ul>`:""}<p>${T(W.wx[M.o.wx])}</p></div>
 <div class="paper"><h3>${U("bring")}</h3><div class="sbs">${subs.map((s,i)=>`<label class="tick"><input type="checkbox" data-sub="${i}"${D.subs.includes(i)?" checked":""}><span>${U("subl")(sn(S.pl[s.off]),s.e0,sn(S.pl[s.on]),s.e1)}</span></label>`).join("")}</div></div></div>
 <div class="two"><fieldset><legend class="lab">${U("attack")}</legend>${styles("att",D.att)}</fieldset><fieldset><legend class="lab">${U("defence")}</legend>${styles("def",D.def)}</fieldset></div>
 <div class="paper"><h3>${U("talkh")}</h3>${arous(M.ar)}${talks(D.talk)}</div><p class="row" style="margin-top:22px"><button class="big" type="button" data-go>${U("start2")}</button></p>${feedList(M,0)}`,quiet);
 bind();qa("[data-sub]").forEach(i=>i.onchange=()=>{const n=+i.dataset.sub;D.subs=i.checked?[...D.subs,n]:D.subs.filter(x=>x!==n);save()});
 q("[data-go]").onclick=()=>{M.att1=M.att;M.def1=M.def;E.second(S,{att:D.att,def:D.def,talk:D.talk,subs:D.subs.map(i=>subs[i])});to("h2",{att:D.att,def:D.def})}}

/* ---------- full time ---------- */
const RES=["fit","en","tac","ner","mor","men","food"];
function decided(M){const v=RES.map(k=>[k,(M.p0[k]+M.p1[k])/2]).filter(x=>x[0]!=="food"||x[1]),mx=Math.max(6,...v.map(x=>Math.abs(x[1])));
 return`<div class="dec">${v.map(([k,n])=>`<div><span>${T(W.u.pw[k])}</span><i aria-hidden="true"><i class="${n<0?"dn":"up"}" style="${n<0?"right":"left"}:50%;width:${Math.abs(n)/mx*50}%"></i></i><b>${n>0?"+":n<0?"−":""}${Math.abs(n).toFixed(1)}</b></div>`).join("")}</div>`}
function matchTips(M){const o=[],m=W.mt,a=(M.p0.fit+M.p1.fit)/2,need=[...new Set([E.NEED[M.att],E.NEED[M.def]])].sort((x,y)=>S.now.q[x]-S.now.q[y]),lo=need.map(c=>T(W.q[c]).toLowerCase());if(lo.length<2)lo.push(T(W.q[E.Q.filter(c=>!need.includes(c)).sort((x,y)=>S.now.q[x]-S.now.q[y])[0]]).toLowerCase());
 w2(M).forEach(x=>o.push(x));if(a<0)o.push(T(m.fitlow)(...lo));if(M.p0.en<0)o.push(T(m.enlow));else if(M.p1.en<-1.500)o.push(T(m.late));if(M.p1.ner<-.500)o.push(T(M.ar>55?m.arhi:m.arlo));if(!o.length||M.res>0&&a>3&&M.p0.en>1)o.push(T(m.good));return[...new Set(o)].slice(0,4)}
const w2=M=>why(M,M.o.def).map(x=>x[1]);
function res(quiet){const M=S.m,H=S.now,w=H.w,k=M.k,g=S.games[S.games.length-1],o=M.o;
 show(`<div class="board">${board(M,[M.us[0],M.us[1],M.them[0],M.them[1]],U("ft"),"")}</div><h1 data-focus class="ctr">${U(M.res>0?"won":M.res<0?"lost":"drew")}${M.d?" "+U("by")(Math.abs(M.d)):""}</h1><p class="ctr lead">${gname(k,g.path)}${M.et?", "+U("aet"):""}</p>
 <div class="two"><div class="paper"><h2>${U("decided")}</h2><p class="soft">${U("decidedh")}</p>${decided(M)}</div><div class="paper"><ul class="tips">${matchTips(M).map(x=>`<li>${x}</li>`).join("")}</ul><p class="row"><button class="big" type="button" data-go>${U("replay")}</button><a class="line noprint" href="${learn("tactics")}">${T(W.at.tactics)}</a></p></div></div>${feedList(M,0)}${feedList(M,1)}`,quiet);
 q("[data-go]").onclick=()=>to("report",{})}

/* ---------- the week's report ---------- */
function tips(H){const t=W.tip,o=[],pr=S.hist[H.w-1],hard=H.plan.some(s=>s&&s.e===8),r=H.load/Math.max(1,S.loads.slice(Math.max(0,H.w-3),H.w).reduce((a,b)=>a+b,0)/Math.min(3,H.w||1));
 if(H.up)o.push(T(t.up)(H.up));if(H.ot)o.push(T(t.ot));else if(H.fresh<48)o.push(T(t.tired));
 if(H.w===14&&S.path!==undefined){if(r>.8)o.push(T(t.notaper));else if(!hard)o.push(T(t.soft));else if(r>.2)o.push(T(t.taper))}
 if(H.jump>1.350)o.push(T(t.jump)(R((H.jump-1)*100)));if(H.fuel)o.push(T(t.fuel));if(H.dull)o.push(T(t.dull));if(H.norest)o.push(T(t.norest));
 const g=E.Q.map(c=>[c,H.gain[c]]).sort((a,b)=>a[1]-b[1]);if(g[0][1]<-.400&&!H.ot)o.push(T(t.lose)(T(W.q[g[0][0]])));if(g[3][1]>1&&o.length<3)o.push(T(t.gain)(T(W.q[g[3][0]])));
 if(!o.length)o.push(T(t.ok));return o.slice(0,4)}
function report(quiet){const H=S.hist[S.hist.length-1],p=S.hist[S.hist.length-2],f0=p?p.after:88,row=(n,a,b)=>{const d=R(b)-R(a);return`<tr><th scope="row">${n}</th><td class="n">${R(b)}</td><td class="n ${d<0?"neg":d>0?"pos":"soft"}">${d>0?"+":d<0?"−":""}${Math.abs(d)}</td></tr>`};if(!H.tips.length){H.tips=tips(H);save()}
 const mw=E.FIX[H.w];
 show(head(H.w,{q:H.q,fresh:H.after,mor:H.mor})+`<h2 data-focus>${U("week")(H.w+1)}: ${U("rep").charAt(0).toLowerCase()+U("rep").slice(1)}</h2><div class="two"><div><ul class="tips">${H.tips.map(x=>`<li>${x}</li>`).join("")}</ul><h3>${U("hurt")}</h3>${H.inj.length?`<ul class="tips">${H.inj.map(x=>`<li class="dn">${U("injl")(pn(x.i),T(W.inj[x.k]),x.w)}</li>`).join("")}</ul>`:`<p>${U("nohurt")}</p>`}<p style="margin-top:20px"><button class="big" type="button" data-go>${S.over?U("fin"):U("next")(S.w+1)}</button></p></div>
 <div class="paper" style="margin-top:0"><table><thead><tr><td></td><td></td><th class="n" scope="col">${U("changed")}</th></tr></thead><tbody>${E.Q.map(c=>row(T(W.q[c]),H.q0[c],H.q[c])).join("")}${row(U("fr"),f0,H.after)}${row(U("sp"),H.mor0,H.mor)}</tbody></table></div></div>
 ${mw==="g"?tableHtml():""}<div class="paper"><h2>${U("graph")}</h2>${graph()}</div>`,quiet);
 q("[data-go]").onclick=()=>{if(S.over){const r=E.score(S),b=read(BEST)||[];b.push({county:S.county,sport:S.sport,tot:r.tot,top:r.top});b.sort((a,c)=>c.tot-a.tot);write(BEST,b.slice(0,5));to("end")}else newWeek()}}
const tableHtml=()=>`<div class="paper"><h2>${U("tab")}</h2><p>${U("tabh")}</p><div class="scroll" tabindex="0" role="region" aria-label="${U("tab")}"><table class="grp"><thead><tr>${W.u.tc.map((x,i)=>`<th scope="col" class="${i?"n":""}">${T(x)}</th>`).join("")}</tr></thead><tbody>${E.table(S).map((x,i)=>`<tr class="${x.me?"me":""}${i===1?" cut":""}"><th scope="row">${cn(x.c)}</th>${[x.p,x.w,x.d,x.l,(x.df>0?"+":x.df<0?"−":"")+Math.abs(x.df),x.pt].map(v=>`<td class="n">${v}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`;
/* two graphs on one set of weeks: fitness and freshness above, load below */
function graph(){const wide=innerWidth>640,w=wide?1000:460,l=wide?52:44,h1=wide?230:220,h2=wide?130:120,gap=40,b=26,H=S.hist,N=E.WEEKS,X=i=>l+(w-l-6)/N*(i+.5),cw=(w-l-6)/N,Y=v=>12+(h1-14)*(1-v/100),mx=Math.max(2000,...H.map(h=>h.load+h.match)),top=Math.ceil(mx/1000)*1000,y0=h1+gap+h2,V=v=>v/top*h2;let g="";
 for(const v of[0,50,100])g+=`<line x1="${l}" x2="${w}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${l-8}" y="${Y(v)+5}" text-anchor="end">${v}</text>`;
 for(const v of[0,top/2,top])g+=`<line x1="${l}" x2="${w}" y1="${y0-V(v)}" y2="${y0-V(v)}" stroke="var(--line)"/><text x="${l-8}" y="${y0-V(v)+5}" text-anchor="end">${v>=1000?v/1000+"k":v}</text>`;
 for(const i in E.FIX)g+=`<rect x="${X(+i)-cw/2}" y="${Y(100)}" width="${cw}" height="${y0-Y(100)}" fill="var(--gold)" opacity=".16"/>`;
 g+=[...Array(N).keys()].map(i=>wide||!(i%3)?`<text x="${X(i)}" y="${y0+20}" text-anchor="middle">${i+1}</text>`:"").join("");
 g+=H.map((h,i)=>`<rect x="${X(i)-cw*.36}" y="${y0-V(h.load)}" width="${cw*.72}" height="${V(h.load)}" fill="var(--c1)"><title>${U("week")(i+1)}: ${num(h.load)}</title></rect>${h.match?`<rect x="${X(i)-cw*.36}" y="${y0-V(h.load+h.match)}" width="${cw*.72}" height="${Math.max(0,V(h.match)-2)}" fill="var(--c2)"><title>${U("match")}: ${num(h.match)}</title></rect>`:""}`).join("");
 const ln=(k,c)=>`<path d="M${H.map((h,i)=>X(i).toFixed(1)+" "+Y(h[k]).toFixed(1)).join("L")}" fill="none" stroke="${c}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`+H.map((h,i)=>`<circle cx="${X(i)}" cy="${Y(h[k])}" r="5" fill="${c}" stroke="var(--paper)" stroke-width="2"><title>${U("week")(i+1)}: ${R(h[k])}</title></circle>`).join("");
 g+=ln("form","var(--c4)")+ln("fresh","var(--c3)");
 const key=(c,t)=>`<span><i class="key" style="background:${c}"></i>${t}</span>`;
 return`<figure class="gr"><svg viewBox="0 0 ${w} ${y0+b}" role="img" aria-label="${H.map((h,i)=>`${U("week")(i+1)}: ${U("fit")} ${R(h.form)}, ${U("fr")} ${R(h.fresh)}, ${U("load")} ${num(h.load+h.match)}`).join("; ")}">${g}</svg><figcaption class="kk">${key("var(--c4)",U("fit"))}${key("var(--c3)",U("fr"))}${key("var(--c1)",U("load"))}${key("var(--c2)",U("match"))}</figcaption></figure>`}

/* ---------- the end of the season ---------- */
function end(quiet){const r=E.score(S),e=W.end,f=S.hist[E.WEEKS-1],best=read(BEST)||[],pt=(k,m)=>`<div><span>${T(e.parts[k])}</span>${bar(r[k]/m*100,"c3")}<b>${T(e.of)(r[k],m)}</b></div>`;
 show(`<div class="fina" style="--k1:${W.counties[S.county][1]};--k2:${W.counties[S.county][2]};--ki:${P.inkOn(W.counties[S.county][1])}">${r.top===5||r.top===2?cup():P.jersey(S.county)}<div><h1 data-focus>${T(e.t[r.top])}</h1><p class="lead">${T(e.s[r.top])}</p></div></div>
 <div class="two"><div class="paper"><h2>${T(e.score)}: ${T(e.of)(r.tot,100)}</h2><div class="parts">${pt("res",40)}${pt("fit",20)}${pt("peak",20)}${pt("care",20)}</div><p>${T(e.stat)(S.stat.inj,S.stat.lost)} ${S.stat.ot?T(e.otn)(S.stat.ot):""}</p><div class="row noprint"><button class="big" type="button" data-same>${T(e.same)}</button><button class="line" type="button" data-new>${T(e.fresh)}</button><button class="line" type="button" data-print>${T(e.print)}</button></div></div>
 <div class="paper"><h2>${T(e.results)}</h2><table><tbody>${S.games.map(g=>`<tr><th scope="row">${gname(g.k,g.path)}<br><span class="soft">${U("v")("",cn(g.c)).trim()}</span></th><td class="n">${score(g.us)}</td><td class="n">${score(g.them)}</td><td class="n ${g.res>0?"pos":g.res<0?"neg":""}">${U(g.res>0?"won":g.res<0?"lost":"drew")}</td></tr>`).join("")}</tbody></table></div></div>
 <div class="paper"><h2>${T(e.graph)}</h2><p>${T(e.graphh)}</p>${graph()}</div><div class="paper"><h2>${T(e.think)}</h2><ol class="tips">${e.q.map(x=>`<li>${T(x)}</li>`).join("")}</ol></div>
 ${tableHtml()}<div class="paper"><h2>${T(e.log)}</h2><div class="scroll" tabindex="0" role="region" aria-label="${T(e.log)}"><table class="log"><thead><tr>${e.logc.map((x,i)=>`<th scope="col" class="${i>1?"n":""}">${T(x)}</th>`).join("")}</tr></thead><tbody>${S.hist.map(h=>`<tr><th scope="row">${h.w+1}</th><td>${h.plan.map((s,d)=>s?`${T(W.ds[d])}: ${T(W.types[s.k].s).toLowerCase()} ${s.e}×${s.t}`:"").filter(Boolean).join("; ")}${h.match?`${h.load?"; ":""}${T(W.ds[6])}: ${U("match").toLowerCase()}`:""}</td><td class="n">${num(h.load+h.match)}</td><td class="n">${R(h.form)}</td><td class="n">${R(h.fresh)}</td><td class="n">${h.inj.length}</td></tr>`).join("")}</tbody></table></div></div>${best.length?`<div class="paper noprint"><h2>${T(e.mine)}</h2>${bestTable(best)}</div>`:""}`,quiet);
 const o={county:S.county,sport:S.sport};q("[data-same]").onclick=()=>setup({...o,code:S.code});q("[data-new]").onclick=()=>setup({...o,code:newCode()});q("[data-print]").onclick=()=>window.print()}
const cup=()=>`<svg viewBox="0 0 90 96" aria-hidden="true"><path d="M22 10h46v22q0 26-23 28-23-2-23-28z" fill="#f4b81c" stroke="#8a6300" stroke-width="2"/><path d="M22 16H8q0 24 17 26M68 16h14q0 24-17 26" fill="none" stroke="#f4b81c" stroke-width="6"/><path d="M40 58h10v14H40z" fill="#d99c10"/><path d="M26 72h38v14H26z" fill="#4a2f1c"/><path d="M30 14v18q0 14 7 20" fill="none" stroke="#fff6" stroke-width="5" stroke-linecap="round"/><path d="M30 60l-9 22M60 60l9 22" stroke="var(--k1)" stroke-width="5"/><path d="M33 60l-5 24M57 60l5 24" stroke="var(--k2)" stroke-width="4"/></svg>`;
setup();if(/[?&]test\b/.test(location.search))window.MT={get S(){return S},get D(){return D},get phase(){return phase},to,draw,load(s,p,d){S=s;D=d||{};phase=p;draw()}};
})();

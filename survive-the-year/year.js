/* Survive the year: the screens. Rules are in engine.js, wording in data.js and the room in room.js.
   Each month goes: payday and messages, budget, then the month itself. The game is saved on the device after every step. */
(()=>{"use strict";
const Y=SYE,W=SYW,GA=/^ga/i.test(document.documentElement.lang)?1:0,box=document.getElementById("game"),KEY="yerra-survive",BEST="yerra-survive-best",Q=new URLSearchParams(location.search);
const T=p=>p[GA],U=k=>T(W.u[k]),num=n=>Math.abs(Math.round(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g,","),eur=n=>(Math.round(n)<0?"−":"")+"€"+num(n),sg=n=>(n>0?"+":"")+eur(n),mon=i=>T(W.months[i]),pct=x=>(x*100).toFixed(x<1?1:0)+"%";
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const still=matchMedia("(prefers-reduced-motion:reduce)");
let S=null,D=null,phase="setup",timer=0,opened=false;
const save=()=>write(KEY,{S,D,phase}),newCode=()=>String(1000+Math.floor(Math.random()*9000)),H=()=>S.hist[S.hist.length-1];
const flow=k=>k.startsWith("ev:")?T(W.ev[k.slice(3)].t):T(W.flow[k]);

/* ---------- the top of every screen ---------- */
function head(m,h){const cash=h?h.cash:S.cash,sav=h?h.sav:S.sav,w=Math.round(h?h.wb:S.wb),owe=h?h.debt:Y.debt(S),goal=Y.GOALS[S.goal],f=(a,b,c="",neg,x="")=>`<div><dt>${a}</dt><dd class="${neg?"neg":""}">${b}${c?` <small>${c}</small>`:""}${x}</dd></div>`,a=S.art||{};
 return SYR.draw({m,who:S.who,home:S.home,goal:S.goal,frac:sav/goal,wb:w,over:cash<0,car:S.car,haul:S.haul&&a.haul===m,laptop:a.laptop,leak:a.leak===m,bike:a.bike!==false,move:a.move},`${mon(m)}. ${U("sav")}: ${eur(sav)}. ${U("well")}: ${w}.`)
 +`<ol class="strip">${W.short.map((s,i)=>{const x=S.hist[i];return`<li class="${i===m?"now":x?x.cash<0||x.missed?"l":"p":""}"${i===m?' aria-current="step"':""}>${T(s)}</li>`}).join("")}</ol>
 <dl class="facts">${f(U("bank"),eur(cash),"",cash<0)}${f(U("sav"),eur(sav),U("of")(eur(goal)))}${f(U("well"),w,U("of100"),w<35,`<meter min="0" max="100" low="35" high="60" optimum="90" value="${w}" aria-hidden="true"></meter>`)}${f(U("owe"),eur(owe),"",owe>0)}</dl>`}
const foot=()=>`<div class="foot">${phase==="setup"||phase==="end"?"":`<div id="ag" class="noprint"><button class="line" type="button" data-again>${U("again")}</button></div>`}<p class="soft">${phase==="setup"?"":T(W.end.codel)(S.code)+" "}${T(W.foot)}</p></div>`;
function show(html,quiet){clearInterval(timer);box.innerHTML=html+foot();const a=box.querySelector("[data-again]");
 if(a)a.onclick=()=>{const g=document.getElementById("ag");g.innerHTML=`<p><b>${U("sure")}</b></p><div class="row"><button class="line" type="button" data-y>${U("sy")}</button><button class="line" type="button" data-n>${U("sn")}</button></div>`;g.querySelector("[data-y]").onclick=()=>setup({});const n=g.querySelector("[data-n]");n.onclick=()=>draw();n.focus()};
 if(quiet)return;const h=box.querySelector("[data-focus]");if(h){h.tabIndex=-1;h.focus({preventScroll:true});scrollTo(0,0)}}
const draw=()=>{save();({msg,plan,report,end})[phase]()};

/* ---------- set up ---------- */
function setup(o){const p=o||{},was=read(KEY),can=!o&&was&&was.S&&was.S.v===1&&was.phase!=="end",best=read(BEST)||[];phase="setup";
 const card=(nm,k,on,inner)=>`<label><input type="radio" name="${nm}" value="${k}"${on?" checked":""}>${inner}</label>`;
 const nets=k=>{const a=W.months.map((_,m)=>Y.slip({job:k,payX:1},m).net),r=x=>eur(Math.round(x/10)*10),lo=Math.min(...a),hi=Math.max(...a);return hi-lo>50?U("netc")(r(lo),r(hi)):U("net")(r(hi))};
 show(`${SYR.draw({m:7,who:p.who||0,home:p.home||"town",goal:p.goal||"trip",frac:.45,wb:80,bike:true,move:1},U("title"))}<h1 data-focus style="margin-top:20px">${U("title")}</h1><p class="lead">${U("lead")}</p>${can?`<p><button class="big" type="button" data-cont>${U("cont")}</button></p>`:""}<form class="setup">
 <fieldset><legend>${U("who")}</legend><div class="cards who">${[0,1,2,3].map(i=>`<label><input type="radio" name="who" value="${i}" aria-label="${U("whon")(i+1)}"${(p.who||0)===i?" checked":""}>${SYR.portrait(i)}</label>`).join("")}</div></fieldset>
 <fieldset><legend>${U("job")}</legend><div class="cards">${Object.keys(W.jobs).map(k=>card("job",k,(p.job||"shop")===k,`<span><b>${T(W.jobs[k].n)}</b><span class="soft">${T(W.jobs[k].d)}</span><strong>${nets(k)}</strong></span>`)).join("")}</div></fieldset>
 <fieldset><legend>${U("home")}</legend><div class="cards">${Object.keys(W.homes).map(k=>card("home",k,(p.home||"town")===k,`<span><b>${T(W.homes[k].n)}</b><span class="soft">${T(W.homes[k].d)}</span><strong>${U("rentm")(eur(Y.HOMES[k].rent),eur(Y.HOMES[k].travel))}</strong></span>`)).join("")}</div></fieldset>
 <fieldset><legend>${U("goal")}</legend><div class="cards">${Object.keys(W.goals).map(k=>card("goal",k,(p.goal||"trip")===k,`<svg viewBox="0 0 60 56" aria-hidden="true">${SYR.goalPic(k,0,0,1)}</svg><span><b>${T(W.goals[k].n)}</b><strong>${eur(Y.GOALS[k])}</strong></span>`)).join("")}</div></fieldset>
 <div><label class="lab" for="cd">${U("code")}</label><input class="code" type="text" inputmode="numeric" id="cd" maxlength="6" autocomplete="off" value="${p.code||(/^\d{1,6}$/.test(Q.get("code")||"")?Q.get("code"):newCode())}"><p class="soft" style="max-width:62ch">${U("coded")}</p></div>
 <div><button class="big">${U("begin")}</button></div></form>${best.length?`<div class="paper"><h2>${T(W.end.mine)}</h2>${bestTable(best)}</div>`:""}`,!o);
 const f=box.querySelector("form"),c=box.querySelector("[data-cont]");if(c)c.onclick=()=>{S=was.S;D=was.D;phase=was.phase;draw()};
 f.onchange=()=>{box.querySelector(".room").outerHTML=SYR.draw({m:7,who:+f.who.value,home:f.home.value,goal:f.goal.value,frac:.45,wb:80,bike:true,move:1},U("title"))};
 f.onsubmit=e=>{e.preventDefault();S=Y.start({code:document.getElementById("cd").value.replace(/\D/g,"")||newCode(),job:f.job.value,home:f.home.value,goal:f.goal.value,who:+f.who.value});S.art={};phase="msg";opened=false;draw()}}
const bestTable=b=>`<table style="max-width:680px"><tbody>${b.map(x=>`<tr><td>${T(W.jobs[x.job].n)}, ${T(W.homes[x.home].n).toLowerCase()}</td><td class="n${x.worth<0?" neg":""}">${eur(x.worth)}</td></tr>`).join("")}</tbody></table>`;

/* ---------- payday and messages ---------- */
function slipBox(){const s=S.slip,r=(a,b,c="")=>`<tr class="${c}"><th scope="row">${a}</th><td class="n">${b}</td></tr>`;
 return`<details class="slip"${S.m===0||s.up?" open":""}><summary>${U("slip")}</summary><div><p class="soft">${U("hours")(s.hrs,"€"+s.rate.toFixed(2))}</p><table><tbody>${r(U("gross"),eur(s.gross))}${r(U("paye"),eur(s.paye),"sub")}${r(U("usc"),eur(s.usc),"sub")}${r(U("prsi"),eur(s.prsi),"sub")}${r(U("ded"),eur(-(s.gross-s.net)))}${r(U("netp"),eur(s.net),"sum")}</tbody></table>
 <p class="soft">${U("payeh")(eur(s.grossTax),eur(s.credits),eur(s.paye))}</p>${s.up?`<p><b>${U("prsiup")}</b></p>`:""}</div></details>`}
const AV=["#0e6a78","#8a4bb5","#c0531c","#1d7a52","#2b4c9b","#a82f68"];
/* the answers to a text come in a mixed order, so the safe one isn't always in the same place */
const mixed=(l,on)=>on?[...l].sort((a,b)=>Y.rnd(S.code,S.m,"o"+a.i)-Y.rnd(S.code,S.m,"o"+b.i)):l;
function msg(){if(!S.ev){phase="plan";return startPlan()}
 const w=W.ev[S.ev],e=S.home==="flat"&&w.flat?{...w,...w.flat}:w,o=S.evOut,text=!!Y.TX[S.ev],fake=text&&Y.TX[S.ev].fake,from=T(e.f),ini=(from.match(/\p{L}/u)||["#"])[0].toUpperCase(),av=AV[[...S.ev].reduce((a,c)=>a+c.charCodeAt(0),0)%6],good=o&&text&&Y.TX[S.ev].good.includes(o.i);
 const why=S.hist.length&&H().ill?U("illpay"):S.payX<1?U("lesspay"):"";
 const phone=`<div class="phone${o?"":" buzz"}"><div class="scr"><div class="bar" aria-hidden="true"><span>${8+S.m%4}:${String(12+S.m*3)}</span><span>5G ▮▮▮</span></div><div class="from" style="--av:${av}"><i aria-hidden="true">${ini}</i>${from}</div><div class="chat">${e.m.map((b,i)=>`<div class="bub${o?"":" in"}" style="--w:${i*.7+.2}s">${T(b)}</div>`).join("")}${o?`<div class="bub me in" style="--w:0s">${T(e.c[o.i])}</div>`:""}</div></div></div>`;
 let side;if(o){const ev=[];if(o.money)ev.push(`<span class="${o.money<0?"neg":"pos"}">${U("money")} ${sg(o.money)}</span>`);if(o.wb)ev.push(`<span class="${o.wb<0?"neg":"pos"}">${U("well")} ${o.wb>0?"+":"−"}${Math.abs(o.wb)}</span>`);
  side=`${text?`<p class="verdict${good?" ok":""}">${good?"✓ ":"✗ "}${U(fake?"scam":"notscam")}</p>`:""}<h2 data-focus>${T(e.t)}</h2><p class="lead">${T(e.o[o.out])}</p>${ev.length?`<p class="eff">${ev.join("")}</p>`:""}<p class="idea">${T(e.k)}</p><div class="row" style="margin-top:18px"><button class="big" type="button" data-go>${U(S.todo.length?"nextmsg":"toplan")}</button><a class="line noprint" href="${GA?"../staidear-gno/#":"../junior-cycle-business/#"}${e.at}">${U("learn")}</a></div>`}
 else side=`<h2 data-focus>${T(e.t)}</h2><p>${T(e.s)}</p><p><b>${U(text?"real":"dowhat")}</b></p><div class="chs">${mixed(Y.choices(S),text).map(c=>`<button type="button" data-c="${c.i}"${c.can?"":" disabled"}>${T(e.c[c.i])}${c.can?c.cost?`<span>${U("costs")(eur(c.cost))}</span>`:"":`<span>${U(c.cost?"cant":"nocredit")}</span>`}</button>`).join("")}</div>`;
 show(head(S.m)+`<div class="pays"><h2>${U("payday")(mon(S.m))}</h2><p style="margin:0">${U("paid")(eur(S.slip.net))} ${why}</p></div>${slipBox()}<section class="msgs">${phone}<div class="tale" aria-live="polite">${side}</div></section>`,opened);
 /* a second message in the month, or an answer, stays at the phone instead of jumping to the top */
 if(opened){const h=box.querySelector("[data-focus]");h.tabIndex=-1;h.focus({preventScroll:true});box.querySelector(".msgs").scrollIntoView({block:"start",behavior:still.matches?"auto":"smooth"})}
 box.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{const i=+b.dataset.c;if(!Y.choose(S,i))return;const a=S.art;if(S.ev==="movein")a.move=i;if(S.ev==="laptop")a.laptop=i===3?"none":"ok";if(S.ev==="burst")a.leak=S.m;if(S.ev==="haul"&&i===0)a.haul=S.m;if(S.ev==="breakin")a.bike=i<3;opened=true;draw()});
 const g=box.querySelector("[data-go]");if(g)g.onclick=()=>{if(Y.next(S)){opened=true;draw()}else startPlan()}}

/* ---------- the budget ---------- */
function startPlan(){D={...S.last,ins:S.last.ins&&!S.noIns,save:0};const l=Y.plan(S,D).left;D.save=l<0?Math.max(-Math.floor(S.sav),Math.floor(l/10)*10):Math.min(S.last.save,Math.floor(Math.max(0,l)/10)*10);phase="plan";draw()}
function plan(){const m=mon(S.m),opt=(k,n,tot,apr,ok)=>`<div class="row"><span>${U(k==="cu"?"cuo":"hco")(eur(n),eur(k==="cu"?Y.cuPay(n):Y.K.hcPay),eur(tot),pct(apr))}</span><button class="line" type="button" data-b="${k}" data-n="${n}"${ok?"":" disabled"}>${U("borrow")}</button></div>`,cu=n=>opt("cu",n,Y.cuPay(n)*12,Y.K.cuAPR,Y.canCU(S,n));
 const slide=(k,lab,min,max,st)=>`<div class="top"><b id="l-${k}">${lab}</b><output data-o="${k}"></output></div><div class="sl"><button type="button" data-d="${k}" data-s="${-st}" aria-label="${lab}: −${st}">−</button><input type="range" data-k="${k}" min="${min}" max="${max}" step="${st}" aria-labelledby="l-${k}"><button type="button" data-d="${k}" data-s="${st}" aria-label="${lab}: +${st}">+</button></div>`;
 const smin=-Math.floor(S.sav/10)*10,smax=Math.max(0,Math.floor(S.cash/10)*10);
 show(head(S.m)+`<h2 data-focus>${U("plan")(m)}</h2><p>${U("planh")}</p><div class="two plan"><div>
 <fieldset class="dec"><legend class="lab">${U("food")}</legend><div class="foods">${W.food.map((f,i)=>`<label><input type="radio" name="food" value="${i}"${D.food===i?" checked":""}><b>${T(f.n)}, ${eur(Y.FOOD[i].c)}</b><span class="soft">${T(f.d)}</span></label>`).join("")}</div></fieldset>
 <div class="dec">${slide("fun",U("fun"),0,Y.K.funMax,20)}<p class="soft" data-fh></p></div>
 <div class="dec">${slide("save",U("save"),smin,smax,10)}<p class="soft">${U("saveh")}</p><button class="line" type="button" data-all>${U("savall")}</button></div>
 <div class="dec"><label class="tick"><input type="checkbox" data-t="ins"${D.ins?" checked":""}${S.noIns?" disabled":""}>${U("ins")(eur(Y.K.ins))}</label><p class="soft">${U(S.noIns?"noins":"insh")}</p>${S.sub?`<label class="tick"><input type="checkbox" data-t="sub" checked>${U("sub")}</label>`:""}</div>
 <details class="dec loans"><summary>${U("short")}</summary>${cu(500)}${cu(1000)}${Y.canCU(S,500)?"":`<p class="soft">${U("cuno")}</p>`}${opt("hc",Y.K.hc,Y.K.hcPay*Y.K.hcN,Y.hcAPR,Y.canHC(S))}</details></div>
 <div class="check"><h3>${U("where")}</h3><div data-chk></div><p data-warn role="status"></p><button class="big" type="button" data-run style="width:100%">${U("go")(m)}</button></div></div>`);
 const q=s=>box.querySelector(s),upd=()=>{D.save=Math.max(smin,Math.min(smax,D.save));const p=Y.plan(S,D),fx=Y.fixed(S,D),key=c=>`<i class="key" style="background:var(--c${c})"></i>`,row=(a,b,c="")=>`<tr class="${c}"><td>${a}</td><td class="n${b<0?" neg":""}">${eur(b)}</td></tr>`,subs=fx.filter(x=>x[1]!=="fun"),disc=p.fun+(S.sub?15:0),fix=p.fixed-(S.sub?15:0);
  q("[data-k=fun]").value=D.fun;q("[data-k=save]").value=D.save;q("[data-o=fun]").textContent=eur(D.fun);q("[data-o=save]").textContent=eur(Math.abs(D.save));q("#l-save").textContent=U(D.save<0?"unsave":"save");q("[data-fh]").textContent=T(W.u.funh[D.fun===0?0:D.fun<80?1:D.fun<180?2:D.fun<300?3:4]);
  const bars=[[1,fix],[2,p.irreg],[3,disc],[4,Math.max(0,p.save)]],tot=Math.max(1,S.cash+Math.max(0,-p.save),bars.reduce((a,b)=>a+b[1],0));
  q("[data-chk]").innerHTML=`<div class="stack" aria-hidden="true">${bars.map(([c,v])=>`<i style="width:${v/tot*100}%;background:var(--c${c})"></i>`).join("")}</div><table><tbody>${row(U("have"),S.cash)}${p.save<0?row(U("fromsav"),-p.save):""}${row(key(1)+U("fixed"),fix)}${subs.map(x=>row(flow(x[0]),x[2],"sub")).join("")}${row(key(2)+U("irreg"),p.irreg)}${row(U("food"),p.food,"sub")}${row(flow("elec"),p.elec,"sub")}${row(flow("basics"),Y.K.basics,"sub")}${row(key(3)+U("disc"),disc)}${p.save>0?row(key(4)+U("saving"),p.save):""}${row(U("left"),p.left,"sum")}</tbody></table>`;
  const w=p.left<-Y.K.od?"past":p.left<0?"over":p.left<30?"thin":"",e=q("[data-warn]"),t=w?U(w):"";if(e.textContent!==t)e.textContent=t;e.className=w&&w!=="thin"?"warn":w?"soft":"";save()};
 box.querySelectorAll("[data-k]").forEach(i=>i.oninput=()=>{D[i.dataset.k]=+i.value;upd()});
 box.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{const i=q(`[data-k=${b.dataset.d}]`);D[b.dataset.d]=Math.max(+i.min,Math.min(+i.max,D[b.dataset.d]+ +b.dataset.s));upd()});
 box.querySelectorAll("[name=food]").forEach(i=>i.onchange=()=>{D.food=+i.value;upd()});
 box.querySelectorAll("[data-t]").forEach(i=>i.onchange=()=>{if(i.dataset.t==="ins")D.ins=i.checked;else{S.sub=i.checked}upd()});
 q("[data-all]").onclick=()=>{D.save=0;D.save=Math.floor((Y.plan(S,D).left-50)/10)*10;upd()};
 box.querySelectorAll("[data-b]").forEach(b=>b.onclick=()=>{Y.borrow(S,b.dataset.b,+b.dataset.n);const y=scrollY;draw();scrollTo(0,y)});
 upd();q("[data-run]").onclick=()=>{Y.run(S,D);phase="report";opened=false;S.fresh=true;draw()}}

/* ---------- the month ---------- */
/* the bank balance through a month, as a stepped line. to: how many entries of the month's list to show */
function balance(h,to){const wide=innerWidth>560,w=wide?900:460,ht=wide?250:270,l=wide?74:70,b=28,F=h.flow,pts=[[1,h.open]];let c=h.open;F.forEach(x=>{pts.push([x[0],c]);c+=x[2];pts.push([x[0],c])});
 const vals=pts.map(p=>p[1]),mx=Math.max(400,...vals),mn=Math.min(0,...vals),raw=(mx-mn)/4,pw=10**Math.floor(Math.log10(raw)),st=[1,2,5,10].find(k=>k*pw>=raw)*pw,t=Math.ceil(mx/st)*st,o=Math.floor(mn/st)*st,X=d=>l+(w-l-14)*(d-1)/30,V=v=>10+(ht-b-14)*(t-v)/(t-o);
 const n=1+to*2,cut=pts.slice(0,n),last=cut[cut.length-1];let g="";for(let v=o;v<=t;v+=st)g+=`<line x1="${l}" x2="${w}" y1="${V(v)}" y2="${V(v)}" stroke="var(--line)"/><text x="${l-8}" y="${V(v)+5}" text-anchor="end">${eur(v)}</text>`;
 if(o<0)g+=`<rect x="${l}" y="${V(0)}" width="${w-l}" height="${V(o)-V(0)}" fill="var(--down)" opacity=".13"/>`;
 g+=(wide?[1,10,20,30]:[1,15,30]).map(d=>`<text x="${X(d)}" y="${ht-4}" text-anchor="${d===1?"start":d===30?"end":"middle"}">${U("day")(d)}</text>`).join("");
 const line=cut.map(p=>X(p[0]).toFixed(1)+" "+V(p[1]).toFixed(1)).join("L");
 g+=`<path d="M${line}L${X(last[0])} ${V(0)}L${X(1)} ${V(0)}z" fill="var(--act)" opacity=".16"/><path d="M${line}" fill="none" stroke="var(--act)" stroke-width="4" stroke-linejoin="round"/><circle cx="${X(last[0])}" cy="${V(last[1])}" r="8" fill="${last[1]<0?"var(--down)":"var(--act)"}"/><line x1="${l}" x2="${w}" y1="${V(0)}" y2="${V(0)}" stroke="var(--ink)" stroke-width="1.5"/>`;
 const x=to&&F[to-1];return`<p class="tick2" ${to<F.length?'aria-hidden="true"':""}><b>${eur(last[1])}</b>${x?`<br>${U("day")(Math.min(30,x[0]))}: ${flow(x[1])} <span class="${x[2]<0?"neg":"pos"}">${sg(x[2])}</span>`:""}</p><svg viewBox="0 0 ${w} ${ht}" role="img" aria-label="${mon(h.m)}: ${eur(h.open)}, ${eur(h.cash)}">${g}</svg>`}
function tips(h){const t=W.tip,o=[],goal=Y.GOALS[S.goal],prev=S.hist[S.hist.length-2],ov=h.elecA-h.plan.elec,odc=h.flow.find(x=>x[1]==="od");
 if(h.missed)o.push(T(t.missed)(eur(h.missed)));if(h.ill)o.push(T(t.ill));else if(h.wb<40)o.push(T(t.low));
 if(odc&&!h.missed)o.push(T(h.sav>=-h.cash?t.od:t.odn)(eur(-odc[2])));
 if(h.sav>=goal&&(!prev||prev.sav<goal))o.push(T(t.goal));else if(h.sav>=goal/2&&(!prev||prev.sav<goal/2))o.push(T(t.half));
 if(ov>8)o.push(T(t.elec)(eur(ov)));if(S.haul&&!S.haulTold&&S.art.haul<h.m){S.haulTold=true;o.push(T(t.haul))}
 if(h.cash>350)o.push(T(t.idle)(eur(h.cash)));if(h.sav<100&&h.cash<=350&&h.cash>=0&&h.m>0)o.push(T(t.emerg));
 if(!o.length&&h.wb>=55)o.push(T(t.fun));return o.slice(0,4)}
function report(){const h=H(),m=mon(h.m),p=h.plan,run=S.fresh&&!still.matches,n=h.flow.length;
 const r=(k,a,b,c="")=>`<tr class="${c}"><th scope="row">${k}</th><td class="n">${eur(a)}</td><td class="n">${eur(b)}</td><td class="n${b>a&&c!=="sum"||b<a&&c==="sum"?" neg":""}">${b-a?sg(b-a):"€0"}</td></tr>`,odc=h.flow.filter(x=>x[1]==="od").reduce((a,x)=>a-x[2],0);
 if(!h.tips){h.tips=tips(h);save()}
 show(head(h.m,h)+`<h2 data-focus>${U("how")(m)}</h2><div class="live" data-live>${balance(h,run?0:n)}</div>${run?`<p data-skip><button class="line" type="button">${U("skip")}</button></p>`:""}<div data-rest${run?" hidden":""}><div class="two"><div><h3>${U("pva")}</h3><table style="margin-top:8px"><thead><tr><td></td><th class="n" scope="col">${U("planned")}</th><th class="n" scope="col">${U("actual")}</th><th class="n" scope="col">${U("diff")}</th></tr></thead><tbody>${r(U("fixed"),p.fixed,p.fixed)}${r(U("food"),p.food,h.foodA)}${r(flow("elec"),p.elec,h.elecA)}${r(flow("basics"),Y.K.basics,h.basicsA)}${r(U("fun"),p.fun,p.fun)}${odc?r(flow("od"),0,odc):""}${r(U("left"),p.left,h.cash,"sum")}</tbody></table></div>
 <div><ul class="tips" style="margin-top:0">${h.tips.map(x=>`<li>${x}</li>`).join("")}</ul><button class="big" type="button" data-next>${S.over?U("finish"):U("next")(mon(S.m))}</button></div></div><details class="slip" style="margin-top:26px"><summary>${U("book")}</summary><div style="max-width:none">${cashBook()}</div></details></div>`);
 const live=box.querySelector("[data-live]"),done=()=>{clearInterval(timer);S.fresh=false;save();live.innerHTML=balance(h,n);const k=box.querySelector("[data-skip]");if(k)k.remove();box.querySelector("[data-rest]").hidden=false};
 if(run){let i=0;timer=setInterval(()=>{if(!live.isConnected)return clearInterval(timer);if(++i>n)return done();live.innerHTML=balance(h,i)},n>18?330:400);box.querySelector("[data-skip] button").onclick=()=>{done();box.querySelector("[data-next]").focus({preventScroll:true})}}
 box.querySelector("[data-next]").onclick=()=>{if(S.over){phase="end";const b=read(BEST)||[];if(S.over==="year"){b.push({job:S.job,home:S.home,worth:Y.worth(S)});b.sort((a,c)=>c.worth-a.worth);write(BEST,b.slice(0,5))}}else{phase="msg";opened=false}draw()}}

/* ---------- the accounts ---------- */
function cashBook(){const c=W.end.c,y=Y.year(S),miss=y.missed,cell=v=>`<td class="n${v<0?" neg":""}">${v?(v<0?"−":"")+num(v):"0"}</td>`,cols=h=>[h.pay+h.inn+h.borrowed,...Y.CATS.map(k=>h[k]),h.saved];
 return`<div class="scroll" tabindex="0" role="region" aria-label="${T(W.end.book)}"><table class="cash"><thead><tr>${["m","open","in",...Y.CATS,"saved","close"].map((k,i)=>`<th scope="col" class="${i?"n":""}">${T(c[k])}${i?" €":""}</th>`).join("")}</tr></thead><tbody>${S.hist.map(h=>`<tr><th scope="row">${mon(h.m)}</th>${cell(h.open)}${cols(h).map(cell).join("")}${cell(h.cash)}</tr>`).join("")}<tr class="sum"><th scope="row">${T(c.tot)}</th><td></td>${cols(y).map(cell).join("")}<td></td></tr></tbody></table></div>${miss?`<p class="soft">${T(W.end.booku)}</p>`:""}`}
function graph(){const L=S.hist,wide=innerWidth>560,w=wide?900:460,ht=wide?260:280,l=wide?78:70,b=26,V0=L.map(h=>h.sav),V1=L.map(h=>h.cash),goal=Y.GOALS[S.goal],mx=Math.max(goal*1.05,...V0,...V1),mn=Math.min(0,...V1),raw=(mx-mn)/4,p=10**Math.floor(Math.log10(raw)),st=[1,2,5,10].find(k=>k*p>=raw)*p,t=Math.ceil(mx/st)*st,o=Math.floor(mn/st)*st,Yv=v=>10+(ht-b-12)*(t-v)/(t-o),X=i=>l+(w-l)/12*(i+.5);let g="";
 for(let v=o;v<=t;v+=st)g+=`<line x1="${l}" x2="${w}" y1="${Yv(v)}" y2="${Yv(v)}" stroke="var(--line)"/><text x="${l-8}" y="${Yv(v)+5}" text-anchor="end">${eur(v)}</text>`;g+=W.short.map((s,i)=>!wide&&i%2?"":`<text x="${X(i)}" y="${ht-4}" text-anchor="middle">${T(s)}</text>`).join("");
 g+=`<line x1="${l}" x2="${w}" y1="${Yv(goal)}" y2="${Yv(goal)}" stroke="var(--up)" stroke-width="2" stroke-dasharray="8 6"/>`;
 g+=V0.map((v,i)=>`<rect x="${X(i)-(wide?22:11)}" y="${Yv(v)}" width="${wide?44:22}" height="${Math.max(0,Yv(0)-Yv(v))}" rx="4" fill="#e0a91a"><title>${mon(i)}: ${eur(v)}</title></rect>`).join("")+`<path d="M${V1.map((v,i)=>X(i).toFixed(1)+" "+Yv(v).toFixed(1)).join("L")}" fill="none" stroke="var(--act)" stroke-width="4" stroke-linejoin="round"/>`+V1.map((v,i)=>`<circle cx="${X(i)}" cy="${Yv(v)}" r="6" fill="${v<0?"var(--down)":"var(--act)"}"><title>${mon(i)}: ${eur(v)}</title></circle>`).join("")+`<line x1="${l}" x2="${w}" y1="${Yv(0)}" y2="${Yv(0)}" stroke="var(--ink)" stroke-width="1.5"/>`;
 return`<figure class="gr"><svg viewBox="0 0 ${w} ${ht}" role="img" aria-label="${T(W.end.graph)}: ${L.map(h=>`${mon(h.m)} ${eur(h.sav)}, ${eur(h.cash)}`).join("; ")}">${g}</svg><figcaption class="kk"><span><i class="key" style="background:#e0a91a"></i>${T(W.end.gsav)}</span><span><i class="key" style="background:var(--act)"></i>${T(W.end.gacc)}</span><span><i class="key" style="background:var(--up)"></i>${T(W.end.ggoal)}: ${eur(goal)}</span></figcaption></figure>`}

/* ---------- the end ---------- */
function end(){const E=W.end,g=Y.grade(S),h=H(),y=Y.year(S),v=Y.worth(S),goal=Y.GOALS[S.goal],dt=Y.debt(S),li=[],ok=S.texts.filter(x=>x.ok).length,insP=S.hist.reduce((a,x)=>a+x.flow.filter(f=>f[1]==="ins").reduce((c,f)=>c-f[2],0),0),ill=S.hist.filter(x=>x.ill).length;
 li.push(T(E.rent)(Math.round(y.home/y.pay*100),eur(y.home)));if(S.texts.length)li.push(T(E.scams)(ok,S.texts.length)+(S.lost?" "+T(E.scaml)(eur(S.lost)):""));
 if(S.uninsured)li.push(T(E.unins)(eur(S.uninsured)));if(insP)li.push(S.saved4?T(E.insy)(eur(insP),eur(S.saved4)):T(E.insn)(eur(insP)));
 if(S.cost)li.push(T(E.borrow)(eur(S.cost)));if(S.fees)li.push(T(E.fees)(eur(S.fees)));if(S.intTotal)li.push(T(E.intr)(eur(S.intTotal)));if(h.m>9)li.push(T(S.claimed?E.credit:E.nocredit));if(ill)li.push(T(E.sick)(ill));if(S.car)li.push(T(E.car));
 const row=(a,b,c="")=>`<tr class="${c}"><th scope="row">${a}</th><td class="n${b<0?" neg":""}">${eur(b)}</td></tr>`,best=read(BEST)||[];
 show(head(h.m,h)+`<h1 data-focus>${T(E.t[g])}</h1><p class="lead">${T(E.s[g])}</p><p class="lead"><b>${T(v<0?E.soneg:E.sofar)(eur(Math.abs(v)),eur(goal))}</b></p><div class="row noprint"><button class="big" type="button" data-new>${T(E.fresh)}</button><button class="line" type="button" data-same>${T(E.same)}</button><button class="line" type="button" data-print>${T(E.print)}</button></div>
 <div class="fin"><div class="paper"><h2>${T(E.shape)}</h2><ul class="tips">${li.map(x=>`<li>${x}</li>`).join("")}</ul></div><div><div class="paper"><table><tbody>${row(T(E.up),S.sav)}${row(T(E.acc),S.cash)}${row(T(E.debt),-dt)}${row(T(E.worth),v,"sum")}</tbody></table></div><div class="paper"><h2>${T(E.think)}</h2><ol class="tips">${E.q.map(x=>`<li>${T(x)}</li>`).join("")}</ol></div></div></div>
 <div class="paper"><h2>${T(E.graph)}</h2>${graph()}</div><div class="paper"><h2>${T(E.book)}</h2><p>${T(E.bookh)}</p>${cashBook()}</div>${best.length?`<div class="paper noprint"><h2>${T(E.mine)}</h2>${bestTable(best)}</div>`:""}`);
 const o={job:S.job,home:S.home,goal:S.goal,who:S.who},q=s=>box.querySelector(s);q("[data-same]").onclick=()=>setup({...o,code:S.code});q("[data-new]").onclick=()=>setup({...o,code:newCode()});q("[data-print]").onclick=()=>window.print()}
setup();
})();

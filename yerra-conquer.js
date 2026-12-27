/* Conquer Ireland: win all 32 counties by mastering the topics of a subject. The game itself is in conquer-ireland/.
   This file holds what the game and the subject pages share: the march round the counties, which topic wins which
   county, and what has been won. On a subject page it also adds a tile to the home screen and a line to the Quiz tab.
   Loaded on the subject pages by yerra-quiz.js.

   A topic is mastered with 80% or more in its quiz, on the subject page or in the game.
   32 topics or more: the topics are shared out in course order, so a county can need two or three.
   Fewer than 32: the spare counties are revision battles, which mix topics from earlier on the march.
   Everything is kept in this browser, under "yerra-conquer": {folder:{b:{battle:best %},n:counties won,p:provinces won}}. */
(()=>{"use strict";
if(globalThis.YCQ)return;
const me=document.currentScript,KEY="yerra-conquer",PASS=80;
/* every county borders the one before it: Munster, Connacht, Ulster, Leinster */
const MARCH=[["Kerry","Ciarraí","M"],["Cork","Corcaigh","M"],["Waterford","Port Láirge","M"],["Tipperary","Tiobraid Árann","M"],["Limerick","Luimneach","M"],["Clare","An Clár","M"],
["Galway","Gaillimh","C"],["Mayo","Maigh Eo","C"],["Roscommon","Ros Comáin","C"],["Sligo","Sligeach","C"],["Leitrim","Liatroim","C"],
["Donegal","Dún na nGall","U"],["Derry","Doire","U"],["Antrim","Aontroim","U"],["Down","An Dún","U"],["Armagh","Ard Mhacha","U"],["Tyrone","Tír Eoghain","U"],["Fermanagh","Fear Manach","U"],["Cavan","An Cabhán","U"],["Monaghan","Muineachán","U"],
["Louth","Lú","L"],["Meath","An Mhí","L"],["Dublin","Baile Átha Cliath","L"],["Wicklow","Cill Mhantáin","L"],["Wexford","Loch Garman","L"],["Carlow","Ceatharlach","L"],["Kilkenny","Cill Chainnigh","L"],["Laois","Laois","L"],["Kildare","Cill Dara","L"],["Offaly","Uíbh Fhailí","L"],["Westmeath","An Iarmhí","L"],["Longford","An Longfort","L"]];
const PROV={M:["Munster","Cúige Mumhan"],C:["Connacht","Cúige Chonnacht"],U:["Ulster","Cúige Uladh"],L:["Leinster","Cúige Laighean"]};
/* the Junior Cycle pages in Irish share their progress with the English ones */
const SAME={eolaiocht:"junior-cycle-science",matamaitic:"junior-cycle-maths","staidear-gno":"junior-cycle-business",stair:"junior-cycle-history",tireolaiocht:"junior-cycle-geography"};
/* pages that save their own quiz scores: scores from before this game count too */
const PROG={"junior-cycle-science":"jcs","junior-cycle-maths":"jcm","junior-cycle-business":"jcb","junior-cycle-history":"jch","junior-cycle-geography":"jcg","junior-cycle-engineering":"jcen","junior-cycle-english":"jce","junior-cycle-french":"jcf","junior-cycle-german":"jcde","junior-cycle-irish":"jcga","junior-cycle-religion":"jcr","junior-cycle-wood-technology":"jcw"};
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const home=dir=>SAME[dir]||dir;
const all=()=>get(KEY,{});
const score=(dir,key)=>{const h=home(dir),r=all()[h],p=PROG[h]&&(get(PROG[h]+"-prog",{})[key]||{}).q;return Math.max(r&&r.b[key]||0,p||0)};
const won=(dir,key)=>score(dir,key)>=PASS;
/* 32 lists of battles, one for each county on the march. A battle is {k: its key, t: [topic ids]} */
function plan(ids){const n=ids.length,S=MARCH.length,out=[];
 if(n>=S){for(let i=0;i<S;i++)out.push(ids.slice(Math.floor(i*n/S),Math.floor((i+1)*n/S)).map(id=>({k:id,t:[id]})));return out}
 const spare=S-n,size=Math.max(2,Math.min(4,Math.round(n/spare))),used=new Set;let made=0;
 const mix=i=>{for(const k of [size,2])for(let lag=1;lag<=i;lag++){const t=[];for(let m=0;m<k&&i-m*lag>=0;m++)t.unshift(ids[i-m*lag]);const key=t.join("+");if(t.length>1&&!used.has(key)){used.add(key);return{k:key,t}}}return null};
 ids.forEach((id,i)=>{out.push([{k:id,t:[id]}]);const due=i?Math.round(spare*i/(n-1)):0;while(made<due){const b=mix(i);if(!b)break;out.push([b]);made++}});
 while(out.length<S)out.push([{k:"all#"+out.length,t:ids}]);
 return out}
/* the state of the map: which counties and provinces are won, and the next one on the march */
function state(dir,ids){const pl=plan(ids),c=pl.map(b=>{const w=b.filter(x=>won(dir,x.k)).length;return{b,w,won:w===b.length}}),P={};
 MARCH.forEach((m,i)=>{const p=P[m[2]]||(P[m[2]]={n:0,of:0});p.of++;if(c[i].won)p.n++});
 const s={c,P,n:c.filter(x=>x.won).length,p:Object.values(P).filter(x=>x.n===x.of).length,next:c.findIndex(x=>!x.won)};
 const a=all(),h=home(dir),r=a[h];if(s.n||r){if(!r||r.n!==s.n||r.p!==s.p){a[h]={b:{},...r,n:s.n,p:s.p};put(KEY,a)}}
 return s}
/* playing counts as a day in the Study zone's streak */
const day=()=>{const d=new Date(),k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"),l=get("ecs-z-days",[]);if(!l.includes(k)){l.push(k);put("ecs-z-days",l.slice(-400))}};
const record=(dir,key,pct)=>{const a=all(),h=home(dir),r=a[h]||(a[h]={b:{},n:0,p:0});r.b[key]=Math.max(r.b[key]||0,pct);r.at=Date.now();put(KEY,a);day()};
globalThis.YCQ={MARCH,PROV,PASS,all,home,score,won,state,record};

/* ---------- on the subject pages ---------- */
const app=document.getElementById("app");if(!app||!me||self!==top)return;
const dir=location.pathname.split("/").filter(x=>x&&x!=="index.html").pop();if(!dir)return;
const GA=/^ga/i.test(document.documentElement.lang)?1:0,T=(en,ga)=>GA?ga:en;
const tops=()=>{const d=typeof DATA!=="undefined"&&DATA.t?DATA.t.filter(t=>!t.h||globalThis.hl_!==0):globalThis.JT;return d&&d.length?d.map(t=>String(typeof DATA!=="undefined"&&DATA.t?t.id:t.slug||t.id)):null};
const to=c=>new URL("conquer-ireland/?"+T("","ga&")+"s="+encodeURIComponent(dir)+(c?"#"+c.toLowerCase():""),me.src).href;
const css=document.createElement("style");css.textContent=`.yc-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin:24px 0 0;padding:14px 18px;border-radius:14px;background:#10343d;color:#fff;max-width:760px}.yc-row span{flex:1 1 240px}.yc-row a{display:inline-flex;align-items:center;min-height:46px;padding:8px 18px;border-radius:12px;background:#ffc83d;color:#221a05;font-weight:700;text-decoration:none}.yc-row a:focus-visible{outline:3px solid #fff;outline-offset:3px}
@media print{.yc-row,.yc-tile{display:none!important}}`;document.head.append(css);
let done=null;
function add(){
 const s=app.querySelector(".start")||app.querySelector(".tools:has(>a.tool)");
 if(s&&!s.querySelector(".yc-tile")){const ids=tops();if(ids){const n=state(dir,ids).n,a=document.createElement("a"),b=document.createElement("b"),x=document.createElement(s.matches(".tools")?"i":"span");
  a.className=(s.matches(".tools")?"tool":s.firstElementChild&&s.firstElementChild.matches(".big")?"big":"")+" yc-tile";a.href=to();b.textContent=T("Conquer Ireland","Gabháil Éireann");x.style.fontStyle="normal";
  x.textContent=n?T(`You have won ${n} of the 32 counties`,`Contaetha buaite agat: ${n} as 32`):T("Master the topics and win all 32 counties","Foghlaim na topaicí agus buaigh na 32 contae");a.append(b,x);s.append(a)}}
 const q=app.querySelector('[data-t="quiz"][aria-pressed="true"],[data-tab="quiz"][aria-selected="true"]'),body=q&&app.querySelector("#body,#pane"),old=app.querySelector(".yc-row");
 if(!body){if(old)old.remove();done=null;return}
 /* the score at the end of the quiz: "8 of 10", "8 as 10" or "8 / 10" */
 const end=body.querySelector("h2,.big"),m=end&&!body.querySelector(".opts,.opt")&&/^\s*(\d+) (?:of|as|\/) (\d+)\s*$/.exec(end.textContent);
 if(!m){if(old)old.remove();done=null;return}if(done===end)return;done=end;if(old)old.remove();
 let id=location.hash.slice(1);try{id=decodeURIComponent(id)}catch(e){}id=id.split("/")[0];
 const ids=tops();if(!ids||!ids.includes(id)||+m[2]<3)return;
 const pct=Math.floor(100*m[1]/m[2]);record(dir,id,pct);
 const st=state(dir,ids),i=st.c.findIndex(c=>c.b.some(x=>x.k===id)),c=st.c[i],name=MARCH[i][GA],left=c.b.length-c.w,d=document.createElement("div");d.className="yc-row";d.setAttribute("role","status");
 const t=document.createElement("span"),a=document.createElement("a");
 t.textContent=pct<PASS?T(`Get ${Math.ceil(PASS*m[2]/100)} of ${m[2]} right to master this topic and move on ${name} in Conquer Ireland.`,`Faigh ${Math.ceil(PASS*m[2]/100)} as ${m[2]} ceart leis an topaic seo a bhuachan i gcluiche Ghabháil Éireann. Contae: ${name}.`)
  :c.won?T(`Topic mastered. ${name} is yours! Counties won: ${st.n} of 32.`,`Tá an topaic seo buaite agat. Is leatsa ${name}! Contaetha buaite: ${st.n} as 32.`)
  :T(`Topic mastered. ${left===1?"One more topic":left+" more topics"} to win ${name}.`,`Tá an topaic seo buaite agat. Topaicí fágtha chun ${name} a bhuachan: ${left}.`);
 a.href=to(MARCH[i][0]);a.textContent=T("See my map","Féach ar mo léarscáil");d.append(t,a);body.after(d)}
new MutationObserver(add).observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:["aria-pressed","aria-selected"]});add()})();

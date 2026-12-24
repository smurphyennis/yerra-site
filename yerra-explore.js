/* Yerra: the Explore tab (Taiscéal) on the five Junior Cycle subjects in Irish: stair, matamaitic, eolaiocht, tireolaiocht and staidear-gno.
   Each page sets globalThis.JT to its topics and loads this file with data-subject="history" (or maths, science, geography, business).
   The activities are in yerra-explore-ga.js and yerra-explore-en.js; the games are in yerra-games.js. Only the language on show is loaded, when the tab is first opened.
   The English subject pages keep their own copy of these activities in pics.js. */
(()=>{"use strict";
const me=document.currentScript,doc=document,app=doc.getElementById("app"),JT=globalThis.JT;if(!app||!JT||!me||globalThis.BANK)return;
const SUB=me.dataset.subject,base=new URL(".",me.src).href;
/* topics where the subject's showpiece simulation is relevant */
const REL=({history:["morphictiur", "luathchriostaiocht", "bailte", "plandail", "1798", "parlaiminteach", "gorta", "1911-1923", "eigeandail", "mna", "clg", "1960idi-eire", "triobloidi", "eire-eoraip", "roimh", "meanaois", "athbheochan", "taiscealaiocht", "reifirmeisean", "reabhloid-fhrancach", "cogadh-domhanda-2", "deachtoiri", "uileloscadh", "cogadh-fuar", "teicneolaiocht", "naisiuin-aontaithe", "1960idi-domhan", "slainte"],
maths:["dochuilacht", "comhaireamh", "mean", "graif"],
science:["staideanna-damhna", "airionna-abhar", "timthriallta"],
geography:["aeraid"],
business:["fiontair", "fiontrai", "taighde-margaidh", "cumasc-margaiochta", "plean-gno", "sreabhadh-airgid", "cuntais-deiridh", "solathar-eileamh", "easpa"]})[SUB]||[];
const lang=()=>doc.documentElement.lang==="ga"?"ga":"en",W=(ga,en)=>lang()==="ga"?ga:en;
const E=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const M=s=>globalThis.YMATH?YMATH(E(s)):E(s);
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* a topic in the language on show, in the shape the activities and games expect */
const cl=x=>String(x).replace(/\{([^{}]*)\}/g,"$1").replace(/~([^~]*)~/g,"$1").replace(/\*([^*\n]+)\*/g,"$1").replace(/(^|[\s(“'"])_([^_]+)_/g,"$1$2");
const memo={ga:new Map,en:new Map};
const uni=t=>{const L=lang();if(memo[L].has(t))return memo[L].get(t);const i=L==="ga"?0:1,g=x=>cl(Array.isArray(x)?x[i]:x);
const u={t:g(t.t),k:(t.terms||[]).map(x=>({k:cl(x[i]),m:cl(x[2+i])})).filter(x=>x.k&&x.m&&x.k!==x.m),
q:(t.quiz||[]).filter(x=>Array.isArray(x[2])&&x[2].length>1).map(x=>({q:cl(x[i]),r:g(x[2][0]),w:x[2].slice(1).map(g)})),
n:(t.sum||[]).map(x=>({x:g(x)})),o:t.steps&&t.steps.x?[{q:g(t.steps.h),s:t.steps.x.map(g)}]:[],
so:t.sort&&t.sort.items?t.sort.items.map(x=>({r:g(t.sort.c[x[2]]),x:cl(x[i])})):[],e:[]};
const o={u,t,lang:""};memo[L].set(t,o);return o};
const cur=()=>{let id=location.hash.slice(1);try{id=decodeURIComponent(id)}catch(e){}return JT.find(x=>x.slug===id)};
const B=globalThis.BANK={uni,sh,M,cur,base};

const st=doc.createElement("style");st.textContent=`.vz{max-width:880px}.vz>h2{margin:0 0 6px}.vz>p{margin:0 0 14px;max-width:70ch}
.vzc{border:1px solid var(--line,#8886);border-radius:16px;padding:16px;margin:0 0 18px;background:var(--card,var(--panel,#0000))}
.vzc>h3{margin:0 0 4px;font-size:21px}.vzc>p.vzi{margin:0 0 12px;opacity:.85;max-width:70ch}
.vz button,.vz select,.vz input[type=text],.vz input[type=number]{font:600 16px/1.3 Lexend,system-ui,sans-serif;min-height:44px;border-radius:11px;border:2px solid var(--line,#8888);background:var(--bg,#fff);color:inherit;padding:8px 14px}
.vz button{cursor:pointer}.vz button[aria-pressed=true]{background:#1a8f4c;color:#fff;border-color:#1a8f4c}.vz button:disabled{opacity:.45;cursor:default}
.vz .vrow{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:10px 0}
.vz .vrs{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:6px 18px;margin:8px 0}
.vz .vr{display:flex;flex-direction:column;gap:2px;font-size:16px}.vz .vr input{width:100%;accent-color:#1a8f4c;height:30px}
.vz .vg{width:100%;height:auto;display:block;max-height:440px;touch-action:manipulation}.vz .vg text{fill:currentColor;font:13px Lexend,system-ui,sans-serif}
/* wide drawings shrink on a phone, so their labels are drawn bigger there */
@media(max-width:600px){.vz .vg:is([viewBox^="0 0 6"],[viewBox^="0 0 5"]) text{font-size:21px}.vz .tl .vg text{font-size:13px}}
.vz .vout{font-size:17px;line-height:1.5;margin:8px 0;min-height:1.5em}.vz .vout b{font-weight:700}
.vz .vbox{border-left:5px solid #1a8f4c;padding:10px 14px;background:#1a8f4c14;border-radius:0 10px 10px 0;margin:10px 0;font-size:17px;line-height:1.5}
.vz .ok{color:#1a8f4c;font-weight:700}.vz .no{color:#c0392b;font-weight:700}
.vz .web{position:relative;width:100%;max-width:640px;aspect-ratio:1/.82;margin:6px auto}.vz .web svg{position:absolute;inset:0;width:100%;height:100%}
.vz .web button{position:absolute;transform:translate(-50%,-50%);max-width:31%;font-size:14px;padding:6px 9px;min-height:40px;line-height:1.2;overflow-wrap:anywhere}
.vz .web .mid{background:#1a5fb4;color:#fff;border-color:#1a5fb4;max-width:36%;font-size:15px}
.vz .tl{position:relative;overflow-x:auto;padding:4px 0}.vz .chips{display:flex;flex-wrap:wrap;gap:8px}.vz .chips button{font-size:15px;text-align:left}
.vz .flow{display:flex;flex-direction:column;align-items:center;gap:0}.vz .flow div{border:2px solid #1a5fb4;border-radius:12px;padding:8px 14px;max-width:520px;width:100%;text-align:center;background:#1a5fb411;animation:vzin .4s}
.vz .flow i{font-style:normal;font-size:22px;line-height:1.2;opacity:.7}@keyframes vzin{from{opacity:0;transform:translateY(-8px)}}
.vz .grid10 svg{max-width:520px;margin:auto}.vz table.tt{border-collapse:collapse;margin:8px 0}.vz table.tt td,.vz table.tt th{border:1px solid var(--line,#8888);padding:5px 12px;text-align:center}.vz table.tt tr.on{background:#1a8f4c33;font-weight:700}
@media (prefers-reduced-motion:reduce){.vz .flow div{animation:none}}
.smo{position:fixed;inset:0;z-index:9999;background:rgba(10,14,24,.72);display:flex;align-items:stretch;justify-content:center;padding:12px}
.smo>div{background:var(--bg,#fff);color:var(--ink,var(--text,#16202c));border-radius:18px;width:100%;max-width:1100px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 60px #0008}
.smo header{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid var(--line,#8886)}.smo header h2{margin:0;font-size:22px;flex:1}
.smo header button{font:600 16px Lexend,system-ui,sans-serif;min-height:44px;border-radius:11px;border:2px solid var(--line,#8888);background:transparent;color:inherit;padding:6px 16px;cursor:pointer}
.smo .sb{overflow:auto;padding:14px 16px 24px;flex:1}.smo canvas{display:block;width:100%;border-radius:12px;touch-action:none;background:#0b1020}
.smo .vz{max-width:none}.smo .two{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px}
.sim-ex{margin:8px 0 18px;padding:14px 16px;border-radius:16px;border:2px dashed #1a8f4c}.sim-ex button{font:600 17px Lexend,system-ui,sans-serif;min-height:46px;border-radius:12px;border:0;background:#1a8f4c;color:#fff;padding:8px 18px;cursor:pointer}
/* the History page has its own .tl */
.vz .tl{border:0;margin:0}.vz [data-again]{margin-top:4px}`;doc.head.append(st);

/* the activities for one language */
const got={};
const load=L=>got[L]||(got[L]=new Promise((yes,no)=>{const s=doc.createElement("script");s.src=base+"yerra-explore-"+L+".js";s.onload=()=>{try{yes(globalThis.YEXPLORE[L](B,SUB,REL))}catch(e){no(e)}};s.onerror=()=>{s.remove();no()};doc.head.append(s)}).catch(e=>{delete got[L];throw e}));
let on="";/* the topic whose Explore tab is open: the page redraws itself when the language or help button is pressed */
const open=t=>{on=t.slug;const tb=app.querySelector(".tabs"),box=app.querySelector("#pane"),L=lang();if(!tb||!box)return;
tb.querySelectorAll("[role=tab]").forEach(x=>x.setAttribute("aria-selected",x.classList.contains("vztab")));
box.innerHTML=`<div class="vz"><p role="status">${W("Á lódáil…","Loading…")}</p></div>`;
const here=()=>box.isConnected&&on===t.slug&&lang()===L;
load(L).then(show=>{if(here())show(box,t)}).catch(e=>{if(e)console.error(e);if(!here())return;
box.innerHTML=`<div class="vz"><p role="status">${W("Níor lódáil sé seo. Seiceáil do nasc idirlín.","This did not load. Check your internet connection.")}</p><button data-again>${W("Bain triail eile as","Try again")}</button></div>`;box.querySelector("button").onclick=()=>open(t)})};
const add=()=>{const t=cur(),tb=app.querySelector(".tabs");if(!t||!tb){on="";return}if(on&&on!==t.slug)on="";
if(tb.querySelector(".vztab"))return;const b=doc.createElement("button");b.type="button";b.className="vztab";b.setAttribute("role","tab");b.setAttribute("aria-selected","false");b.textContent=W("Taiscéal","Explore");b.onclick=()=>open(t);
/* second, so that it shows on a phone without swiping the row of tabs */
tb.insertBefore(b,tb.children[1]||null);
tb.addEventListener("click",e=>{if(e.target.closest("[data-tab]"))on=""},true);if(on)open(t)};
new MutationObserver(add).observe(app,{childList:true,subtree:true});addEventListener("hashchange",()=>{on="";setTimeout(add)});add()})();

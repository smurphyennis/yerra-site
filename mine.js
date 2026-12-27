/* My subjects (favourites and recently opened), the "how to use" card,
   the English / Gaeilge switch at the top right, and the teacher and parent links. Everything is kept in this browser only. */
{
const doc=document,m=doc.querySelector("main"),nav=m&&m.querySelector("nav");
const A="https://claude.ai/artifact/";
const SUB=(globalThis.ECS_SUBJ||[]).filter(s=>!/^\(/.test(s[0]));
const name=id=>{const s=SUB.find(x=>x[1]===id);if(s)return s[0];const b=[...doc.querySelectorAll("a.book")].find(a=>a.href.endsWith(id));return b?b.querySelector("b").textContent:null};
const E=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const FAV="ecs-fav",REC="ecs-recent";

const st=doc.createElement("style");st.textContent=`
.tools{display:flex;flex-wrap:wrap;gap:10px;margin:44px 0 20px}
.tools a,.tools button{font:600 16px Lexend,system-ui,sans-serif;min-height:44px;padding:8px 16px;border-radius:999px;border:2px solid #ffffff59;background:transparent;color:#fff;text-decoration:none;display:inline-flex;align-items:center;cursor:pointer}
.tools a:hover,.tools button:hover{background:#ffffff1a}
.tools :focus-visible,.how :focus-visible,.my :focus-visible,.pick :focus-visible{outline:3px solid #ffc83d;outline-offset:3px}
.how{position:relative;margin:0 0 30px;padding:22px clamp(18px,4vw,30px);border-radius:20px;background:#fffdf6;color:#1b2326}
.how h2{font:600 clamp(24px,3.4vw,30px)/1.15 Fredoka,Lexend,system-ui,sans-serif;margin:0 0 12px}
.how ol{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px 20px;counter-reset:n}
.how li{counter-increment:n;padding-left:44px;position:relative;font-size:16px}
.how li::before{content:counter(n);position:absolute;left:0;top:-2px;width:32px;height:32px;border-radius:50%;background:#0e6a78;color:#fff;font:600 18px/32px Fredoka,Lexend,sans-serif;text-align:center}
.how li b{display:block;font-size:17px}
.how.flash{animation:howflash 1.2s ease-out}@keyframes howflash{0%{box-shadow:0 0 0 0 #ffc83d}30%{box-shadow:0 0 0 8px #ffc83d}100%{box-shadow:0 0 0 0 #ffc83d00}}@media(prefers-reduced-motion:reduce){.how.flash{animation:none}}
.how .x{margin-top:16px;font:700 16px Lexend,system-ui,sans-serif;min-height:44px;padding:8px 18px;border-radius:12px;border:0;background:#0e6a78;color:#fff;cursor:pointer}
.my{margin:24px 0 0;padding:20px clamp(18px,4vw,28px);border-radius:20px;background:#ffffff12;border:1px solid #ffffff2e}
.my h2{font:600 clamp(22px,3vw,28px)/1.15 Fredoka,Lexend,system-ui,sans-serif;margin:0 0 4px}
.my p{margin:0 0 12px;font-size:16px;color:#d5e4e7}
.my h3{font-size:15px;font-weight:700;margin:14px 0 8px;color:#ffe29a}
.my .row{display:flex;flex-wrap:wrap;gap:8px}
.my .row a{font-weight:600;font-size:16px;color:#1b2326;background:#fffdf6;text-decoration:none;padding:9px 14px;border-radius:12px;min-height:44px;display:inline-flex;align-items:center}
.my .row a:hover{background:#ffe29a}
.my .ed{margin-top:14px;font:700 16px Lexend,system-ui,sans-serif;min-height:44px;padding:8px 18px;border-radius:12px;border:0;background:#ffc83d;color:#221a1f;cursor:pointer}
.pick{position:fixed;inset:0;z-index:50;background:#000a;display:grid;place-items:center;padding:16px}
.pick>div{background:#fffdf6;color:#1b2326;border-radius:20px;width:min(760px,100%);max-height:88vh;display:flex;flex-direction:column}
.pick header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 20px 10px}
.pick h2{font:600 26px Fredoka,Lexend,system-ui,sans-serif;margin:0}
.pick .body{overflow:auto;padding:4px 20px 12px}
.pick h3{font-size:16px;margin:14px 0 6px;color:#0e6a78}
.pick .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:6px}
.pick label{display:flex;gap:10px;align-items:center;min-height:44px;padding:6px 10px;border-radius:10px;border:1px solid #d8e2e4;font-size:16px;cursor:pointer}
.pick input{width:22px;height:22px;accent-color:#0e6a78;flex:none}
.pick footer{display:flex;gap:10px;justify-content:flex-end;padding:12px 20px 18px;border-top:1px solid #e3eaec}
.pick button{font:700 16px Lexend,system-ui,sans-serif;min-height:44px;padding:8px 18px;border-radius:12px;border:2px solid #0e6a78;background:transparent;color:#0e6a78;cursor:pointer}
.pick button.ok{background:#0e6a78;color:#fff}
.tfoot{margin:30px 0 0;font-size:16px;color:#d5e4e7}.tfoot a{color:#ffe29a;font-weight:600}
`;doc.head.append(st);

/* row of small buttons lower down the page, above the updates */
const pill=m.querySelector(".newpill");
const tools=doc.createElement("div");tools.className="tools";
tools.innerHTML=`<button type="button" data-how>How to use this site</button><a href="${A}XhjZQtaogAK6hW7K3GFBnJ" target="_blank" rel="noopener">School calendar 2026/27</a><a href="${A}7uxd4QSJppf8cnAUn7RvrN" target="_blank" rel="noopener">For teachers</a><a href="for-parents/" target="_blank" rel="noopener">For parents</a><a href="class-quiz/">Class quiz battle</a><a href="conquer-ireland/">Conquer Ireland</a>`;
pill?pill.before(tools):m.append(tools);
/* Language switch: a small English / Gaeilge control at the top right of the page.
   English is this page; Gaeilge opens a short menu of the Irish-language pages. */
{
const ls=doc.createElement("style");ls.textContent=`
main{position:relative}
.lang{position:absolute;top:14px;right:20px;z-index:5;font:600 14px Lexend,system-ui,sans-serif}
.lang .seg{display:inline-flex;border:1px solid #ffffff40;border-radius:999px;background:#0b262dcc;overflow:hidden}
.lang .seg>*{font:inherit;color:#d5e4e7;background:none;border:0;padding:6px 13px;min-height:34px;display:inline-flex;align-items:center;gap:6px;cursor:pointer;text-decoration:none}
.lang .seg [aria-current]{background:#ffc83d;color:#14201b;cursor:default}
.lang .seg button:hover{background:#ffffff14;color:#fff}
.lang .seg button::after{content:"";width:6px;height:6px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:translateY(-2px) rotate(45deg);opacity:.75}
.lang .seg button[aria-expanded=true]::after{transform:translateY(1px) rotate(225deg)}
.lang :focus-visible{outline:3px solid #ffc83d;outline-offset:2px}
.lang ul{position:absolute;right:0;top:calc(100% + 6px);margin:0;padding:6px;list-style:none;min-width:236px;background:#fffdf6;border-radius:14px;box-shadow:0 10px 24px #0007}
.lang ul[hidden]{display:none}
.lang li a{display:block;padding:9px 12px;border-radius:9px;color:#1b2326;text-decoration:none;font-size:16px;line-height:1.25}
.lang li a small{display:block;font-weight:400;font-size:13px;color:#5b6a6e}
.lang li a:hover,.lang li a:focus-visible{background:#e3f0f1;outline:none}
@media(max-width:640px){main{padding-top:64px}.lang{top:12px;right:14px}}
`;doc.head.append(ls);
const L=doc.createElement("div");L.className="lang";L.setAttribute("role","group");L.setAttribute("aria-label","Language / Teanga");
L.innerHTML=`<div class="seg"><span aria-current="page">English</span><button type="button" lang="ga" aria-expanded="false" aria-controls="langmenu" aria-haspopup="true">Gaeilge</button></div><ul id="langmenu" hidden lang="ga"><li><a href="${A}TxYG6LPUj7M1jUqoh8FNqK" target="_blank" rel="noopener">An tSraith Shóisearach<small lang="en">Junior Cycle as Gaeilge</small></a></li><li><a href="${A}5BY8AQjyS6QAt1LuLEv8Sz" target="_blank" rel="noopener">An Ardteist<small lang="en">Leaving Cert as Gaeilge</small></a></li></ul>`;
m.prepend(L);
const lb=L.querySelector("button"),lm=L.querySelector("ul");
const lset=o=>{lm.hidden=!o;lb.setAttribute("aria-expanded",String(o))};
lb.addEventListener("click",()=>{const o=lm.hidden;lset(o);if(o)lm.querySelector("a").focus()});
lm.addEventListener("click",e=>{if(e.target.closest("a"))lset(false)});
doc.addEventListener("click",e=>{if(!L.contains(e.target))lset(false)});
L.addEventListener("keydown",e=>{if(e.key==="Escape"&&!lm.hidden){lset(false);lb.focus()}});
L.addEventListener("focusout",e=>{if(!L.contains(e.relatedTarget))lset(false)});
}


/* "How to use" card: closed until its button is pressed */
const how=doc.createElement("section");how.className="how";how.setAttribute("aria-labelledby","how-h");
how.innerHTML=`<h2 id="how-h" tabindex="-1">New here? How to use this site</h2><ol>
<li><b>Pick your year</b>Press Junior Cycle, Leaving Cert or your programme to see every subject.</li>
<li><b>Choose your subjects</b>Press "Choose my subjects" and they will be waiting here next time.</li>
<li><b>Search any topic</b>Type a word like photosynthesis or the Famine in the search box.</li>
<li><b>Learn, then test yourself</b>Each topic has notes, worked examples, flashcards and a quiz.</li></ol>
<button type="button" class="x">Got it</button>`;
const hb=tools.querySelector("[data-how]");hb.setAttribute("aria-expanded","false");
const isOpen=()=>how.isConnected&&!how.hidden;
const sync=()=>{const o=isOpen();hb.setAttribute("aria-expanded",String(o));hb.textContent=o?"Hide how to use this site":"How to use this site"};
const showHow=()=>{how.hidden=false;tools.after(how);sync();how.classList.remove("flash");void how.offsetWidth;how.classList.add("flash");how.querySelector("h2").focus({preventScroll:true});how.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"center"})};
const hideHow=()=>{how.hidden=true;sync()};
how.querySelector(".x").onclick=()=>{hideHow();hb.focus()};
hb.onclick=()=>{isOpen()?hideHow():showHow()};

/* my subjects */
const my=doc.createElement("section");my.className="my";my.setAttribute("aria-labelledby","my-h");
const groups=[["Junior Cycle",/^JC /],["Leaving Cert",/^LC /],["Leaving Cert Applied",/^LCA /],["Other",/./]];
const draw=()=>{const fav=get(FAV,[]).filter(id=>name(id)),rec=get(REC,[]).filter(id=>name(id)&&!fav.includes(id)).slice(0,6);
const chips=l=>`<div class="row">${l.map(id=>`<a href="${A}${E(id)}" target="_blank" rel="noopener">${E(name(id))}</a>`).join("")}</div>`;
my.innerHTML=`<h2 id="my-h">My subjects</h2>${fav.length||rec.length?"":`<p>Choose your subjects once and they will be here every time you come back on this device.</p>`}
${fav.length?`<h3>Your subjects</h3>${chips(fav)}`:""}${rec.length?`<h3>Recently opened</h3>${chips(rec)}`:""}
<button type="button" class="ed">${fav.length?"Change my subjects":"Choose my subjects"}</button>`;
my.querySelector(".ed").onclick=pick;
/* once there is something in it, it goes above the years */
fav.length||rec.length?(nav.previousElementSibling&&nav.previousElementSibling.matches(".pick-h")?nav.previousElementSibling:nav).before(my):nav.after(my)};
const pick=()=>{const fav=new Set(get(FAV,[])),last=doc.activeElement,o=doc.createElement("div");o.className="pick";
const used=new Set();const sect=groups.map(([g,re])=>{const l=SUB.filter(s=>!used.has(s[1])&&re.test(s[0])).sort((x,y)=>x[0].localeCompare(y[0]));l.forEach(s=>used.add(s[1]));return l.length?`<h3>${g}</h3><div class="grid">${l.map(s=>`<label><input type="checkbox" value="${E(s[1])}" ${fav.has(s[1])?"checked":""}>${E(s[0])}</label>`).join("")}</div>`:""}).join("");
o.innerHTML=`<div role="dialog" aria-modal="true" aria-labelledby="pk-h"><header><h2 id="pk-h">Choose my subjects</h2></header><div class="body">${sect}</div><footer><button type="button" class="no">Cancel</button><button type="button" class="ok">Save</button></footer></div>`;
doc.body.append(o);doc.body.style.overflow="hidden";
const close=()=>{o.remove();doc.body.style.overflow="";last&&last.focus&&last.focus()};
o.querySelector(".no").onclick=close;o.addEventListener("click",e=>{if(e.target===o)close()});o.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
o.querySelector(".ok").onclick=()=>{put(FAV,[...o.querySelectorAll("input:checked")].map(i=>i.value));draw();close()};
(o.querySelector("input")||o.querySelector(".ok")).focus()};
draw();

/* remember what was opened from this page */
doc.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest(`a[href^="${A}"]`);if(!a)return;const id=a.href.slice(A.length).split(/[#?]/)[0];if(!SUB.some(s=>s[1]===id))return;
const r=get(REC,[]).filter(x=>x!==id);r.unshift(id);put(REC,r.slice(0,12));setTimeout(draw,50)},true);

/* small footer link back to the card */
const f=doc.createElement("p");f.className="tfoot";f.innerHTML=`Teachers: notes to check and classroom posters are on the <a href="${A}7uxd4QSJppf8cnAUn7RvrN" target="_blank" rel="noopener">For teachers</a> page. Parents: exams explained, key dates and ways to help are on the <a href="for-parents/" target="_blank" rel="noopener">For parents</a> page. How the site handles information: <a href="privacy/">Privacy</a>.`;
{const sg=m.querySelector("#suggest");sg?sg.after(f):m.append(f)}
}

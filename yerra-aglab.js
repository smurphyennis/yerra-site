/* The Ag science lab tab on the Leaving Cert Agricultural Science topics listed in WHERE, and a link to the full lab on the
   subject's home screen. The lab itself is agscience-lab/ (data.js and lab.js), which is only loaded when the tab is opened.
   agscience-lab/ is the same lab as a full page: ?ga for Irish, and #silage (or any other id in data.js) opens that experiment.
   Works like yerra-aglab.js. */
(()=>{"use strict";
if(window.__yerraAg)return;window.__yerraAg=1;
const app=document.getElementById("app");if(!app)return;
const WHERE={safety:"farm",soiltypes:"soilwater",soilchem:"ph",texture:"sedimentation",soilwater:"infiltration",soillife:"earthworms",soilmanage:"organic",cropgenetics:"hybrid",identify:"pasture",grass:"drymatter",grazing:"silage",establish:"germination",barley:"certified",nutrients:"nutrients",feeding:"growth",dairy:"milksolids",milk:"milk",beef:"growth",sheep:"growth",pigs:"growth"},
ga=()=>/^ga/i.test(document.documentElement.lang||""),base=(document.currentScript||{}).src||"/yerra-aglab.js",at=p=>new URL("agscience-lab/"+p,base).href;
let lab=null,ready=null;
const load=()=>ready||(ready=["data.js","lab.js"].reduce((p,f)=>p.then(()=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=at(f);s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)})),Promise.resolve()).catch(e=>{ready=null;throw e}));
const css=document.createElement("style");css.textContent=`.yg-on>:not(.yerra-aglab):not(.yg-msg){display:none!important}
.yg-home,.yg-home:hover{display:flex;flex-wrap:wrap;align-items:center;gap:12px 28px;margin:18px 0;padding:16px 20px;border-radius:16px;background:#17492f;color:#fff;text-decoration:none}.yg-home>span{flex:1 1 230px}.yg-home b{display:block;font-size:24px;line-height:1.2;margin-bottom:6px}.yg-home i{display:inline-flex;align-items:center;min-height:46px;margin-top:14px;padding:4px 18px;border-radius:12px;background:#ffc83d;color:#1b1503;font-weight:700;font-style:normal}.yg-home:focus-visible{outline:3px solid #ffc83d;outline-offset:3px}
.yg-home svg{flex:none;width:240px;max-width:100%;height:auto;margin:0 auto}`;document.head.append(css);
/* a field with its soil below, and a worm: the picture on the way in from the subject's home screen */
const field=`<svg viewBox="0 0 240 180" aria-hidden="true"><rect x="6" y="6" width="228" height="168" rx="16" fill="#cfe8f5" stroke="#ffc83d" stroke-width="6"/><circle cx="196" cy="40" r="16" fill="#ffc83d"/><path d="M9 92H231V122H9z" fill="#5b3a26"/><path d="M9 120H231V148H9z" fill="#94664b"/><path d="M9 146H231V160q0 11-11 11H20q-11 0-11-11z" fill="#c9a56a"/>${[28,58,88,118,148,178,208].map((x,i)=>`<path d="M${x} 93q-2-22-8-${34+i%2*8}M${x} 93q0-26 2-${48-i%2*6}M${x} 93q3-20 10-${32+i%3*5}" fill="none" stroke="#2f8a2f" stroke-width="5" stroke-linecap="round"/><path d="M${x} 94q-6 12-4 22M${x} 94q6 10 8 18" fill="none" stroke="#f2ead0" stroke-width="2.5" stroke-linecap="round"/>`).join("")}<path d="M96 134q12-14 24 0t24 0" fill="none" stroke="#f0a496" stroke-width="8" stroke-linecap="round"/></svg>`;
function tab(){const id=decodeURIComponent(location.hash.slice(1));
 if(!id||id==="cba"||id==="aac"){const s=app.querySelector(".start")||app.querySelector(".hero"),m=s&&(s.classList.contains("start")?s:app.querySelector("main"));if(!m||app.querySelector(".yg-home"))return;
  const g=ga(),d=document.createElement("a");d.className="yg-home";d.href=at(g?"?ga":"");d.innerHTML=field+(g?"<span><b>Saotharlann fhíorúil eolaíochta talmhaíochta</b>Tástáil ithir, fás barra, déan sadhlas agus siúil an fheirm. Tá na gníomhaíochtaí praiticiúla sonraithe ann.<br><i>Oscail an tsaotharlann</i></span>":"<span><b>Virtual ag science lab</b>Test soil, grow crops, make silage and walk the farm. It covers the specified practicals.<br><i>Open the lab</i></span>");
  s===m?s.after(d):m.prepend(d);return}
 if(!Object.hasOwn(WHERE,id))return;const bar=app.querySelector(".tabs.tt,.tabs[role=tablist]"),pane=document.getElementById("pane")||document.getElementById("body");if(!bar||!pane||bar.querySelector(".yg-tab"))return;
 const jc=bar.getAttribute("role")==="tablist",on=jc?"aria-selected":"aria-pressed",b=document.createElement("button");b.type="button";b.className="yg-tab";b.textContent=ga()?"Saotharlann talmhaíochta":"Ag science lab";if(jc)b.setAttribute("role","tab");b.setAttribute(on,"false");bar.append(b);
 const others=()=>[...bar.querySelectorAll("button")].filter(x=>x!==b),shut=()=>{if(lab){lab.close();lab=null}pane.querySelectorAll(".yg-msg").forEach(x=>x.remove())};
 b.onclick=e=>{e.stopPropagation();if(b.getAttribute(on)==="true")return;const was=others().find(x=>x.getAttribute(on)==="true");if(was&&/^y[a-z]-tab$/.test(was.className))was.click();
  others().forEach(x=>x.setAttribute(on,"false"));b.setAttribute(on,"true");pane.classList.add("yg-on");shut();const m=document.createElement("p");m.className="yg-msg";m.setAttribute("role","status");m.textContent=ga()?"Á lódáil…":"Loading…";pane.append(m);
  load().then(()=>{if(b.getAttribute(on)!=="true"||!pane.isConnected||lab)return;m.remove();lab=YAGR.mount(pane,{ga:ga(),open:WHERE[id]})},()=>{m.textContent=ga()?"Níorbh fhéidir an tsaotharlann a lódáil. Seiceáil do nasc agus bain triail eile as.":"The lab couldn't load. Check your connection and try again.";b.setAttribute(on,"false")})};
 bar.addEventListener("click",e=>{const x=e.target.closest("button");if(!x||x===b||!pane.classList.contains("yg-on"))return;b.setAttribute(on,"false");pane.classList.remove("yg-on");shut()},true)}
new MutationObserver(tab).observe(app,{childList:true,subtree:true});addEventListener("hashchange",()=>setTimeout(tab));tab();
})();

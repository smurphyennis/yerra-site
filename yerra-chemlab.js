/* The Virtual lab tab on the Chemistry and Science topics listed in WHERE, and a link to the full lab on
   each subject's home screen. The lab itself is chemistry-lab/data.js and chemistry-lab/lab.js, which are only
   loaded when the tab is opened. chemistry-lab/ is the same lab as a full page: ?ga for Irish, and
   #titration (or any other id in data.js) opens that experiment.
   Leaving Cert topics have .tabs.tt with [data-t] and #body; Junior Cycle ones have .tabs with [data-tab] and #pane. */
(()=>{"use strict";
if(window.__yerraChem)return;window.__yerraChem=1;
const app=document.getElementById("app");if(!app)return;
const JC={"staideanna-damhna":"mass","duile-comhduile":"heating","tabla-peiriadach":"alkali","airionna-abhar":"rusting","rata-imoibrithe":"rates","aigeid-bunanna":"indicators","fuinneamh-imoibrithe":"hotcold"},
LC={practicals:"",conservation:"mass",spectra:"flame",groups:"halogens",ions:"ions",ethene:"ethene",enthalpy:"hotcold",calorimetry:"neutralisation",combustion:"combustion",rates:"rates",rategraphs:"rates",catalysts:"rates",equilibrium:"equilibrium",lechatelier:"equilibrium",acids:"acids",ph:"indicators",redox:"displacement",series:"displacement",galvanic:"cell",electrolysis:"electrolysis",titration:"titration",titrcalc:"titration",curves:"titration",orgtests:"organic",synthesis:"ester",soap:"soap"};
const lc=/leaving-cert|ceimic/.test(location.pathname),WHERE=lc?LC:JC,ga=()=>/^ga/i.test(document.documentElement.lang||""),base=(document.currentScript||{}).src||"/yerra-chemlab.js",at=p=>new URL("chemistry-lab/"+p,base).href;
let lab=null,ready=null;
const load=()=>ready||(ready=["data.js","lab.js"].reduce((p,f)=>p.then(()=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=at(f);s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)})),Promise.resolve()).catch(e=>{ready=null;throw e}));
const css=document.createElement("style");css.textContent=`.yc-on>:not(.yerra-chemlab):not(.yc-msg){display:none!important}
.yc-home{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;margin:18px 0;padding:14px 18px;border-radius:16px;background:#10343d;color:#fff}.yc-home p{margin:0;flex:1 1 260px}.yc-home a{display:inline-flex;align-items:center;min-height:46px;padding:4px 18px;border-radius:12px;background:#ffc83d;color:#1b1503;font-weight:700;text-decoration:none}.yc-home a:focus-visible{outline:3px solid #fff;outline-offset:2px}`;document.head.append(css);
function tab(){const id=decodeURIComponent(location.hash.slice(1));
 if(!id||id==="cba"||id==="aac"){const s=app.querySelector(".start")||app.querySelector(".hero"),m=s&&(s.classList.contains("start")?s:app.querySelector("main"));if(!m||app.querySelector(".yc-home"))return;
  const d=document.createElement("div");d.className="yc-home";d.innerHTML=ga()?`<p><b>Saotharlann fhíorúil cheimice</b><br>Déan na himoibrithe tú féin agus féach cad a tharlaíonn.</p><a href="${at("?ga")}">Oscail an tsaotharlann</a>`:`<p><b>Virtual chemistry lab</b><br>Do the reactions yourself and see what happens.</p><a href="${at(lc?"?lc":"?jc")}">Open the lab</a>`;
  if(ga())d.querySelector("a").href=at(lc?"?ga&lc":"?ga&jc");s===m?s.after(d):m.prepend(d);return}
 if(!Object.hasOwn(WHERE,id))return;const bar=app.querySelector(".tabs.tt,.tabs[role=tablist]"),pane=document.getElementById("pane")||document.getElementById("body");if(!bar||!pane||bar.querySelector(".yc-tab"))return;
 const jc=bar.getAttribute("role")==="tablist",on=jc?"aria-selected":"aria-pressed",b=document.createElement("button");b.type="button";b.className="yc-tab";b.textContent=ga()?"Saotharlann fhíorúil":"Virtual lab";if(jc)b.setAttribute("role","tab");b.setAttribute(on,"false");bar.append(b);
 const others=()=>[...bar.querySelectorAll("button")].filter(x=>x!==b),shut=()=>{if(lab){lab.close();lab=null}pane.querySelectorAll(".yc-msg").forEach(x=>x.remove())};
 b.onclick=e=>{e.stopPropagation();if(b.getAttribute(on)==="true")return;const was=others().find(x=>x.getAttribute(on)==="true");if(was&&/^y[a-z]-tab$/.test(was.className))was.click();
  others().forEach(x=>x.setAttribute(on,"false"));b.setAttribute(on,"true");pane.classList.add("yc-on");shut();const m=document.createElement("p");m.className="yc-msg";m.setAttribute("role","status");m.textContent=ga()?"Á lódáil…":"Loading…";pane.append(m);
  load().then(()=>{if(b.getAttribute(on)!=="true"||!pane.isConnected||lab)return;m.remove();lab=YCHEM.mount(pane,{ga:ga(),level:lc?"l":"j",open:WHERE[id]})},()=>{m.textContent=ga()?"Níorbh fhéidir an tsaotharlann a lódáil. Seiceáil do nasc agus bain triail eile as.":"The lab couldn't load. Check your connection and try again.";b.setAttribute(on,"false")})};
 bar.addEventListener("click",e=>{const x=e.target.closest("button");if(!x||x===b||!pane.classList.contains("yc-on"))return;b.setAttribute(on,"false");pane.classList.remove("yc-on");shut()},true)}
new MutationObserver(tab).observe(app,{childList:true,subtree:true});addEventListener("hashchange",()=>setTimeout(tab));tab();
})();

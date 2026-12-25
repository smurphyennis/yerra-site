/* The Virtual physics lab tab on the Science and Physics topics listed in WHERE, and a link to the full lab on each
   subject's home screen. The lab itself is physics-lab/data.js and physics-lab/lab.js, which are only loaded when the
   tab is opened. physics-lab/ is the same lab as a full page: ?ga for Irish, and #hooke (or any other id in data.js)
   opens that experiment. Works like yerra-chemlab.js: Leaving Cert topics have .tabs.tt with [data-t] and #body,
   Junior Cycle ones .tabs with [data-tab] and #pane. */
(()=>{"use strict";
if(window.__yerraPhys)return;window.__yerraPhys=1;
const app=document.getElementById("app");if(!app)return;
const JC={"modh-eolaioch":"pendulum","tomhas":"density","gluaiseacht":"speed","forsai":"hooke","leictreachas":"ohm","fuinneamh":"bounce","foinsi-fuinnimh":"cooling","grianchoras":"moondrop"},
LC={investigating:"pendulum",motion:"speed",newton:"newton",pressure:"boyle",momentum:"momentum",hooke:"hooke",energy:"bounce",gravity:"freefall",heatcapacity:"heatcap",latent:"latent",transfer:"cooling",refraction:"refraction",lenses:"lens",sound:"sound",standing:"string",interference:"grating",current:"ohm",resistance:"wire",semiconductors:"thermistor",motor:"motor",induction:"induction",photoelectric:"photoelectric",radioactivity:"radiation"};
const lc=/leaving-cert|fisic/.test(location.pathname),WHERE=lc?LC:JC,ga=()=>/^ga/i.test(document.documentElement.lang||""),base=(document.currentScript||{}).src||"/yerra-physlab.js",at=p=>new URL("physics-lab/"+p,base).href;
let lab=null,ready=null;
const load=()=>ready||(ready=["data.js","lab.js"].reduce((p,f)=>p.then(()=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=at(f);s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)})),Promise.resolve()).catch(e=>{ready=null;throw e}));
const css=document.createElement("style");css.textContent=`.yl-on>:not(.yerra-physlab):not(.yl-msg){display:none!important}
.yl-home,.yl-home:hover{display:flex;flex-wrap:wrap;align-items:center;gap:12px 28px;margin:18px 0;padding:16px 20px;border-radius:16px;background:#10343d;color:#fff;text-decoration:none}.yl-home>span{flex:1 1 230px}.yl-home b{display:block;font-size:24px;line-height:1.2;margin-bottom:6px}.yl-home i{display:inline-flex;align-items:center;min-height:46px;margin-top:14px;padding:4px 18px;border-radius:12px;background:#ffc83d;color:#1b1503;font-weight:700;font-style:normal}.yl-home:focus-visible{outline:3px solid #ffc83d;outline-offset:3px}
.yl-home svg{flex:none;width:220px;max-width:100%;height:auto;margin:0 auto;overflow:visible}.yl-a{transform-origin:56px 34px}.yl-b{transform-origin:184px 34px}.yl-a{transform:rotate(28deg)}
.yl-home:hover .yl-a,.yl-home:focus-visible .yl-a{animation:yl-a 1.5s infinite}.yl-home:hover .yl-b,.yl-home:focus-visible .yl-b{animation:yl-b 1.5s infinite}
@keyframes yl-a{0%,100%{transform:rotate(28deg);animation-timing-function:ease-in}25%,75%{transform:none;animation-timing-function:ease-out}}@keyframes yl-b{0%,25%,75%,100%{transform:none;animation-timing-function:ease-out}50%{transform:rotate(-28deg);animation-timing-function:ease-in}}
@media(prefers-reduced-motion:reduce){.yl-home:hover .yl-a,.yl-home:focus-visible .yl-a,.yl-home:hover .yl-b,.yl-home:focus-visible .yl-b{animation:none}}`;document.head.append(css);
/* Newton's cradle: the picture on the way in from each subject's home screen. It swings while the pointer or the keyboard is on it */
const cradle=()=>{const ball=(x,c="")=>`<g${c}><path d="M${x} 34V130" stroke="#a9c4cf" stroke-width="2.5"/><circle cx="${x}" cy="146" r="16" fill="#dfe9ee" stroke="#16272e" stroke-width="2.5"/><circle cx="${x-5}" cy="140" r="4" fill="#fff"/></g>`;
return`<svg viewBox="0 0 240 200" aria-hidden="true"><path d="M30 184V34H210V184" fill="none" stroke="#ffc83d" stroke-width="8" stroke-linejoin="round"/><path d="M16 188H224" stroke="#ffc83d" stroke-width="10" stroke-linecap="round"/>${ball(56,' class="yl-a"')}${ball(88)}${ball(120)}${ball(152)}${ball(184,' class="yl-b"')}</svg>`};
function tab(){const id=decodeURIComponent(location.hash.slice(1));
 if(!id||id==="cba"||id==="aac"){const s=app.querySelector(".start")||app.querySelector(".hero"),m=s&&(s.classList.contains("start")?s:app.querySelector("main"));if(!m||app.querySelector(".yl-home"))return;
  const g=ga(),d=document.createElement("a");d.className="yl-home";d.href=at((g?"?ga&":"?")+(lc?"lc":"jc"));d.innerHTML=cradle()+(g?"<span><b>Saotharlann fhíorúil fisice</b>Tóg do léamha féin, breac an graf agus faigh amach conas a oibríonn an domhan.<br><i>Oscail an tsaotharlann</i></span>":"<span><b>Virtual physics lab</b>Take your own readings, plot the graph and find out how the world works.<br><i>Open the lab</i></span>");
  s===m?s.after(d):m.prepend(d);return}
 if(!Object.hasOwn(WHERE,id))return;const bar=app.querySelector(".tabs.tt,.tabs[role=tablist]"),pane=document.getElementById("pane")||document.getElementById("body");if(!bar||!pane||bar.querySelector(".yl-tab"))return;
 const jc=bar.getAttribute("role")==="tablist",on=jc?"aria-selected":"aria-pressed",b=document.createElement("button");b.type="button";b.className="yl-tab";b.textContent=ga()?"Saotharlann fhisice":"Physics lab";if(jc)b.setAttribute("role","tab");b.setAttribute(on,"false");bar.append(b);
 const others=()=>[...bar.querySelectorAll("button")].filter(x=>x!==b),shut=()=>{if(lab){lab.close();lab=null}pane.querySelectorAll(".yl-msg").forEach(x=>x.remove())};
 b.onclick=e=>{e.stopPropagation();if(b.getAttribute(on)==="true")return;const was=others().find(x=>x.getAttribute(on)==="true");if(was&&/^y[a-z]-tab$/.test(was.className))was.click();
  others().forEach(x=>x.setAttribute(on,"false"));b.setAttribute(on,"true");pane.classList.add("yl-on");shut();const m=document.createElement("p");m.className="yl-msg";m.setAttribute("role","status");m.textContent=ga()?"Á lódáil…":"Loading…";pane.append(m);
  load().then(()=>{if(b.getAttribute(on)!=="true"||!pane.isConnected||lab)return;m.remove();lab=YPHYS.mount(pane,{ga:ga(),level:lc?"l":"j",open:WHERE[id]})},()=>{m.textContent=ga()?"Níorbh fhéidir an tsaotharlann a lódáil. Seiceáil do nasc agus bain triail eile as.":"The lab couldn't load. Check your connection and try again.";b.setAttribute(on,"false")})};
 bar.addEventListener("click",e=>{const x=e.target.closest("button");if(!x||x===b||!pane.classList.contains("yl-on"))return;b.setAttribute(on,"false");pane.classList.remove("yl-on");shut()},true)}
new MutationObserver(tab).observe(app,{childList:true,subtree:true});addEventListener("hashchange",()=>setTimeout(tab));tab();
})();

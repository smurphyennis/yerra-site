/* The Space lab tab on the seven Earth and space topics of Junior Cycle Science, English and Irish, listed in WHERE, and a link
   to the full lab on the subject's home screen. The lab itself is space-lab/data.js and space-lab/lab.js, which are only loaded
   when the tab is opened. space-lab/ is the same lab as a full page: ?ga for Irish, and #eclipse (or any other id in data.js)
   opens that activity. Works like yerra-physlab.js */
(()=>{"use strict";
if(window.__yerraSpace)return;window.__yerraSpace=1;
const app=document.getElementById("app");if(!app)return;
const WHERE={grianchoras:"worlds","bunus-na-cruinne":"balloon","grian-gealach":"moon",timthriallta:"water","foinsi-fuinnimh":"power","athru-aeraide":"greenhouse","taiscealaiocht-spais":"cannon"},ga=()=>/^ga/i.test(document.documentElement.lang||""),base=(document.currentScript||{}).src||"/yerra-spacelab.js",at=p=>new URL("space-lab/"+p,base).href;
let lab=null,ready=null;
const load=()=>ready||(ready=["data.js","lab.js"].reduce((p,f)=>p.then(()=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=at(f);s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)})),Promise.resolve()).catch(e=>{ready=null;throw e}));
const css=document.createElement("style");css.textContent=`.yz-on>:not(.yerra-spacelab):not(.yz-msg){display:none!important}
.yz-home,.yz-home:hover{display:flex;flex-wrap:wrap;align-items:center;gap:12px 28px;margin:18px 0;padding:16px 20px;border-radius:16px;background:#10343d;color:#fff;text-decoration:none}.yz-home>span{flex:1 1 230px}.yz-home b{display:block;font-size:24px;line-height:1.2;margin-bottom:6px}.yz-home i{display:inline-flex;align-items:center;min-height:46px;margin-top:14px;padding:4px 18px;border-radius:12px;background:#ffc83d;color:#1b1503;font-weight:700;font-style:normal}.yz-home:focus-visible{outline:3px solid #ffc83d;outline-offset:3px}
.yz-home svg{flex:none;width:220px;max-width:100%;height:auto;margin:0 auto;overflow:visible}.yz-a,.yz-b{transform-origin:120px 100px}.yz-b{transform:rotate(140deg)}
.yz-home:hover .yz-a,.yz-home:focus-visible .yz-a{animation:yz-a 7s linear infinite}.yz-home:hover .yz-b,.yz-home:focus-visible .yz-b{animation:yz-b 13s linear infinite}
@keyframes yz-a{to{transform:rotate(-360deg)}}@keyframes yz-b{from{transform:rotate(140deg)}to{transform:rotate(-220deg)}}
@media(prefers-reduced-motion:reduce){.yz-home:hover .yz-a,.yz-home:focus-visible .yz-a,.yz-home:hover .yz-b,.yz-home:focus-visible .yz-b{animation:none}}`;document.head.append(css);
/* the Sun and two planets: the picture on the way in from the subject's home screen. They go around while the pointer or the keyboard is on it */
const sky=()=>`<svg viewBox="0 0 240 200" aria-hidden="true"><circle cx="120" cy="100" r="54" fill="none" stroke="#6f94a3" stroke-width="2" stroke-dasharray="4 7"/><circle cx="120" cy="100" r="88" fill="none" stroke="#6f94a3" stroke-width="2" stroke-dasharray="4 7"/><circle cx="120" cy="100" r="34" fill="#ffc83d" opacity=".25"/><circle cx="120" cy="100" r="26" fill="#ffc83d"/><g class="yz-a"><circle cx="174" cy="100" r="13" fill="#3b8fd4"/><path d="M166 95q5-6 10-3q0 6-5 9q-5-1-5-6zM175 104q5-1 7 2q-3 5-6 5z" fill="#5fae57"/></g><g class="yz-b"><circle cx="208" cy="100" r="15" fill="#e3cb92"/><ellipse cx="208" cy="100" rx="25" ry="6" fill="none" stroke="#f4e6bf" stroke-width="4" transform="rotate(-18 208 100)"/></g></svg>`;
function tab(){const id=decodeURIComponent(location.hash.slice(1));
 if(!id||id==="cba"||id==="aac"){const s=app.querySelector(".start")||app.querySelector(".hero"),m=s&&(s.classList.contains("start")?s:app.querySelector("main"));if(!m||app.querySelector(".yz-home"))return;
  const g=ga(),d=document.createElement("a");d.className="yz-home";d.href=at(g?"?ga":"");d.innerHTML=sky()+(g?"<span><b>Saotharlann an Domhain agus an spáis</b>Déan urú, cuir liathróid i bhfithis agus pleanáil turas go Mars.<br><i>Oscail an tsaotharlann</i></span>":"<span><b>Earth and space lab</b>Make an eclipse, fire a cannonball into orbit and plan a trip to Mars.<br><i>Open the lab</i></span>");
  s===m?s.after(d):m.prepend(d);return}
 if(!Object.hasOwn(WHERE,id))return;const bar=app.querySelector(".tabs.tt,.tabs[role=tablist]"),pane=document.getElementById("pane")||document.getElementById("body");if(!bar||!pane||bar.querySelector(".yz-tab"))return;
 const jc=bar.getAttribute("role")==="tablist",on=jc?"aria-selected":"aria-pressed",b=document.createElement("button");b.type="button";b.className="yz-tab";b.textContent=ga()?"Saotharlann spáis":"Space lab";if(jc)b.setAttribute("role","tab");b.setAttribute(on,"false");bar.append(b);
 const others=()=>[...bar.querySelectorAll("button")].filter(x=>x!==b),shut=()=>{if(lab){lab.close();lab=null}pane.querySelectorAll(".yz-msg").forEach(x=>x.remove())};
 b.onclick=e=>{e.stopPropagation();if(b.getAttribute(on)==="true")return;const was=others().find(x=>x.getAttribute(on)==="true");if(was&&/^y[a-z]-tab$/.test(was.className))was.click();
  others().forEach(x=>x.setAttribute(on,"false"));b.setAttribute(on,"true");pane.classList.add("yz-on");shut();const m=document.createElement("p");m.className="yz-msg";m.setAttribute("role","status");m.textContent=ga()?"Á lódáil…":"Loading…";pane.append(m);
  load().then(()=>{if(b.getAttribute(on)!=="true"||!pane.isConnected||lab)return;m.remove();lab=YSPACE.mount(pane,{ga:ga(),open:WHERE[id]})},()=>{m.textContent=ga()?"Níorbh fhéidir an tsaotharlann a lódáil. Seiceáil do nasc agus bain triail eile as.":"The lab couldn't load. Check your connection and try again.";b.setAttribute(on,"false")})};
 bar.addEventListener("click",e=>{const x=e.target.closest("button");if(!x||x===b||!pane.classList.contains("yz-on"))return;b.setAttribute(on,"false");pane.classList.remove("yz-on");shut()},true)}
new MutationObserver(tab).observe(app,{childList:true,subtree:true});addEventListener("hashchange",()=>setTimeout(tab));tab();
})();

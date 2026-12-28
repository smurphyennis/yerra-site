/* Links from the two Junior Cycle English pages to the virtual theatre (virtual-theatre/): a banner on the subject's home screen, and a
   button under the tabs of the topics listed in WHERE. The names in WHERE are scene ids from virtual-theatre/data.js. */
(()=>{"use strict";
if(window.__yerraTheatre)return;window.__yerraTheatre=1;
const app=document.getElementById("app");if(!app)return;
const ALL=["caesar","romeo","merchant"],WHERE=/2nd-3rd-year/.test(location.pathname)?{drama:ALL,shakespeare:ALL,comedies:["romeo"],tragedies:["caesar","merchant"]}:{drama:ALL,"theme-tone-mood":["caesar","romeo"]};
const NAMES={caesar:"The ghost of Caesar",romeo:"The balcony",merchant:"A pound of flesh"};
const base=(document.querySelector('script[src*="yerra-theatre.js"]')||{}).src||location.origin+"/",to=id=>new URL("virtual-theatre/"+(id?"#"+id:""),base).href;
const css=document.createElement("style");css.textContent=`.vt-home,.vt-home:hover{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,44%);margin:18px 0 24px;border-radius:16px;overflow:hidden;background:#2a1218;color:#fff;text-decoration:none}.vt-home span{padding:20px 22px}.vt-home b{display:block;font:800 26px/1.2 Fraunces,Georgia,serif;margin-bottom:6px}.vt-home i{display:inline-flex;align-items:center;min-height:46px;margin-top:14px;padding:4px 18px;border-radius:12px;background:#f0c15a;color:#241406;font-weight:700;font-style:normal}.vt-home img{display:block;width:100%;height:100%;min-height:150px;max-height:270px;object-fit:cover}.vt-home:focus-visible,.vt-row a:focus-visible{outline:3px solid #f0c15a;outline-offset:3px}
.vt-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:4px 0 24px}.vt-row a{display:inline-flex;align-items:center;min-height:44px;padding:6px 16px;border-radius:12px;background:#8c1822;color:#fff;font-weight:600;text-decoration:none}.vt-row a:hover{background:#a81824}
@media(max-width:560px){.vt-home,.vt-home:hover{grid-template-columns:1fr}.vt-home img{order:-1;height:180px}}@media print{.vt-home,.vt-row{display:none!important}}`;document.head.append(css);
function add(){const id=decodeURIComponent(location.hash.slice(1)).split("/")[0];
 if(!id||id==="cba"){const s=app.querySelector(".start"),f=!s&&app.querySelector(".strand");if(!(s||f)||app.querySelector(".vt-home"))return;const a=document.createElement("a");a.className="vt-home";a.href=to();
  a.innerHTML=`<span><b>Virtual theatre</b>You're the director. Choose the light, the sound, where the actors stand and how they say Shakespeare's lines. Then play the scene and see how the audience feels.<br><i>Direct a scene</i></span><img src="${new URL("virtual-theatre/cards/romeo.webp",base)}" alt="" loading="lazy">`;s?s.after(a):f.before(a);return}
 const tabs=app.querySelector(".tabs");if(!Object.hasOwn(WHERE,id)||!tabs||app.querySelector(".vt-row"))return;
 const d=document.createElement("div");d.className="vt-row";d.innerHTML="<b>Direct it on a 3D stage:</b>"+WHERE[id].map(x=>`<a href="${to(x)}">${NAMES[x]}</a>`).join("");tabs.after(d)}
new MutationObserver(add).observe(app,{childList:true,subtree:true});addEventListener("hashchange",()=>setTimeout(add));add()})();

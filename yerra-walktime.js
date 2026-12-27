/* Links from the four History pages to Walk through time (walk-through-time/): a banner on the subject's home screen, and a
   button under the tabs of the topics listed in WHERE. The years in WHERE are the scenes of walk-through-time/data.js. */
(()=>{"use strict";
if(window.__yerraWalktime)return;window.__yerraWalktime=1;
const app=document.getElementById("app");if(!app)return;
const JC={bailte:[841,1275],seandalaiocht:[841,1275],meanaois:[1275],"1911-1923":[1916]},LC={union:[1800],rising:[1916]};
const NAMES={841:["The Viking camp, 841","An campa Lochlannach, 841"],1275:["The walled town, 1275","An baile múrtha, 1275"],1800:["The Georgian city, 1800","An chathair Sheoirseach, 1800"],1916:["After the Rising, 1916","Tar éis an Éirí Amach, 1916"]};
const WHERE=/leaving-cert|ardteist/.test(location.pathname)?LC:JC,ga=/^ga/i.test(document.documentElement.lang)||/\/stair(-ardteist)?\//.test(location.pathname)?1:0,T=p=>p[ga];
const base=(document.querySelector('script[src*="yerra-walktime.js"]')||{}).src||location.origin+"/";
const to=y=>new URL("walk-through-time/"+(ga?"?ga":"")+(y?"#"+y:""),base).href;
const css=document.createElement("style");css.textContent=`.wt-home,.wt-home:hover{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,42%);margin:18px 0 24px;border-radius:16px;overflow:hidden;background:#0f2a33;color:#fff;text-decoration:none}.wt-home span{padding:20px 22px}.wt-home b{display:block;font:800 26px/1.2 Fraunces,Georgia,serif;margin-bottom:6px}.wt-home i{display:inline-flex;align-items:center;min-height:46px;margin-top:14px;padding:4px 18px;border-radius:12px;background:#ffc83d;color:#1b1503;font-weight:700;font-style:normal}.wt-home img{display:block;width:100%;height:100%;min-height:150px;object-fit:cover}.wt-home:focus-visible,.wt-row a:focus-visible{outline:3px solid #ffc83d;outline-offset:3px}
.wt-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:4px 0 24px}.wt-row a{display:inline-flex;align-items:center;min-height:44px;padding:6px 16px;border-radius:12px;background:#0f2a33;color:#fff;font-weight:600;text-decoration:none}.wt-row a:hover{background:#1c4553}
@media(max-width:560px){.wt-home,.wt-home:hover{grid-template-columns:1fr}.wt-home img{order:-1;height:170px}}@media print{.wt-home,.wt-row{display:none!important}}`;document.head.append(css);
function add(){const id=decodeURIComponent(location.hash.slice(1)).split("/")[0];
 if(!id||id==="cba"||id==="aac"){const s=app.querySelector(".start"),f=!s&&app.querySelector(".strand");if(!(s||f)||app.querySelector(".wt-home"))return;const a=document.createElement("a");a.className="wt-home";a.href=to();
  a.innerHTML=`<span><b>${T(["Walk through time: Dublin","Siúlóid tríd an am: Baile Átha Cliath"])}</b>${T(["Move a slider and watch Dublin change in 3D, from a Viking camp to the ruins of 1916. Walk the streets, meet the people and see what is evidence and what is a guess.","Bog sleamhnán agus féach ar Bhaile Átha Cliath ag athrú in 3T, ó champa Lochlannach go fothracha 1916. Siúil na sráideanna, buail leis na daoine agus féach cad is fianaise ann agus cad is buille faoi thuairim."])}<br><i>${T(["Start walking","Tosaigh ag siúl"])}</i></span><img src="${new URL("walk-through-time/card.webp",base)}" alt="" loading="lazy">`;s?s.after(a):f.before(a);return}
 const tabs=app.querySelector(".tabs");if(!Object.hasOwn(WHERE,id)||!tabs||app.querySelector(".wt-row"))return;
 const d=document.createElement("div");d.className="wt-row";d.innerHTML=`<b>${T(["Walk through Dublin in 3D:","Siúil trí Bhaile Átha Cliath in 3T:"])}</b>`+WHERE[id].map(y=>`<a href="${to(y)}">${T(NAMES[y])}</a>`).join("");tabs.after(d)}
new MutationObserver(add).observe(app,{childList:true,subtree:true});addEventListener("hashchange",()=>setTimeout(add));add()})();

/* Links from the six Geography pages to Where in Ireland? (where-in-ireland/): a banner on the subject's home screen, and a
   button under the tabs of the topics listed in WHERE. The names in WHERE are round ids from where-in-ireland/data.js. */
(()=>{"use strict";
if(window.__yerraWhere)return;window.__yerraWhere=1;
const app=document.getElementById("app");if(!app)return;
const JC={farraige:"coast",oighear:"ice",aibhneacha:"water",carraigeacha:"rock",bolcain:"rock","proisis-boirinn":"rock"},
LC={coasts:"coast",glaciation:"ice",rivers:"water",rocks:"rock",karst:"rock",folding:"rock"};
const WHERE=/leaving-cert|ardteist/.test(location.pathname)?LC:JC,ga=/^ga/i.test(document.documentElement.lang)||/\/tireolaiocht/.test(location.pathname)?1:0,T=p=>p[ga];
const base=(document.querySelector('script[src*="yerra-where.js"]')||{}).src||location.origin+"/";
const to=id=>new URL("where-in-ireland/"+(ga?"?ga":"")+(id?"#"+id:""),base).href;
const css=document.createElement("style");css.textContent=`.yw-home,.yw-home:hover{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,42%);margin:18px 0 24px;border-radius:16px;overflow:hidden;background:#123d24;color:#fff;text-decoration:none}.yw-home span{padding:20px 22px}.yw-home b{display:block;font-size:26px;line-height:1.2;margin-bottom:6px}.yw-home i{display:inline-flex;align-items:center;min-height:46px;margin-top:14px;padding:4px 18px;border-radius:12px;background:#ffc83d;color:#1b1503;font-weight:700;font-style:normal}.yw-home img{display:block;width:100%;height:100%;min-height:150px;max-height:240px;object-fit:cover}.yw-home:focus-visible,.yw-row a:focus-visible{outline:3px solid #ffc83d;outline-offset:3px}
.yw-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:4px 0 24px}.yw-row a{display:inline-flex;align-items:center;min-height:44px;padding:6px 16px;border-radius:12px;background:#123d24;color:#fff;font-weight:600;text-decoration:none}.yw-row a:hover{background:#1f6a35}
@media(max-width:560px){.yw-home,.yw-home:hover{grid-template-columns:1fr}.yw-home img{order:-1;height:160px}}@media print{.yw-home,.yw-row{display:none!important}}`;document.head.append(css);
const NAME=["Where in Ireland?","Cá háit in Éirinn?"];
function add(){const id=decodeURIComponent(location.hash.slice(1)).split("/")[0];
 if(!id||id==="cba"||id==="aac"){const s=app.querySelector(".start"),f=!s&&app.querySelector(".strand");if(!(s||f)||app.querySelector(".yw-home"))return;const a=document.createElement("a");a.className="yw-home";a.href=to();
  a.innerHTML=`<span><b>${T(NAME)}</b>${T(["Look at a photo of an Irish landscape, pin it on the map and name the feature.","Féach ar ghrianghraf de thírdhreach in Éirinn, cuir biorán ar an léarscáil agus ainmnigh an ghné."])}<br><i>${T(["Play","Imir"])}</i></span><img src="${new URL("where-in-ireland/photos/dunbriste.webp",base)}" alt="" loading="lazy">`;s?s.after(a):f.before(a);return}
 const tabs=app.querySelector(".tabs.tt")||app.querySelector(".tabs");if(!Object.hasOwn(WHERE,id)||!tabs||app.querySelector(".yw-row"))return;
 const d=document.createElement("div");d.className="yw-row";d.innerHTML=`<b>${T(["Map game:","Cluiche léarscáile:"])}</b><a href="${to(WHERE[id])}">${T(NAME)}</a>`;tabs.after(d)}
new MutationObserver(add).observe(app,{childList:true,subtree:true});addEventListener("hashchange",()=>setTimeout(add));add()})();

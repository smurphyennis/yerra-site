/* Links from the four History pages to You decide (you-decide/): a banner on the subject's home screen, and a button
   under the tabs of the topics listed in WHERE. The names in WHERE are story ids from you-decide/data.js. */
(()=>{"use strict";
if(window.__yerraDecide)return;window.__yerraDecide=1;
const app=document.getElementById("app");if(!app)return;
const JC={"1911-1923":["treaty","easter"],parlaiminteach:["clontarf"],reifirmeisean:["luther"],"cogadh-fuar":["cuba"],"1960idi-domhan":["montgomery"]},
LC={treaty:["treaty"],ireland3cs:["treaty"],rising:["easter"],union:["clontarf"],usa1:["cuba"],usa2:["montgomery"],usacs:["montgomery"]};
const NAMES={treaty:["The Treaty talks","Cainteanna an Chonartha"],easter:["The order to stop, 1916","An frithordú, 1916"],clontarf:["The banned meeting, 1843","An cruinniú a cuireadh faoi chosc, 1843"],luther:["Luther before the Emperor","Liútar os comhair an Impire"],cuba:["Thirteen days in 1962","Trí lá dhéag in 1962"],montgomery:["The bus boycott","Baghcat na mbusanna"]};
const WHERE=/leaving-cert|ardteist/.test(location.pathname)?LC:JC,ga=/^ga/i.test(document.documentElement.lang)||/\/stair(-ardteist)?\//.test(location.pathname)?1:0,T=p=>p[ga];
const base=(document.querySelector('script[src*="yerra-youdecide.js"]')||{}).src||location.origin+"/";
const to=id=>new URL("you-decide/"+(ga?"?ga":"")+(id?"#"+id:""),base).href;
const css=document.createElement("style");css.textContent=`.yh-home,.yh-home:hover{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,38%);margin:18px 0 24px;border-radius:16px;overflow:hidden;background:#3a1715;color:#fff;text-decoration:none}.yh-home span{padding:20px 22px}.yh-home b{display:block;font:800 26px/1.2 Fraunces,Georgia,serif;margin-bottom:6px}.yh-home i{display:inline-flex;align-items:center;min-height:46px;margin-top:14px;padding:4px 18px;border-radius:12px;background:#ffc83d;color:#1b1503;font-weight:700;font-style:normal}.yh-home img{display:block;width:100%;height:100%;min-height:150px;object-fit:cover;object-position:60% 30%}.yh-home:focus-visible,.yh-row a:focus-visible{outline:3px solid #ffc83d;outline-offset:3px}
.yh-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:4px 0 24px}.yh-row a{display:inline-flex;align-items:center;min-height:44px;padding:6px 16px;border-radius:12px;background:#3a1715;color:#fff;font-weight:600;text-decoration:none}.yh-row a:hover{background:#5d2623}
@media(max-width:560px){.yh-home,.yh-home:hover{grid-template-columns:1fr}.yh-home img{order:-1;height:150px}}@media print{.yh-home,.yh-row{display:none!important}}`;document.head.append(css);
function add(){const id=decodeURIComponent(location.hash.slice(1)).split("/")[0];
 if(!id||id==="cba"||id==="aac"){const s=app.querySelector(".start"),f=!s&&app.querySelector(".strand");if(!(s||f)||app.querySelector(".yh-home"))return;const a=document.createElement("a");a.className="yh-home";a.href=to();
  a.innerHTML=`<span><b>${T(["You decide: History","Fútsa atá sé: Stair"])}</b>${T(["Step into the shoes of a real person at a turning point. Make the choice, then see what really happened.","Cuir tú féin in áit duine a mhair go fírinneach, ag nóiméad cinniúnach. Déan an rogha, agus ansin feic cad a tharla i ndáiríre."])}<br><i>${T(["Choose a story","Roghnaigh scéal"])}</i></span><img src="${new URL("you-decide/pics/barton.webp",base)}" alt="" loading="lazy">`;s?s.after(a):f.before(a);return}
 const tabs=app.querySelector(".tabs");if(!Object.hasOwn(WHERE,id)||!tabs||app.querySelector(".yh-row"))return;
 const d=document.createElement("div");d.className="yh-row";d.innerHTML=`<b>${T(["You decide:","Fútsa atá sé:"])}</b>`+WHERE[id].map(x=>`<a href="${to(x)}">${T(NAMES[x])}</a>`).join("");tabs.after(d)}
new MutationObserver(add).observe(app,{childList:true,subtree:true});addEventListener("hashchange",()=>setTimeout(add));add()})();

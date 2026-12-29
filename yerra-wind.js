/* Links from the Leaving Cert Physics pages to the Wind turbine lab (wind-turbine/): a banner on the subject's home screen, and a row
   under the tabs of the topics listed in WHERE. The names in WHERE are the part of the lab that opens: "" for running the turbine,
   inside for the machinery, graph for the investigations. Works like yerra-engine.js. */
(()=>{"use strict";
if(window.__yerraWind)return;window.__yerraWind=1;
const app=document.getElementById("app");if(!app)return;
const WHERE={energy:"",investigating:"graph",motor:"inside",induction:"inside",transformers:"inside",ireland:""};
const ga=/^ga/i.test(document.documentElement.lang)?1:0,T=p=>p[ga];
const src=(document.querySelector('script[src*="yerra-wind.js"]')||{}).src||location.origin+"/",to=id=>new URL("wind-turbine/"+(ga?"?ga":"")+(id?"#"+id:""),src).href;
const css=document.createElement("style");css.textContent=`.yw-home,.yw-home:hover{display:flex;flex-wrap:wrap;align-items:center;gap:12px 28px;margin:18px 0;padding:16px 20px;border-radius:16px;background:#10343d;color:#fff;text-decoration:none}.yw-home>span{flex:1 1 230px}.yw-home b{display:block;font-size:24px;line-height:1.2;margin-bottom:6px}.yw-home i{display:inline-flex;align-items:center;min-height:46px;margin-top:14px;padding:4px 18px;border-radius:12px;background:#ffc83d;color:#1b1503;font-weight:700;font-style:normal}.yw-home img{flex:none;width:300px;max-width:100%;height:auto;margin:0 auto;border-radius:12px}.yw-home:focus-visible{outline:3px solid #ffc83d;outline-offset:3px}
.yw-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:4px 0 20px}.yw-row a{display:inline-flex;align-items:center;min-height:44px;padding:6px 16px;border-radius:12px;background:#10343d;color:#fff;font-weight:600;text-decoration:none}.yw-row a:hover{background:#24505c}
@media print{.yw-home,.yw-row{display:none!important}}`;document.head.append(css);
function add(){const id=decodeURIComponent(location.hash.slice(1)).split("/")[0];
 if(!id||id==="cba"||id==="aac"){const s=app.querySelector(".start");if(!s||app.querySelector(".yw-home"))return;const a=document.createElement("a");a.className="yw-home";a.href=to();
  a.innerHTML=`<img src="${new URL("wind-turbine/card.webp",src).href}" width="300" height="200" alt=""><span><b>${T(["Wind turbine lab","Saotharlann tuirbín gaoithe"])}</b>${T(["Run a full-size 3D wind turbine, look inside at the gearbox and generator, find out how its power depends on the wind, and keep it going through an Atlantic storm.","Rith tuirbín gaoithe 3T lánmhéide, féach istigh ar an ngiarbhosca agus ar an ngineadóir, faigh amach conas a bhraitheann a chumhacht ar an ngaoth, agus coinnigh ag imeacht é trí stoirm Atlantach."])}<br><i>${T(["Start the turbine","Tosaigh an tuirbín"])}</i></span>`;s.after(a);return}
 const tabs=app.querySelector(".tabs.tt,.tabs[role=tablist]");if(!Object.hasOwn(WHERE,id)||!tabs||app.querySelector(".yw-row"))return;
 const d=document.createElement("div");d.className="yw-row";d.innerHTML=`<b>${T(["Try it out:","Bain triail as:"])}</b><a href="${to(WHERE[id])}">${T(["Wind turbine lab","Saotharlann tuirbín gaoithe"])}</a>`;tabs.after(d)}
new MutationObserver(add).observe(app,{childList:true,subtree:true});addEventListener("hashchange",()=>setTimeout(add));add()})();

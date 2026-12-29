/* Links from the four Leaving Cert PE pages to Test yourself (test-yourself/): a banner on the subject's home screen, and a row under
   the tabs of the topics listed in WHERE. The names in WHERE are the part that opens: "" for the tests, plan for the training plan.
   Works like yerra-wind.js. */
(()=>{"use strict";
if(window.__yerraTestme)return;window.__yerraTestme=1;
const app=document.getElementById("app");if(!app)return;
const WHERE={testing:"",fitness:"",principles:"plan",planning:"plan"};
const ga=/^ga/i.test(document.documentElement.lang)?1:0,T=p=>p[ga];
const src=(document.querySelector('script[src*="yerra-testme.js"]')||{}).src||location.origin+"/",to=id=>new URL("test-yourself/"+(ga?"?ga":"")+(id?"#"+id:""),src).href;
const css=document.createElement("style");css.textContent=`.yt-home,.yt-home:hover{display:flex;flex-wrap:wrap;align-items:center;gap:12px 28px;margin:18px 0;padding:16px 20px;border-radius:16px;background:#3d1526;color:#fff;text-decoration:none}.yt-home>span{flex:1 1 230px}.yt-home b{display:block;font-size:24px;line-height:1.2;margin-bottom:6px}.yt-home i{display:inline-flex;align-items:center;min-height:46px;margin-top:14px;padding:4px 18px;border-radius:12px;background:#ffc83d;color:#1b1503;font-weight:700;font-style:normal}.yt-home img{flex:none;width:300px;max-width:100%;height:auto;margin:0 auto;border-radius:12px}.yt-home:focus-visible{outline:3px solid #ffc83d;outline-offset:3px}
.yt-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:4px 0 20px}.yt-row a{display:inline-flex;align-items:center;min-height:44px;padding:6px 16px;border-radius:12px;background:#3d1526;color:#fff;font-weight:600;text-decoration:none}.yt-row a:hover{background:#5d2a40}
@media print{.yt-home,.yt-row{display:none!important}}`;document.head.append(css);
function add(){const id=decodeURIComponent(location.hash.slice(1)).split("/")[0];
 if(!id||id==="cba"||id==="aac"){const s=app.querySelector(".start")||app.querySelector("main");if(!s||app.querySelector(".yt-home"))return;const a=document.createElement("a");a.className="yt-home";a.href=to();
  a.innerHTML=`<img src="${new URL("test-yourself/card.webp",src).href}" width="300" height="200" alt=""><span><b>${T(["Test yourself","Tástáil tú féin"])}</b>${T(["Use your phone to measure your reaction time, jump height and balance, chart your results and plan how to improve. Your results stay on your phone.","Úsáid do ghuthán chun d'aga freagartha, airde do léime agus do chothromaíocht a thomhas, cuir do thorthaí ar chairt agus pleanáil conas feabhas a chur orthu. Fanann do thorthaí ar do ghuthán."])}<br><i>${T(["Start testing","Tosaigh ag tástáil"])}</i></span>`;s.classList.contains("start")?s.after(a):s.prepend(a);return}
 const tabs=app.querySelector(".tabs.tt,.tabs[role=tablist],.tabs");if(!Object.hasOwn(WHERE,id)||!tabs||app.querySelector(".yt-row"))return;
 const d=document.createElement("div");d.className="yt-row";d.innerHTML=`<b>${T(["Try it out:","Bain triail as:"])}</b><a href="${to(WHERE[id])}">${T(WHERE[id]?["Make a plan from your own results","Déan plean ó do thorthaí féin"]:["Test yourself with your phone","Tástáil tú féin le do ghuthán"])}</a>`;tabs.after(d)}
new MutationObserver(add).observe(app,{childList:true,subtree:true});addEventListener("hashchange",()=>setTimeout(add));add()})();

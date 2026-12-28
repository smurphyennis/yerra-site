/* Links from the Engineering pages to the Engine workshop (engine-workshop/): a banner on the subject's home screen, and a
   row under the tabs of the topics listed in WHERE. The names in WHERE are the part of the workshop that opens: "" for
   taking it apart, run for the four strokes, fix for the repair jobs. A second link opens the car engine (car/). Works like yerra-bridge.js. */
(()=>{"use strict";
if(window.__yerraEngine)return;window.__yerraEngine=1;
const app=document.getElementById("app");if(!app)return;
const JC={meicnioch:"run",miotail:"",airionna:"",proisis:"",liniocht:""},ENG={mechanisms:"run",energy:"run",gears:"run",forming:"",heat:"",drawing:"",quality:"fix"};
const at=location.pathname,WHERE=/junior-cycle/.test(at)?JC:ENG,ga=/^ga/i.test(document.documentElement.lang)?1:0,T=p=>p[ga];
const src=(document.querySelector('script[src*="yerra-engine.js"]')||{}).src||location.origin+"/",to=(id,car)=>new URL("engine-workshop/"+(car?"car/":"")+(ga?"?ga":"")+(id?"#"+id:""),src).href;
const css=document.createElement("style");css.textContent=`.yg-home,.yg-home:hover{display:flex;flex-wrap:wrap;align-items:center;gap:12px 28px;margin:18px 0;padding:16px 20px;border-radius:16px;background:#10343d;color:#fff;text-decoration:none}.yg-home>span{flex:1 1 230px}.yg-home b{display:block;font-size:24px;line-height:1.2;margin-bottom:6px}.yg-home i{display:inline-flex;align-items:center;min-height:46px;margin-top:14px;padding:4px 18px;border-radius:12px;background:#ffc83d;color:#1b1503;font-weight:700;font-style:normal}.yg-home img{flex:none;width:300px;max-width:100%;height:auto;margin:0 auto;border-radius:12px}.yg-home:focus-visible{outline:3px solid #ffc83d;outline-offset:3px}
.yg-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:4px 0 20px}.yg-row a{display:inline-flex;align-items:center;min-height:44px;padding:6px 16px;border-radius:12px;background:#10343d;color:#fff;font-weight:600;text-decoration:none}.yg-row a:hover{background:#24505c}
@media print{.yg-home,.yg-row{display:none!important}}`;document.head.append(css);
function add(){const id=decodeURIComponent(location.hash.slice(1)).split("/")[0];
 if(!id||id==="cba"||id==="aac"){const s=app.querySelector(".start");if(!s||app.querySelector(".yg-home"))return;const a=document.createElement("a");a.className="yg-home";a.href=to();
  a.innerHTML=`<img src="${new URL("engine-workshop/card.webp",src).href}" width="300" height="200" alt=""><span><b>${T(["Engine workshop","Ceardlann innill"])}</b>${T(["Take a 3D engine to pieces, put it back together, start it up and watch the four strokes in slow motion. There's a small engine and a four-cylinder car engine.","Bain inneall 3T as a chéile, cuir le chéile arís é, dúisigh é agus féach ar na ceithre bhuille i mallghluaiseacht. Tá inneall beag agus inneall cairr ceithre shorcóir ann."])}<br><i>${T(["Open the workshop","Oscail an cheardlann"])}</i></span>`;s.after(a);return}
 const tabs=app.querySelector(".tabs.tt,.tabs[role=tablist]");if(!Object.hasOwn(WHERE,id)||!tabs||app.querySelector(".yg-row"))return;
 const d=document.createElement("div");d.className="yg-row";d.innerHTML=`<b>${T(["Try it out:","Bain triail as:"])}</b><a href="${to(WHERE[id])}">${T(["Engine workshop","Ceardlann innill"])}</a><a href="${to(WHERE[id]==="run"?"run":"",1)}">${T(["Car engine","Inneall cairr"])}</a>`;tabs.after(d)}
new MutationObserver(add).observe(app,{childList:true,subtree:true});addEventListener("hashchange",()=>setTimeout(add));add()})();

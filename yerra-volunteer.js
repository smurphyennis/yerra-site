/* The 1916 Volunteer video on the four History pages: a short film under the key points of the topics listed in WHERE.
   The film and its still picture are in volunteer-1916/. It loads only when a student presses play. */
(()=>{"use strict";
if(window.__yerraVolunteer)return;window.__yerraVolunteer=1;
const app=document.getElementById("app");if(!app)return;
const WHERE=/leaving-cert|ardteist/.test(location.pathname)?["rising"]:["1911-1923"],ga=/^ga/i.test(document.documentElement.lang)||/\/stair(-ardteist)?\//.test(location.pathname)?1:0,T=p=>p[ga];
const base=(document.querySelector('script[src*="yerra-volunteer.js"]')||{}).src||location.origin+"/",file=n=>new URL("volunteer-1916/"+n,base).href;
const css=document.createElement("style");css.textContent=`.yv{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:10px 26px;align-items:center;margin:24px 0;padding:0;border-radius:16px;overflow:hidden;background:#020c12;color:#fff}.yv video{display:block;width:100%;height:auto;aspect-ratio:21/25;background:#020c12}.yv figcaption{padding:20px 22px 20px 0;color:#fff;line-height:1.5}.yv h2{margin:0 0 8px;color:#fff}.yv p{margin:0 0 10px;color:#fff}.yv small{display:block;font-size:14px;color:#c9dcdf}.yv video:focus-visible{outline:3px solid #ffc83d;outline-offset:-3px}
@media(max-width:620px){.yv{grid-template-columns:1fr}.yv video{max-width:340px;margin:0 auto}.yv figcaption{padding:4px 20px 20px}}@media print{.yv{display:none!important}}`;document.head.append(css);
function add(){const id=decodeURIComponent(location.hash.slice(1)).split("/")[0];if(!WHERE.includes(id)||app.querySelector(".yv"))return;
 const jc=app.querySelector('[role="tab"][aria-selected="true"][data-tab]'),lc=app.querySelector('.tabs button[aria-pressed="true"][data-t]');
 if(!(jc?jc.dataset.tab==="learn":lc&&lc.dataset.t==="notes"))return;
 const pane=document.getElementById("pane")||document.getElementById("body"),list=pane&&pane.querySelector("ul");if(!list)return;
 let at=list;if(jc)while(at.parentNode!==pane)at=at.parentNode;
 const f=document.createElement("figure");f.className="yv";
 f.innerHTML=`<video controls muted playsinline preload="none" width="840" height="1000" poster="${file("poster.webp")}" src="${file("volunteer.mp4")}" aria-label="${T(["Film, 9 seconds, no sound: an Irish Volunteer in uniform with a rifle appears from the boots up","Físeán, 9 soicind, gan fuaim: Óglach in éide agus raidhfil aige ag teacht chun solais ó na buataisí aníos"])}"></video><figcaption><h2>${T(["An Irish Volunteer, 1916","Óglach, 1916"])}</h2><p>${T(["Look for the peaked cap, the tunic, the leather bandolier for bullets, the cloth strips wound around the legs (puttees) and the rifle.","Féach an caipín píce, an tuineach, an bandailéar leathair do na piléir, na stiallacha éadaigh casta ar na cosa agus an raidhfil."])}</p><p>${T(["Many Volunteers had no full uniform. They fought in their everyday clothes, with whatever weapons they could get.","Ní raibh éide iomlán ag go leor de na hÓglaigh. Throid siad ina ngnáthéadaí, le cibé airm a bhí ar fáil dóibh."])}</p><small>${T(["A modern picture, not a photograph from 1916. 9 seconds, no sound.","Pictiúr nua-aimseartha, ní grianghraf ó 1916. 9 soicind, gan fuaim."])}</small></figcaption>`;
 at.after(f)}
new MutationObserver(add).observe(app,{childList:true,subtree:true});addEventListener("hashchange",()=>setTimeout(add));add()})();

/* Comics and posters for some topics. Click a picture to open it full size. */
(()=>{const C={"mean": [["comics/averages.webp", "Mean, median, mode, range and the box plot", "Poster: mean, median, mode and range of 4, 7, 7, 8, 10, 12 with its box plot"]]},H="Comics and posters";const app=document.getElementById("app");if(!app)return;
const E=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const st=document.createElement("style");st.textContent="#cx{margin:36px 0 8px}#cx h2{margin:0 0 14px}#cx .cxg{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:18px}#cx figure{margin:0;background:var(--card,#f5f8f8);border:1px solid var(--line,#d5dee0);border-radius:14px;padding:12px}#cx img{display:block;width:100%;height:auto;border-radius:8px}#cx figcaption{margin-top:8px;font-size:15px;color:var(--soft,#566a70)}#cx a{display:block}";document.head.append(st);
const add=()=>{const id=decodeURIComponent(location.hash.slice(1)),L=C[id];let s=document.getElementById("cx");
if(!L||!app.querySelector(".tabs,.thead")){if(s)s.remove();return}
if(s&&s.dataset.id!==id){s.remove();s=null}
if(!s){s=document.createElement("section");s.id="cx";s.dataset.id=id;s.innerHTML=`<h2>${E(H)}</h2><div class="cxg">${L.map(([f,cap,alt])=>`<figure><a href="${f}" target="_blank" rel="noopener"><img src="${f}" alt="${E(alt)}" loading="lazy"></a><figcaption>${E(cap)}</figcaption></figure>`).join("")}</div>`}
const vx=document.getElementById("vx"),pn=app.querySelector(".pn");
if(vx){if(vx.nextElementSibling!==s)vx.after(s)}else if(pn){if(pn.previousElementSibling!==s)pn.before(s)}else if(!s.isConnected)(app.querySelector("main")||app).append(s)};
const mo=new MutationObserver(()=>{mo.disconnect();add();mo.observe(app,{childList:true,subtree:true})});mo.observe(app,{childList:true,subtree:true});addEventListener("hashchange",()=>setTimeout(add));add()})();

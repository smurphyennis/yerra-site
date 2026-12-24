/* "Get the app" on the front page: the yellow button above the subjects, which opens
   a short guide to installing Yerra on a phone, tablet or computer. yerra.ie/#app opens it directly.
   The app itself is just this site (manifest.webmanifest and icons/ make it installable).
   There is no service worker on purpose: nothing is stored for offline use, so the app
   always shows the live site and students never get stuck on an old copy. */
{
const doc=document,tools=doc.querySelector(".tools");
const inApp=matchMedia("(display-mode:standalone)").matches||navigator.standalone===true;

if(inApp){
/* A phone can keep the app open in the background for days. Coming back after an hour, load the page fresh. */
let left=0;
doc.addEventListener("visibilitychange",()=>{if(doc.hidden)left=Date.now();else if(left&&Date.now()-left>36e5&&navigator.onLine)location.reload()});
}else if(tools){
const ua=navigator.userAgent;
const mine=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)?"ios":/Android/.test(ua)?"android":"computer";
const GUIDE=[
["ios","iPhone or iPad",["Open yerra.ie in Safari.","Tap the <b>Share</b> button. If you can't see it, tap the three dots first.","Scroll down and tap <b>Add to Home Screen</b>, then <b>Add</b>."],"Ticks and subjects you saved in Safari don't move across, so choose your subjects again in the app."],
["android","Android phone or tablet",["Open yerra.ie in Chrome.","Tap the three dots at the top right.","Tap <b>Add to Home screen</b> or <b>Install app</b>, then <b>Install</b>."]],
["computer","Chromebook or computer",["Open yerra.ie in Chrome.","Click the install icon at the right of the address bar. If it isn't there, click the three dots, then <b>Cast, save, and share</b>, then <b>Install page as app</b>.","Click <b>Install</b>."],"Some schools block installing on their devices. The website works the same way there."]
].sort((a,b)=>(b[0]===mine)-(a[0]===mine));

const st=doc.createElement("style");st.textContent=`
.tools{align-items:center}
.tools .app-btn{gap:10px;min-height:56px;padding:10px 24px 10px 18px;font-size:20px;font-weight:700;background:#ffc83d;border-color:#ffc83d;color:#221a1f;box-shadow:0 6px 18px #0006}
.tools .app-btn:hover{background:#ffd566}
.tools .app-btn:focus-visible{outline-color:#fff}
.tools .app-btn svg{flex:none;width:26px;height:26px}
@media(max-width:640px){.tools .app-btn{width:100%;justify-content:center}}
.app{margin:0 0 30px;padding:22px clamp(18px,4vw,30px);border-radius:20px;background:#fffdf6;color:#1b2326}
.app[hidden],.app [hidden]{display:none}
.app-top{display:flex;gap:16px;align-items:center;margin-bottom:14px}
.app-top img{flex:none;width:64px;height:64px}
.app h2{font:600 clamp(24px,3.4vw,30px)/1.15 Fredoka,Lexend,system-ui,sans-serif;margin:0 0 4px}
.app p{margin:0;font-size:16px;color:#3b484c}
.app details{border-top:1px solid #1b232626}
.app summary{padding:12px 0;min-height:44px;font-weight:700;font-size:17px;cursor:pointer}
.app ol{margin:0;padding:0 0 12px 24px;font-size:16px}.app li{margin:4px 0}
.app details p{padding-bottom:14px;font-size:15px}
.app button{margin:0 10px 14px 0;font:700 16px Lexend,system-ui,sans-serif;min-height:44px;padding:8px 18px;border-radius:12px;border:0;background:#0e6a78;color:#fff;cursor:pointer}
.app .app-x{margin:14px 0 0}
.app :focus-visible{outline:3px solid #0e6a78;outline-offset:3px}`;
doc.head.append(st);

const box=doc.createElement("section");box.className="app";box.hidden=true;box.setAttribute("aria-labelledby","app-h");
box.innerHTML=`<div class="app-top"><img src="icons/yerra-192.png" alt="" width="64" height="64"><div><h2 id="app-h" tabindex="-1">Get the Yerra app</h2><p>Put Yerra on your home screen. It's free, there's no app store, and it updates by itself. You need to be online to use it.</p></div></div>
<button type="button" class="app-go" hidden>Install Yerra now</button>
${GUIDE.map(([k,t,steps,note])=>`<details${k===mine?" open":""}><summary>${t}</summary><ol>${steps.map(s=>`<li>${s}</li>`).join("")}</ol>${note?`<p>${note}</p>`:""}</details>`).join("")}
<button type="button" class="app-x">Close</button>`;
tools.after(box);

const btn=doc.createElement("button");btn.type="button";btn.className="app-btn";
btn.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="3"/><path d="M12 6.5v8M8.8 11.5l3.2 3.2 3.2-3.2M10.5 18.5h3"/></svg>Get the app`;btn.setAttribute("aria-expanded","false");
tools.prepend(btn);
const show=o=>{box.hidden=!o;btn.setAttribute("aria-expanded",String(o))};
const open=()=>{show(true);box.querySelector("h2").focus({preventScroll:true});box.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"nearest"})};
btn.onclick=()=>box.hidden?open():show(false);
box.querySelector(".app-x").onclick=()=>{show(false);btn.focus()};
const byLink=()=>{if(location.hash==="#app")open()};
byLink();addEventListener("hashchange",byLink);
doc.addEventListener("click",e=>{if(e.target.closest('a[href="#app"]')){e.preventDefault();open()}});

/* Chrome and Edge can offer a real Install button. Where they don't, the steps above do the job. */
const go=box.querySelector(".app-go");let ask=null;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();ask=e;go.hidden=false});
go.onclick=()=>{if(!ask)return;ask.prompt();ask=null;go.hidden=true};
addEventListener("appinstalled",()=>{show(false);btn.remove()});
}
}

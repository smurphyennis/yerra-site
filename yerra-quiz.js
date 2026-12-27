/* Links every subject page to the class quiz battle (class-quiz/): a tile on the subject's home screen, and a button
   under a topic's Quiz tab that opens the battle on that topic. It also loads Conquer Ireland (yerra-conquer.js), which
   goes on the same pages. */
(()=>{"use strict";
if(window.__yerraQuiz)return;window.__yerraQuiz=1;
const app=document.getElementById("app"),me=document.currentScript;if(!app||!me||self!==top)return;
{const s=document.createElement("script");s.src=new URL("yerra-conquer.js",me.src).href;document.head.append(s)}
const dir=location.pathname.split("/").filter(x=>x&&x!=="index.html").pop();if(!dir)return;
const T=(en,ga)=>/^ga/i.test(document.documentElement.lang)?ga:en;
const to=t=>new URL("class-quiz/?"+T("","ga&")+"s="+encodeURIComponent(dir)+(t?"&t="+encodeURIComponent(t):""),me.src).href;
const css=document.createElement("style");css.textContent=`.yq-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin:28px 0 0}.yq-row a{display:inline-flex;align-items:center;min-height:46px;padding:8px 18px;border-radius:12px;background:#10343d;color:#fff;font-weight:700;text-decoration:none}.yq-row a:hover{background:#24505c}
@media print{.yq-row,.yq-tile{display:none!important}}`;document.head.append(css);
function add(){
 const s=app.querySelector(".start")||app.querySelector(".tools:has(>a.tool)");
 if(s&&!s.querySelector(".yq-tile")){const a=document.createElement("a");a.className=(s.matches(".tools")?"tool":s.firstElementChild&&s.firstElementChild.matches(".big")?"big":"")+" yq-tile";a.href=to();
  const b=document.createElement("b"),x=document.createElement(s.matches(".tools")?"i":"span");b.textContent=T("Class quiz battle","Cath na bhfoirne");x.style.fontStyle="normal";x.textContent=T("A team quiz for the whiteboard, with buzzers and scores","Tráth na gceist foirne don chlár bán, le dordánaithe agus scóir");a.append(b,x);s.append(a)}
 const q=app.querySelector('[data-t="quiz"][aria-pressed="true"],[data-tab="quiz"][aria-selected="true"]'),body=q&&app.querySelector("#body,#pane"),old=app.querySelector(".yq-row");
 if(!body){if(old)old.remove();return}if(old)return;
 let id=location.hash.slice(1);try{id=decodeURIComponent(id)}catch(e){}
 const d=document.createElement("div");d.className="yq-row";d.innerHTML=`<span>${T("Playing with a class?","Ag imirt le rang?")}</span><a></a>`;const a=d.lastElementChild;a.href=to(id.split("/")[0]);a.textContent=T("Make it a class quiz battle","Imir mar chath foirne é");body.after(d)}
new MutationObserver(add).observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:["aria-pressed","aria-selected"]});add()})();

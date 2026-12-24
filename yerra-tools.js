/* Yerra Tools: one "Tools" button for all the pop-ups on a page, and the pop-ups listed in POPS below.
   - The corner box #yerra-tools is shared: yerra-calc.js, yerra-graph.js, yerra-toolkit.js and others put their buttons in it.
     With two or more buttons there, this file folds them behind one Tools button (Uirlisí on Irish pages).
     A running kitchen timer stays in view.
   - The pop-ups of this file are in tools/<id>.js and load the first time they're opened. Each one calls
     YerraPop.add(id, {css, wide, start(body, api)}).
   To add a pop-up to a page: put <script src="../yerra-tools.js"></script> after the other yerra-*.js tools and list the folder in PAGES. */
(function(){"use strict";
if(window.YerraPop)return;
/* id: [English name, Irish name, icon] */
var POPS={
periodic:["Periodic table","Tábla peiriadach",'<path d="M3 4v16h18V4h-4v5H7V4z"/><path d="M3 9h4M3 14.5h18M7 9v11M12 9v11M17 9v11"/>'],
spectrum:["Electromagnetic spectrum","Speictream leictreamaighnéadach",'<path d="M2 12c1.5-9 4.5-9 6 0s4 9 5.5 0 2.5-7 3.5 0 1.5 5 2 0 1-3 2-1"/>'],
pe:["PE charts","Cairteacha corpoideachais",'<path d="M12 20S3 14.5 3 8.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 9 1.5C21 14.5 12 20 12 20z"/><path d="M5 12h4l1.5-3 3 5 1.5-2h4"/>'],
map:["Map of Ireland","Léarscáil na hÉireann",'<path d="M9 4L3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5z"/><path d="M9 4v13M15 6.5v13"/>'],
history:["History timeline","Líne ama staire",'<path d="M12 3v18M12 7h7M12 12H5M12 17h7"/><circle cx="12" cy="7" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="17" r="1.5"/>'],
music:["Keyboard and keys","Méarchlár agus gléasanna",'<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M9 12v7M15 12v7M7.5 5v7h3V5M13.5 5v7h3V5"/>'],
accounts:["Accounts and formulas","Cuntais agus foirmlí",'<path d="M5 3h14v18H5zM8.5 8h7M8.5 12h7M8.5 16h3.5"/>'],
english:["English terms and planner","English terms and planner",'<path d="M12 6C10 4.5 7 4 3 4v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14"/>'],
tearma:["Téarma.ie search","Cuardach téarma.ie",'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M8 9h5M10.5 9v5"/>']};
var T1=["tearma"],PAGES={
"leaving-cert-accounting":["accounts"],"cuntasaiocht":["accounts","tearma"],"leaving-cert-business":["accounts"],"gno":["accounts","tearma"],"junior-cycle-business":["accounts"],"staidear-gno":["accounts","tearma"],
"junior-cycle-music":["music"],"leaving-cert-music":["music"],"ceol-ardteist":["music","tearma"],
"junior-cycle-history":["history"],"leaving-cert-history":["history"],"stair":["history","tearma"],"stair-ardteist":["history","tearma"],
"junior-cycle-geography":["map"],"leaving-cert-geography-5th-year":["map"],"leaving-cert-geography-6th-year":["map"],"tireolaiocht":["map","tearma"],"tireolaiocht-ardteist-5":["map","tearma"],"tireolaiocht-ardteist-6":["map","tearma"],
"junior-cycle-english":["english"],"junior-cycle-english-2nd-3rd-year":["english"],"leaving-cert-english":["english"],"lca-english":["english"],
"leaving-cert-chemistry":["periodic"],"ceimic":["periodic","tearma"],
"leaving-cert-physics":["spectrum","periodic"],"fisic":["spectrum","periodic","tearma"],
"junior-cycle-science":["periodic","spectrum"],"eolaiocht":["periodic","spectrum","tearma"],
"leaving-cert-pe-5th-year":["pe"],"leaving-cert-pe-6th-year":["pe"],"corpoideachas-5":["pe","tearma"],"corpoideachas-6":["pe","tearma"]};
"bitheolaiocht eacnamaiocht-bhaile ealain-ardteist eolaiocht-talmhaiochta fiontraiocht-5 fiontraiocht-6 foirgniocht-5 foirgniocht-6 gairmeacha-ardteist grafaic-dhearaidh innealtoireacht-5 innealtoireacht-6 matamaitic matamaitic-ardteist matamaitic-fheidhmeach oideachas-reiligiunach riomheolaiocht scrudu-python".split(" ").forEach(function(f){PAGES[f]=T1});

var doc=document,me=doc.currentScript,BASE=(me&&me.src||"/yerra-tools.js").replace(/[^/]*$/,"")+"tools/";
var folder=location.pathname.split("/").filter(function(s){return s&&s!=="index.html"}).pop()||"",list=PAGES[folder]||[];
var ga=function(){return/^ga/i.test(doc.documentElement.lang)},T=function(en,g){return ga()?g:en};
var E=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")};
var phone=function(){return matchMedia("(max-width:700px)").matches};
var icon=function(p){return'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffc83d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+"</svg>"};
var count=function(n){if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:"Opened: "+n,title:n,event:true})};

/* ---------- the corner box ---------- */
var dock=doc.getElementById("yerra-tools");
if(!dock){dock=doc.createElement("div");dock.id="yerra-tools";dock.style.cssText="position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;align-items:flex-end;gap:10px;z-index:900";doc.body.append(dock)}
var st=doc.createElement("style");st.textContent=
"@media print{#yerra-tools{display:none!important}}"+
"#yerra-tools .ytb{order:3;box-sizing:border-box;display:inline-flex;align-items:center;gap:9px;min-height:48px;min-width:48px;margin:0;padding:8px 18px 8px 14px;border:2px solid #ffc83d;border-radius:999px;background:#14343d;color:#fff;font:600 16px/1.2 Lexend,system-ui,sans-serif;box-shadow:0 4px 14px #0005;cursor:pointer}#yerra-tools .ytb:hover{background:#24505c}#yerra-tools .ytb:focus-visible{outline:3px solid #ffc83d;outline-offset:3px}#yerra-tools svg{flex:none}"+
"#yerra-tools #yt-all{order:99;background:#ffc83d;color:#221a1f;border-color:#221a1f;display:none}#yerra-tools #yt-all:hover{background:#ffd76b}"+
"#yerra-tools.yt-many #yt-all{display:inline-flex}#yerra-tools.yt-many:not(.yt-open)>*:not(#yt-all):not(:has(.yt-t:not(:empty))){display:none!important}"+
"#yerra-tools.yt-open{z-index:960!important;align-items:stretch!important;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow-y:auto;overscroll-behavior:contain;padding:12px;margin:-12px;border-radius:26px;background:light-dark(#fffffff2,#141013f2);box-shadow:0 10px 40px #0006;scrollbar-width:thin}"+
/* room for words again in the open list on a phone, where the single buttons show icons only */
"#yerra-tools.yt-open>*{flex:none;padding:8px 18px 8px 14px!important;justify-content:flex-start!important}#yerra-tools.yt-open .yt-w{display:inline!important}#yerra-tools.yt-many #yt-all .yt-w{display:inline!important}#yerra-tools.yt-many #yt-all{padding:8px 18px 8px 14px!important;justify-content:center!important}";
doc.head.append(st);
var btns={};
list.forEach(function(id){var b=doc.createElement("button");b.type="button";b.className="ytb";b.id="yt-"+id;b.setAttribute("aria-expanded","false");b.setAttribute("aria-haspopup","dialog");btns[id]=b;b.onclick=function(){now===id&&!panel.hidden?close():open(id)};dock.append(b)});
var all=doc.createElement("button");all.type="button";all.id="yt-all";all.className="ytb";all.setAttribute("aria-expanded","false");
var words=function(){list.forEach(function(id){var p=POPS[id];btns[id].innerHTML=icon(p[2])+'<span class="yt-w">'+E(T(p[0],p[1]))+"</span>";btns[id].setAttribute("aria-label",T(p[0],p[1]))});
 var o=dock.classList.contains("yt-open");all.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(o?'<path d="M6 6l12 12M18 6L6 18"/>':'<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>')+'</svg><span class="yt-w">'+(o?T("Close","Dún"):T("Tools","Uirlisí"))+"</span>";all.setAttribute("aria-label",o?T("Close the tools list","Dún liosta na n-uirlisí"):T("Tools","Uirlisí"))};
words();dock.append(all);
new MutationObserver(function(){words();if(host&&!panel.hidden)show(now)}).observe(doc.documentElement,{attributes:true,attributeFilter:["lang"]});
var fold=function(open,focus){if(dock.classList.contains("yt-open")===open)return;dock.classList.toggle("yt-open",open);all.setAttribute("aria-expanded",open);words();if(open)dock.scrollTop=1e5;else window.dispatchEvent(new Event("resize"));if(focus)all.focus({preventScroll:true})};
all.onclick=function(){fold(!dock.classList.contains("yt-open"))};
dock.addEventListener("click",function(e){var b=e.target.closest("button,a");if(b&&b!==all)fold(false)});
doc.addEventListener("pointerdown",function(e){if(!dock.contains(e.target))fold(false)});
doc.addEventListener("keydown",function(e){if(e.key==="Escape"&&dock.classList.contains("yt-open")){e.stopPropagation();fold(false,true)}},true);
window.addEventListener("yerra-tool-open",function(){fold(false)});
/* a tool gives the focus back to its own button when it closes: pass it on when that button is folded away */
var tidy=function(){var k=[].filter.call(dock.children,function(x){return x!==all});dock.classList.toggle("yt-many",k.length>1);
 k.forEach(function(x){if(x._yt)return;x._yt=1;x.focus=function(o){HTMLElement.prototype.focus.call(getComputedStyle(x).display==="none"?all:x,o)}})};
tidy();new MutationObserver(tidy).observe(dock,{childList:true});

/* ---------- the panel the pop-ups share ---------- */
var host,root,panel,body,now="",defs={},wait={};
var css=':host{all:initial;color-scheme:inherit}*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}'+
'.p{--bg:light-dark(#fff,#171f22);--ink:light-dark(#1c2529,#eef4f5);--soft:light-dark(#4c5a61,#b3c3c8);--line:light-dark(#cfdadd,#3b4b50);--card:light-dark(#f2f7f8,#212c30);--c:#0b6170;--k:light-dark(#0b6170,#7fd6e4);--good:light-dark(#dff3f6,#143f47);'+
'position:fixed;z-index:950;left:16px;bottom:16px;width:min(500px,calc(100vw - 32px));max-height:min(780px,calc(100vh - 32px));max-height:min(780px,calc(100dvh - 32px));display:flex;flex-direction:column;background:var(--bg);color:var(--ink);border:2px solid var(--c);border-radius:18px;box-shadow:0 18px 50px #0007;font:16px/1.5 Lexend,system-ui,sans-serif;overflow:hidden;text-align:left}'+
'.p.wide{width:min(1040px,calc(100vw - 32px))}.p.full{inset:0;width:100%;max-height:none;border-radius:0;border-width:0}.p.full .b{width:min(1240px,100%);margin:0 auto}'+
'header{cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}.p.full header{cursor:auto;user-select:auto;-webkit-user-select:auto}'+
'header{display:flex;align-items:center;gap:8px;background:var(--c);color:#fff;padding:8px 8px 8px 16px;flex:none}header h2{flex:1;margin:0;font:800 20px/1.2 Fraunces,Georgia,serif}'+
'button,select,input{font:inherit;color:inherit}button{min-height:44px;padding:8px 14px;border-radius:11px;border:2px solid var(--line);background:var(--bg);font-weight:600;cursor:pointer;line-height:1.25}button:hover{border-color:var(--k)}:focus-visible{outline:3px solid #ffc83d;outline-offset:2px}'+
'header button{background:none;border-color:#fff8;color:#fff}header button:hover{border-color:#fff}.go{background:var(--c);border-color:var(--c);color:#fff}'+
'.tabs{display:flex;flex:none;gap:6px;padding:10px 14px 0;border-bottom:2px solid var(--line)}.tabs button{flex:1;border-radius:11px 11px 0 0;border-bottom:0;padding:8px 6px;font-size:15px}.tabs [aria-selected=true]{background:var(--c);border-color:var(--c);color:#fff}'+
'.b{overflow:auto;padding:16px;overscroll-behavior:contain;flex:1}.b:focus{outline:0}h3{font:700 18px/1.3 Lexend,system-ui,sans-serif;margin:0 0 8px}p{margin:0 0 10px}'+
'label{display:block;font-weight:600;font-size:15px}input,select{display:block;width:100%;min-height:46px;margin-top:3px;padding:8px 10px;border:2px solid var(--line);border-radius:10px;background:var(--bg);font-weight:400;font-size:16px}'+
'.r{display:flex;flex-wrap:wrap;gap:10px;align-items:end;margin-bottom:12px}.r>label{flex:1 1 120px}.seg{display:flex;gap:6px;margin-bottom:12px;flex-wrap:wrap}.seg button{flex:1 1 auto;font-size:15px}[aria-pressed=true]{background:var(--c);border-color:var(--c);color:#fff}'+
'.out{background:var(--good);border-radius:12px;padding:12px 14px;margin:4px 0 12px}.out b.n{display:block;font:800 26px/1.2 Fraunces,Georgia,serif;overflow-wrap:anywhere}.out p{margin:4px 0 0}.s{font-size:14px;color:var(--soft)}'+
'dl{display:grid;grid-template-columns:auto 1fr;gap:0 14px;margin:0}dt,dd{margin:0;padding:7px 0;border-top:1px solid var(--line)}dt:first-of-type,dt:first-of-type+dd{border-top:0}dt{color:var(--soft)}dd{font-weight:600;overflow-wrap:anywhere}'+
'table{border-collapse:collapse;width:100%}a{color:var(--k)}sup,sub{font-size:.75em;line-height:0}'+
'@media(max-width:700px){header{cursor:auto}.p,.p.wide{left:0;right:0;bottom:0;width:100%;max-height:88vh;max-height:88dvh;border-radius:18px 18px 0 0;border-width:2px 0 0}.p.full{max-height:none;border-radius:0}.b{padding-bottom:calc(20px + env(safe-area-inset-bottom))}.tabs{padding-inline:8px;gap:4px}.tabs{flex-wrap:wrap}.tabs button{font-size:14px;min-width:min-content}[data-big]{display:none}}@media print{.p{display:none}}';
function build(){host=doc.createElement("div");host.id="yerra-pop";root=host.attachShadow({mode:"open"});
 root.innerHTML="<style>"+css+'</style><style id="own"></style><div class="p" role="dialog" hidden><header><h2></h2><button type="button" data-big></button><button type="button" data-x></button></header><div class="tabs" role="tablist" hidden></div><div class="b" id="yb" tabindex="-1"></div></div>';
 doc.body.append(host);panel=root.querySelector(".p");body=root.querySelector(".b");
 root.querySelector("[data-x]").onclick=close;root.querySelector("[data-big]").onclick=function(){panel.classList.toggle("full");names()};
 movable(panel,root.querySelector("header"),function(){return panel.classList.contains("full")});
 /* the subject pages listen for keys too, so keep typing inside the panel */
 panel.addEventListener("keydown",function(e){if(e.key==="Escape"){e.preventDefault();close()}e.stopPropagation()})}
/* Move a pop-up by its title bar (the same function is in yerra-tools.js, yerra-toolkit.js and yerra-language.js).
   Part of the bar always stays on screen. A pop-up that was fully on screen stays so when its contents grow.
   fixed() is true while it can't move, such as full screen; on phones it is always a sheet at the bottom. */
function movable(p,bar,fixed){var pos=null,g=null,s=p.style,stuck=function(){return innerWidth<=700||fixed&&fixed()};
 function place(){if(p.hidden)return;if(!pos||stuck()){s.left=s.top=s.right=s.bottom="";return}
  var w=p.offsetWidth,h=p.offsetHeight;if(!g){if(pos.fx)pos.x=Math.max(0,Math.min(innerWidth-w,pos.x));if(pos.fy)pos.y=Math.max(0,Math.min(innerHeight-h,pos.y))}
  pos.x=Math.max(140-w,Math.min(innerWidth-140,pos.x));pos.y=Math.max(0,Math.min(innerHeight-52,pos.y));s.left=pos.x+"px";s.top=pos.y+"px";s.right=s.bottom="auto"}
 bar.addEventListener("pointerdown",function(e){if(e.button||stuck()||e.target.closest("button,a,select,input"))return;var r=p.getBoundingClientRect();g={x:e.clientX-r.left,y:e.clientY-r.top};bar.setPointerCapture(e.pointerId);bar.style.cursor="grabbing"});
 /* without this, the browser can start dragging a link that the moving pop-up has just uncovered */
 bar.addEventListener("mousedown",function(e){if(!e.target.closest("button,a,select,input"))e.preventDefault()});
 bar.addEventListener("pointermove",function(e){if(g){pos={x:e.clientX-g.x,y:e.clientY-g.y};place()}});
 ["pointerup","pointercancel"].forEach(function(k){bar.addEventListener(k,function(){if(!g)return;g=null;bar.style.cursor="";if(pos){pos.fx=pos.x>=0&&pos.x+p.offsetWidth<=innerWidth;pos.fy=pos.y+p.offsetHeight<=innerHeight}})});
 addEventListener("resize",place);new ResizeObserver(place).observe(p)}
function names(){var p=POPS[now],n=T(p[0],p[1]),f=panel.classList.contains("full");panel.setAttribute("aria-label",n);root.querySelector("h2").textContent=n;root.querySelector("[data-x]").textContent=T("Close","Dún")+" ✕";root.querySelector("[data-big]").textContent=f?T("Smaller","Níos lú"):T("Full screen","Lánscáileán")}
/* tabs: [[id, name, draw(body)]]; tabs(list, first) shows the row and draws the first */
var api={T:T,E:E,base:BASE,folder:folder,tabs:function(l,first){var bar=root.querySelector(".tabs");bar.hidden=false;bar.innerHTML=l.map(function(t){return'<button type="button" role="tab" aria-controls="yb" id="t-'+t[0]+'">'+E(t[1])+"</button>"}).join("");var bs=[].slice.call(bar.children),go=function(i,f){bs.forEach(function(b,j){b.setAttribute("aria-selected",i===j);b.tabIndex=i===j?0:-1});body.innerHTML="";body.scrollTop=0;defs[now].tab=l[i][0];l[i][2](body);if(f)bs[i].focus()};
 bs.forEach(function(b,i){b.onclick=function(){go(i)};b.onkeydown=function(e){var d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(d){e.preventDefault();go((i+d+bs.length)%bs.length,true)}}});go(Math.max(0,l.findIndex(function(t){return t[0]===(defs[now].tab||first)})))}};
function show(id){now=id;var d=defs[id];names();root.querySelector("#own").textContent=d?d.css||"":"";panel.classList.toggle("wide",!!(d&&d.wide));root.querySelector(".tabs").hidden=true;body.innerHTML=d?"":"<p>"+T("Loading…","Á lódáil…")+"</p>";body.scrollTop=0;if(d)d.start(body,api)}
function open(id){if(!host)build();
 if(now&&btns[now])btns[now].setAttribute("aria-expanded","false");panel.hidden=false;show(id);btns[id]&&btns[id].setAttribute("aria-expanded","true");
 window.dispatchEvent(new CustomEvent("yerra-tool-open",{detail:"pop"}));root.querySelector("[data-x]").focus({preventScroll:true});count(POPS[id][0]);
 if(!defs[id]&&!wait[id]){wait[id]=1;var s=doc.createElement("script");s.src=BASE+id+".js";s.onerror=function(){wait[id]=0;s.remove();if(now===id)body.innerHTML="<p>"+T("This didn't load. Check your connection, then close it and open it again.","Níor lódáil sé seo. Seiceáil do nasc, ansin dún é agus oscail arís é.")+"</p>"};doc.head.append(s)}}
function close(){if(!panel||panel.hidden)return;var had=root.activeElement;panel.hidden=true;var b=btns[now];if(b){b.setAttribute("aria-expanded","false");if(had)b.focus({preventScroll:true})}}
/* the graph and the toolkit open in the same place; anything else is only in the way on a phone */
window.addEventListener("yerra-tool-open",function(e){if(e.detail==="graph"||e.detail==="toolkit"||e.detail!=="pop"&&phone())close()});
window.YerraPop={add:function(id,d){defs[id]=d;if(host&&!panel.hidden&&now===id)show(id)},open:open,close:close};
})();

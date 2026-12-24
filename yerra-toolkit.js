/* Yerra toolkits: the pop-out "Toolkit" button on the practical subjects.
   Workshop toolkit (Engineering, Construction, Wood Technology, DCG): scale and convert, cutting list, "What is it?".
   Kitchen toolkit (Home Economics): scale a recipe, convert weights, liquids and oven heat, several timers.
   To add it to a page: put <script src="../yerra-toolkit.js"></script> after yerra-count.js and add the folder to PAGES.
   It is in Irish on pages with <html lang="ga">. "What is it?" also loads toolkit/items.js, credits.js and draw.js.
   Its button sits in the shared #yerra-tools corner with the calculator and graph buttons. */
(function(){"use strict";
/* folder: [kind, subject letter used in toolkit/items.js, first scale to show] */
var PAGES={
"junior-cycle-engineering":["w","e",2],"leaving-cert-engineering-5th-year":["w","e",2],"leaving-cert-engineering-6th-year":["w","e",2],"innealtoireacht-5":["w","e",2],"innealtoireacht-6":["w","e",2],
"junior-cycle-wood-technology":["w","w",5],
"leaving-cert-construction-5th-year":["w","c",20],"leaving-cert-construction-6th-year":["w","c",20],"foirgniocht-5":["w","c",20],"foirgniocht-6":["w","c",20],
"leaving-cert-dcg":["w","d",5],"grafaic-dhearaidh":["w","d",5],
"junior-cycle-home-economics":["k"],"leaving-cert-home-economics":["k"],"eacnamaiocht-bhaile":["k"]};
var folder=location.pathname.split("/").filter(function(s){return s&&s!=="index.html"}).pop(),PG=PAGES[folder];if(!PG||window.YERRATOOLKIT)return;
var doc=document,BASE=(doc.currentScript&&doc.currentScript.src||"/yerra-toolkit.js").replace(/[^/]*$/,"")+"toolkit/",GA=/^ga/i.test(doc.documentElement.lang),KITCHEN=PG[0]==="k";
var T=function(en,ga){return GA?ga:en};
var E=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")};
var load=function(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},keep=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
/* reads "1,200", "1.5" and "1,5"; NaN if it isn't a number */
var num=function(s){s=String(s).trim().replace(/\s/g,"");if(/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(s))s=s.replace(/,/g,"");else s=s.replace(",",".");return s===""?NaN:Number(s)};
/* tidy number: 4 figures or so, no long tails */
var fmt=function(n,d){if(!isFinite(n))return"";var a=Math.abs(n);if(d===undefined)d=a>=1000?1:a>=100?2:a>=1?3:Math.min(9,2-Math.floor(Math.log10(a||1))+1);return n.toLocaleString("en-IE",{maximumFractionDigits:d})};
var euro=function(n){return"€"+n.toLocaleString("en-IE",{minimumFractionDigits:2,maximumFractionDigits:2})};
var opts=function(a,v){return a.map(function(o){return'<option value="'+E(o[0])+'"'+(String(o[0])===String(v)?" selected":"")+">"+E(o[1])+"</option>"}).join("")};

/* ---------- the panel ---------- */
var css=':host{all:initial;color-scheme:inherit}*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}'+
'.p{--bg:light-dark(#fff,#171f22);--ink:light-dark(#1c2529,#eef4f5);--soft:light-dark(#526067,#a9babf);--line:light-dark(#cfdadd,#3b4b50);--card:light-dark(#f2f7f8,#212c30);--c:#0b6170;--k:light-dark(#0b6170,#7fd6e4);--good:light-dark(#dff3f6,#143f47);'+
'position:fixed;z-index:950;left:16px;bottom:16px;width:min(480px,calc(100vw - 32px));max-height:min(760px,calc(100vh - 32px));max-height:min(760px,calc(100dvh - 32px));display:flex;flex-direction:column;background:var(--bg);color:var(--ink);border:2px solid var(--c);border-radius:18px;box-shadow:0 18px 50px #0007;font:16px/1.5 Lexend,system-ui,sans-serif;overflow:hidden;text-align:left}'+
'header{cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}'+
'header{display:flex;align-items:center;gap:10px;background:var(--c);color:#fff;padding:8px 8px 8px 16px;flex:none}header h2{flex:1;margin:0;font:800 20px/1.2 Fraunces,Georgia,serif}'+
'button,select,input,textarea{font:inherit;color:inherit}button{min-height:44px;padding:8px 14px;border-radius:11px;border:2px solid var(--line);background:var(--bg);font-weight:600;cursor:pointer;line-height:1.25}button:hover{border-color:var(--k)}:focus-visible{outline:3px solid #ffc83d;outline-offset:2px}'+
'header button{background:none;border-color:#fff8;color:#fff}header button:hover{border-color:#fff}.go{background:var(--c);border-color:var(--c);color:#fff}'+
'.tabs{display:flex;flex:none;gap:6px;padding:10px 14px 0;border-bottom:2px solid var(--line)}.tabs button{flex:1;border-radius:11px 11px 0 0;border-bottom:0;padding:8px 6px;font-size:15px}.tabs [aria-selected=true]{background:var(--c);border-color:var(--c);color:#fff}'+
'.b{overflow:auto;padding:16px;overscroll-behavior:contain;flex:1}h3{font:700 18px/1.3 Lexend,system-ui,sans-serif;margin:0 0 8px}h3+p{margin-top:0}section+section{margin-top:22px;padding-top:18px;border-top:2px solid var(--line)}p{margin:0 0 10px}'+
'label{display:block;font-weight:600;font-size:15px}input,select,textarea{display:block;width:100%;min-height:44px;margin-top:3px;padding:8px 10px;border:2px solid var(--line);border-radius:10px;background:var(--bg);font-weight:400;font-size:16px}textarea{min-height:150px;resize:vertical;line-height:1.5}'+
'.r{display:flex;flex-wrap:wrap;gap:10px;align-items:end;margin-bottom:10px}.r>label{flex:1 1 90px}.seg{display:flex;gap:6px;margin-bottom:12px;flex-wrap:wrap}.seg button{flex:1 1 auto;font-size:15px}.q button{flex:1 1 52px;padding:8px 2px}.seg [aria-pressed=true]{background:var(--c);border-color:var(--c);color:#fff}'+
'.out{background:var(--good);border-radius:12px;padding:12px 14px;margin:4px 0 0}.out b.n{display:block;font:800 28px/1.2 Fraunces,Georgia,serif;overflow-wrap:anywhere}.out p{margin:4px 0 0}.s{font-size:14px;color:var(--soft)}.err{font-weight:600;color:light-dark(#a3271c,#ffb0a6)}'+
'dl{display:grid;grid-template-columns:1fr auto;gap:0;margin:0}dt,dd{margin:0;padding:7px 0;border-top:1px solid var(--line)}dt:first-of-type,dt:first-of-type+dd{border-top:0}dd{font-weight:700;text-align:right}'+
'.part{border:2px solid var(--line);border-radius:12px;padding:10px;margin:0 0 10px}.g{display:grid;gap:8px;margin-bottom:8px}.g2{grid-template-columns:1fr 1fr}.g4{grid-template-columns:.7fr 1fr 1fr 1fr}.part .g:last-child{margin-bottom:0}.part label{font-size:14px}.pf{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px}.pf button{min-height:44px;padding:4px 12px;font-size:14px}.ck{display:flex;align-items:center;gap:8px;min-height:44px}.ck input{width:22px;min-height:22px;height:22px;margin:0;accent-color:var(--c)}'+
'table{border-collapse:collapse;width:100%;font-size:14px}th,td{border-bottom:1px solid var(--line);padding:6px 5px;text-align:right;overflow-wrap:anywhere}th:first-child,td:first-child{text-align:left}'+
'.items{display:grid;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:10px;margin:12px 0 0}.it{display:flex;flex-direction:column;padding:0;overflow:hidden;font-size:14px;text-align:center}.it span{padding:7px 6px;margin:auto 0;overflow-wrap:break-word;width:100%}.pic{display:block;width:100%;aspect-ratio:3/2;background:#fff;color:#16262b;object-fit:cover}.pic svg{display:block;width:100%;height:100%;padding:6%}.draw svg{padding:3%}.draw svg text{fill:#1c2529!important}.pic svg text{font-family:Lexend,system-ui,sans-serif;font-weight:600;fill:currentColor;stroke:none}img.fit{object-fit:contain}'+
'.big{border:2px solid var(--line);border-radius:14px;overflow:hidden;margin-bottom:12px}canvas.big{touch-action:pan-y;cursor:grab;height:auto}h3.t{font:800 26px/1.2 Fraunces,Georgia,serif}'+
'input[type=range]{padding:0;border:0;background:none;accent-color:var(--c)}'+
'.tm{display:grid;grid-template-columns:1fr auto;gap:4px 10px;align-items:center;border:2px solid var(--line);border-radius:12px;padding:10px 12px;margin-bottom:10px}.tm .n{font-weight:600;overflow-wrap:anywhere}.tm .c{font:800 30px/1.1 Fraunces,Georgia,serif;font-variant-numeric:tabular-nums}.tm .f{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px}.tm .f button{flex:1 1 auto;padding:6px 10px;font-size:15px}.tm.up{background:#ffc83d;color:#221a1f;border-color:#ffc83d}.tm.up button{background:#221a1f;border-color:#221a1f;color:#fff}'+
'.v{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}a{color:var(--k)}'+
'@media(max-width:700px){header{cursor:auto}.p{left:0;right:0;bottom:0;width:100%;max-height:86vh;max-height:86dvh;border-radius:18px 18px 0 0;border-width:2px 0 0}.b{padding-bottom:calc(20px + env(safe-area-inset-bottom))}}@media(max-width:360px){.g4{grid-template-columns:1fr 1fr}}@media print{.p{display:none}}';

var NAME=KITCHEN?T("Kitchen toolkit","Uirlisí cistine"):T("Workshop toolkit","Uirlisí ceardlainne");
var TABS=KITCHEN?[["recipe",T("Recipe","Oideas")],["convert",T("Convert","Tiontaigh")],["timers",T("Timers","Amadóirí")]]:[["scale",T("Scale","Scála")],["cut",T("Cutting list","Liosta gearrtha")],["what",T("What is it?","Cad é seo?")]];
var host,root,panel,body,tab=TABS[0][0],isOpen=false;
var $=function(q){return body.querySelector(q)},$$=function(q){return[].slice.call(body.querySelectorAll(q))};
var phone=function(){return matchMedia("(max-width:700px)").matches};

/* dock and button, shared with the calculator and graph */
var dock=doc.getElementById("yerra-tools");
if(!dock){dock=doc.createElement("div");dock.id="yerra-tools";dock.style.cssText="position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;align-items:flex-end;gap:10px;z-index:900";doc.body.append(dock)}
var st=doc.createElement("style");st.textContent="@media print{#yerra-tools{display:none!important}}#yerra-tools .ytk{order:0;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;min-width:48px;padding:8px 18px;margin:0;border:2px solid #fff;border-radius:999px;background:#0b6170;color:#fff;font:600 16px/1.2 Lexend,system-ui,sans-serif;box-shadow:0 4px 14px #0006;cursor:pointer}#yerra-tools .ytk:hover{background:#084b57}#yerra-tools .ytk:focus-visible{outline:3px solid #ffc83d;outline-offset:2px}#yerra-tools .ytk svg{flex:none}#yerra-tools .ytk .yt-t:empty{display:none}#yerra-tools .ytk .yt-t{font-variant-numeric:tabular-nums}#yerra-tools .ytk.up{background:#ffc83d;color:#221a1f;border-color:#221a1f}@media(max-width:700px){#yerra-tools .ytk .yt-w{display:none}#yerra-tools .ytk{padding:8px 12px}}";doc.head.append(st);
var btn=doc.createElement("button");btn.type="button";btn.className="ytk";btn.setAttribute("aria-label",NAME);btn.setAttribute("aria-expanded","false");
btn.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(KITCHEN?'<path d="M4 11h16v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 11h20M9 7c-1.5-1.5 1.5-2.5 0-4M15 7c-1.5-1.5 1.5-2.5 0-4"/>':'<path d="M3 16L16 3l5 5L8 21zM7 12l2 2M10 9l3 3M13 6l2 2"/>')+'</svg><span class="yt-w">'+NAME+'</span><span class="yt-t"></span>';
dock.append(btn);
btn.onclick=function(){isOpen?close():open()};

function build(){
 host=doc.createElement("div");host.id="yerra-toolkit";root=host.attachShadow({mode:"open"});
 root.innerHTML="<style>"+css+'</style><div class="p" role="dialog" aria-label="'+E(NAME)+'" hidden><header><h2>'+E(NAME)+'</h2><button type="button" data-x>'+T("Close","Dún")+' ✕</button></header><div class="tabs" role="tablist">'+TABS.map(function(t){return'<button type="button" role="tab" id="t-'+t[0]+'" aria-controls="yb" data-t="'+t[0]+'">'+E(t[1])+"</button>"}).join("")+'</div><div class="b" id="yb" role="tabpanel" tabindex="-1"></div></div>';
 doc.body.append(host);panel=root.querySelector(".p");body=root.querySelector(".b");
 root.querySelector("[data-x]").onclick=close;movable(panel,root.querySelector("header"));
 var bs=[].slice.call(root.querySelectorAll("[data-t]"));
 bs.forEach(function(b,i){b.onclick=function(){show(b.dataset.t)};b.onkeydown=function(e){var d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(d){var n=bs[(i+d+bs.length)%bs.length];show(n.dataset.t);n.focus();e.preventDefault()}}});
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
function show(t){tab=t;root.querySelectorAll("[data-t]").forEach(function(b){var on=b.dataset.t===t;b.setAttribute("aria-selected",on);b.tabIndex=on?0:-1});body.setAttribute("aria-labelledby","t-"+t);body.scrollTop=0;VIEWS[t]()}
function open(t){if(!host)build();if(!isOpen)try{window.goatcounter&&window.goatcounter.count&&window.goatcounter.count({path:"Toolkit: "+(KITCHEN?"kitchen":"workshop"),title:"Toolkit opened",event:true})}catch(e){}
 isOpen=true;panel.hidden=false;btn.setAttribute("aria-expanded","true");window.dispatchEvent(new CustomEvent("yerra-tool-open",{detail:"toolkit"}));show(t||tab);root.querySelector('[data-t="'+tab+'"]').focus()}
function close(){if(!isOpen)return;var had=root.activeElement;isOpen=false;panel.hidden=true;btn.setAttribute("aria-expanded","false");if(had)btn.focus()}
/* the graph also opens on the left; the calculator only gets in the way on a phone */
window.addEventListener("yerra-tool-open",function(e){if(e.detail==="graph"||e.detail==="pop"||e.detail!=="toolkit"&&phone())close()});
var press=function(q,f){$$(q).forEach(function(b){b.onclick=function(){$$(q).forEach(function(o){o.setAttribute("aria-pressed",o===b)});f(b)}})};

/* ---------- converter, used by both toolkits ---------- */
var UNITS={
length:[T("Length","Fad"),[["mm",1],["cm",10],["m",1000],[T("inches","orlaí"),25.4],[T("feet","troithe"),304.8]],"m"],
area:[T("Area","Achar"),[["mm²",1],["cm²",100],["m²",1e6]],"m²"],
volume:[T("Volume","Toirt"),[["mm³",1],["cm³",1e3],[T("litres","lítir"),1e6],["m³",1e9]],"m³"],
mass:[T("Mass","Mais"),[["g",1],["kg",1e3],[T("tonnes","tonnaí"),1e6]],"kg"],
weight:[T("Weights","Meáchain"),[["g",1],["kg",1e3],[T("oz (ounces)","oz (unsaí)"),28.3495],[T("lb (pounds)","lb (puint)"),453.592]],T("oz (ounces)","oz (unsaí)")],
liquid:[T("Liquids and spoons","Leachtanna agus spúnóga"),[["ml",1],[T("litres","lítir"),1e3],[T("teaspoons (5 ml)","taespúnóga (5 ml)"),5],[T("tablespoons (15 ml)","spúnóga boird (15 ml)"),15],[T("cups (250 ml)","cupáin (250 ml)"),250],[T("fluid ounces","unsaí leachta"),28.4131],[T("pints","piontaí"),568.261]],T("cups (250 ml)","cupáin (250 ml)")]};
var conv={};
function converter(el,kinds){var c=conv[kinds[0]]||(conv[kinds[0]]={k:kinds[0],v:"1",u:UNITS[kinds[0]][2]});
 el.innerHTML='<div class="seg">'+kinds.map(function(k){return'<button type="button" data-k="'+k+'" aria-pressed="'+(k===c.k)+'">'+E(UNITS[k][0])+"</button>"}).join("")+'</div><div class="r"><label>'+T("Amount","Méid")+'<input data-v inputmode="decimal" autocomplete="off" value="'+E(c.v)+'"></label><label>'+T("Unit","Aonad")+'<select data-u></select></label></div><div class="out" role="status"></div>';
 var v=el.querySelector("[data-v]"),u=el.querySelector("[data-u]"),out=el.querySelector(".out");
 var fill=function(){u.innerHTML=opts(UNITS[c.k][1].map(function(x){return[x[0],x[0]]}),c.u)};
 var go=function(){c.v=v.value;c.u=u.value;var n=num(c.v),U=UNITS[c.k][1],f=U.filter(function(x){return x[0]===c.u})[0][1];out.innerHTML=n>=0?"<dl>"+U.filter(function(x){return x[0]!==c.u}).map(function(x){return"<dt>"+E(x[0])+"</dt><dd>"+fmt(n*f/x[1])+"</dd>"}).join("")+"</dl>":'<span class="err">'+T("Type a number, such as 2.5.","Clóscríobh uimhir, mar shampla 2.5.")+"</span>"};
 el.querySelectorAll("[data-k]").forEach(function(b){b.onclick=function(){el.querySelectorAll("[data-k]").forEach(function(o){o.setAttribute("aria-pressed",o===b)});c.k=b.dataset.k;c.u=UNITS[c.k][2];fill();go()}});
 v.oninput=u.onchange=go;fill();go()}

var VIEWS={};
/* ---------- workshop: scale and convert ---------- */
var sc={dir:"draw",v:"",u:"mm",s:"1:"+PG[2],n:"25"};
VIEWS.scale=function(){
 var S=["10:1","5:1","2:1","1:1","1:2","1:5","1:10","1:20","1:50","1:100","1:200","1:500","1:1250","1:2500"].map(function(s){return[s,s.replace(":"," : ")]}).concat([["x",T("Another scale…","Scála eile…")]]);
 body.innerHTML="<section><h3>"+T("Scale","Scála")+'</h3><div class="seg"><button type="button" data-d="draw" aria-pressed="'+(sc.dir==="draw")+'">'+T("Real size to drawing","Fíorthoise go líníocht")+'</button><button type="button" data-d="real" aria-pressed="'+(sc.dir==="real")+'">'+T("Drawing to real size","Líníocht go fíorthoise")+'</button></div><div class="r"><label><span data-l></span><input data-v inputmode="decimal" autocomplete="off" placeholder="'+T("e.g. 2400","m.sh. 2400")+'" value="'+E(sc.v)+'"></label><label>'+T("Unit","Aonad")+"<select data-u>"+opts([["mm","mm"],["cm","cm"],["m","m"]],sc.u)+"</select></label><label>"+T("Scale","Scála")+"<select data-s>"+opts(S,sc.s)+'</select></label><label data-xl>1 : <input data-n inputmode="decimal" autocomplete="off" value="'+E(sc.n)+'"></label></div><div class="out" role="status"></div></section><section><h3>'+T("Convert units","Tiontaigh aonaid")+"</h3><div data-c></div></section>";
 var U={mm:1,cm:10,m:1000},go=function(){sc.v=$("[data-v]").value;sc.u=$("[data-u]").value;sc.s=$("[data-s]").value;sc.n=$("[data-n]").value;$("[data-xl]").hidden=sc.s!=="x";
  $("[data-l]").textContent=sc.dir==="draw"?T("Real size","Fíorthoise"):T("Size on drawing","Toise ar an líníocht");
  var o=$(".out"),n=num(sc.v),p=sc.s==="x"?[1,num(sc.n)]:sc.s.split(":").map(Number);
  if(!(p[1]>0)){o.innerHTML='<span class="err">'+T("Type the scale number, such as 25 for 1 : 25.","Clóscríobh uimhir an scála, mar shampla 25 do 1 : 25.")+"</span>";return}
  if(!(n>0)){o.innerHTML=T("Type a size to see the answer.","Clóscríobh toise chun an freagra a fheiceáil.");return}
  var mm=n*U[sc.u],draw=sc.dir==="draw",r=draw?mm*p[0]/p[1]:mm*p[1]/p[0],by=p[1]>=p[0]?p[1]/p[0]:p[0]/p[1],div=draw===(p[1]>=p[0]);
  var alt=[["cm",10],["m",1000]].filter(function(x){return r/x[1]>=1}).map(function(x){return fmt(r/x[1])+" "+x[0]});
  o.innerHTML=(draw?T("Draw it","Tarraing é ag"):T("Its real size is","Is é an fíorthoise"))+'<b class="n">'+fmt(r)+" mm</b>"+(alt.length?"<p>"+T("That's the same as ","Is ionann sin agus ")+alt.join(T(" or "," nó "))+".</p>":"")+'<p class="s">'+T("Working: ","Obair: ")+(sc.u!=="mm"?fmt(n)+" "+sc.u+" = "+fmt(mm)+" mm. ":"")+fmt(mm)+(div?" ÷ ":" × ")+fmt(by)+" = "+fmt(r)+" mm</p>"};
 press("[data-d]",function(b){sc.dir=b.dataset.d;go()});
 ["[data-v]","[data-n]"].forEach(function(q){$(q).oninput=go});["[data-u]","[data-s]"].forEach(function(q){$(q).onchange=go});go();
 converter($("[data-c]"),["length","area","volume","mass"])};

/* ---------- workshop: cutting list ---------- */
var CUT="yerra-tk-cut",blank=function(){return{n:"",m:"",q:"1",l:"",w:"",t:"",r:false}},cut=load(CUT,null);
if(!cut||!Array.isArray(cut.p)||!cut.p.length)cut={title:"",p:[blank()],waste:"10",price:{}};
cut.price=cut.price||{};
var PER=[["m",T("per metre","an méadar")],["m2",T("per m²","an m²")],["m3",T("per m³","an m³")],["pc",T("per piece","an píosa")]];
var EXAMPLE={e:{title:T("Tool rack","Raca uirlisí"),p:[[T("Back plate","Pláta cúil"),T("Mild steel","Cruach bhog"),"1","200","80","3"],[T("Hook","Crúca"),T("Steel bar","Barra cruach"),"4","90","8","",true],[T("Side","Taobh"),T("Mild steel","Cruach bhog"),"2","80","40","3"]]},
w:{title:T("Coffee table","Bord caife"),p:[[T("Leg","Cos"),T("Oak","Dair"),"4","450","45","45"],[T("Long rail","Ráille fada"),T("Oak","Dair"),"2","800","70","20"],[T("Short rail","Ráille gearr"),T("Oak","Dair"),"2","400","70","20"],[T("Top","Barr"),T("Plywood","Sraithadhmad"),"1","900","500","18"]]}};
var worked=function(){return cut.p.map(function(p,i){var q=num(p.q),l=num(p.l),w=num(p.w),t=num(p.t),any=(p.n+p.m+p.l+p.w+p.t).trim()!=="";
 return{i:i,any:any,ok:q>0&&l>0,n:p.n.trim()||T("Part ","Páirt ")+(i+1),m:p.m.trim()||T("No material named","Gan ábhar ainmnithe"),q:q,l:l,w:w,t:t,r:p.r,len:q*l/1e3,area:p.r?NaN:q*l*w/1e6,vol:p.r?q*l*Math.PI*w*w/4/1e9:q*l*w*t/1e9}}).filter(function(p){return p.any})};
var totals=function(ps){var M={},order=[];ps.filter(function(p){return p.ok}).forEach(function(p){var k=p.m.toLowerCase(),o=M[k];if(!o){o=M[k]={k:k,m:p.m,q:0,len:0,area:0,vol:0};order.push(o)}o.q+=p.q;o.len+=p.len;o.area+=p.area;o.vol+=p.vol});
 var w=num(cut.waste);w=w>=0?1+w/100:1;order.forEach(function(o){var c=cut.price[o.k]||{},pr=num(c.v),b=c.b||"m",a={m:o.len*w,m2:o.area*w,m3:o.vol*w,pc:o.q}[b];o.b=b;o.v=c.v||"";o.buy={len:o.len*w,area:o.area*w,vol:o.vol*w};o.cost=pr>=0?pr*a:null;o.miss=pr>=0&&!isFinite(a)});return order};
var size=function(n){return n>0?fmt(n):"–"};
var cutTable=function(ps,s){s=s||"";var c=function(t,x,a){return"<"+t+(s?' style="border:1px solid #888;padding:5px 8px;text-align:'+(a||"right")+'"':"")+">"+x+"</"+t+">"};
 return"<table"+(s?' style="border-collapse:collapse;width:100%"':"")+"><thead><tr>"+[T("Part","Páirt"),T("Material","Ábhar"),T("No.","Líon"),T("Length","Fad"),T("Width","Leithead"),T("Thickness","Tiús")].map(function(h,i){return c("th",h,i<2?"left":"right")}).join("")+"</tr></thead><tbody>"+ps.map(function(p){return"<tr>"+c("td",E(p.n),"left")+c("td",E(p.m),"left")+c("td",fmt(p.q))+c("td",size(p.l))+c("td",(p.r&&p.w>0?"Ø ":"")+size(p.w))+c("td",p.r?"–":size(p.t))+"</tr>"}).join("")+"</tbody></table>"};
var amounts=function(o){return[fmt(o.buy.len,2)+" m",o.buy.area>0?fmt(o.buy.area,3)+" m²":"",o.buy.vol>0?fmt(o.buy.vol,4)+" m³":""].filter(Boolean).join(", ")};
var sheet=function(){var ps=worked().filter(function(p){return p.ok}),t=totals(ps),sum=t.reduce(function(a,o){return a+(isFinite(o.cost)&&o.cost||0)},0),W=num(cut.waste);
 return"<h2>"+E(cut.title.trim()||T("Cutting list","Liosta gearrtha"))+"</h2><p>"+T("Sizes are in mm. Ø is the diameter of a round part.","Tá na toisí ina mm. Is é Ø trastomhas páirte cruinne.")+"</p>"+cutTable(ps,1)+"<h3>"+T("Material to get","Ábhar le fáil")+"</h3><ul>"+t.map(function(o){return"<li><b>"+E(o.m)+":</b> "+amounts(o)+(isFinite(o.cost)&&o.cost!==null?" ("+T("about ","thart ar ")+euro(o.cost)+")":"")+"</li>"}).join("")+"</ul><p>"+(W>0?T("Includes "+fmt(W)+"% extra for waste. ",fmt(W)+"% breise san áireamh don dramhaíl. "):"")+(sum>0?"<b>"+T("Rough cost: ","Costas garbh: ")+euro(sum)+"</b>":"")+"</p>"};
VIEWS.cut=function(focus){
 body.innerHTML='<label>'+T("Project name","Ainm an tionscadail")+'<input data-title autocomplete="off" value="'+E(cut.title)+'"></label><p class="s" style="margin:8px 0 12px">'+T("Type all sizes in mm. The list is saved on this device.","Clóscríobh na toisí go léir ina mm. Sábháiltear an liosta ar an ngléas seo.")+"</p><div data-ps>"+cut.p.map(function(p,i){var f=function(k,l,x){return"<label>"+l+'<input data-i="'+i+'" data-f="'+k+'" autocomplete="off" '+(x||'inputmode="decimal"')+' value="'+E(p[k])+'"></label>'};
  return'<div class="part" role="group" aria-label="'+T("Part ","Páirt ")+(i+1)+'"><div class="g g2">'+f("n",T("Part","Páirt"),"data-txt")+f("m",T("Material","Ábhar"),'data-txt list="ym"')+'</div><div class="g g4">'+f("q",T("How many","Cé mhéad"))+f("l",T("Length","Fad"))+f("w",p.r?T("Diameter","Trastomhas"):T("Width","Leithead"))+(p.r?"":f("t",T("Thickness","Tiús")))+'</div><div class="pf"><label class="ck"><input type="checkbox" data-r="'+i+'"'+(p.r?" checked":"")+">"+T("Round bar","Barra cruinn")+'</label><button type="button" data-del="'+i+'" aria-label="'+T("Remove part ","Bain páirt ")+(i+1)+'">'+T("Remove","Bain")+"</button></div></div>"}).join("")+'</div><datalist id="ym">'+Object.keys(cut.p.reduce(function(o,p){if(p.m.trim())o[p.m.trim()]=1;return o},{})).map(function(m){return'<option value="'+E(m)+'">'}).join("")+'</datalist><div class="r"><button type="button" class="go" data-add>+ '+T("Add a part","Cuir páirt leis")+'</button><button type="button" data-ex>'+T("Show me an example","Taispeáin sampla dom")+'</button></div><section><h3>'+T("Total material and rough cost","Ábhar iomlán agus costas garbh")+'</h3><div class="r"><label>'+T("Extra for waste (%)","Breis don dramhaíl (%)")+'<input data-waste inputmode="decimal" autocomplete="off" value="'+E(cut.waste)+'"></label></div><div data-pr></div><div class="out" role="status"></div><div class="r" style="margin-top:12px"><button type="button" class="go" data-print>'+T("Print","Priontáil")+'</button><button type="button" data-copy>'+T("Copy for Word or Docs","Cóipeáil do Word nó Docs")+'</button><button type="button" data-clear>'+T("Clear the list","Glan an liosta")+'</button></div><p class="s" role="status" data-msg></p></section>';
 var save=function(){keep(CUT,cut)},sig="";
 var calc=function(){var ps=worked(),bad=ps.filter(function(p){return!p.ok}),t=totals(ps),o=$(".out"),k=t.map(function(x){return x.m}).join("|");
  if(k!==sig){sig=k;$("[data-pr]").innerHTML=t.map(function(x){return'<div class="r"><label>'+T("Price of ","Praghas: ")+E(x.m)+' (€)<input data-p="'+E(x.k)+'" inputmode="decimal" autocomplete="off" value="'+E(x.v)+'"></label><label>'+T("Sold","Díolta")+'<select data-b="'+E(x.k)+'">'+opts(PER,x.b)+"</select></label></div>"}).join("");
   var set=function(k,f,v){(cut.price[k]=cut.price[k]||{b:"m",v:""})[f]=v;save();calc()};
   $$("[data-p]").forEach(function(i){i.oninput=function(){set(i.dataset.p,"v",i.value)}});$$("[data-b]").forEach(function(i){i.onchange=function(){set(i.dataset.b,"b",i.value)}})}
  var sum=0,priced=0;t.forEach(function(x){if(isFinite(x.cost)&&x.cost!==null){sum+=x.cost;priced++}});
  o.innerHTML=(bad.length?'<p class="err">'+T("Add how many and a length for: ","Cuir líon agus fad le: ")+E(bad.map(function(p){return p.n}).join(", "))+".</p>":"")+(t.length?"<dl>"+t.map(function(x){return"<dt>"+E(x.m)+'<br><span class="s">'+amounts(x)+(x.miss?'</span><br><span class="err">'+T("Add the missing sizes to work out this price.","Cuir na toisí atá ar iarraidh leis chun an praghas seo a oibriú amach."):"")+"</span></dt><dd>"+(isFinite(x.cost)&&x.cost!==null?euro(x.cost):"")+"</dd>"}).join("")+"</dl>"+(priced?'<b class="n">'+euro(sum)+"</b>"+(priced<t.length?'<p class="s">'+T("Some materials have no price yet.","Níl praghas ar chuid de na hábhair fós.")+"</p>":""):'<p class="s">'+T("Add a price above to get a rough cost.","Cuir praghas isteach thuas chun costas garbh a fháil.")+"</p>"):bad.length?"":T("Fill in a part to see the totals.","Líon isteach páirt chun na hiomláin a fheiceáil."));
  $("[data-print]").disabled=$("[data-copy]").disabled=!t.length};
 $("[data-title]").oninput=function(){cut.title=this.value;save()};$("[data-waste]").oninput=function(){cut.waste=this.value;save();calc()};
 $$("[data-f]").forEach(function(i){i.oninput=function(){cut.p[+i.dataset.i][i.dataset.f]=i.value;save();calc()}});
 $$("[data-r]").forEach(function(i){i.onchange=function(){cut.p[+i.dataset.r].r=i.checked;save();VIEWS.cut('[data-r="'+i.dataset.r+'"]')}});
 $$("[data-del]").forEach(function(b){b.onclick=function(){cut.p.splice(+b.dataset.del,1);if(!cut.p.length)cut.p=[blank()];save();VIEWS.cut("[data-add]")}});
 $("[data-add]").onclick=function(){var l=cut.p[cut.p.length-1],n=blank();if(l){n.m=l.m}cut.p.push(n);save();VIEWS.cut('[data-i="'+(cut.p.length-1)+'"][data-f="n"]')};
 var empty=!worked().length;$("[data-ex]").hidden=!empty;$("[data-clear]").hidden=empty&&!cut.title;
 $("[data-ex]").onclick=function(){var x=EXAMPLE[PG[1]==="e"?"e":"w"];cut.title=x.title;cut.p=x.p.map(function(a){return{n:a[0],m:a[1],q:a[2],l:a[3],w:a[4],t:a[5],r:!!a[6]}});save();VIEWS.cut("[data-title]")};
 var sure=false;$("[data-clear]").onclick=function(){if(!sure){sure=true;this.textContent=T("Tap again to clear it all","Tapáil arís chun é go léir a ghlanadh");return}cut={title:"",p:[blank()],waste:"10",price:{}};save();VIEWS.cut("[data-title]")};
 $("[data-print]").onclick=function(){var w=window.open("","_blank");if(!w){$("[data-msg]").textContent=T("Your browser blocked the print page. Allow pop-ups for yerra.ie, or copy the list instead.","Chuir do bhrabhsálaí bac ar an leathanach priontála. Ceadaigh fuinneoga aníos do yerra.ie, nó cóipeáil an liosta.");return}
  w.document.write('<!DOCTYPE html><html lang="'+(GA?"ga":"en-IE")+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>'+E(cut.title.trim()||T("Cutting list","Liosta gearrtha"))+"</title><style>body{font:12pt/1.45 Arial,sans-serif;max-width:180mm;margin:12mm auto;padding:0 4mm;color:#000;background:#fff}table{font-size:11pt}tr{break-inside:avoid}</style></head><body>"+sheet()+"</body></html>");w.document.close();w.focus();setTimeout(function(){w.print()},250)};
 $("[data-copy]").onclick=function(){var m=$("[data-msg]"),done=function(){m.textContent=T("Copied. Paste it into your project folder document.","Cóipeáilte. Greamaigh i ndoiciméad do thionscadail é.")},bad=function(){m.textContent=T("Couldn't copy on this browser. Use Print instead.","Níorbh fhéidir cóipeáil sa bhrabhsálaí seo. Úsáid Priontáil.")},h=sheet(),d=doc.createElement("div");d.innerHTML=h;
  var ps=worked().filter(function(p){return p.ok}),txt=[[T("Part","Páirt"),T("Material","Ábhar"),T("No.","Líon"),T("Length","Fad"),T("Width","Leithead"),T("Thickness","Tiús")].join("\t")].concat(ps.map(function(p){return[p.n,p.m,p.q,size(p.l),(p.r?"Ø ":"")+size(p.w),p.r?"–":size(p.t)].join("\t")})).join("\n");
  try{navigator.clipboard.write([new ClipboardItem({"text/html":new Blob([h],{type:"text/html"}),"text/plain":new Blob([txt],{type:"text/plain"})})]).then(done,bad)}catch(e){bad()}};
 calc();if(focus){var f=$(focus);f&&f.focus()}};

/* ---------- workshop: what is it? ---------- */
var CATS=[["tool",T("Tools","Uirlisí")],["joint",T("Joints","Ailt")],["material",T("Materials","Ábhair")],["symbol",T("Drawing symbols","Siombailí líníochta")]];
var wh={c:PG[1]==="d"?"symbol":"tool",q:"",all:false},ready=null;
var script=function(f){return new Promise(function(ok,no){var s=doc.createElement("script");s.src=BASE+f;s.onload=ok;s.onerror=no;doc.head.append(s)})};
var fold=function(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")};
var name=function(it){return GA?it[3]:it[2]},pic=function(c,it,big){var D=window.YERRADRAW;return D.pictures[it[0]]?'<span class="pic draw'+(big?" big":"")+'">'+D.picture(it[0])+"</span>":c==="tool"||c==="material"?'<img class="pic'+(big?" big fit":"")+'" loading="lazy" alt="" src="'+BASE+"photos/"+it[0]+'.webp">':c==="symbol"?'<span class="pic'+(big?" big":"")+'">'+D.symbol(it[0])+"</span>":'<canvas class="pic'+(big?" big":"")+'" data-j="'+it[0]+'" width="'+(big?900:300)+'" height="'+(big?600:200)+'"'+(big?' role="img" aria-label="'+E(name(it))+'"':"")+"></canvas>"};
VIEWS.what=function(){
 if(!ready)ready=Promise.all([script("items.js"),script("credits.js"),script("draw.js")]);
 body.innerHTML="<p>"+T("Loading…","Á lódáil…")+"</p>";
 ready.then(function(){if(tab==="what")list()},function(){ready=null;if(tab==="what")body.innerHTML='<p class="err">'+T("This didn't load. Check your connection and try again.","Níor lódáil sé seo. Seiceáil do nasc agus bain triail eile as.")+"</p>"})};
function list(back){var D=window.YERRAITEMS;
 body.innerHTML='<label>'+T("Search","Cuardaigh")+'<input type="search" data-q autocomplete="off" value="'+E(wh.q)+'" placeholder="'+T("e.g. chisel, dovetail, centre line","m.sh. siséal, déadalt, lárlíne")+'"></label><div class="seg" style="margin:12px 0 0">'+CATS.map(function(c){return'<button type="button" data-c="'+c[0]+'">'+c[1]+"</button>"}).join("")+'</div><p class="s" role="status" data-n style="margin:10px 0 0"></p><div class="items"></div><p style="margin:14px 0 0"><button type="button" data-all></button></p>';
 var fill=function(){var q=fold(wh.q.trim()),out=[];CATS.forEach(function(c){D[c[0]].forEach(function(it){if(q?fold(it[2]+" "+it[3]+" "+(GA?it[5]:it[4])).indexOf(q)>=0:c[0]===wh.c&&(wh.all||it[1].indexOf(PG[1])>=0))out.push([c[0],it,q&&fold(it[2]+" "+it[3]).indexOf(q)<0?1:0])})});out.sort(function(a,b){return a[2]-b[2]});
  $$("[data-c]").forEach(function(b){b.setAttribute("aria-pressed",!q&&b.dataset.c===wh.c)});
  $("[data-n]").textContent=out.length?T("Tap a picture to see what it's for.","Tapáil pictiúr chun a fheiceáil cad chuige é."):q?T("Nothing matches that. Try a shorter word.","Níl aon rud ag teacht leis sin. Bain triail as focal níos giorra."):T("Nothing here for this subject.","Níl aon rud anseo don ábhar seo.");
  $(".items").innerHTML=out.map(function(o){return'<button type="button" class="it" data-o="'+o[0]+":"+o[1][0]+'">'+pic(o[0],o[1])+"<span>"+E(name(o[1]))+"</span></button>"}).join("");
  $("[data-all]").hidden=!!q||D[wh.c].every(function(it){return it[1].indexOf(PG[1])>=0});$("[data-all]").textContent=wh.all?T("Show this subject only","Taispeáin an t-ábhar seo amháin"):T("Show every subject's","Taispeáin gach ábhar");
  $$("[data-j]").forEach(function(c){window.YERRADRAW.joint(c,c.dataset.j,.8,.75)});
  $$("[data-o]").forEach(function(b){b.onclick=function(){var k=b.dataset.o.split(":");one(k[0],D[k[0]].filter(function(i){return i[0]===k[1]})[0],body.scrollTop)}})};
 $("[data-q]").oninput=function(){wh.q=this.value;fill()};
 $$("[data-c]").forEach(function(b){b.onclick=function(){wh.c=b.dataset.c;wh.q=$("[data-q]").value="";fill()}});
 $("[data-all]").onclick=function(){wh.all=!wh.all;fill();body.scrollTop=0};
 fill();if(back){body.scrollTop=back[1];var f=$('[data-o="'+back[0]+'"]');f&&f.focus({preventScroll:true})}else body.scrollTop=0}
function one(c,it,top){var cr=(window.YERRACREDITS||{})[it[0]],photo=c==="tool"||c==="material";
 body.innerHTML='<p><button type="button" data-back>← '+T("Back","Siar")+"</button></p>"+pic(c,it,true)+(c==="joint"?'<label>'+T("Pull apart or fit together","Tarraing as a chéile nó cuir le chéile")+'<input type="range" min="0" max="100" value="100" data-a></label><div class="seg"><button type="button" data-turn="-1">↺ '+T("Turn","Cas")+'</button><button type="button" data-turn="1">'+T("Turn","Cas")+' ↻</button></div>':"")+'<h3 class="t">'+E(name(it))+"</h3>"+(it[2]!==it[3]?'<p class="s" lang="'+(GA?"en":"ga")+'">'+(GA?"Béarla: ":"Gaeilge: ")+E(GA?it[2]:it[3])+"</p>":"")+'<p style="font-size:18px">'+E(GA?it[5]:it[4])+"</p>"+(c==="symbol"?'<p class="s">'+T("Styles vary a little between books, so use the one your teacher asks for.","Bíonn difríochtaí beaga idir leabhair, mar sin úsáid an ceann a iarrann do mhúinteoir.")+"</p>":"")+(photo&&cr?'<p class="s">'+T("Photo: ","Grianghraf: ")+E(cr[0])+", "+(cr[2]?'<a href="'+E(cr[2])+'" target="_blank" rel="noopener">'+E(cr[1])+"</a>":E(cr[1]))+', <a href="'+E(cr[3])+'" target="_blank" rel="noopener">Wikimedia Commons</a></p>':"");
 body.scrollTop=0;$("[data-back]").onclick=function(){list([c+":"+it[0],top])};$("[data-back]").focus({preventScroll:true});
 if(c==="joint"){var cv=$("canvas"),a=$("[data-a]"),turn=.75,raf=0,draw=function(){cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){window.YERRADRAW.joint(cv,it[0],a.value/100,turn)})},x=null;
  a.oninput=draw;$$("[data-turn]").forEach(function(b){b.onclick=function(){turn+=b.dataset.turn*Math.PI/8;draw()}});
  cv.onpointerdown=function(e){x=e.clientX;cv.setPointerCapture(e.pointerId)};cv.onpointermove=function(e){if(x===null)return;turn-=(e.clientX-x)/120;x=e.clientX;draw()};cv.onpointerup=cv.onpointercancel=function(){x=null};draw()}}

/* ---------- kitchen: recipe ---------- */
var REC="yerra-tk-recipe",rec=load(REC,{a:"4",b:"6",t:""});
var FR={"½":.5,"¼":.25,"¾":.75,"⅓":1/3,"⅔":2/3,"⅛":.125,"⅜":.375,"⅝":.625,"⅞":.875},FC=Object.keys(FR).join("");
var ONE="(?:\\d+\\s+\\d+\\/\\d+|\\d+\\/\\d+|\\d*\\s?["+FC+"]|\\d+(?:[.,]\\d+)?)",LINE=new RegExp("^(\\s*(?:[-•*]\\s*)?)("+ONE+")(?:(\\s*(?:-|–|to|go)\\s*)("+ONE+"))?(?=$|[^\\d/])\\s*(.*)$","i");
var qty=function(s){var m;if(m=s.match(/^(\d+)\s+(\d+)\/(\d+)$/))return+m[1]+m[2]/m[3];if(m=s.match(/^(\d+)\/(\d+)$/))return m[1]/m[2];if(m=s.match(new RegExp("^(\\d*)\\s?(["+FC+"])$")))return+(m[1]||0)+FR[m[2]];return num(s)};
/* grams and ml are rounded as a cook would; spoons, eggs and the rest go to the nearest handy fraction */
var cook=function(n,metric){if(metric==="big")return fmt(n,2);if(metric)return fmt(n>=100?Math.round(n/5)*5:n>=10?Math.round(n):Math.round(n*2)/2||n,1);
 if(n>=10)return fmt(n,0);if(n<.1)return T("less than ⅛","níos lú ná ⅛");var best=[1e9],w=Math.floor(n);[["",0],["⅛",.125],["¼",.25],["⅓",1/3],["½",.5],["⅔",2/3],["¾",.75],["",1]].forEach(function(f){if(w+f[1]===0||w>=1&&f[1]===.125)return;var d=Math.abs(n-w-f[1]);if(d<best[0]-1e-9)best=[d,f[1]===1?w+1:w||"",f[1]===1?"":f[0]]});return(best[0]/n>.04?T("about ","thart ar "):"")+best[1]+best[2]};
var scaleLine=function(l,k){var m=l.match(LINE);if(!m||!l.trim())return null;var u=m[5].match(/^(kg|kgs|l|litres?|liters?|lítear|lítir|g|gs|grams?|gram|ml|mls)(?![\p{L}])/iu),t=u?(/^(kg|kgs|l|lit|lít)/i.test(u[1])?"big":"small"):"",a=qty(m[2])*k,b=m[4]?qty(m[4])*k:null;
 if(!isFinite(a))return null;
 /* 0.4 kg reads better as 400 g */
 var rest=m[5];if(t==="big"&&a<1){a*=1000;if(b)b*=1000;t="small";rest=rest.replace(u[1],/^k/i.test(u[1])?"g":"ml")}else if(t==="small"&&a>=1000){a/=1000;if(b)b/=1000;t="big";rest=rest.replace(u[1],/^g/i.test(u[1])?"kg":"l")}
 return"<b>"+cook(a,t)+(b?" – "+cook(b,t):"")+"</b> "+E(rest)};
VIEWS.recipe=function(){
 body.innerHTML="<h3>"+T("Scale a recipe up or down","Méadaigh nó laghdaigh oideas")+'</h3><div class="r"><label>'+T("The recipe serves","Freastalaíonn an t-oideas ar")+'<input data-a inputmode="decimal" autocomplete="off" value="'+E(rec.a)+'"></label><label>'+T("I want to serve","Teastaíonn uaim freastal ar")+'<input data-b inputmode="decimal" autocomplete="off" value="'+E(rec.b)+'"></label></div><label>'+T("Ingredients, one on each line","Comhábhair, ceann amháin ar gach líne")+'<textarea data-t placeholder="'+T("200 g flour&#10;2 eggs&#10;1½ teaspoons baking powder&#10;300 ml milk","200 g plúir&#10;2 ubh&#10;1½ taespúnóg púdar bácála&#10;300 ml bainne")+'">'+E(rec.t)+'</textarea></label><p style="margin:10px 0"><button type="button" data-ex>'+T("Try a pancake recipe","Bain triail as oideas pancóg")+'</button></p><div class="out" role="status"></div>';
 var go=function(){rec={a:$("[data-a]").value,b:$("[data-b]").value,t:$("[data-t]").value};keep(REC,rec);$("[data-ex]").hidden=!!rec.t.trim();var a=num(rec.a),b=num(rec.b),k=b/a,o=$(".out");
  if(!(a>0&&b>0)){o.innerHTML='<span class="err">'+T("Type how many people, using numbers above 0.","Clóscríobh líon na ndaoine, le huimhreacha os cionn 0.")+"</span>";return}
  var by="<p><b>"+T("Multiply everything by ","Méadaigh gach rud faoi ")+fmt(k,2)+"</b> <span class=\"s\">("+fmt(b)+" ÷ "+fmt(a)+")</span></p>";
  if(!rec.t.trim()){o.innerHTML=by+"<p>"+T("Type or paste the ingredients to see the new amounts.","Clóscríobh nó greamaigh na comhábhair chun na méideanna nua a fheiceáil.")+"</p>";return}
  o.innerHTML=by+'<ul style="margin:8px 0;padding-left:20px">'+rec.t.split("\n").filter(function(l){return l.trim()}).map(function(l){return"<li>"+(scaleLine(l,k)||E(l.trim())+' <span class="s">('+T("no amount given","gan méid tugtha")+")</span>")+"</li>"}).join("")+'</ul><p class="s">'+T("Cooking time doesn't scale the same way. A bigger or deeper dish needs longer, so check that it's cooked through.","Ní athraíonn an t-am cócaireachta ar an mbealach céanna. Teastaíonn níos mó ama ó mhias níos mó nó níos doimhne, mar sin seiceáil go bhfuil sé cócaráilte tríd síos.")+"</p>"};
 ["[data-a]","[data-b]","[data-t]"].forEach(function(q){$(q).oninput=go});
 $("[data-ex]").onclick=function(){$("[data-t]").value=T("100 g plain flour\n2 eggs\n300 ml milk\n1 tablespoon oil\n1/4 teaspoon salt","100 g plúir\n2 ubh\n300 ml bainne\n1 spúnóg bhoird ola\n1/4 taespúnóg salainn");go();$("[data-t]").focus()};go()};

/* ---------- kitchen: convert ---------- */
/* gas mark, °C, fan °C, °F: the usual cookbook table */
var OVEN=[["¼",110,90,225],["½",120,100,250],["1",140,120,275],["2",150,130,300],["3",160,140,325],["4",180,160,350],["5",190,170,375],["6",200,180,400],["7",220,200,425],["8",230,210,450],["9",240,220,475]],ov={v:"180",u:"1"};
VIEWS.convert=function(){
 body.innerHTML="<section><h3>"+T("Oven heat","Teas an oighinn")+'</h3><div class="r"><label>'+T("The recipe says","Deir an t-oideas")+'<input data-v inputmode="decimal" autocomplete="off" value="'+E(ov.v)+'"></label><label>'+T("In","In")+"<select data-u>"+opts([["1","°C"],["2",T("°C fan oven","°C oigheann fean")],["3","°F"],["0",T("Gas mark","Marc gáis")]],ov.u)+'</select></label></div><div class="out" role="status"></div></section><section><h3>'+T("Weights and liquids","Meáchain agus leachtanna")+"</h3><div data-c></div></section>";
 var go=function(){ov={v:$("[data-v]").value,u:$("[data-u]").value};var u=+ov.u,s=ov.v.trim(),n=s==="1/4"||s==="¼"?.25:s==="1/2"||s==="½"?.5:num(s),o=$(".out");
  var val=function(r){return u?r[u]:FR[r[0]]||+r[0]},b=OVEN.reduce(function(a,r){return Math.abs(val(r)-n)<Math.abs(val(a)-n)?r:a},OVEN[0]),gap=Math.abs(val(b)-n),lim=[.01,10,10,18][u];
  if(!(n>0)||gap>lim){o.innerHTML='<span class="err">'+(u?T("Type a heat between ","Clóscríobh teas idir ")+OVEN[0][u]+T(" and "," agus ")+OVEN[10][u]+".":T("Type a gas mark: ¼, ½ or 1 to 9.","Clóscríobh marc gáis: ¼, ½ nó 1 go 9."))+"</span>";return}
  /* an in-between heat keeps its own °C and °F and takes the nearest gas mark */
  var C=gap?u===3?(n-32)/1.8:u===2?n+20:n:b[1],five=function(x){return Math.round(x/5)*5};
  var row=[[T("Oven","Oigheann"),(gap&&u!==1?five(C):C)+" °C"],[T("Fan oven","Oigheann fean"),(gap?u===2?n:five(C-20):b[2])+" °C"],[T("Fahrenheit","Fahrenheit"),(gap?u===3?n:five(C*1.8+32):b[3])+" °F"],[T("Gas mark","Marc gáis"),(gap?T("about ","thart ar "):"")+b[0]]];
  o.innerHTML="<dl>"+row.map(function(r){return"<dt>"+r[0]+"</dt><dd>"+r[1]+"</dd>"}).join("")+'</dl><p class="s">'+T("Ovens vary, so check your food a little early.","Bíonn difríocht idir oighinn, mar sin seiceáil do bhia beagán luath.")+"</p>"};
 $("[data-v]").oninput=$("[data-u]").onchange=go;go();converter($("[data-c]"),["weight","liquid"])};

/* ---------- kitchen: timers ---------- */
/* a timer: id, name, len (ms), end (clock time) while running, left (ms) while paused, off once its alarm is stopped */
var TM="yerra-tk-timers",tms=[],ac=null,tick=0,lastBeep=0,RING=60000;
if(KITCHEN){tms=load(TM,[]);if(!Array.isArray(tms))tms=[];
 /* forget alarms that went off more than ten minutes ago, while the page was shut */
 tms=tms.filter(function(t){return t&&(t.left!=null||t.end>Date.now()-6e5)})}
var left=function(t){return t.left!=null?t.left:t.end-Date.now()},ringing=function(t){return t.left==null&&left(t)<=0};
var clock=function(ms){var s=Math.max(0,Math.ceil(ms/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60),p=function(n){return(n<10?"0":"")+n};return(h?h+":"+p(m):m)+":"+p(s%60)};
var sound=function(){try{var K=window.AudioContext||window.webkitAudioContext;ac=ac||new K;if(ac.state==="suspended")ac.resume()}catch(e){}};
var beep=function(){if(!ac||ac.state!=="running")return;[0,.22,.44].forEach(function(d){var o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+d;o.frequency.value=880;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.35,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.17);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.2)})};
var saveT=function(){keep(TM,tms)};
function run(){clearInterval(tick);tick=0;if(tms.some(function(t){return t.left==null}))tick=setInterval(beat,250);beat()}
function beat(){var up=tms.filter(ringing),go=tms.filter(function(t){return t.left==null&&!ringing(t)}).sort(function(a,b){return a.end-b.end}),b=btn.querySelector(".yt-t");
 b.textContent=up.length?T("Time's up!","Am istigh!"):go.length?clock(left(go[0])):"";btn.classList.toggle("up",!!up.length);btn.setAttribute("aria-label",NAME+(up.length?". "+T("Time's up: ","Am istigh: ")+up.map(function(t){return t.n}).join(", "):""));
 if(up.some(function(t){return left(t)>-RING})&&Date.now()-lastBeep>1900){lastBeep=Date.now();beep()}
 if(isOpen&&tab==="timers"){var again=false;tms.forEach(function(t){var e=$('[data-id="'+t.id+'"]');if(!e||e.classList.contains("up")!==ringing(t)){again=true;return}e.querySelector(".c").textContent=clock(left(t))});if(again)drawT()}
 if(tick&&!go.length&&!up.length)run()}
var addT=function(n,min){if(!(min>0&&min<=1440))return false;sound();var len=Math.round(min*60000);tms.push({id:Date.now().toString(36)+tms.length,n:n||T("Timer ","Amadóir ")+(tms.length+1),len:len,end:Date.now()+len,left:null});saveT();run();return true};
function drawT(){var el=$("[data-ts]"),act=root.activeElement,fk=act&&act.dataset&&act.dataset.do?act.closest(".tm").dataset.id:null;if(!el)return;
 el.innerHTML=tms.length?tms.map(function(t){var up=ringing(t);return'<div class="tm'+(up?" up":"")+'" data-id="'+E(t.id)+'"><span class="n">'+E(t.n)+(up?": "+T("time's up!","tá an t-am istigh!"):"")+'</span><span class="c">'+clock(left(t))+'</span><div class="f">'+(up?'<button type="button" data-do="del">'+T("Stop","Stop")+"</button>":'<button type="button" data-do="pause">'+(t.left!=null?T("Carry on","Lean ar aghaidh"):T("Pause","Cuir ar sos"))+"</button>")+'<button type="button" data-do="plus">+1 '+T("minute","nóiméad")+"</button>"+(up?"":'<button type="button" data-do="del" aria-label="'+T("Remove ","Bain ")+E(t.n)+'">'+T("Remove","Bain")+"</button>")+"</div></div>"}).join(""):"<p>"+T("No timers yet.","Níl aon amadóir ann fós.")+"</p>";
 var up=tms.filter(ringing);var live=$("[data-live]"),say=up.map(function(t){return t.n}).join(", ");say=say?T("Time's up: ","Am istigh: ")+say:"";if(live.textContent!==say)live.textContent=say;
 el.querySelectorAll("[data-do]").forEach(function(b){b.onclick=function(){var id=b.closest(".tm").dataset.id,t=tms.filter(function(x){return x.id===id})[0],d=b.dataset.do;if(!t)return;sound();
  if(d==="del")tms=tms.filter(function(x){return x!==t});
  else if(d==="plus"){if(t.left!=null)t.left+=60000;else t.end=Math.max(t.end,Date.now())+60000}
  else if(t.left!=null){t.end=Date.now()+t.left;t.left=null}else t.left=Math.max(1000,left(t));
  saveT();drawT();run();var f=$('[data-id="'+id+'"] [data-do="'+d+'"]')||$("[data-name]");f&&f.focus()}});
 if(fk&&!root.activeElement){var f=$('[data-id="'+fk+'"] button');f&&f.focus()}}
VIEWS.timers=function(){
 body.innerHTML="<h3>"+T("Run several timers at once","Rith roinnt amadóirí ag an am céanna")+'</h3><form class="r" style="margin:0 0 10px"><label style="flex:2 1 150px">'+T("What is it for?","Cad dó é?")+'<input data-name maxlength="40" autocomplete="off" placeholder="'+T("e.g. Pasta","m.sh. Pasta")+'"></label><label>'+T("Minutes","Nóiméid")+'<input data-min inputmode="decimal" autocomplete="off" value="10"></label><button class="go">'+T("Start","Tosaigh")+'</button></form><div class="seg q" role="group" aria-label="'+T("Quick start","Tosú tapa")+'">'+[1,5,10,15,30].map(function(m){return'<button type="button" data-m="'+m+'">'+m+" "+T("min","nóim")+"</button>"}).join("")+'</div><p class="err" role="status" data-e></p><div data-ts></div><span class="v" role="alert" data-live></span><p class="s">'+T("Keep this page open and your sound on. You can close the toolkit: the button counts down the next timer.","Coinnigh an leathanach seo oscailte agus an fhuaim ar siúl. Is féidir na huirlisí a dhúnadh: comhaireann an cnaipe síos an chéad amadóir eile.")+"</p>";
 var start=function(m){var ok=addT($("[data-name]").value.trim(),m);$("[data-e]").textContent=ok?"":T("Type the minutes, up to 1,440.","Clóscríobh na nóiméid, suas le 1,440.");if(ok){$("[data-name]").value="";drawT()}};
 $("form").onsubmit=function(e){e.preventDefault();start(num($("[data-min]").value))};$$("[data-m]").forEach(function(b){b.onclick=function(){start(+b.dataset.m)}});drawT();beat()};
if(KITCHEN&&tms.length){run();/* sound needs one tap on the page first */doc.addEventListener("pointerdown",function f(){sound();doc.removeEventListener("pointerdown",f)})}

window.YERRATOOLKIT={open:open,close:close};
})();

/* yerra.ie link helper.
   Pages that have moved from claude.ai to yerra.ie are listed in MOVED
   (claude.ai id -> folder here; "" is the front page). Any link on a page
   that still points at a moved claude.ai page is sent to the yerra.ie copy
   instead. Everything else keeps going to claude.ai.
   To move a subject later: copy its files into a folder and add a line here. */
(function(){
var MOVED={
 "E1Gg48GWscuh8NETj4zkTF": "",
 "9SHUPacMbwCQ3MCh4bJrMW": "junior-cycle",
 "9i9LHxqMXhSmv9dqhVzRwv": "leaving-cert",
 "3ztwr6NnJnAGcd5zmHmu97": "lca",
 "79mhUwPogwzZPgvR3dKGrP": "transition-year",
 "Gg6h4AzfpFQ7EaJmycv9SD": "aen",
 "UNLytmaj2SJ9nozAvurjLz": "jcsp",
 "TxYG6LPUj7M1jUqoh8FNqK": "an-tsraith-shoisearach",
 "5BY8AQjyS6QAt1LuLEv8Sz": "an-ardteist"
};
var me=document.currentScript&&document.currentScript.src;
var root=me?me.replace(/yerra-links\.js(\?.*)?$/,""):"/";
var local=location.protocol==="file:";
function fix(a){
  var h=a.getAttribute("href");if(!h||h.indexOf("claude.ai/")<0)return;
  var m=h.match(/^https:\/\/claude\.ai\/artifact\/([A-Za-z0-9]+)(#.*)?$/);
  if(!m||!(m[1] in MOVED))return;
  var f=MOVED[m[1]];
  a.setAttribute("href",root+(f?f+"/":"")+(local?"index.html":"")+(m[2]||""));
  a.removeAttribute("target");
}
function all(n){(n.querySelectorAll?n:document).querySelectorAll("a[href*='claude.ai/']").forEach(fix);}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a)fix(a);},true);
document.addEventListener("auxclick",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a)fix(a);},true);
function go(){all(document);new MutationObserver(function(l){l.forEach(function(r){r.addedNodes.forEach(function(n){if(n.nodeType===1){if(n.tagName==="A")fix(n);all(n);}});});}).observe(document.body,{childList:true,subtree:true});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();

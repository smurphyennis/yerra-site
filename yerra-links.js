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
 "5BY8AQjyS6QAt1LuLEv8Sz": "an-ardteist",
 "WoPSVn8n4j7BUDezbGanqX": "leaving-cert-maths",
 "CVE9WBBeqYV6DSrfFjiER9": "leaving-cert-physics",
 "VuSsNKbBJsxyAnHrngLcQo": "leaving-cert-applied-maths",
 "LWnv39B1kuVGAPdVcLq88q": "leaving-cert-computer-science",
 "RwYcFfbAnjZRoBizfpo66x": "junior-cycle-coding",
 "R35wzrBMqRvkYXWBHaTcqo": "junior-cycle-maths",
 "Pi78FN7PvUEEzD5Uuyxrc6": "ratio-workshop",
 "TvT6UpYF128Gow5vJkU5C8": "ai-ecosystem",
 "D6Wgfmnk49V9LByLyWEus7": "von-neumann-machine",
 "EmNYMHBQeFTw622YR5iZ4W": "big-o-lab",
 "VjRUHYDK1M4b9EeqzP6EMa": "tcp-ip-layers",
 "7CZ2SixizTqWDRxaFganWh": "flask-by-doing",
 "F7Zp3gxc3CKUSxniYSSJur": "big-o-searching-sorting",
 "7JbZSBXN3HoC6GCruJmVrx": "tcp-ip-step-by-step",
 "5RSHMcyBgvuWbnyDRDNNAX": "how-an-os-works",
 "QrTFpkXPZXo15dDy4aBomW": "cpu-logic-gates-quiz",
 "8bUnFcXFkSQT392dKe6oej": "turing-machine-lab"
};
var me=document.currentScript&&document.currentScript.src;
var root=me?me.replace(/yerra-links\.js(\?.*)?$/,""):"/";
var local=location.protocol==="file:";
function fix(a){
  var h=a.getAttribute("href");if(!h)return;
  if(h.indexOf("https://yerra.ie/")===0&&location.hostname==="yerra.ie"){a.removeAttribute("target");return;}
  if(h.indexOf("claude.ai/")<0)return;
  var m=h.match(/^https:\/\/claude\.ai\/artifact\/([A-Za-z0-9]+)(#.*)?$/);
  if(!m||!(m[1] in MOVED))return;
  var f=MOVED[m[1]];
  a.setAttribute("href",root+(f?f+"/":"")+(local?"index.html":"")+(m[2]||""));
  a.removeAttribute("target");
}
function all(n){(n.querySelectorAll?n:document).querySelectorAll("a[href*='claude.ai/'],a[href^='https://yerra.ie/']").forEach(fix);}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a)fix(a);},true);
document.addEventListener("auxclick",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a)fix(a);},true);
function go(){all(document);new MutationObserver(function(l){l.forEach(function(r){r.addedNodes.forEach(function(n){if(n.nodeType===1){if(n.tagName==="A")fix(n);all(n);}});});}).observe(document.body,{childList:true,subtree:true});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();

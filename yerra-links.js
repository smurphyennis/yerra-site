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
 "8bUnFcXFkSQT392dKe6oej": "turing-machine-lab",
 "QKzedLmhLNn89WRXWe1nXN": "junior-cycle-science",
 "2Np6FjghxkMHjU1jXua3ab": "eolaiocht",
 "Su73ssG5Ea1QUAqLRNP1bJ": "junior-cycle-history",
 "AQ71VnCPg97ZvK5coKqqR7": "stair",
 "223HXUixxu1kiVzZbZo2vp": "junior-cycle-geography",
 "73bi3AUodFsNNZo8bVfFg2": "tireolaiocht",
 "XbT8xaUF4bG2vt6FnCf7GA": "matamaitic",
 "9ViaBWA5NHXaKVNLChoF3z": "junior-cycle-business",
 "QPP7TQKyCEKA62AcdH56PJ": "staidear-gno",
 "Sq5fuGk95rLfBkj9EgxKz2": "junior-cycle-irish",
 "VPUotqqyuh3v5LF3a9XDtB": "junior-cycle-irish-t2",
 "7CQhQxEreRpWY5Tag48h5U": "junior-cycle-english",
 "SoYGKFNf6sApy3ghqLGMrF": "junior-cycle-english-2nd-3rd-year",
 "3izKU3EBT6uX9ij4z2g228": "junior-cycle-french",
 "7gx7ZnbkohgTPS42p7Raz9": "junior-cycle-french-2nd-3rd-year",
 "F4PQtjwFsxUfhPkHa6erDT": "junior-cycle-german",
 "RDpU336XPqQyd33XpgZY4D": "junior-cycle-german-2nd-3rd-year",
 "P2ZTZUz2UAV4gJwZYGfnC9": "junior-cycle-engineering",
 "Gm6svRpuGxUTe5umrGcDdu": "junior-cycle-wood-technology",
 "JnjKfYjHhuR9Rpowt2J3L3": "junior-cycle-religion",
 "VFaHr9mVHozC3u3N77aTjK": "junior-cycle-art",
 "9vqMG47ML57iDoncYE4Whs": "junior-cycle-music",
 "H5KUdvNuwM27CaiwMJBBvJ": "junior-cycle-home-economics",
 "LTH4ekVMWYvZMCK7qtwdVS": "sphe",
 "SwKeqCCrEPX6YjsLs1CD2e": "cspe",
 "McCyYMPRDmYSZE99jc55Cm": "leaving-cert-biology",
 "4TbvMMnKoRj7ZcQMHNf1mj": "leaving-cert-chemistry",
 "PYQEA1Mi7JxUKfw3FngZtR": "leaving-cert-agricultural-science",
 "RwuvdDNM9Vwr19APiKqMyd": "fisic",
 "MawcEAFxTfDmVCqSCPRfrh": "matamaitic-ardteist",
 "QrvLBR9yL2iHxtgMBtsxSa": "leaving-cert-history",
 "2kMuj5DUqbDmU7LfreaWJC": "leaving-cert-geography-5th-year",
 "8Buc5rp88JoiarTVSn82UD": "leaving-cert-geography-6th-year",
 "Pg3XaWnVGu7iFZaMaXAEtZ": "leaving-cert-english",
 "6HFeVyTY4t2sagnDCZkecs": "leaving-cert-irish",
 "4MKetq729YRngfTuBoFihj": "leaving-cert-french",
 "Bc85CnnsXELzGmrfvDteGn": "leaving-cert-german",
 "Jp43enqm3CbNJmSNBqwUP7": "leaving-cert-russian",
 "KcBKzVuMtcWUw5m6LME3AC": "leaving-cert-ukrainian",
 "A37Mwy4WnpXgsrGC6BfRac": "leaving-cert-accounting",
 "Dtkg5i8333iJGcW2ECRc5S": "leaving-cert-business",
 "FSJ9kep46p8LmvkZW6gpkc": "leaving-cert-enterprise-5th-year",
 "QMuaLo1NGKUZvU8UxvAea7": "leaving-cert-enterprise-6th-year",
 "8XZvwuQJFWUzKSvy1y27Cs": "leaving-cert-home-economics",
 "5JQRhXfrqBhY1koEaMtkgY": "leaving-cert-music",
 "QkdMqV6f7jFfmF9qjAYa7G": "leaving-cert-art",
 "8DjwDJcUqNiNrf4jwNFWaX": "leaving-cert-religion",
 "AtCey4bi5iTbYmutUiCbDZ": "leaving-cert-pe-5th-year",
 "UGD5zTSck7b2xwVbskcH6T": "leaving-cert-pe-6th-year",
 "1XrxSKC1fCGvoGNqUGrsHF": "leaving-cert-construction-5th-year",
 "7tWLYhQ2q6ThfnLbeG3M5J": "leaving-cert-construction-6th-year",
 "42ZdwJ9Uo7MkJqoNG1DuMi": "leaving-cert-engineering-5th-year",
 "8PrrvRZ2qauK9EL5K4oABW": "leaving-cert-engineering-6th-year",
 "7Bz3byNGHV65LJ8k1YhTed": "leaving-cert-dcg",
 "Rcq1FF3nMiYqwtAvSZ5uAr": "life-community-and-work",
 "2wPCCAuN9ciDBHNqyc6pCA": "leaving-cert-careers",
 "7pHANm4dXhBN1SxEa1tyvU": "lca-vocational-preparation",
 "4fkUCCaeaYneEFybJgoaSo": "lca-maths",
 "3jxZXNHkWzKnA7tRjoV7D9": "lca-ict",
 "B3YBHvNWjoUiszSf124ZP7": "lca-english",
 "7uxd4QSJppf8cnAUn7RvrN": "for-teachers",
 "XhjZQtaogAK6hW7K3GFBnJ": "school-calendar"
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

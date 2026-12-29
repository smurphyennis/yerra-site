/* Counts presses on links from yerra.ie to the claude.ai subject pages.
   Page visits are counted by the GoatCounter tag beside this file; both send
   to yerra.goatcounter.com. In GoatCounter each press shows as
   "Opened: <subject>". A page missing from NAMES shows its link text.
   It also puts the copyright line at the foot of every page, because this is the one script that every page loads. */
(function(){
var NAMES={
 "1XrxSKC1fCGvoGNqUGrsHF": "Leaving Cert Construction 5th Year",
 "223HXUixxu1kiVzZbZo2vp": "Junior Cycle Geography",
 "2Np6FjghxkMHjU1jXua3ab": "Eolaíocht JC as Gaeilge",
 "2kMuj5DUqbDmU7LfreaWJC": "Leaving Cert Geography 5th Year",
 "2wPCCAuN9ciDBHNqyc6pCA": "Leaving Cert Careers",
 "3izKU3EBT6uX9ij4z2g228": "Junior Cycle French",
 "3jxZXNHkWzKnA7tRjoV7D9": "LCA Introduction to ICT",
 "3ztwr6NnJnAGcd5zmHmu97": "Leaving Certificate Applied",
 "42ZdwJ9Uo7MkJqoNG1DuMi": "Leaving Cert Engineering 5th Year",
 "4MKetq729YRngfTuBoFihj": "Leaving Cert French",
 "4TbvMMnKoRj7ZcQMHNf1mj": "Leaving Cert Chemistry",
 "4fkUCCaeaYneEFybJgoaSo": "LCA Mathematical Applications",
 "5BY8AQjyS6QAt1LuLEv8Sz": "An Ardteist as Gaeilge",
 "5JQRhXfrqBhY1koEaMtkgY": "Leaving Cert Music",
 "6HFeVyTY4t2sagnDCZkecs": "Leaving Cert Irish (Gaeilge)",
 "73bi3AUodFsNNZo8bVfFg2": "Tíreolaíocht JC as Gaeilge",
 "79mhUwPogwzZPgvR3dKGrP": "Transition Year",
 "7Bz3byNGHV65LJ8k1YhTed": "Leaving Cert DCG",
 "7CQhQxEreRpWY5Tag48h5U": "Junior Cycle English",
 "7gx7ZnbkohgTPS42p7Raz9": "Junior Cycle French 2nd and 3rd Year",
 "7pHANm4dXhBN1SxEa1tyvU": "LCA Vocational Preparation and Guidance",
 "7tWLYhQ2q6ThfnLbeG3M5J": "Leaving Cert Construction 6th Year",
 "7uxd4QSJppf8cnAUn7RvrN": "For teachers",
 "8Buc5rp88JoiarTVSn82UD": "Leaving Cert Geography 6th Year",
 "8DjwDJcUqNiNrf4jwNFWaX": "Leaving Cert Religious Education",
 "8PrrvRZ2qauK9EL5K4oABW": "Leaving Cert Engineering 6th Year",
 "8XZvwuQJFWUzKSvy1y27Cs": "Leaving Cert Home Economics",
 "9SHUPacMbwCQ3MCh4bJrMW": "Junior Cycle Resources",
 "9ViaBWA5NHXaKVNLChoF3z": "Junior Cycle Business Studies",
 "9i9LHxqMXhSmv9dqhVzRwv": "Leaving Cert Resources",
 "9vqMG47ML57iDoncYE4Whs": "Junior Cycle Music",
 "A37Mwy4WnpXgsrGC6BfRac": "Leaving Cert Accounting",
 "AQ71VnCPg97ZvK5coKqqR7": "Stair JC as Gaeilge",
 "AtCey4bi5iTbYmutUiCbDZ": "Leaving Cert PE 5th Year",
 "B3YBHvNWjoUiszSf124ZP7": "LCA English and Communication",
 "Bc85CnnsXELzGmrfvDteGn": "Leaving Cert German",
 "CVE9WBBeqYV6DSrfFjiER9": "Leaving Cert Physics",
 "Dtkg5i8333iJGcW2ECRc5S": "Leaving Cert Business",
 "E1Gg48GWscuh8NETj4zkTF": "Yerra: study smarter",
 "F4PQtjwFsxUfhPkHa6erDT": "Junior Cycle German",
 "FSJ9kep46p8LmvkZW6gpkc": "Leaving Cert Enterprise Education 5th Year",
 "Gg6h4AzfpFQ7EaJmycv9SD": "Additional Educational Needs",
 "Gm6svRpuGxUTe5umrGcDdu": "Junior Cycle Wood Technology",
 "H5KUdvNuwM27CaiwMJBBvJ": "Junior Cycle Home Economics",
 "JnjKfYjHhuR9Rpowt2J3L3": "Junior Cycle Religion",
 "Jp43enqm3CbNJmSNBqwUP7": "Leaving Cert Russian",
 "KcBKzVuMtcWUw5m6LME3AC": "Leaving Cert Ukrainian",
 "LTH4ekVMWYvZMCK7qtwdVS": "SPHE",
 "LWnv39B1kuVGAPdVcLq88q": "Leaving Cert Computer Science",
 "MawcEAFxTfDmVCqSCPRfrh": "Matamaitic na hArdteiste",
 "McCyYMPRDmYSZE99jc55Cm": "Leaving Cert Biology",
 "P2ZTZUz2UAV4gJwZYGfnC9": "Junior Cycle Engineering",
 "PYQEA1Mi7JxUKfw3FngZtR": "Leaving Cert Agricultural Science",
 "Pg3XaWnVGu7iFZaMaXAEtZ": "Leaving Cert English",
 "Pi78FN7PvUEEzD5Uuyxrc6": "Ratio Workshop",
 "QKzedLmhLNn89WRXWe1nXN": "Junior Cycle Science",
 "QMuaLo1NGKUZvU8UxvAea7": "Leaving Cert Enterprise Education 6th Year",
 "QPP7TQKyCEKA62AcdH56PJ": "Staidéar Gnó JC as Gaeilge",
 "QkdMqV6f7jFfmF9qjAYa7G": "Leaving Cert Art",
 "QrvLBR9yL2iHxtgMBtsxSa": "Leaving Cert History",
 "R35wzrBMqRvkYXWBHaTcqo": "Junior Cycle Maths",
 "RDpU336XPqQyd33XpgZY4D": "Junior Cycle German 2nd and 3rd Year",
 "Rcq1FF3nMiYqwtAvSZ5uAr": "Life, Community and Work",
 "RwYcFfbAnjZRoBizfpo66x": "Junior Cycle Coding",
 "RwuvdDNM9Vwr19APiKqMyd": "Fisic na hArdteiste",
 "SoYGKFNf6sApy3ghqLGMrF": "Junior Cycle English 2nd and 3rd Year",
 "Sq5fuGk95rLfBkj9EgxKz2": "Gaeilge JC: suíomh staidéir",
 "Su73ssG5Ea1QUAqLRNP1bJ": "Junior Cycle History",
 "SwKeqCCrEPX6YjsLs1CD2e": "CSPE",
 "TvT6UpYF128Gow5vJkU5C8": "AI Ecosystem Hierarchy 2026",
 "TxYG6LPUj7M1jUqoh8FNqK": "An tSraith Shóisearach",
 "UGD5zTSck7b2xwVbskcH6T": "Leaving Cert PE 6th Year",
 "UNLytmaj2SJ9nozAvurjLz": "JCSP",
 "VFaHr9mVHozC3u3N77aTjK": "Junior Cycle Art",
 "VPUotqqyuh3v5LF3a9XDtB": "Junior Cycle Irish T2",
 "VuSsNKbBJsxyAnHrngLcQo": "Leaving Cert Applied Maths",
 "WoPSVn8n4j7BUDezbGanqX": "Leaving Cert Maths",
 "XbT8xaUF4bG2vt6FnCf7GA": "Matamaitic JC as Gaeilge",
 "XhjZQtaogAK6hW7K3GFBnJ": "School Calendar 2026/27"
};
function count(e){
  if(e.type==="auxclick"&&e.button!==1)return;
  var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;
  var m=a.href.match(/^https:\/\/claude\.ai\/artifact\/([A-Za-z0-9]+)/);if(!m)return;
  var name=NAMES[m[1]]||(a.textContent||"").replace(/\s+/g," ").trim().slice(0,60)||m[1];
  if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:"Opened: "+name,title:name,event:true});
}
/* Umami, a second counter that also shows towns, on trial beside GoatCounter. It runs only once its website ID is filled in here,
   and to stop it, empty the ID. Like GoatCounter it skips pages shown inside another page, and browsers that opted out
   with yerra.ie/#toggle-goatcounter. It leaves out anything after ? or # in the address, and forgets each visitor daily.
   The privacy page describes all this, so change both together. */
var UMAMI_ID="";
function umami(){
  if(!UMAMI_ID||window.top!==window||!/^(www\.)?yerra\.ie$/.test(location.hostname))return;
  try{if(location.hash==="#toggle-goatcounter"||localStorage.getItem("skipgc")==="t")return}catch(e){}
  var s=document.createElement("script"),o={"website-id":UMAMI_ID,"exclude-search":"true","exclude-hash":"true","salt-rotation":"daily"};
  for(var k in o)s.setAttribute("data-"+k,o[k]);
  s.async=true;s.src="https://cloud.umami.is/script.js";document.head.append(s);
}
umami();
document.addEventListener("click",count);
document.addEventListener("auxclick",count);
/* the copyright line, on every page but the calculator, which fills its screen. COPYRIGHT.txt has the full wording */
function notice(){
  if(window.top!==window||document.querySelector('script[src*="yerra-calc.js"][data-full]')||document.getElementById("yerra-copy"))return;
  var ga=/^ga/i.test(document.documentElement.lang),p=document.createElement("p"),css=document.createElement("style");
  p.id="yerra-copy";p.lang=ga?"ga":"en";
  p.textContent=ga?"© Sean Murphy. Saor in aisce le húsáid sa rang, ní lena athfhoilsiú.":"© Sean Murphy. Free to use in class, not for republishing.";
  css.textContent="#yerra-copy{box-sizing:border-box;width:100%;margin:0;padding:14px 16px 18px;text-align:center;font-size:12.5px;line-height:1.5;color:inherit;opacity:.8;clear:both}@media(max-width:900px){#yerra-copy{padding-bottom:80px}}@media print{#yerra-copy{display:none}}";
  document.head.append(css);document.body.append(p);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",notice);else notice();
})();

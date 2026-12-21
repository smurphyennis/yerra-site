/* Today's interactive: a different subject showpiece on the front page each day. */
(()=>{const S=globalThis.SHOW,box=document.getElementById("today");if(!S||!box)return;
const A="https://claude.ai/artifact/";
/* name in the showpiece list → [subject, site, one line for students] */
const INFO={
"Chaos: the double pendulum":["LC Applied Maths","VuSsNKbBJsxyAnHrngLcQo","Two pendulums that start almost the same end up completely different. Why can't we predict it?"],
"Gravity sandbox: make your own solar system":["LC Physics","CVE9WBBeqYV6DSrfFjiER9","Launch planets and moons and see if you can get a stable orbit."],
"Zoom into the Mandelbrot set":["LC Maths","WoPSVn8n4j7BUDezbGanqX","One simple rule with complex numbers makes a pattern you can zoom into for ever."],
"The Galton board: where the bell curve comes from":["JC Maths","R35wzrBMqRvkYXWBHaTcqo","Drop hundreds of balls and watch the bell curve build itself."],
"Gas particles in a box":["LC Chemistry","4TbvMMnKoRj7ZcQMHNf1mj","Heat the gas, squash the box, and watch pressure change."],
"Natural selection in action":["LC Biology","McCyYMPRDmYSZE99jc55Cm","Watch a population change colour over generations as predators hunt."],
"Predators and prey: foxes, rabbits and grass":["LC Agricultural Science","PYQEA1Mi7JxUKfw3FngZtR","Too many foxes, then too few rabbits. Find the balance."],
"Seasons and daylight":["Geography","223HXUixxu1kiVzZbZo2vp","Tilt the Earth and see why Ireland gets long summer days."],
"Pathfinder: how computers find the shortest route":["Computer Science and Coding","LWnv39B1kuVGAPdVcLq88q","Draw walls and watch a computer search for the shortest path."],
"States of matter: heat the particles":["JC Science","QKzedLmhLNn89WRXWe1nXN","Heat particles from solid to liquid to gas."],
"Run your own smoothie stall":["Business","9ViaBWA5NHXaKVNLChoF3z","Set your prices and see if your stall makes a profit."],
"Beat maker":["Music","9vqMG47ML57iDoncYE4Whs","Build a drum beat and play it on a loop."],
"Symmetry drawing":["Art","VFaHr9mVHozC3u3N77aTjK","Draw once and get a mirrored pattern."],
"Writing analyser":["English","Pg3XaWnVGu7iFZaMaXAEtZ","Paste your writing and see sentence lengths, word choice and more."],
"Numbers machine":["German","F4PQtjwFsxUfhPkHa6erDT","Type any number, see how to write it in German, then hear it said."],
"Cyrillic typewriter":["LC Russian and Ukrainian","Jp43enqm3CbNJmSNBqwUP7","Type in English letters and watch them turn into Cyrillic."],
"Séimhiú and urú machine":["Irish","6HFeVyTY4t2sagnDCZkecs","See how words change after mo, do, ar an and more."],
"The cosmic calendar":["Religious Education","JnjKfYjHhuR9Rpowt2J3L3","The whole history of the universe squeezed into one year."],
"Bacteria and the danger zone":["Home Economics","H5KUdvNuwM27CaiwMJBBvJ","Leave food out and watch bacteria multiply."],
"Reaction time test":["PE","AtCey4bi5iTbYmutUiCbDZ","How fast are your reactions? Try to beat your best."],
"3D solids and their views":["DCG","7Bz3byNGHV65LJ8k1YhTed","Turn a 3D shape and see its plan and elevations."],
"Beam under load":["Construction and Wood Technology","Gm6svRpuGxUTe5umrGcDdu","Load a beam and see where it bends most."],
"Gear train":["Engineering","P2ZTZUz2UAV4gJwZYGfnC9","Change the gears and see speed and turning force change."],
"CAO points calculator":["LC Careers","2wPCCAuN9ciDBHNqyc6pCA","Enter grades and work out CAO points."],
"The Game of Life":["Transition Year","79mhUwPogwzZPgvR3dKGrP","Simple rules, amazing patterns. Draw cells and press play."],
"The forgetting curve: how to remember more":["Study skills","Gg6h4AzfpFQ7EaJmycv9SD","See why spaced revision beats cramming."]};
const L=S.PICK.filter(p=>INFO[p[1]]);if(!L.length)return;
/* the day number in Irish time, so it changes at midnight here */
const day=()=>{const d=new Date(new Date().toLocaleString("en-US",{timeZone:"Europe/Dublin"}));return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const E=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const q=new URLSearchParams(location.search).get("sim");
let i=q!==null&&!isNaN(+q)?(+q)%L.length:(day()*7)%L.length;
const open=p=>{const last=document.activeElement,o=document.createElement("div");o.className="smo";o.innerHTML=`<div role="dialog" aria-modal="true" aria-label="${E(p[1])}"><header><h2>✨ ${E(p[1])}</h2><button data-x>Close ✕</button></header><div class="sb"></div></div>`;document.body.append(o);const b=o.querySelector(".sb");document.body.style.overflow="hidden";
const close=()=>{b.dispatchEvent(new Event("vzclose"));o.remove();document.body.style.overflow="";try{speechSynthesis.cancel()}catch(e){}last&&last.focus&&last.focus()};
o.querySelector("[data-x]").onclick=close;o.addEventListener("keydown",e=>{if(e.key==="Escape")close()});o.addEventListener("click",e=>{if(e.target===o)close()});o.querySelector("[data-x]").focus();
try{p[2](b);S.lab(b)}catch(e){console.error(e);b.textContent="Sorry, this did not load."}};
const show=(k,isToday)=>{const p=L[k],f=INFO[p[1]],n=L[(k+1)%L.length];
box.innerHTML=`<div class="td-top"><h2 id="td-h">${isToday?"Today's interactive":"Try this one"}</h2><span class="td-sub">${E(f[0])}</span></div>
<h3>${E(p[1])}</h3><p>${E(f[2])}</p>
<div class="td-row"><button type="button" class="td-go">✨ Try it now</button><a class="td-site" href="${A+f[1]}" target="_blank" rel="noopener">Open the ${E(f[0])} site</a><button type="button" class="td-any">🎲 Surprise me</button></div>
${isToday?`<p class="td-next">Tomorrow: ${E(n[1])} (${E(INFO[n[1]][0])}). A new one every day.</p>`:`<p class="td-next"><button type="button" class="td-back">Back to today's</button></p>`}`;
box.querySelector(".td-go").onclick=()=>open(p);
box.querySelector(".td-any").onclick=()=>{let r;do r=Math.floor(Math.random()*L.length);while(r===k&&L.length>1);show(r,0)};
const bk=box.querySelector(".td-back");if(bk)bk.onclick=()=>show(i,1)};
show(i,1)})();

/* Yerra games: the two rotating games in the Explore section of every subject page.
   Each subject's pics.js loads this file and calls YERRAGAMES.mount(el, c, ga).
   el: where the games go. c: the topic, as made by ctx() in pics.js. ga: true for games worded in Irish.
   If this file does not load, pics.js shows the word web instead. */
(()=>{"use strict";
const doc=document,B=globalThis.BANK;if(!B)return;
const E=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const P=s=>String(s).replace(/`([^`]*)`/g,"$1").replace(/\^\{([^{}]*)\}/g,"^$1").replace(/_\{([^{}]*)\}/g,"$1").replace(/\[\[(.+?)\/\/(.+?)\]\]/g,"$1/$2").replace(/¶/g," ");
const M=s=>B.M?B.M(s):E(P(s)),sh=a=>B.sh(a),ri=n=>Math.floor(Math.random()*n);
const lo=s=>String(s).toLowerCase().trim();
const same=(a,b)=>{a=lo(a);b=lo(b);return a===b||a.includes(b)||b.includes(a)};
const still=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
let GA=false;const T=(en,ga)=>GA?ga:en;

/* ---------- letters: accents don't matter when guessing or typing ---------- */
const fold=ch=>{const u=ch.toUpperCase();if(u==="ẞ"||u==="SS")return"SS";if(u==="Œ")return"OE";if(u==="Æ")return"AE";if(u==="Ё")return"Е";return/\p{Script=Latin}/u.test(u)?u.normalize("NFD").replace(/\p{M}/gu,""):u};
const tidy=k=>P(k).normalize("NFC").replace(/\u0301/g,"").replace(/\s*\([^)]*\)/g,"").replace(/[.!?…]+$/,"").trim();
const letters=k=>[...tidy(k)].filter(c=>/\p{L}/u.test(c)).map(fold).join("");
/* a word (or short phrase) made only of letters, spaces, hyphens and apostrophes */
const wordy=k=>/^[\p{L}][\p{L} '’\-–]*$/u.test(tidy(k))&&!/ [/] /.test(k);
/* hides the word itself if its own meaning uses it */
const clue=(x,d)=>{let m=x.m;if(d.lang)return m;const w=tidy(x.k);if(w.length<3)return m;return m.replace(new RegExp("(^|[^\\p{L}])"+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?=$|[^\\p{L}])","giu"),"$1_____")};

/* ---------- small helpers ---------- */
const h=(tag,cls,html)=>{const e=doc.createElement(tag);if(cls)e.className=cls;if(html!==undefined)e.innerHTML=html;return e};
const btn=(html,f,cls)=>{const b=h("button",cls||"",html);b.type="button";b.onclick=f;return b};
const row=(...a)=>{const r=h("div","vrow");r.append(...a);return r};
const say=()=>{const p=h("div","vout");p.setAttribute("role","status");return p};
const ok=s=>`<span class="ok">${s}</span>`,no=s=>`<span class="no">${s}</span>`;
const def=x=>`<b>${M(x.k)}</b>: ${M(x.m)}`;
const others=(d,x,n,by)=>{const out=[];for(const y of sh(d.K)){if(out.length>=n)break;if(y!==x&&!same(y[by],x[by])&&!out.some(z=>same(z[by],y[by])))out.push(y)}
/* very alike words are only used when there is nothing better */
for(const y of sh(d.K)){if(out.length>=Math.min(n,2))break;if(y!==x&&!out.includes(y))out.push(y)}return out};
/* a multiple choice question about x: by "k" pick the word, by "m" pick the meaning */
const ask=(d,x,by,n=3)=>{const o=others(d,x,n,by);return{q:by==="k"?`${T("Which word matches this?","Cén focal a mheaitseálann leis seo?")} <b>${M(clue(x,d))}</b>`:`${T("What matches this word?","Cad a mheaitseálann leis an bhfocal seo?")} <b>${M(x.k)}</b>`,r:x[by],o:sh([x,...o]).map(y=>y[by])}};
const quiz=q=>({q:M(q.q),r:q.r,o:sh([q.r,...sh(q.w).slice(0,3)])});

const css=`.yg-top{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 12px}.yg-top span{flex:1 1 220px}
.yg{border-top:1px solid var(--line,#8886);padding:16px 0 6px;margin-top:6px}.yg h4{margin:0 0 4px;font-size:20px;line-height:1.3}.yg>p{margin:0 0 10px;max-width:70ch}
.yg .yg-go{background:#1a8f4c;color:#fff;border-color:#1a8f4c}.yg [hidden]{display:none!important}
.yg .yg-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:10px;margin:10px 0}.yg .yg-opts button{text-align:left;font-weight:500;overflow-wrap:anywhere}
.yg button.yg-good{background:#1a8f4c;color:#fff;border-color:#1a8f4c;opacity:1}.yg button.yg-bad{background:#c0392b;color:#fff;border-color:#c0392b;opacity:1}.yg button.yg-sel{background:#ffc83d;color:#221a1f;border-color:#ffc83d}
.yg-door{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 12px;padding:0;list-style:none}.yg-door li{border:2px solid var(--line,#8888);border-radius:11px;padding:6px 12px;font-weight:600}.yg-door li.yg-on{border-color:#1a5fb4}.yg-door li.yg-done{background:#1a8f4c;color:#fff;border-color:#1a8f4c}
.yg .yg-tiles{display:flex;flex-wrap:wrap;gap:7px;margin:8px 0;min-height:46px}.yg .yg-tiles button{min-width:44px;padding:6px 8px;text-align:center;font-size:19px}
.yg-xw{display:grid;gap:3px;margin:10px 0;width:fit-content;max-width:100%}.yg-xw .yg-c{position:relative;aspect-ratio:1;min-width:0}.yg-xw .yg-c small{position:absolute;left:3px;top:1px;font:700 10px/1 Lexend,system-ui,sans-serif;color:#221a1f;pointer-events:none}
.yg .yg-xw input{width:100%;height:100%;min-height:0;margin:0;padding:4px 0 0;box-sizing:border-box;text-align:center;text-transform:uppercase;font:700 18px/1 Lexend,system-ui,sans-serif;border:1.5px solid #566a70;border-radius:5px;background:#fff;color:#1b2326;appearance:none}.yg .yg-xw input.yg-run{background:#fff3cc}.yg .yg-xw input:focus{outline:3px solid #1a5fb4;outline-offset:-1px;background:#ffc83d}.yg .yg-xw input.yg-good{background:#c9efd7}.yg .yg-xw input.yg-bad{background:#f8d0cb}
.yg .yg-clues{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:6px 22px;margin:8px 0}.yg .yg-clues b.yg-t{display:block;margin:6px 0 2px}.yg .yg-clues button{display:block;width:100%;text-align:left;font-weight:500;border-color:transparent;background:none;padding:6px 8px;min-height:44px}.yg .yg-clues button.yg-sel{background:#fff3cc;color:#221a1f}
.yg .yg-word{display:flex;flex-wrap:wrap;gap:6px 18px;margin:12px 0;font:700 clamp(20px,6vw,26px)/1.3 Lexend,system-ui,sans-serif}.yg .yg-word>span{display:flex;flex-wrap:wrap;gap:5px;min-width:0}.yg .yg-word i{font-style:normal;min-width:.95em;text-align:center;border-bottom:3px solid currentColor}
.yg .yg-kb{display:flex;flex-wrap:wrap;gap:6px;max-width:560px;margin:10px 0}.yg .yg-kb button{flex:0 0 44px;padding:6px 0;text-align:center}
.yg .yg-cardw{border:3px solid #1a5fb4;border-radius:16px;padding:14px 16px;max-width:420px;margin:10px 0}.yg .yg-cardw .yg-big{font:700 26px/1.25 Lexend,system-ui,sans-serif;margin:0 0 8px;overflow-wrap:anywhere}.yg .yg-cardw ul{margin:4px 0 0;padding:0;list-style:none}.yg .yg-cardw li{padding:4px 0;font-size:18px}
.yg .yg-four{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:10px 0}@media(min-width:560px){.yg .yg-four{grid-template-columns:repeat(4,minmax(0,1fr))}}.yg .yg-four button{min-height:62px;padding:6px 8px;font-size:15px;text-align:center;overflow-wrap:anywhere}
.yg .yg-wheel{position:relative;overflow-x:clip;width:min(100%,300px);margin:6px auto 10px}.yg .yg-wheel svg{display:block;width:100%;transition:transform 2.6s cubic-bezier(.15,.7,.2,1)}.yg .yg-wheel:before{content:"";position:absolute;z-index:1;left:50%;top:-4px;translate:-50% 0;border:13px solid transparent;border-top:22px solid #c0392b;border-bottom:0}
.yg .yg-sky{position:relative;height:330px;overflow:hidden;border:2px solid var(--line,#8888);border-radius:14px;background:linear-gradient(#1a5fb41f,#1a8f4c1f);margin:8px 0}.yg .yg-sky button{position:absolute;top:0;width:31%;padding:8px 6px;font-size:15px;line-height:1.2;text-align:center;overflow-wrap:anywhere;touch-action:manipulation}
@media(prefers-reduced-motion:reduce){.yg .yg-wheel svg{transition:none}}`;

/* ---------- 1. Escape room ---------- */
const escape={id:"escape",n:()=>T("Escape room","Seomra éalaithe"),i:()=>T("Open four locks. Each one gives you a digit for the door code. A wrong answer adds 10 seconds.","Oscail ceithre ghlas. Tugann gach ceann digit duit do chód an dorais. Cuireann freagra mícheart 10 soicind leis an am."),
ok:d=>d.K.length>3,
play(box,d){const out=say(),list=h("ul","yg-door"),area=h("div"),nums=sh([1,2,3,4,5,6,7,8,9]).slice(0,4);let at=0,t0=0,pen=0;
const locks=T(["Meaning lock","Letter lock","Question lock","True or false lock"],["Glas na brí","Glas na litreacha","Glas na ceiste","Glas fíor nó bréagach"]);
const draw=()=>{list.innerHTML=[...locks,T("The door","An doras")].map((x,i)=>`<li class="${i<at?"yg-done":i===at?"yg-on":""}">${i<at?"🔓":i<4?"🔒":"🚪"} ${x}${i<at&&i<4?`: ${nums[i]}`:""}</li>`).join("")};
const open=()=>{at++;draw();out.innerHTML=ok(T(`The lock opens. Your digit is ${nums[at-1]}.`,`Osclaíonn an glas. Is é ${nums[at-1]} do dhigit.`));step()};
const wrong=()=>{pen+=10;out.innerHTML=no(T("That's not it. 10 seconds added.","Ní hé sin é. 10 soicind breise."))};
const pickOne=(q,labels)=>{area.innerHTML=`<p>${q.q}</p>`;const o=h("div","yg-opts");q.o.forEach((x,i)=>{const b=btn(labels?labels[i]:M(x),()=>{if(x===q.r)open();else{b.disabled=true;b.classList.add("yg-bad");wrong()}});o.append(b)});area.append(o)};
const jumble=x=>{const L=[...tidy(x.k)].filter(c=>/\p{L}/u.test(c)).map(c=>c.toLocaleUpperCase()),goal=L.join("");let mix=sh(L);for(let i=0;i<9&&mix.join("")===goal;i++)mix=sh(L);
area.innerHTML=`<p>${T("Put the letters in order. The clue is:","Cuir na litreacha in ord. Is é an leid ná:")} <b>${M(clue(x,d))}</b></p>`;const up=h("div","yg-tiles"),dn=h("div","yg-tiles");let got=[];
const show=()=>{up.textContent="";dn.textContent="";got.forEach((k,i)=>up.append(btn(E(mix[k]),()=>{got.splice(i,1);show()},"yg-sel")));mix.forEach((c,k)=>{if(!got.includes(k))dn.append(btn(E(c),()=>{got.push(k);show();if(got.length===mix.length){if(got.map(j=>mix[j]).join("")===goal)open();else wrong()}}))})};
show();area.append(up,dn,row(btn(T("Clear","Glan"),()=>{got=[];show()})))};
const step=()=>{const pool=sh(d.K);
if(at===0)return pickOne(ask(d,pool[0],"k"));
if(at===1){const w=pool.find(x=>wordy(x.k)&&!/[ '’-]/.test(tidy(x.k))&&tidy(x.k).length>3&&tidy(x.k).length<11);return w?jumble(w):pickOne(ask(d,pool[1],"m"))}
if(at===2)return pickOne(d.Q.length?quiz(sh(d.Q)[0]):ask(d,pool[2],"m"));
if(at===3){const x=pool[0],o=others(d,x,1,"m")[0],yes=!o||Math.random()<.5;const q={q:`${T("True or false?","Fíor nó bréagach?")} ${def({k:x.k,m:yes?x.m:o.m})}`,o:[true,false],r:yes};return pickOne(q,[T("True","Fíor"),T("False","Bréagach")])}
const up=Math.random()<.5,code=[...nums].sort((a,b)=>up?a-b:b-a).join("");area.innerHTML=`<p>${T(`A note on the door says: <b>put your digits in order, ${up?"smallest":"biggest"} first.</b>`,`Tá nóta ar an doras: <b>cuir na digití in ord, an ceann is ${up?"lú":"mó"} ar dtús.</b>`)}</p>`;
const i=h("input");i.type="text";i.inputMode="numeric";i.maxLength=4;i.autocomplete="off";i.style.width="7em";i.setAttribute("aria-label",T("Door code","Cód an dorais"));
const go=()=>{if(i.value.trim()!==code)return wrong();at=5;draw();const s=Math.round((performance.now()-t0)/1000)+pen;area.textContent="";out.innerHTML=ok(T(`You escaped in ${s} seconds!`,`D'éalaigh tú! Am: ${s} soicind.`));area.append(row(btn(T("Play again","Imir arís"),()=>{box.textContent="";escape.play(box,d)},"yg-go")))};
i.addEventListener("keydown",e=>{e.stopPropagation();if(e.key==="Enter")go()});area.append(row(i,btn(T("Open the door","Oscail an doras"),go,"yg-go")))};
box.append(list,out,area);draw();area.append(btn(T("Start","Tosaigh"),()=>{t0=performance.now();step()},"yg-go"))}};

/* ---------- 2. Mini crossword ---------- */
const lay=(W)=>{/* W: [{x, s}] ; tries many orders, keeps the grid with most words */
let best=null;for(let tr=0;tr<70;tr++){const ws=sh(W).sort((a,b)=>tr%2?0:b.s.length-a.s.length),g=new Map,put=[],key=(r,c)=>r+","+c;let r0=0,r1=0,c0=0,c1=0;
const fits=(s,r,c,dn)=>{const R=i=>dn?r+i:r,C=i=>dn?c:c+i,n=s.length;if(g.has(key(R(-1),C(-1)))||g.has(key(R(n),C(n))))return 0;if(Math.max(r1,R(n-1))-Math.min(r0,r)>9||Math.max(c1,C(n-1))-Math.min(c0,c)>9)return 0;let x=0;
for(let i=0;i<n;i++){const a=g.get(key(R(i),C(i)));if(a){if(a!==s[i])return 0;x++}else if(dn?g.has(key(R(i),C(i)-1))||g.has(key(R(i),C(i)+1)):g.has(key(R(i)-1,C(i)))||g.has(key(R(i)+1,C(i))))return 0}return x<n?x:0};
const add=(w,r,c,dn)=>{[...w.s].forEach((ch,i)=>g.set(dn?key(r+i,c):key(r,c+i),ch));const n=w.s.length-1;r0=Math.min(r0,r);c0=Math.min(c0,c);r1=Math.max(r1,dn?r+n:r);c1=Math.max(c1,dn?c:c+n);put.push({...w,r,c,dn})};
add(ws[0],0,0,false);for(const w of ws.slice(1)){if(put.length>5)break;let b=null;for(const p of put)for(let i=0;i<p.s.length;i++)for(let j=0;j<w.s.length;j++)if(p.s[i]===w.s[j]){const dn=!p.dn,r=dn?p.r-j:p.r+i,c=dn?p.c+i:p.c-j,f=fits(w.s,r,c,dn);if(f&&(!b||f+Math.random()>b.f))b={f:f+Math.random(),r,c,dn}}if(b)add(w,b.r,b.c,b.dn)}
const score=put.length*100-(r1-r0+1)*(c1-c0+1);if(!best||score>best.score)best={score,put:put.map(p=>({...p,r:p.r-r0,c:p.c-c0})),rows:r1-r0+1,cols:c1-c0+1}}
return best};
const xwWords=d=>{const seen=new Set;return d.K.filter(x=>wordy(x.k)&&tidy(x.k).split(/[ \-–]/).length<4).map(x=>({x,s:letters(x.k)})).filter(w=>w.s.length>2&&w.s.length<11&&!seen.has(w.s)&&seen.add(w.s))};
const cross={id:"cross",n:()=>T("Mini crossword","Mionchrosfhocal"),i:()=>T("Tap a clue, then type the word. Leave out spaces and accents.","Tapáil leid, ansin clóscríobh an focal. Fág amach spásanna agus sínte fada."),
ok:d=>{const w=xwWords(d);if(w.length<3)return false;return lay(w).put.length>2},
play(box,d){const G=lay(xwWords(d)),out=say(),grid=h("div","yg-xw"),cells=new Map;let cur=null;
const starts=[...new Set(G.put.map(p=>p.r*100+p.c))].sort((a,b)=>a-b);G.put.forEach(p=>{p.no=starts.indexOf(p.r*100+p.c)+1;p.cells=[...p.s].map((_,i)=>(p.dn?p.r+i:p.r)*100+(p.dn?p.c:p.c+i))});
grid.style.gridTemplateColumns=`repeat(${G.cols},minmax(0,40px))`;const at={};G.put.forEach(p=>p.cells.forEach((k,i)=>at[k]=p.s[i]));
const use=(p,i)=>{cur=p;cells.forEach((c,k)=>c.classList.toggle("yg-run",p.cells.includes(k)));G.put.forEach(q=>q.b.classList.toggle("yg-sel",q===p));if(i!==undefined){const c=cells.get(p.cells[Math.max(0,Math.min(p.cells.length-1,i))]);c.focus();c.select()}};
const done=()=>[...cells].every(([k,c])=>c.value===at[k]);
const win=()=>{if(!done())return;cells.forEach(c=>{c.classList.remove("yg-bad","yg-run");c.classList.add("yg-good")});out.innerHTML=ok(T("Finished! Every word is right.","Críochnaithe! Tá gach focal ceart."))};
for(const k of Object.keys(at).map(Number).sort((a,b)=>a-b)){const r=Math.floor(k/100),c=k%100,w=h("div","yg-c"),i=h("input");w.style.gridArea=`${r+1}/${c+1}`;i.autocomplete="off";i.setAttribute("autocapitalize","characters");i.spellcheck=false;i.setAttribute("aria-label",T(`Row ${r+1}, column ${c+1}`,`Ró ${r+1}, colún ${c+1}`));cells.set(k,i);
const mine=()=>G.put.filter(p=>p.cells.includes(k));
i.onfocus=()=>{if(!cur||!cur.cells.includes(k))use(mine()[0])};
i.onclick=()=>{const m=mine();if(m.length>1&&i._f)use(m[(m.indexOf(cur)+1)%m.length]);i._f=1;i.select()};i.onblur=()=>{i._f=0};
i.oninput=()=>{const v=[...i.value].filter(x=>/\p{L}/u.test(x)).pop();i.classList.remove("yg-good","yg-bad");i.value=v?fold(v)[0]:"";if(v)use(cur,cur.cells.indexOf(k)+1);win()};
i.addEventListener("keydown",e=>{e.stopPropagation();const mv={ArrowLeft:-1,ArrowRight:1,ArrowUp:-100,ArrowDown:100}[e.key];if(mv){const n=cells.get(k+mv);if(n){e.preventDefault();const p=G.put.find(q=>q.cells.includes(k+mv)&&q.dn===(Math.abs(mv)===100));if(p)use(p);n.focus();n.select()}}
else if(e.key==="Backspace"&&!i.value){e.preventDefault();const j=cur.cells.indexOf(k)-1;if(j>=0){cells.get(cur.cells[j]).value="";use(cur,j)}}});
const no=starts.indexOf(k)+1;w.append(i);if(no)w.append(h("small","",String(no)));grid.append(w)}
const cl=h("div","yg-clues");for(const dn of[false,true]){const L=G.put.filter(p=>p.dn===dn).sort((a,b)=>a.no-b.no);if(!L.length)continue;const s=h("div","",`<b class="yg-t">${dn?T("Down","Síos"):T("Across","Trasna")}</b>`);L.forEach(p=>{const len=tidy(p.x.k).split(/[ \-–]+/).map(w=>letters(w).length).join(", ");p.b=btn(`<b>${p.no}.</b> ${M(clue(p.x,d))} (${len})`,()=>use(p,0));s.append(p.b)});cl.append(s)}
box.append(grid,row(btn(T("Check","Seiceáil"),()=>{let bad=0,left=0;cells.forEach((c,k)=>{c.classList.remove("yg-good","yg-bad");if(!c.value)left++;else if(c.value===at[k])c.classList.add("yg-good");else{c.classList.add("yg-bad");bad++}});out.innerHTML=bad?no(T("The red letters aren't right yet.","Níl na litreacha dearga ceart fós.")):left?ok(T("Right so far. Keep going.","Ceart go dtí seo. Lean ort.")):"";win()},"yg-go"),
btn(T("Give me a letter","Tabhair litir dom"),()=>{const p=cur&&cur.cells.some(k=>cells.get(k).value!==at[k])?cur:G.put.find(q=>q.cells.some(k=>cells.get(k).value!==at[k]));if(!p)return;const j=p.cells.findIndex(k=>cells.get(k).value!==at[k]);const c=cells.get(p.cells[j]);c.value=at[p.cells[j]];c.classList.remove("yg-bad");use(p,j);win()}),btn(T("New crossword","Crosfhocal nua"),()=>{box.textContent="";cross.play(box,d)})),out,cl)}};

/* ---------- 3. Mystery word ---------- */
const ABC={Russian:"АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ",Ukrainian:"АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ"};
const mystW=d=>{const A=ABC[d.lang]||"ABCDEFGHIJKLMNOPQRSTUVWXYZ";return d.K.filter(x=>{const s=letters(x.k);return wordy(x.k)&&s.length>3&&s.length<21&&[...s].every(c=>A.includes(c))})};
const mystery={id:"mystery",n:()=>T("Mystery word","Focal rúnda"),i:()=>T("Guess the key word one letter at a time. You have 7 lives. A clue costs one life.","Tomhais an focal, litir ar litir. Tá 7 mbeatha agat. Cosnaíonn leid beatha amháin."),
ok:d=>mystW(d).length>2,
play(box,d){let x,last,hit,lives,over;const w=h("div","yg-word"),out=say(),kb=h("div","yg-kb"),cl=h("div","vbox"),lv=h("div","vout");w.setAttribute("role","img");const L=[...(ABC[d.lang]||"ABCDEFGHIJKLMNOPQRSTUVWXYZ")],keys=new Map;
const shown=c=>!/\p{L}/u.test(c)||[...fold(c)].some(y=>hit.has(y));
const draw=()=>{const W=tidy(x.k).split(" ");w.innerHTML=W.map(s=>`<span>${[...s].map(c=>/\p{L}/u.test(c)?`<i>${shown(c)||over?E(c.toLocaleUpperCase()):"&nbsp;"}</i>`:`<b>${E(c)}</b>`).join("")}</span>`).join("");w.setAttribute("aria-label",W.map(s=>[...s].map(c=>shown(c)||over?c:T("blank","folamh")).join(" ")).join(", "));lv.innerHTML=`${T("Lives","Beathaí")}: ${lives} <span aria-hidden="true">${"❤️".repeat(lives)}</span>`};
const end=won=>{over=1;keys.forEach(b=>b.disabled=true);cb.disabled=true;draw();out.innerHTML=(won?ok(T("You got it!","D'éirigh leat!")):no(T("Out of lives.","Níl beatha fágtha.")))+" "+def(x)};
const lose=()=>{lives--;draw();if(!lives)end(0)};
const guess=c=>{const b=keys.get(c);if(over||!b||b.disabled)return;b.disabled=true;if(letters(x.k).includes(c)){hit.add(c);b.classList.add("yg-good");draw();if([...tidy(x.k)].every(shown))end(1)}else{b.classList.add("yg-bad");lose()}};
L.forEach(c=>{const b=btn(c,()=>guess(c));keys.set(c,b);kb.append(b)});kb.addEventListener("keydown",e=>{const c=e.key.length===1?fold(e.key):"";if(keys.has(c)&&!e.ctrlKey&&!e.metaKey){e.stopPropagation();guess(c)}});
const cb=btn(T("Show the clue (−1 life)","Taispeáin an leid (−1 bheatha)"),()=>{cl.hidden=false;cb.disabled=true;lose()});
const neu=()=>{const p=mystW(d);do x=p[ri(p.length)];while(x===last);last=x;hit=new Set;lives=7;over=0;keys.forEach(b=>{b.disabled=false;b.className=""});cb.disabled=false;cl.hidden=true;cl.innerHTML=M(clue(x,d));out.textContent="";draw()};
neu();box.append(w,lv,cl,out,kb,row(cb,btn(T("New word","Focal nua"),neu)))}};

/* ---------- 4. Don't say it ---------- */
const STOP=new Set("about above after again against along also another around because been before being below between both cannot could does doing done down during each either enough even every from gets give given goes have having here into itself just kind like made make makes many might more most much must near need never none only onto other others over part people same shall should show shows some something someone such than that their them then there these they thing things this those through time together under until upon used uses using very want were what when where which while whole whose will with within without would your agus amach aige aici acu anseo ansin atá bhfuil bheith bhíonn cad chuid chun déanamh dhéanamh duine féidir gach idir isteach leis léir maidir mar mhaith níos nuair ortha raibh roimh rud ruda rudaí sin seo siad thar tríd uair uile eile ndéantar déantar úsáidtear bíonn nach agat féin".split(" "));
const taboo=(x,d)=>{if(d.lang)return[P(x.m)];const kw=lo(tidy(x.k)).split(/[^\p{L}]+/u).filter(w=>w.length>3),out=[];const add=s=>(lo(P(s)).match(/\p{L}{4,}/gu)||[]).sort((a,b)=>b.length-a.length).forEach(w=>{if(!STOP.has(w)&&!kw.some(k=>k.slice(0,5)===w.slice(0,5))&&!out.some(o=>o.slice(0,5)===w.slice(0,5)))out.push(w)});add(x.m);const n=out.length;if(n<2)add(d.title);return out.slice(0,4)};
const dont={id:"dont",n:()=>T("Don't say it","Ná habair é"),i:d=>d.lang?T(`For two or more. Get your partner to say the word on the card. Describe it in ${d.lang}, or mime it. Don't say the word or its English.`,`Do bheirt nó níos mó. Faigh do pháirtí chun an focal ar an gcárta a rá. Déan cur síos air, nó déan mím. Ná habair an focal ná an Béarla.`):T("For two or more. Describe the word so that your partner can guess it, but don't say the word or anything on the list. You have 60 seconds.","Do bheirt nó níos mó. Déan cur síos ar an bhfocal chun go dtomhaisfidh do pháirtí é, ach ná habair an focal féin ná aon rud ar an liosta. Tá 60 soicind agat."),
ok:d=>d.K.length>3,
play(box,d){const top=h("div","vout"),card=h("div","yg-cardw"),out=say();let deck=[],x,pts,left,id;top.hidden=card.hidden=true;
const next=()=>{if(!deck.length){const l=x;deck=sh(d.K);if(deck[deck.length-1]===l&&deck.length>1)deck.unshift(deck.pop())}x=deck.pop();const w=taboo(x,d);card.innerHTML=`<p class="yg-big">${M(x.k)}</p>${w.length?`<b>${T("Don't say:","Ná habair:")}</b><ul>${w.map(y=>`<li>🚫 ${E(y)}</li>`).join("")}</ul>`:""}`};
const tick=()=>{top.innerHTML=`<b>${left}</b> ${T("seconds left","soicind fágtha")} · ${T("Points","Pointí")}: <b>${pts}</b>`};
const stop=()=>{clearInterval(id);card.hidden=play.hidden=top.hidden=true;st.hidden=false;st.innerHTML=T("Next player","An chéad imreoir eile");out.innerHTML=ok(T(`Time's up! You scored ${pts}.`,`Tá an t-am istigh! Do scór: ${pts}.`))};
const st=btn(T("Start 60 seconds","Tosaigh 60 soicind"),()=>{clearInterval(id);pts=0;left=60;st.hidden=true;top.hidden=card.hidden=play.hidden=false;out.textContent="";next();tick();id=setInterval(()=>{if(!box.isConnected||!top.isConnected)return clearInterval(id);left--;if(left<=0)stop();else tick()},1000)},"yg-go");
const play=row(btn(T("They got it (+1)","Fuair siad é (+1)"),()=>{pts++;tick();next()},"yg-go"),btn(T("You said it (−1)","Dúirt tú é (−1)"),()=>{pts--;tick();next()}),btn(T("Skip","Léim thairis"),next));play.hidden=true;
box.append(top,card,play,out,row(st))}};

/* ---------- 5. Find the four ---------- */
const topics=()=>(typeof DATA!=="undefined"&&DATA.t)||globalThis.JT||[];
const strangers=d=>{/* key words of other topics that don't turn up in this one */
const here=lo(P(JSON.stringify([d.title,d.c.u.k,d.c.u.n,d.c.u.q,d.c.u.o,d.c.u.e]))),mine=d.K.flatMap(x=>lo(P(x.k)).match(/\p{L}{4,}/gu)||[]),out=[],T0=d.c.t,all=topics().filter(t=>t!==T0),far=all.filter(t=>t.s!==T0.s);
for(const t of[...sh(far),...sh(all.filter(t=>t.s===T0.s))]){if(out.length>7)break;let u;try{u=B.uni(t).u}catch(e){continue}
let n=0;for(const x of sh(clean(u.k||[]))){if(n>1||out.length>7)break;const w=lo(P(x.k)),tk=w.match(/\p{L}{4,}/gu)||[];if(w.length>32||here.includes(w)||tk.some(y=>mine.some(z=>z.slice(0,5)===y.slice(0,5)))||out.some(y=>same(y.k,x.k)))continue;out.push(x);n++}}return out};
const sorts=d=>{const g={};(d.c.u.so||[]).forEach(x=>{if(P(x.x).length<60)(g[x.r]=g[x.r]||new Set).add(x.x)});const k=Object.keys(g);return k.filter(r=>g[r].size>3&&k.reduce((s,y)=>s+(y===r?0:g[y].size),0)>3).map(r=>({r,yes:[...g[r]],no:k.filter(y=>y!==r).flatMap(y=>[...g[y]]).filter(y=>!g[r].has(y))}))};
const four={id:"four",n:()=>T("Find the four","Aimsigh na ceithre cinn"),i:()=>T("Four of these belong together. Tap the four, then check. You have 4 tries.","Baineann ceithre cinn díobh seo le chéile. Tapáil na ceithre cinn, ansin seiceáil. Tá 4 iarracht agat."),
ok:d=>d.K.filter(x=>P(x.k).length<33).length>3&&strangers(d).length>4,
play(box,d){const S=sorts(d),z=S.length&&Math.random()<.5?S[ri(S.length)]:null;let yes,bad,head;
if(z){yes=sh(z.yes).slice(0,4).map(k=>({k}));bad=sh(z.no).slice(0,8).map(k=>({k}));head=`${T("Find the four that go with","Aimsigh na ceithre cinn a théann le")}: <b>${M(z.r)}</b>`}
else{yes=sh(d.K.filter(x=>P(x.k).length<33)).slice(0,4);bad=strangers(d);head=`${T("Find the four from this topic","Aimsigh na ceithre cinn ón topaic seo")}: <b>${E(d.title)}</b>`}
const sel=new Set,g=h("div","yg-four"),out=say(),all=sh([...yes,...bad]),bs=new Map;let tries=4;
all.forEach(x=>{const b=btn(M(x.k),()=>{if(sel.has(x))sel.delete(x);else if(sel.size<4)sel.add(x);else{out.textContent=T("You have four already. Tap one to take it out.","Tá ceithre cinn agat cheana. Tapáil ceann chun é a bhaint.");return}b.classList.toggle("yg-sel",sel.has(x));b.setAttribute("aria-pressed",sel.has(x));chk.disabled=sel.size!==4});b.setAttribute("aria-pressed","false");bs.set(x,b);g.append(b)});
const end=won=>{chk.disabled=true;bs.forEach((b,x)=>{b.disabled=true;b.classList.remove("yg-sel");if(yes.includes(x))b.classList.add("yg-good")});out.innerHTML=(won?ok(T("That's the four!","Sin iad na ceithre cinn!")):no(T("Out of tries. The four are in green.","Níl aon iarracht fágtha. Tá na ceithre cinn i nglas.")))+(yes[0].m?yes.map(x=>`<br>${def(x)}`).join(""):"")};
const chk=btn(T("Check","Seiceáil"),()=>{const n=[...sel].filter(x=>yes.includes(x)).length;if(n===4)return end(1);tries--;if(!tries)return end(0);out.innerHTML=no(T(`${n} of your four ${n===1?"is":"are"} right.`,`Tá ${n} as 4 ceart.`))+" "+T(`${tries} ${tries===1?"try":"tries"} left.`,`Iarrachtaí fágtha: ${tries}.`)},"yg-go");chk.disabled=true;
box.append(h("p","",head),g,out,row(chk,btn(T("New puzzle","Ceann nua"),()=>{box.textContent="";four.play(box,d)})))}};

/* ---------- 6. Spot the slip ---------- */
const slip={id:"slip",n:()=>T("Spot the slip","Aimsigh an botún"),i:()=>T("One of these has a mistake in it. Tap the one that's wrong. There are five rounds.","Tá botún i gceann amháin díobh seo. Tapáil an ceann atá mícheart. Tá cúig bhabhta ann."),
ok:d=>d.K.length>3,
play(box,d){let r=0,pts=0,last;const area=h("div"),out=say();
const make=()=>{const Q=d.Q.filter(q=>P(q.q).length<150);if(Q.length>3&&Math.random()<.5){const p=sh(Q).slice(0,4),b=p[0],line=(q,a)=>`${M(q.q)} <b>${M(a)}</b>`;return{L:sh(p.map(q=>({s:line(q,q===b?sh(b.w)[0]:q.r),bad:q===b}))),fix:line(b,b.r)}}
const pool=sh(d.K);let b=pool[0]===last?pool[1]:pool[0];const o=others(d,b,1,"m")[0];if(!o)return null;last=b;const rest=pool.filter(x=>x!==b&&x!==o).sort((x,y)=>same(x.m,o.m)-same(y.m,o.m)).slice(0,3);return{L:sh([{s:def({k:b.k,m:o.m}),bad:true},...rest.map(x=>({s:def(x)}))]),fix:def(b)}};
const go=()=>{let m=null;for(let i=0;i<8&&!m;i++)m=make();if(!m)return;r++;out.innerHTML=T(`Round ${r} of 5`,`Babhta ${r} as 5`);area.textContent="";const o=h("div","yg-opts");let over=0;m.L.forEach(x=>{const b=btn(x.s,()=>{if(over)return;over=1;if(x.bad)pts++;[...o.children].forEach((c,i)=>{c.disabled=true;if(m.L[i].bad)c.classList.add(x.bad?"yg-good":"yg-bad")});
out.innerHTML=(x.bad?ok(T("Well spotted!","Maith thú!")):no(T("That one is right. The slip is in red.","Tá an ceann sin ceart. Tá an botún i ndearg.")))+`<br>${T("It should be:","Seo an leagan ceart:")} ${m.fix}`+(r===5?`<br><b>${T("Score","Scór")}: ${pts}/5</b>`:"");
area.append(row(btn(r<5?T("Next round","An chéad bhabhta eile"):T("Play again","Imir arís"),()=>{if(r===5)r=pts=0;go()},"yg-go")))});o.append(b)});area.append(o)};
box.append(area,out);go()}};

/* ---------- 7. Spin a challenge ---------- */
const spin={id:"spin",n:()=>T("Spin a challenge","Cas an roth"),i:()=>T("Spin the wheel for a key word and a challenge. Play alone, in pairs or as a class.","Cas an roth chun eochairfhocal agus dúshlán a fháil. Imir leat féin, i mbeirteanna nó mar rang."),
ok:d=>d.K.length>3,
play(box,d){const G=d.lang?[["Translate",()=>T("Say what it means in English.","Abair cad is brí leis i mBéarla.")],["Act it",()=>T("Act it out. No words!","Léirigh é le geáitsí. Gan focal!")],["Draw it",()=>T("Draw it in 30 seconds.","Tarraing é i 30 soicind.")],["Sentence",()=>T(`Use it in a sentence in ${d.lang}.`,"Úsáid é in abairt.")],["Spell it",()=>T("Look away and spell it out loud.","Féach uaidh agus litrigh os ard é.")],["3 more",()=>T("Say three more words that go with it.","Abair trí fhocal eile a théann leis.")],["Ask it",()=>T(`Ask a question in ${d.lang} with this word in the answer.`,"Cuir ceist a bhfuil an focal seo sa fhreagra.")],["Link it",y=>T(`Use it in one sentence with “${M(y.k)}”.`,`Úsáid é in abairt amháin le “${M(y.k)}”.`)]]
:[[T("Explain","Mínigh"),()=>T("Explain it in one sentence, in your own words.","Mínigh é in abairt amháin, i d'fhocail féin.")],[T("Draw it","Tarraing"),()=>T("Draw it in 30 seconds. No words or numbers on the page.","Tarraing é i 30 soicind. Gan focail ná uimhreacha ar an leathanach.")],[T("Act it","Aisteoir"),()=>T("Act it out. No words!","Léirigh é le geáitsí. Gan focal!")],[T("Example","Sampla"),()=>T("Give an example, or say where you would meet it.","Tabhair sampla, nó abair cá bhfeicfeá é.")],[T("Teach it","Múin é"),()=>T("Teach it to someone for 30 seconds.","Múin do dhuine eile é ar feadh 30 soicind.")],[T("Link it","Nasc é"),y=>T(`Link it to “${M(y.k)}” in one sentence.`,`Nasc é le “${M(y.k)}” in abairt amháin.`)],[T("Ask it","Ceist"),()=>T("Make up a question with this as the answer.","Cum ceist arb é seo an freagra.")],[T("Exam","Scrúdú"),()=>T("Write a two-mark exam answer about it.","Scríobh freagra scrúdaithe dhá mharc faoi.")]];
const C=["#1a5fb4","#ffc83d","#1a8f4c","#d9480f"],n=G.length,w=h("div","yg-wheel"),out=say(),bx=h("div","vbox");bx.hidden=true;
const pt=(a,r)=>[(100+r*Math.sin(a)).toFixed(1),(100-r*Math.cos(a)).toFixed(1)].join(" ");
w.innerHTML=`<svg viewBox="0 0 200 200" aria-hidden="true">${G.map((g,i)=>{const a=(i-.5)*2*Math.PI/n,b=(i+.5)*2*Math.PI/n,y=i%4===1;return`<path d="M100 100L${pt(a,97)}A97 97 0 0 1 ${pt(b,97)}z" fill="${i%4===3?"#b33a0b":C[i%4]}" stroke="#fff" stroke-width="2"/><g transform="rotate(${i*360/n} 100 100)"><text x="100" y="30" text-anchor="middle" style="font:700 11.5px Lexend,system-ui,sans-serif;fill:${y?"#221a1f":"#fff"}">${E(g[0])}</text></g>`}).join("")}<circle cx="100" cy="100" r="13" fill="#fff" stroke="#221a1f" stroke-width="3"/></svg>`;
const sv=w.firstChild;let turn=0,x,last=-1;
const b=btn(T("Spin","Cas"),()=>{let i;do i=ri(n);while(i===last);last=i;const p=sh(d.K.filter(y=>y!==x));x=p[0];const y=p[1];turn+=1080+((360-i*360/n)-(turn%360)+360)%360;sv.style.transform=`rotate(${turn}deg)`;b.disabled=true;bx.hidden=true;out.textContent=T("Spinning…","Ag casadh…");
setTimeout(()=>{if(!box.isConnected)return;b.disabled=false;b.textContent=T("Spin again","Cas arís");out.textContent="";bx.hidden=false;bx.innerHTML=`<b style="font-size:24px">${M(x.k)}</b><br>${G[i][1](y)}<br>`;const s=btn(T("Show the meaning","Taispeáin an bhrí"),()=>{s.replaceWith(h("span","",M(x.m)))});s.style.marginTop="8px";bx.append(s)},still()?50:2700)},"yg-go");
box.append(w,row(b),out,bx)}};

/* ---------- 8. Word catch ---------- */
const catchW=d=>d.K.filter(x=>P(x.k).length<31);
const wcatch={id:"catch",n:()=>T("Word catch","Beir ar an bhfocal"),i:()=>T("Read the clue, then tap the right word before it lands. You have 3 lives. Catch 10 to win.","Léigh an leid, ansin tapáil an focal ceart sula dtuirlingíonn sé. Tá 3 bheatha agat. Beir ar 10 bhfocal chun an bua a fháil."),
ok:d=>catchW(d).length>3,
play(box,d){const cl=h("div","vbox"),sky=h("div","yg-sky"),out=say(),top=h("div","vout");cl.setAttribute("aria-live","polite");cl.hidden=sky.hidden=true;const pool={...d,K:catchW(d)};let pts,lives,x,fall=[],id=0,run=0;
const bar=()=>{top.innerHTML=`${T("Caught","Gafa")}: <b>${pts}</b>/10 · ${T("Lives","Beathaí")}: ${lives} <span aria-hidden="true">${"❤️".repeat(lives)}</span>`};
const end=()=>{run=0;cancelAnimationFrame(id);sky.textContent="";cl.hidden=sky.hidden=true;st.hidden=false;st.textContent=T("Play again","Imir arís");out.innerHTML=(pts>9?ok(T("You caught all 10!","Rug tú ar na 10 bhfocal!")):no(T(`Game over. You caught ${pts}.`,`Tá an cluiche thart. Focail gafa: ${pts}.`)))+(lives?"":`<br>${def(x)}`)};
const miss=()=>{lives--;bar();out.innerHTML=no(T("Missed:","Chaill tú:"))+" "+def(x);if(lives)wave();else end()};
const wave=()=>{const p=sh(pool.K);x=p[0]===x?p[1]:p[0];cl.innerHTML=M(clue(x,d));sky.textContent="";const secs=Math.max(5,10-pts*.45);
fall=sh([x,...others(pool,x,2,"k")]).map((w,i)=>{const b=btn(M(w.k),()=>{if(!run)return;if(w===x){pts++;bar();out.innerHTML=ok(T("Caught!","Rug tú air!"))+" "+def(x);if(pts>9)end();else wave()}else miss()});b.style.left=1.5+i*33+"%";sky.append(b);return{b,w,y:still()?90:-60-ri(70),v:(330+90)/secs}});fall.forEach(f=>f.b.style.transform=`translateY(${f.y}px)`)};
const loop=now=>{if(!run||!sky.isConnected){run=0;return}const dt=Math.min(.05,(now-loop.t)/1000);loop.t=now;if(!still()){for(const f of fall){f.y+=f.v*dt;f.b.style.transform=`translateY(${f.y}px)`}const f=fall.find(z=>z.w===x);if(f&&f.y>330)miss()}id=requestAnimationFrame(loop)};
const st=btn(T("Start","Tosaigh"),()=>{pts=0;lives=3;run=1;st.hidden=true;cl.hidden=sky.hidden=false;out.textContent="";bar();wave();loop.t=performance.now();id=requestAnimationFrame(loop)},"yg-go");
box.append(top,cl,sky,out,row(st))}};

/* ---------- choosing and showing two games ---------- */
const GAMES=[escape,cross,mystery,dont,four,slip,spin,wcatch];
const hidden=(x,t)=>!!x.h&&globalThis.hl_!==undefined&&!globalThis.hl_&&!(t&&t.h);
const clean=(k,t)=>{const a=new Set,b=new Set;return(k||[]).filter(x=>{if(!x||!x.k||!x.m||hidden(x,t))return false;const p=lo(P(x.k)),q=lo(P(x.m));if(!p||!q||p===q||p.length>45||q.length>259||a.has(p)||b.has(q))return false;a.add(p);b.add(q);return true})};
const info=c=>({c,title:c.title,lang:c.lang||"",K:clean(c.u.k,c.t),Q:(c.u.q||[]).filter(q=>q.q&&q.r!==undefined&&Array.isArray(q.w)&&q.w.length&&!q.p&&!hidden(q,c.t))});
const day=()=>{const n=new Date;return Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/864e5)};
/* each topic has its own order of games; the pair moves on every day, and with the swap button */
const order=(d)=>{const id=String(d.c.t.slug||d.c.t.id||d.title);let s=7;for(const ch of id)s=(s*31+ch.charCodeAt(0))>>>0;const a=GAMES.filter(g=>{try{return g.ok(d)}catch(e){return false}});for(let i=a.length-1;i>0;i--){s=(s*1103515245+12345)>>>0;const j=(s>>>8)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return{a,s:s%997}};
const pair=(o,n)=>{const L=o.a.length,i=(((o.s+n)*2)%L+L)%L;return[o.a[i],o.a[(i+1)%L]]};
let styled=false;const dress=()=>{if(!styled){const s=h("style");s.textContent=css;doc.head.append(s);styled=true}};
const mount=(el,c,ga)=>{GA=!!ga;const d=info(c),o=order(d);if(o.a.length<2)throw new Error("not enough games for this topic");
dress();
let n=day();const top=h("div","yg-top"),area=h("div");el.textContent="";
const show=()=>{area.textContent="";pair(o,n).forEach(g=>{const s=h("section","yg ygs-"+g.id),b=h("div");s.append(h("h4","",E(g.n())),h("p","",E(g.i(d))),b);area.append(s);try{g.play(b,d)}catch(e){console.error(e);s.remove()}})};
top.append(h("span","",T("The two games here change every day.","Athraíonn an dá chluiche anseo gach lá.")));
if(o.a.length>2)top.append(btn(T("Swap for two other games","Malartaigh iad ar dhá chluiche eile"),()=>{n++;show();const f=area.querySelector("h4");if(f){f.tabIndex=-1;f.focus({preventScroll:true})}}));
el.append(top,area);show()};
globalThis.YERRAGAMES={mount,order:c=>order(info(c)).a.map(g=>g.id),/* one game on its own, as "Surprise me" on the front page does */
play:(id,el,c,ga)=>{GA=!!ga;dress();const g=GAMES.find(x=>x.id===id),d=info(c),s=h("section","yg ygs-"+id),b=h("div");s.append(h("p","",E(g.i(d))),b);el.append(s);g.play(b,d)}};
})();

/* The drawing pad page. data.js holds the words and exercises.
   The drawing is one see-through canvas (#art) over the paper and guides. A stroke is stamped into S, given its grain and
   colour in T, and laid over PREV, the drawing as it was before the stroke, so only the changed part is redrawn. */
(()=>{"use strict";
const GA=/[?&]ga\b/.test(location.search),T=p=>p[GA?1:0],W=k=>T(PADW[k]),root=document.getElementById("pad"),$=s=>root.querySelector(s);
document.title=W("title")+" - Yerra";
if(GA){document.documentElement.lang="ga";[["n0","Baile Yerra","../"],["n1","Ealaín na Sraithe Sóisearaí (Béarla)","../junior-cycle-art/"],["n2","Ealaín na hArdteiste","../ealain-ardteist/"],["n3","English","./"]].forEach(([i,t,h])=>{const a=document.getElementById(i);a.textContent=t;a.href=h});document.getElementById("n3").lang="en"}

/* ---------- tools ---------- */
/* tip: stamp shape; gap: stamp spacing as part of the size; flow: how much each stamp lays down; press: how far pressure changes [size, flow] */
const TOOLS={
pencil:{tip:"pencil",gap:.16,flow:.42,press:[.35,1],grain:.75,max:1,size:8,range:[2,60],col:"#2b2b2e",icon:'<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>'},
charcoal:{tip:"charcoal",gap:.1,flow:.3,press:[.5,.9],grain:1,max:.95,size:34,range:[8,120],col:"#1d1b1c",icon:'<path d="M5 19L15 5l5 3-10 14zM3 14c2-1 3-3 2-6"/>'},
ink:{gap:.08,flow:1,press:[1,0],grain:0,max:1,size:8,range:[2,50],col:"#14213d",icon:'<path d="M12 3l5 8-5 10-5-10zM12 21v-9"/><circle cx="12" cy="11" r="1.4"/>'},
paint:{tip:"bristle",gap:.05,flow:.5,press:[.6,.5],grain:0,max:1,size:50,range:[10,160],col:"#cd1c3e",icon:'<path d="M20 3c-6 3-9 6-11 10l3 3c4-2 7-6 8-13zM8 14c-3 0-3 4-5 6 4 1 8 0 8-3"/>'},
wash:{tip:"wash",gap:.08,flow:.5,press:[.6,.2],grain:.25,max:.42,blend:"multiply",size:90,range:[20,220],col:"#1c4eb8",icon:'<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11zM9 15c0 2 1 3 3 3"/>'},
smudge:{gap:.12,size:50,range:[16,140],press:[.3,.5],max:.75,icon:'<path d="M9 21c-3-2-5-5-5-8l3 1V5a2 2 0 0 1 4 0v6l6 1c2 1 2 3 1 9"/>'},
eraser:{tip:"wash",gap:.1,flow:.6,press:[.4,.5],grain:0,max:1,blend:"destination-out",size:50,range:[8,200],icon:'<path d="M4 15L14 5l6 6-9 9H8zM9 10l6 6M11 20h9"/>'}};
const RULER='<path d="M3 16L16 3l5 5L8 21zM7 12l2 2M10 9l3 3M13 6l2 2"/>';
const COLS=["#14213d","#2b2b2e","#7b7b80","#ffffff","#cd1c3e","#ee7a1f","#fcd818","#4c8b3b","#17616b","#1c4eb8","#6c3c97","#e58fa9","#8a5533","#e7bd94"];
const PAPERS=["#ffffff","#f7eedb","#c9c5c1","#2a2829"];
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const mk=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c};
const tips={},tip=n=>{if(tips[n])return tips[n];const c=mk(128,128),x=c.getContext("2d");
 if(n==="bristle"){for(let i=0;i<150;i++){const a=rnd()*6.283,r=Math.sqrt(rnd())*56;x.globalAlpha=.25+rnd()*.75;x.beginPath();x.arc(64+Math.cos(a)*r,64+Math.sin(a)*r,3+rnd()*5,0,7);x.fill()}}
 else{const g=x.createRadialGradient(64,64,0,64,64,64),e={pencil:.6,charcoal:.7,wash:.78,soft:0}[n];g.addColorStop(0,"#000");if(e)g.addColorStop(e,"#000");g.addColorStop(1,"#0000");x.fillStyle=g;x.fillRect(0,0,128,128);
  const holes={pencil:60,charcoal:190}[n]||0;x.globalCompositeOperation="destination-out";for(let i=0;i<holes;i++){x.globalAlpha=rnd()*.8;x.beginPath();x.arc(rnd()*128,rnd()*128,2+rnd()*6,0,7);x.fill()}}
 return tips[n]=c};
/* paper grain: how much of the mark the paper takes at each point */
const grains={},grain=k=>{if(grains[k])return grains[k];const n=256,c=mk(n,n),x=c.getContext("2d"),d=x.createImageData(n,n),v=new Float32Array(n*n),at=(i,j)=>v[((j+n)%n)*n+(i+n)%n];for(let i=0;i<v.length;i++)v[i]=rnd();
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const s=(at(i,j)*2+at(i+1,j)+at(i-1,j)+at(i,j+1)+at(i,j-1))/6;d.data[(j*n+i)*4+3]=255*Math.min(1,Math.max(.06,1-k+k*((s-.5)*2.3+.6)))}
 x.putImageData(d,0,0);return grains[k]=c};

/* ---------- saved drawings, on this device only ---------- */
const db=(mode,fn)=>new Promise((ok,no)=>{const o=indexedDB.open("yerra-drawing-pad",1);o.onupgradeneeded=()=>o.result.createObjectStore("d");o.onerror=()=>no(o.error);o.onsuccess=()=>{const t=o.result.transaction("d",mode),r=fn(t.objectStore("d"));t.oncomplete=()=>{o.result.close();ok(r.result)};t.onerror=t.onabort=()=>{o.result.close();no(t.error)}}});

/* ---------- first screen ---------- */
let pad=null;
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
function home(){root.innerHTML=`<div class="intro"><h1>${W("title")}</h1><p>${W("intro")}</p></div><div class="cards">${EXERCISES.map(e=>`<a class="ex" href="#${e.id}"><svg viewBox="0 200 1200 800" aria-hidden="true">${e.pic()}</svg><div><b>${esc(T(e.t))}</b><span>${esc(T(e.d))}</span></div></a>`).join("")}</div><p class="about">${W("about")}</p>`}

/* ---------- drawing screen ---------- */
function open(ex){
let w=1200,h=1200;if(ex.id==="free")[w,h]=innerWidth>innerHeight?[1600,1200]:[1200,1600];
let tool=ex.tool,step=0,ruler=!!ex.ruler,guides=true,answer=false,hidden=!!ex.blind,paper=PAPERS[0],fingers=true,parts={},stroke=null,raf=0,dirty=null,live=true,saveT=0,touched=false,changed=false;
const set={};for(const k in TOOLS)set[k]={size:TOOLS[k].size,str:1,col:TOOLS[k].col};if(ex.size)set[tool].size=ex.size;
const undo=[],redo=[];
const TB=k=>`<button type="button" data-tool="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${TOOLS[k].icon}</svg>${W(k)}</button>`;
root.innerHTML=`<div class="work${hidden?" blind":""}"><section class="a"><div class="head"><a class="back" href="#">${W("all")}</a><h1>${esc(T(ex.t))}</h1></div>${ex.steps?`<div class="step"><small></small><p aria-live="polite"></p><div class="row"><button type="button" data-do="prev">${W("prev")}</button><button type="button" class="go" data-do="next">${W("next")}</button></div></div>`:""}${ex.ref?`<div class="ref"><svg viewBox="0 0 1200 1200" aria-hidden="true">${ex.pic()}</svg><span>${W("example")}</span></div>`:""}</section>
<section class="b"><div class="row acts">${["undo","redo","clear"].map(k=>`<button type="button" data-do="${k}">${W(k)}</button>`).join("")}${ex.steps&&!ex.blind?`<button type="button" data-do="guides">${W("guides")}</button>`:""}${ex.answer?`<button type="button" data-do="compare">${W("compare")}</button>`:""}${ex.blind?`<button type="button" class="gold" data-do="show">${W("show")}</button>`:""}${ex.check?`<button type="button" class="gold" data-do="check">${W("check")}</button>`:""}<button type="button" data-do="save">${W("save")}</button></div>
<div class="stage"><svg id="under" aria-hidden="true"></svg><canvas id="art" role="img" aria-label="${esc(T(ex.t))}"></canvas><svg id="over" aria-hidden="true"></svg></div><div class="msg" role="status"></div></section>
<section class="c"><div class="tools" role="group">${Object.keys(TOOLS).map(TB).join("")}<button type="button" data-do="ruler"><svg viewBox="0 0 24 24" aria-hidden="true">${RULER}</svg>${W("ruler")}</button></div>
<label class="sl"><span>${W("size")}</span><input type="range" id="size" min="0" max="100"></label><label class="sl"><span>${W("strength")}</span><input type="range" id="str" min="10" max="100"></label>
<div class="colours"><div class="cols">${COLS.map(c=>`<button type="button" data-col="${c}" style="background:${c}" aria-label="${c}"></button>`).join("")}</div><label class="own"><input type="color" id="own"><span>${W("own")}</span></label></div>
<details${ex.mix?' open class="first"':""}><summary>${W("mix")}</summary><p>${W("mixhow")}</p><div class="pots">${Object.keys(POTS).map(k=>`<button type="button" data-pot="${k}"><i style="background:${cssRGB(POTS[k])}"></i><span></span></button>`).join("")}</div><div class="row" style="margin-top:10px"><div class="dish"></div><button type="button" data-do="usemix">${W("usemix")}</button><button type="button" data-do="clean">${W("clean")}</button></div></details>
${ex.id==="free"?`<div class="row"><span>${W("paper")}</span>${PAPERS.map(c=>`<button type="button" data-paper="${c}" style="background:${c};width:44px" aria-label="${W("paper")} ${c}"></button>`).join("")}</div>`:""}</section></div>`;
const art=$("#art"),A=art.getContext("2d"),stage=$(".stage"),msg=$(".msg"),S=mk(1,1),TT=mk(1,1),PREV=mk(1,1),s=S.getContext("2d"),t=TT.getContext("2d"),pv=PREV.getContext("2d");
const fit=()=>{for(const c of[art,S,TT,PREV]){c.width=w;c.height=h}stage.style.setProperty("--r",w/h);["#under","#over"].forEach(q=>$(q).setAttribute("viewBox",`0 0 ${w} ${h}`))};fit();

/* what the buttons show */
const colourWords=GA?["dúghorm","dubh","liath","bán","dearg","oráiste","buí","glas","glasghorm","gorm","corcairghorm","bándearg","donn","dath craicinn éadrom"]:["navy","black","grey","white","red","orange","yellow","green","teal","blue","violet","pink","brown","light tan"];
root.querySelectorAll("[data-col]").forEach((b,i)=>b.setAttribute("aria-label",colourWords[i]));
const press=(q,on)=>{const b=$(q);if(b)b.setAttribute("aria-pressed",on)};
const toSl=k=>{const[a,b]=TOOLS[k].range;return Math.sqrt((set[k].size-a)/(b-a))*100},fromSl=(k,v)=>{const[a,b]=TOOLS[k].range;return a+(b-a)*(v/100)**2};
function show(){root.querySelectorAll("[data-tool]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.tool===tool));press("[data-do=ruler]",ruler);press("[data-do=guides]",guides);press("[data-do=compare]",answer);
 $("#size").value=toSl(tool);$("#str").value=set[tool].str*100;const col=set[tool].col;$(".colours").style.display=col?"":"none";if(col){root.querySelectorAll("[data-col]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.col===col));$("#own").value=col}
 root.querySelectorAll("[data-paper]").forEach(b=>b.style.outline=b.dataset.paper===paper?"4px solid var(--link)":"");stage.style.background=paper;
 $("[data-do=undo]").disabled=!undo.length;$("[data-do=redo]").disabled=!redo.length;
 if(ex.steps){$(".step small").textContent=`${W("step")} ${step+1} ${W("of")} ${ex.steps.length}`;const p=$(".step p"),x=T(ex.steps[step]);if(p.textContent!==x)p.textContent=x;$("[data-do=prev]").disabled=!step;$("[data-do=next]").disabled=step===ex.steps.length-1;$("#under").innerHTML=guides?ex.guide(step,T):"";$("#over").innerHTML=answer?ex.answer():""}
 $(".work").classList.toggle("blind",hidden);if(ex.blind)$("[data-do=show]").textContent=W(hidden?"show":"hide");
 const m=mixPots(parts);$(".dish").style.background=m?cssRGB(m):"";$("[data-do=usemix]").disabled=$("[data-do=clean]").disabled=!m;
 root.querySelectorAll("[data-pot]").forEach(b=>b.lastElementChild.textContent=W(b.dataset.pot)+(parts[b.dataset.pot]?" "+parts[b.dataset.pot]:""))}
const say=x=>{msg.innerHTML=x};

/* ---------- strokes ---------- */
const grow=(x,y,r)=>{const a=dirty||(dirty=[1e9,1e9,-1e9,-1e9]),b=stroke.box;for(const q of[a,b]){q[0]=Math.min(q[0],x-r);q[1]=Math.min(q[1],y-r);q[2]=Math.max(q[2],x+r);q[3]=Math.max(q[3],y+r)}};
const clip=b=>{const x=Math.max(0,Math.floor(b[0])-1),y=Math.max(0,Math.floor(b[1])-1);return[x,y,Math.min(w,Math.ceil(b[2])+1)-x,Math.min(h,Math.ceil(b[3])+1)-y]};
const copy=(c,src,r)=>{c.clearRect(...r);c.drawImage(src,...r,...r)};
function paintIn(){raf=0;if(!dirty||!stroke)return;const r=clip(dirty),k=TOOLS[stroke.k];dirty=null;if(r[2]<=0||r[3]<=0||stroke.k==="smudge")return;
 t.globalCompositeOperation="source-over";copy(t,S,r);if(k.grain){t.globalCompositeOperation="destination-in";t.fillStyle=stroke.pat||(stroke.pat=t.createPattern(grain(k.grain),"repeat"));t.save();t.beginPath();t.rect(...r);t.clip();t.fillRect(...r);t.restore()}
 t.globalCompositeOperation="source-atop";t.fillStyle=stroke.col||"#000";t.fillRect(...r);
 copy(A,PREV,r);A.globalAlpha=k.max*stroke.str;A.globalCompositeOperation=k.blend||"source-over";A.drawImage(TT,...r,...r);A.globalAlpha=1;A.globalCompositeOperation="source-over"}
const plan=()=>{if(!raf)raf=requestAnimationFrame(paintIn)};
/* smudge: carry a soft patch of the drawing along with the finger, mixing it into what is there */
let K=null,M=null;
function smear(x,y,d,p){const q=stroke,n=Math.ceil(d);if(!K)K=mk(1,1),M=mk(1,1);if(K.width!==n){K.width=K.height=M.width=M.height=n;M.getContext("2d").drawImage(tip("soft"),0,0,n,n)}
 const px=Math.round(x-n/2),py=Math.round(y-n/2);if(q.sx!==undefined&&(q.sx!==px||q.sy!==py)){const k=K.getContext("2d");k.globalCompositeOperation="copy";k.drawImage(art,-q.sx,-q.sy);k.globalCompositeOperation="destination-in";k.drawImage(M,0,0);
  A.globalAlpha=TOOLS.smudge.max*q.str*(.5+p*.5);A.globalCompositeOperation="destination-out";A.drawImage(M,px,py);A.globalCompositeOperation="lighter";A.drawImage(K,px,py);A.globalAlpha=1;A.globalCompositeOperation="source-over"}q.sx=px;q.sy=py;grow(x,y,n/2+1)}
function stamp(x,y,p,a){const k=TOOLS[stroke.k],d=Math.max(1,stroke.size*(1-k.press[0]+k.press[0]*2*p));stroke.d=d;
 if(stroke.k==="smudge")return smear(x,y,d,p);
 if(k.tip){s.globalAlpha=Math.min(1,k.flow*(1-k.press[1]+k.press[1]*2*p));s.translate(x,y);s.rotate(stroke.k==="paint"?a:(stroke.n=(stroke.n||0)+2.4));s.drawImage(tip(k.tip),-d/2,-d/2,d,d);s.setTransform(1,0,0,1,0,0)}
 else{s.globalAlpha=1;s.beginPath();s.arc(x,y,d/2,0,7);s.fill()}
 grow(x,y,d*.75+1)}
/* stamps along a curve from a to b that bends towards c */
function along(a,c,b){const len=Math.hypot(c.x-a.x,c.y-a.y)+Math.hypot(b.x-c.x,b.y-c.y),n=Math.max(1,Math.ceil(len/1.5));let ox=a.x,oy=a.y;
 for(let i=1;i<=n;i++){const u=i/n,v=1-u,x=v*v*a.x+2*u*v*c.x+u*u*b.x,y=v*v*a.y+2*u*v*c.y+u*u*b.y,p=a.p+(b.p-a.p)*u;stroke.gone+=Math.hypot(x-ox,y-oy);if(stroke.gone>=Math.max(.7,(stroke.d||1)*TOOLS[stroke.k].gap)){stamp(x,y,p,Math.atan2(y-oy,x-ox));stroke.gone=0}ox=x;oy=y}}
const mid=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2,p:(a.p+b.p)/2});
const pos=(e,q)=>{const r=art.getBoundingClientRect(),x=(e.clientX-r.left)*w/r.width,y=(e.clientY-r.top)*h/r.height;let p=.5;
 if(e.pointerType==="pen")p=e.pressure>0?Math.min(1,e.pressure):.5;else if(q&&q.k==="ink"){/* no pressure from a finger or mouse, so quick ink lines get thinner */const v=Math.hypot(x-q.lx,y-q.ly)/Math.max(1,e.timeStamp-q.lt);q.v=(q.v||0)*.8+v*.2;p=Math.max(.25,.55-q.v*.05)}
 if(q){q.lx=x;q.ly=y;q.lt=e.timeStamp}return{x,y,p}};
/* the ruler: a straight line, which locks on to upright lines and vanishing points in the box exercise */
function straight(b){const a=stroke.from;if(ex.snap&&guides){const L=Math.hypot(b.x-a.x,b.y-a.y),an=Math.atan2(b.y-a.y,b.x-a.x),near=[Math.PI/2];for(const v of[BX.L,BX.R])if(Math.hypot(v[0]-a.x,v[1]-a.y)>30)near.push(Math.atan2(v[1]-a.y,v[0]-a.x));else a.x=v[0],a.y=v[1];
  let best=.12,to=null;for(const g of near)for(const f of[g,g+Math.PI]){const d=Math.abs(Math.atan2(Math.sin(an-f),Math.cos(an-f)));if(d<best){best=d;to=f}}if(to!==null&&L>40)b={x:a.x+Math.cos(to)*L,y:a.y+Math.sin(to)*L,p:b.p}}
 const o=stroke.box;stroke.box=[1e9,1e9,-1e9,-1e9];s.clearRect(0,0,w,h);if(o[0]<1e9){dirty=o.slice()}stroke.gone=0;stroke.n=0;stamp(a.x,a.y,b.p,0);along({...a,p:b.p},mid(a,b),b);
 if(o[0]<1e9)stroke.box=[Math.min(o[0],stroke.box[0]),Math.min(o[1],stroke.box[1]),Math.max(o[2],stroke.box[2]),Math.max(o[3],stroke.box[3])]}
function begin(e){stroke={k:tool,id:e.pointerId,type:e.pointerType,size:set[tool].size,str:set[tool].str,col:set[tool].col,box:[1e9,1e9,-1e9,-1e9],gone:0,ruler:ruler&&tool!=="smudge"};const p=pos(e);stroke.lx=p.x;stroke.ly=p.y;stroke.lt=e.timeStamp;stroke.from=stroke.last=stroke.end=p;if(ex.id!=="free"&&answer){answer=false;show()}stamp(p.x,p.y,p.p,0);plan()}
function move(e){const q=stroke;const list=e.getCoalescedEvents?e.getCoalescedEvents():[];for(const c of list.length?list:[e]){let p=pos(c,q);if(q.ruler){q.end=p;continue}
  if(q.type!=="pen"){p.x=q.last.x+(p.x-q.last.x)*.6;p.y=q.last.y+(p.y-q.last.y)*.6}/* steadies a finger or mouse */
  if(Math.hypot(p.x-q.last.x,p.y-q.last.y)<1)continue;const m=mid(q.last,p);along(q.end,q.last,m);q.end=m;q.last=p}
 if(q.ruler)straight(q.end);plan()}
function finish(e){const q=stroke;if(e&&!q.ruler){const p=pos(e);p.p=q.last.p;along(q.end,q.last,p)}else if(e&&q.moved)straight({...pos(e),p:q.end.p});
 cancelAnimationFrame(raf);paintIn();const r=clip(q.box);stroke=null;dirty=null;if(r[2]>0&&r[3]>0){keep(r);s.clearRect(...r)}touched=true;later()}
function drop(){const r=clip(stroke.box);cancelAnimationFrame(raf);raf=0;dirty=null;stroke=null;if(r[2]>0&&r[3]>0){copy(A,PREV,r);s.clearRect(...r)}}
/* undo keeps only the part of the drawing each stroke changed */
function keep(r){undo.push({x:r[0],y:r[1],d:pv.getImageData(...r)});copy(pv,art,r);redo.length=0;let n=0;for(let i=undo.length-1;i>=0;i--){n+=undo[i].d.data.length;if(n>9e7&&undo.length-i>2){undo.splice(0,i);break}}show()}
function swap(from,to){const q=from.pop();if(!q||stroke)return;const r=[q.x,q.y,q.d.width,q.d.height];to.push({x:q.x,y:q.y,d:A.getImageData(...r)});A.putImageData(q.d,q.x,q.y);pv.putImageData(q.d,q.x,q.y);show();later()}

art.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"&&e.button)return;
 if(e.pointerType==="pen"){if(fingers===true){fingers=false;say(`<p>${W("pen")} <button type="button" data-do="finger">${W("finger")}</button></p>`)}if(stroke&&stroke.type==="touch")drop()}
 else if(e.pointerType==="touch"&&!fingers)return;
 if(stroke)return;e.preventDefault();try{art.setPointerCapture(e.pointerId)}catch(_){}begin(e)});
art.addEventListener("pointermove",e=>{if(stroke&&e.pointerId===stroke.id){stroke.moved=true;move(e)}});
art.addEventListener("pointerup",e=>{if(stroke&&e.pointerId===stroke.id)finish(e)});
art.addEventListener("pointercancel",e=>{if(stroke&&e.pointerId===stroke.id)finish(null)});
/* iPads: without this, Scribble and scrolling can swallow pen strokes */
for(const n of["touchstart","touchmove"])art.addEventListener(n,e=>{if(e.cancelable)e.preventDefault()},{passive:false});
art.addEventListener("contextmenu",e=>e.preventDefault());

/* ---------- keeping the drawing on this device ---------- */
const store=()=>{clearTimeout(saveT);saveT=0;if(!changed)return;changed=false;const empty=!undo.length&&!touched;art.toBlob(b=>{if(b&&!empty)db("readwrite",o=>o.put({b,w,h,paper},ex.id)).catch(()=>{})})};
const later=()=>{changed=true;clearTimeout(saveT);saveT=setTimeout(store,900)};
db("readonly",o=>o.get(ex.id)).then(async v=>{if(!v||!live||touched||stroke)return;const i=await createImageBitmap(v.b);if(!live||touched||stroke)return;if(v.w!==w||v.h!==h){w=v.w;h=v.h;fit()}paper=v.paper||paper;A.drawImage(i,0,0);pv.drawImage(i,0,0);show()}).catch(()=>{});
const away=()=>{if(document.hidden)store()};document.addEventListener("visibilitychange",away);

/* ---------- checks: they measure light, dark and colour, nothing else ---------- */
const flat=()=>{const c=mk(300,300),x=c.getContext("2d",{willReadFrequently:true});x.fillStyle="#fff";x.fillRect(0,0,300,300);x.drawImage(art,0,0,300,300);return x};
const dark=(x,[a,b,c,d])=>{const q=x.getImageData(a/4,b/4,c/4,d/4).data;let n=0;for(let i=0;i<q.length;i+=4)n+=1-(q[i]*.3+q[i+1]*.59+q[i+2]*.11)/255;return n/(q.length/4)};
const lab=c=>{const f=v=>v>.008856?Math.cbrt(v):7.787*v+16/116,[r,g,b]=c.map(v=>{v/=255;return v>.04045?((v+.055)/1.055)**2.4:v/12.92}),x=f((r*.4124+g*.3576+b*.1805)/.95047),y=f(r*.2126+g*.7152+b*.0722),z=f((r*.0193+g*.1192+b*.9505)/1.08883);return[116*y-16,500*(x-y),200*(y-z)]};
const li=(ok,a,b)=>`<li>${ok?"✓ "+T(a):T(b)}</li>`;
const CHECK={
ball(){const x=flat(),z=(cx,cy)=>dark(x,[cx-32,cy-32,64,64]),hi=z(394,385),mi=z(545,525),co=z(655,655),re=(z(712,712)+z(695,725)+z(725,695))/3,ca=z(930,818);
 if(co<.06)return`<p>${T(["Shade the side away from the light first, then check again.","Scáthaigh an taobh atá i bhfad ón solas ar dtús, ansin seiceáil arís."])}</p>`;
 return`<ul>${li(hi<.12&&hi<mi,["Your highlight is the brightest part.","Is é do ghealán an chuid is gile."],["Keep the highlight whiter. The eraser can lift tone off.","Coinnigh an gealán níos báine. Is féidir ton a bhaint leis an scriosán."])}${li(co>mi+.08,["The side away from the light is clearly darker than the middle.","Tá an taobh atá i bhfad ón solas níos dorcha go soiléir ná an lár."],["Make the side away from the light darker than the middle.","Déan an taobh atá i bhfad ón solas níos dorcha ná an lár."])}${li(re<co-.03&&re>hi,["There's a lighter strip near the bottom right edge.","Tá stiall níos gile in aice leis an imeall ar dheis thíos."],["Try a slightly lighter strip along the bottom right edge.","Bain triail as stiall beagán níos gile feadh an imill ar dheis thíos."])}${li(ca>.15,["There's a shadow on the table.","Tá scáth ar an mbord."],["Add the shadow on the table.","Cuir an scáth ar an mbord."])}</ul><p>${W("tonly")}</p>`},
hatch(){const x=flat(),v=HB.map(b=>dark(x,[b[0]+8,b[1]+8,b[2]-16,b[3]-16])),pc=v.map(n=>Math.round(n*100)),ok=i=>v[i]>v[i-1]+.03;
 return`<ul>${[1,2,3,4].map(i=>li(ok(i),[`Box ${i+1} is darker than box ${i} (${pc[i]}% dark, after ${pc[i-1]}%).`,`Tá bosca ${i+1} níos dorcha ná bosca ${i} (${pc[i]}% dorcha, i ndiaidh ${pc[i-1]}%).`],[`Make box ${i+1} darker than box ${i} (now ${pc[i]}% dark, after ${pc[i-1]}%).`,`Déan bosca ${i+1} níos dorcha ná bosca ${i} (${pc[i]}% dorcha anois, i ndiaidh ${pc[i-1]}%).`])).join("")}</ul><p>${W("tonly")}</p>`},
mix(){return`<ul>${MIX.map(m=>{const[a,b,c,d]=m.box,q=A.getImageData(a+20,b+20,c-40,d-40).data,z=[0,0,0];let n=0;for(let i=0;i<q.length;i+=4)if(q[i+3]>200){n++;z[0]+=q[i];z[1]+=q[i+1];z[2]+=q[i+2]}
 const nm=`<b>${T(m.n)}:</b> `;if(n<q.length/4*.25)return`<li>${nm}${T(["not painted yet","gan phéinteáil fós"])}</li>`;const u=lab(z.map(v=>v/n)),g=lab(mixPots(m.p)),e=Math.hypot(u[0]-g[0],u[1]-g[1],u[2]-g[2]);
 const tips=[];if(e>=10){if(u[0]<g[0]-8)tips.push(["too dark","ródhorcha"]);if(u[0]>g[0]+8)tips.push(["too light","rógheal"]);if(Math.hypot(u[1],u[2])<Math.hypot(g[1],g[2])-12)tips.push(["too dull","rómharbh"])}
 return`<li>${nm}${e<10?"✓ "+T(["very close","an-ghar"]):e<24?T(["getting close","ag druidim leis"]):T(["not a match yet","níl sé mar a chéile fós"])}${tips.length?" ("+tips.map(T).join(", ")+")":""}</li>`}).join("")}</ul><p>${W("conly")}</p>`}};

/* ---------- save as a picture ---------- */
function picture(){const c=mk(w,h),x=c.getContext("2d");x.fillStyle=paper;x.fillRect(0,0,w,h);
 const out=()=>{x.drawImage(art,0,0);c.toBlob(async b=>{if(!b)return say(`<p>${W("nosave")}</p>`);const name=`yerra-${ex.id==="free"?"drawing":ex.id}.png`,f=new File([b],name,{type:"image/png"});
  /* the installed app on an iPhone or iPad has no downloads, so share there */
  if(matchMedia("(display-mode:standalone)").matches&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch(_){}return}
  const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000)},"image/png")};
 /* the face, the mixing chart and the tone boxes make no sense without the printed part */
 if(!["mix","hatch","face"].includes(ex.id))return out();
 const v=document.createElement("div");v.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><style>text{font:600 38px sans-serif;fill:#5b4a53}</style>${ex.guide(1,T)}</svg>`;
 const i=new Image();i.onload=()=>{x.drawImage(i,0,0);out()};i.onerror=out;i.src="data:image/svg+xml,"+encodeURIComponent(new XMLSerializer().serializeToString(v.firstChild))}

const DO={prev(){step--},next(){step++},undo(){swap(undo,redo)},redo(){swap(redo,undo)},ruler(){ruler=!ruler},guides(){guides=!guides},compare(){answer=!answer},show(){hidden=!hidden},save:picture,
clear(){if(stroke)return;A.clearRect(0,0,w,h);keep([0,0,w,h]);if(ex.blind)hidden=true;say(`<p>${W("cleared")}</p>`);later()},
check(){say(CHECK[ex.check]());msg.scrollIntoView({block:"nearest",behavior:"smooth"})},
usemix(){const m=mixPots(parts);if(!set[tool].col)tool="paint";set[tool].col="#"+m.map(v=>v.toString(16).padStart(2,"0")).join("")},clean(){parts={}},finger(){fingers="on";say("")}};
const click=e=>{const b=e.target.closest("button");if(!b||!root.contains(b))return;const d=b.dataset;
 if(d.tool)tool=d.tool;else if(d.col)set[tool].col=d.col;else if(d.paper){paper=d.paper;touched=true;later()}else if(d.pot){parts[d.pot]=(parts[d.pot]||0)+1;if(!TOOLS[tool].col)tool="paint";DO.usemix()}else if(d.do)DO[d.do]();else return;show()};
root.addEventListener("click",click);
$("#size").oninput=e=>{set[tool].size=fromSl(tool,+e.target.value)};$("#str").oninput=e=>{set[tool].str=e.target.value/100};$("#own").oninput=e=>{set[tool].col=e.target.value;show()};
const keys=e=>{if(!(e.ctrlKey||e.metaKey)||e.altKey)return;const k=e.key.toLowerCase();if(k==="z"){e.preventDefault();e.shiftKey?DO.redo():DO.undo()}else if(k==="y"){e.preventDefault();DO.redo()}};addEventListener("keydown",keys);
show();
return{close(){live=false;store();cancelAnimationFrame(raf);root.removeEventListener("click",click);removeEventListener("keydown",keys);document.removeEventListener("visibilitychange",away)}}}

function go(){if(pad){pad.close();pad=null}const id=location.hash.slice(1),ex=EXERCISES.find(e=>e.id===id);document.getElementById("n3").href=(GA?"./":"?ga")+(ex?"#"+id:"");if(ex)pad=open(ex);else home();document.body.classList.toggle("drawing",!!ex);scrollTo(0,0)}
addEventListener("hashchange",go);go()})();

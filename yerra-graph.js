/* Graph plotter for yerra.ie: a pop-out panel on the maths, science and
   technical subject pages, and the whole of /graph-plotter/ (which has an
   element with id "graph-here"). English, or Irish where <html lang="ga">.

   The button sits in a shared dock, #yerra-tools, bottom right, beside the
   calculator (yerra-calc.js). Whichever script runs first makes the dock.
   On phones, opening one tool closes the other: event "yerra-tool-open". The
   workshop toolkit opens on the left like this panel, so those two always swap.

   Rows it understands: y = x² - 4 · f(x) = … then f(x+1), f'(x) · x = 3 ·
   x² + y² = 25 · y > 2x + 1 · -2 < x < 3 · (2, 5) or A = (2, 5) ·
   y = x², 0 < x < 3 (a domain) · s = 5t² · a = 3. Any other letter gets a slider.
   Nothing typed is ever run as code: it goes through the small parser below. */
(function(){
"use strict";
if(window.__yerraGraph)return;window.__yerraGraph=1;

/* ---------- words ---------- */
const T={
en:{btn:"Graph",title:"Graph plotter",close:"Close",big:"Bigger",small:"Smaller",add:"Add another graph",ph:"y = 2x + 1",row:"Graph",show:"Show or hide",more:"Key points and table",del:"Remove",
 examples:"Try one of these",slide:"Sliders",settings:"Settings",angles:"Angles",deg:"Degrees",rad:"Radians",xfrom:"x from",yfrom:"y from",to:"to",png:"Save picture",link:"Copy link",copied:"Link copied",clear:"Clear all",
 zin:"Zoom in",zout:"Zoom out",home:"Reset view",canvas:"Graph. Arrow keys move it, plus and minus zoom.",
 roots:"Cuts the x-axis at",yint:"Cuts the y-axis at",max:"Local maximum",min:"Local minimum",cross:"Crossing point",root:"On the x-axis",yi:"On the y-axis",pt:"Point",none:"No key points in view. Move or zoom out to look for more.",inview:"In the part of the graph you can see",
 table:"Table of values",from:"from",step:"step",
 help:"How to type it",helpT:["x^2 or x² for squared, sqrt(x) or √(x) for a square root","f(x) = x³ − 3x, then f'(x) for its slope function","y = x², 0 < x < 3 to draw only part of a graph","y > 2x + 1 to shade a region, (2, 5) for a point","Any other letter, as in y = mx + c, gets a slider"],
 e:{bad:"I can't read this yet. Check for a missing number or bracket.",ch:"I don't know the symbol",fn:"isn't defined yet. Add a row such as",arg:"Put brackets after",y:"Use x here, or write a full equation such as x² + y² = 25.",dup:"is already used in another row.",self:"This refers back to itself."}},
ga:{btn:"Graf",title:"Plotálaí graf",close:"Dún",big:"Níos mó",small:"Níos lú",add:"Cuir graf eile leis",ph:"y = 2x + 1",row:"Graf",show:"Taispeáin nó folaigh",more:"Príomhphointí agus tábla",del:"Bain",
 examples:"Bain triail as ceann díobh seo",slide:"Sleamhnáin",settings:"Socruithe",angles:"Uillinneacha",deg:"Céimeanna",rad:"Raidiain",xfrom:"x ó",yfrom:"y ó",to:"go",png:"Sábháil pictiúr",link:"Cóipeáil nasc",copied:"Cóipeáladh an nasc",clear:"Glan gach rud",
 zin:"Zúmáil isteach",zout:"Zúmáil amach",home:"Athshocraigh an radharc",canvas:"Graf. Bogann na saigheada é, agus zúmálann plus agus minus.",
 roots:"Gearrann sé an x-ais ag",yint:"Gearrann sé an y-ais ag",max:"Uasphointe áitiúil",min:"Íosphointe áitiúil",cross:"Pointe trasnaithe",root:"Ar an x-ais",yi:"Ar an y-ais",pt:"Pointe",none:"Níl aon phríomhphointe le feiceáil. Bog an graf nó zúmáil amach.",inview:"Sa chuid den ghraf atá le feiceáil",
 table:"Tábla luachanna",from:"ó",step:"céim",
 help:"Conas é a chlóscríobh",helpT:["x^2 nó x² do chearnóg, sqrt(x) nó √(x) d'fhréamh chearnach","f(x) = x³ − 3x, agus ansin f'(x) d'fheidhm na fána","y = x², 0 < x < 3 chun cuid den ghraf amháin a tharraingt","y > 2x + 1 chun réigiún a scáthú, (2, 5) do phointe","Faigheann aon litir eile, mar shampla y = mx + c, sleamhnán"],
 e:{bad:"Ní féidir é seo a léamh fós. An bhfuil uimhir nó lúibín ar iarraidh?",ch:"Ní aithním an tsiombail",fn:"gan sainmhíniú fós. Cuir ró leis, mar shampla",arg:"Cuir lúibíní i ndiaidh",y:"Úsáid x anseo, nó scríobh cothromóid iomlán, mar shampla x² + y² = 25.",dup:"in úsáid cheana i ró eile.",self:"Tagraíonn sé seo dó féin."}}
};
const isGa=()=>/^ga/i.test(document.documentElement.lang||"");
let L=isGa()?T.ga:T.en;

/* ---------- parser ---------- */
const FN={sin:1,cos:1,tan:1,asin:1,acos:1,atan:1,sqrt:1,cbrt:1,ln:1,log:1,exp:1,abs:1};
const WORDS=["arcsin","arccos","arctan","asin","acos","atan","sqrt","cbrt","sin","cos","tan","log","exp","abs","ln","pi"];
const TRIG={sin:1,cos:1,tan:1},ARC={asin:1,acos:1,atan:1};
let DEG=false,P=Object.create(null),F=Object.create(null),depth=0;
const norm=s=>s.toLowerCase().replace(/²/g,"^2").replace(/³/g,"^3").replace(/⁻¹/g,"^-1").replace(/[−–—]/g,"-").replace(/[×·∙]/g,"*").replace(/÷/g,"/").replace(/√/g," sqrt").replace(/∛/g," cbrt").replace(/π/g," pi ").replace(/≤|=</g,"<=").replace(/≥|=>/g,">=").replace(/½/g,"(1/2)").replace(/¼/g,"(1/4)").replace(/¾/g,"(3/4)").replace(/[’‘′`]/g,"'").replace(/[”″"]/g,"''").replace(/\[/g,"(").replace(/\]/g,")").trim();
class Err extends Error{}
function lex(s){const o=[];let i=0;while(i<s.length){const c=s[i];if(/\s/.test(c)){i++;continue}
 let m=/^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));if(m){o.push({n:parseFloat(m[0])});i+=m[0].length;continue}
 if(/[a-z]/.test(c)){const w=WORDS.find(w=>s.startsWith(w,i))||c;o.push({w:w.replace("arc","a")});i+=w.length;continue}
 if("+-*/^()|_'".includes(c)){o.push({o:c});i++;continue}
 throw new Err(L.e.ch+" “"+c+"”")}return o}
const real=(a,b)=>{if(a<0&&b%1){for(let q=3;q<10;q+=2){const p=b*q;if(Math.abs(p-Math.round(p))<1e-9)return(Math.round(p)%2?-1:1)*Math.pow(-a,b)}return NaN}return Math.pow(a,b)};
const K=()=>DEG?Math.PI/180:1;
const clean=v=>Math.abs(v)<1e-15?0:v;
const CALL={sin:a=>clean(Math.sin(a*K())),cos:a=>clean(Math.cos(a*K())),tan:a=>{const c=Math.cos(a*K());return Math.abs(c)<1e-15?NaN:Math.sin(a*K())/c},asin:a=>Math.asin(a)/K(),acos:a=>Math.acos(a)/K(),atan:a=>Math.atan(a)/K(),
 sqrt:Math.sqrt,cbrt:Math.cbrt,ln:a=>a>0?Math.log(a):NaN,log:a=>a>0?Math.log10(a):NaN,exp:Math.exp,abs:Math.abs};
function call(name,d,x){const f=F[name];if(!f||depth>12)return NaN;depth++;try{if(!d)return f(x,0);const h=(d>1?1e-3:1e-5)*Math.max(1,Math.abs(x));
 return d>1?(f(x+h,0)-2*f(x,0)+f(x-h,0))/(h*h):(f(x+h,0)-f(x-h,0))/(2*h)}finally{depth--}}
/* returns {f:(x,y)=>number, u:Set of letters used, trig:boolean, calls:Set} */
function parse(src,defs){const t=lex(src);let i=0,bars=0;const u=new Set,calls=new Set;let trig=false;
 const is=c=>t[i]&&t[i].o===c,need=c=>{if(!is(c))throw new Err(L.e.bad);i++};
 const starts=()=>t[i]&&(t[i].n!==undefined||t[i].w||is("(")||(is("|")&&!bars));
 function expr(){let a=term();while(is("+")||is("-")){const s=t[i++].o,l=a,r=term();a=s==="+"?(x,y)=>l(x,y)+r(x,y):(x,y)=>l(x,y)-r(x,y)}return a}
 function term(){let a=unary();for(;;){if(is("*")||is("/")){const s=t[i++].o,l=a,r=unary();a=s==="*"?(x,y)=>l(x,y)*r(x,y):(x,y)=>l(x,y)/r(x,y)}else if(starts()){const l=a,r=power();a=(x,y)=>l(x,y)*r(x,y)}else return a}}
 function unary(){if(is("-")){i++;const a=unary();return(x,y)=>-a(x,y)}if(is("+")){i++;return unary()}return power()}
 function power(){const a=prim();if(is("^")){i++;const b=unary();return(x,y)=>real(a(x,y),b(x,y))}return a}
 function group(){need("(");const b=bars;bars=0;const a=expr();bars=b;need(")");return a}
 function prim(){const k=t[i];if(!k)throw new Err(L.e.bad);
  if(k.n!==undefined){i++;const v=k.n;return()=>v}
  if(is("("))return group();
  if(is("|")){i++;const b=bars;bars=1;const a=expr();bars=b;need("|");return(x,y)=>Math.abs(a(x,y))}
  if(!k.w)throw new Err(L.e.bad);
  i++;const w=k.w;
  if(w==="pi")return()=>Math.PI;if(w==="e")return()=>Math.E;
  if(FN[w]){let name=w,pw=null,base=null;
   if(is("_")){i++;base=prim()}
   if(is("^")){i++;if(is("-")&&t[i+1]&&t[i+1].n===1&&TRIG[w]){i+=2;name="a"+w}else{if(is("("))pw=group();else{const neg=is("-");if(neg)i++;const q=prim();pw=neg?(x,y)=>-q(x,y):q}}}
   if(TRIG[name]||ARC[name])trig=true;
   let a;if(is("("))a=group();else if(!starts()&&!is("-"))throw new Err(L.e.arg+" "+w);
   else{let neg=false;while(is("-")){i++;neg=!neg}a=power();if(w!=="sqrt"&&w!=="cbrt")while(t[i]&&(t[i].n!==undefined||(t[i].w&&!FN[t[i].w]))){const l=a,r=power();a=(x,y)=>l(x,y)*r(x,y)}if(neg){const l=a;a=(x,y)=>-l(x,y)}}
   const c=CALL[name],g=base?(x,y)=>CALL.ln(a(x,y))/CALL.ln(base(x,y)):(x,y)=>c(a(x,y));
   return pw?(x,y)=>real(g(x,y),pw(x,y)):g}
  let d=0;while(is("'")){i++;d++}
  if(d||(is("(")&&(defs.has(w)||/[fgh]/.test(w)))){if(!defs.has(w))throw new Err(w+" "+L.e.fn+" "+w+"(x) = x²");if(d>2)throw new Err(L.e.bad);calls.add(w);const a=group();return(x,y)=>call(w,d,a(x,y))}
  u.add(w);
  if(w==="x")return x=>x;if(w==="y")return(x,y)=>y;return()=>P[w]}
 if(!t.length)throw new Err(L.e.bad);const f=expr();if(i<t.length)throw new Err(L.e.bad);return{f,u,trig,calls}}

/* one row of text -> what to draw */
const DEF=/^([fghpq])\s*\(\s*x\s*\)\s*=(?!=)/,LET=/^([a-df-wz])\s*=(?!=)/;
function split(s,sep){const o=[];let d=0,b="";for(const c of s){if(c==="(")d++;if(c===")")d--;if(c===sep&&!d){o.push(b);b=""}else b+=c}o.push(b);return o}
function points(raw){const m=/^\s*([A-Za-z])?\s*=?\s*(\(.*\))\s*$/.exec(raw);if(!m)return null;const g=split(m[2].trim(),",").map(s=>s.trim());
 const out=[];for(const p of g){if(p[0]!=="("||p.slice(-1)!==")")return null;const c=split(p.slice(1,-1),",");if(c.length!==2)return null;out.push(c)}return{name:m[1]||"",list:out}}
function conds(s,defs){const parts=s.split(/<=|>=|<|>/),ops=s.match(/<=|>=|<|>/g)||[];if(!ops.length||ops.length>2)throw new Err(L.e.bad);const e=parts.map(p=>parse(p,defs));
 const c=ops.map((o,k)=>{const lo=o[0]==="<"?e[k].f:e[k+1].f,hi=o[0]==="<"?e[k+1].f:e[k].f;return{d:(x,y)=>hi(x,y)-lo(x,y),strict:o.length<2,l:parts[k].trim(),r:parts[k+1].trim(),le:e[k],re:e[k+1]}});
 return{c,e}}
function readRow(raw,defs){const pt=points(raw);
 const merge=(o,...ps)=>{o.u=new Set;o.calls=new Set;o.trig=false;for(const p of ps){p.u.forEach(v=>o.u.add(v));p.calls.forEach(v=>o.calls.add(v));o.trig=o.trig||p.trig}return o};
 if(pt){const ps=pt.list.map(c=>c.map(v=>parse(norm(v),defs)));return merge({k:"pts",name:pt.name,ps:ps.map(c=>c.map(v=>v.f))},...ps.flat())}
 let s=norm(raw),dom=null;const cs=split(s,",");if(cs.length>2)throw new Err(L.e.bad);if(cs.length===2){dom=conds(cs[1],defs);s=cs[0]}
 const fn=p=>{if(p.u.has("y"))throw new Err(L.e.y);let f=p.f;if(p.u.has("t")&&!p.u.has("x")){const g=f;f=x=>{const k=P.t;P.t=x;const v=g(x,0);P.t=k;return v};p.u.delete("t")}
  if(dom){const g=f;f=x=>dom.c.every(c=>{const d=c.d(x,0);return c.strict?d>0:d>=-1e-12})?g(x,0):NaN}
  return merge({k:"fn",f},p,...(dom?dom.e:[]))};
 let m=DEF.exec(s);if(m){const r=fn(parse(s.slice(m[0].length),defs));r.def=m[1];return r}
 if(/[<>]/.test(s)){const q=conds(s,defs);return merge({k:"ineq",c:q.c.map(c=>{const o={d:c.d,strict:c.strict};if(c.l==="y"&&!c.re.u.has("y"))o.f=c.re.f;else if(c.r==="y"&&!c.le.u.has("y"))o.f=c.le.f;else if(c.l==="x"&&!c.re.u.has("x")&&!c.re.u.has("y"))o.v=c.re.f;else if(c.r==="x"&&!c.le.u.has("x")&&!c.le.u.has("y"))o.v=c.le.f;return o})},...q.e)}
 const eq=s.split("=");if(eq.length>2)throw new Err(L.e.bad);if(eq.length===1)return fn(parse(s,defs));
 const l=eq[0].trim(),rt=eq[1].trim();
 if(l==="y"){const r=parse(rt,defs);if(!r.u.has("y"))return fn(r)}
 if(rt==="y"){const r=parse(l,defs);if(!r.u.has("y"))return fn(r)}
 m=LET.exec(s);if(m){const r=parse(rt,defs);if(r.u.has("x")||r.u.has("t")&&l!=="t")return fn(r);if(!r.u.has("y")){if(r.u.has(m[1]))throw new Err(L.e.self);return merge({k:"const",name:m[1],f:r.f},r)}}
 const a=parse(l,defs),b=parse(rt,defs);
 if(l==="x"&&!b.u.has("x")&&!b.u.has("y"))return merge({k:"v",f:b.f},b);
 if(rt==="x"&&!a.u.has("x")&&!a.u.has("y"))return merge({k:"v",f:a.f},a);
 const g=(x,y)=>a.f(x,y)-b.f(x,y);const o=merge({k:"imp",f:g},a,b);if(!o.u.has("x")&&!o.u.has("y"))throw new Err(L.e.bad);
 if(dom)o.f=(x,y)=>dom.c.every(c=>c.d(x,y)>=0)?g(x,y):NaN;return o}

/* ---------- finding key points ---------- */
const N=900;
function samples(g,a,b){const v=new Float64Array(N+1);for(let i=0;i<=N;i++)v[i]=g(a+(b-a)*i/N);return v}
/* zeros and turning points of g on [a,b] */
function scan(g,a,b){const v=samples(g,a,b),dx=(b-a)/N,X=i=>a+dx*i,z=[],ex=[];let top=0;for(const q of v)if(isFinite(q))top=Math.max(top,Math.abs(q));if(top<1e-10)return{z,ex};
 for(let i=1;i<=N;i++){const p=v[i-1],q=v[i];if(!isFinite(p)||!isFinite(q)){if(q===0&&v[i+1]!==0)z.push(X(i));if(p===0&&v[i-2]!==0)z.push(X(i-1));continue}
  if(q===0){if(p!==0&&v[i+1]!==0)z.push(X(i))}
  else if(p!==0&&p*q<0){let l=X(i-1),r=X(i),fl=p;for(let k=0;k<60;k++){const m=(l+r)/2,fm=g(m);if(!isFinite(fm)){l=NaN;break}if(fm===0){l=r=m;break}if(fl*fm<0)r=m;else{l=m;fl=fm}}const m=(l+r)/2;if(Math.abs(g(m))<=1e-6*Math.max(Math.abs(p),Math.abs(q))+1e-12)z.push(m)}
  if(i<N&&isFinite(v[i+1])){const n=v[i+1],tol=1e-11*(1+Math.abs(q));const s=q-p>tol&&q-n>=-tol/1e3&&(q-n>tol||i+2<=N&&v[i+2]<q-tol)?1:p-q>tol&&n-q>=-tol/1e3&&(n-q>tol||i+2<=N&&v[i+2]>q+tol)?-1:0;
   if(s){let l=X(i-1),r=q===n?X(i+2):X(i+1);const R=.6180339887;let c=r-R*(r-l),d=l+R*(r-l);for(let k=0;k<70;k++){if(s*g(c)>s*g(d))r=d;else l=c;c=r-R*(r-l);d=l+R*(r-l)}const m=(l+r)/2,gm=g(m);
    if(isFinite(gm)&&Math.abs(gm-q)<=3*Math.max(Math.abs(q-p),Math.abs(q-n))+1e-12){ex.push([m,gm,s]);if(Math.abs(gm)<1e-9*(1+top)&&!z.some(w=>Math.abs(w-m)<dx))z.push(m)}}}}
 /* a zero right at the end of the domain, as in sqrt(x) */
 for(let i=1;i<=N;i++){const o=isFinite(v[i-1]);if(o===isFinite(v[i]))continue;let l=o?X(i-1):X(i),r=o?X(i):X(i-1);for(let k=0;k<60;k++){const m=(l+r)/2;if(isFinite(g(m)))l=m;else r=m}if(Math.abs(g(l))<1e-6*top&&!z.some(w=>Math.abs(w-l)<dx/2))z.push(l)}
 const seen=[];z.sort((p,q)=>p-q).forEach(w=>{if(!seen.length||w-seen[seen.length-1]>dx/2)seen.push(w)});return{z:seen.length>60?[]:seen,ex:ex.length>60?[]:ex}}

/* ---------- panel ---------- */
const CSS=`
:host{all:initial;color-scheme:inherit}
*{box-sizing:border-box;min-width:0}
.p{--bg:light-dark(#fff,#0f1b1f);--ink:light-dark(#122127,#e6eff1);--soft:light-dark(#566a70,#a3b8bd);--line:light-dark(#d3dfe2,#2a3f45);--card:light-dark(#f1f6f7,#172629);--accent:light-dark(#0e6a78,#5cc3d1);--bad:light-dark(#b3261e,#ff9a90);
--grid1:light-dark(#edf2f3,#18282d);--grid2:light-dark(#d5dfe2,#294047);--axis:light-dark(#3b4d53,#b4c5c9);
--c0:light-dark(#1d5fd1,#7db0ff);--c1:light-dark(#c9352b,#ff8a80);--c2:light-dark(#1b7f45,#6fd39b);--c3:light-dark(#7a3fc0,#c7a0ff);--c4:light-dark(#b55a00,#ffb15c);--c5:light-dark(#00798a,#5cd0de);
position:fixed;z-index:950;left:16px;bottom:calc(16px + env(safe-area-inset-bottom));width:min(780px,calc(100vw - 32px));height:min(560px,calc(100dvh - 32px));display:flex;flex-direction:column;background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:16px;box-shadow:0 18px 50px -12px #000a;overflow:hidden;font:400 16px/1.4 Lexend,system-ui,sans-serif}
.p.big{inset:12px;width:auto;height:auto}
.p.in{position:static;width:100%;height:100%;border-radius:14px;box-shadow:none}
.p[hidden]{display:none}
button,input{font:inherit;color:inherit}
button{cursor:pointer;touch-action:manipulation}
button:focus-visible,input:focus-visible,summary:focus-visible,canvas:focus-visible{outline:3px solid var(--accent);outline-offset:1px}
.h{display:flex;align-items:center;gap:6px;background:#10343d;color:#fff;padding:4px 6px 4px 16px;min-height:52px;flex:none}
.p:not(.in,.big) .h{cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}.p.mv .h{cursor:grabbing!important}
.h h2{margin:0;font:700 17px/1.2 Lexend,system-ui,sans-serif;flex:1}
.h button{height:44px;padding:0 12px;border:0;border-radius:10px;background:none;color:#fff;font-weight:600;font-size:15px}
.h button:hover{background:#ffffff1f}.h button:focus-visible{outline-color:#ffc83d}
.b{flex:1;display:grid;grid-template-columns:292px 1fr;min-height:0}
.s{overflow-y:auto;overscroll-behavior:contain;padding:12px;border-right:1px solid var(--line);display:flex;flex-direction:column;gap:12px}
.r{border:1px solid var(--line);border-radius:12px;background:var(--card)}
.r .l{display:flex;align-items:center}
.sw{width:40px;height:46px;border:0;background:none;display:grid;place-items:center;flex:none;padding:0}
.sw i{width:18px;height:18px;border-radius:50%;background:var(--k);border:3px solid var(--k)}.sw[aria-pressed=false] i{background:none}
.r input.q{flex:1;height:46px;border:0;border-radius:10px;background:none;padding:0 6px;font-size:17px;outline-offset:-3px}
.r input::placeholder{color:var(--soft);opacity:.75}
.ic{width:36px;height:46px;border:0;background:none;color:var(--soft);display:grid;place-items:center;flex:none;padding:0;border-radius:10px}.ic:hover{color:var(--ink)}
.ic svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.ic[aria-expanded=true] svg{rotate:180deg}
.er{margin:0;padding:0 12px 10px 40px;font-size:14px;color:var(--bad)}
.x{padding:2px 12px 12px;font-size:15px;border-top:1px solid var(--line)}
.x p{margin:8px 0 0}.x .n{color:var(--soft);font-size:14px}
.x h3{font:600 15px/1.3 Lexend,system-ui,sans-serif;margin:12px 0 6px}
.nums{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;font-size:15px}
.nums input,.sl input[type=number]{width:66px;height:40px;border:1px solid var(--line);border-radius:8px;background:var(--bg);padding:0 6px;font-size:16px}
table{border-collapse:collapse;width:100%;margin-top:8px;font-variant-numeric:tabular-nums}td,th{border:1px solid var(--line);padding:4px 8px;text-align:right;background:var(--bg);font-weight:400}th{font-weight:600}
.add,.a2{min-height:44px;border:1px dashed var(--soft);border-radius:12px;background:none;font-weight:600;font-size:15px;padding:6px 12px}.add:hover,.a2:hover{background:var(--card)}
.a2{border-style:solid;border-color:var(--line);font-weight:400}
.keys{display:grid;grid-template-columns:repeat(6,1fr);gap:4px}
.keys button{height:40px;border:1px solid var(--line);border-radius:8px;background:var(--bg);font-size:15px;padding:0}.keys button:hover{background:var(--card)}
.ex{display:flex;flex-wrap:wrap;gap:6px}.ex p{width:100%;margin:0;font-size:14px;color:var(--soft)}
.ex button{min-height:40px;border:1px solid var(--line);border-radius:20px;background:var(--bg);padding:4px 12px;font-size:15px}.ex button:hover{background:var(--card)}
.sl{display:grid;grid-template-columns:auto 1fr auto;gap:4px 10px;align-items:center}.sl b{font-weight:600}
.sl input[type=range]{width:100%;height:36px;accent-color:var(--accent);margin:0}
details summary{cursor:pointer;min-height:40px;display:flex;align-items:center;font-weight:600;font-size:15px}details summary::before{content:"";border:5px solid transparent;border-left-color:currentColor;margin:0 6px 0 4px}details[open] summary::before{transform:rotate(90deg) translate(2px,2px)}
details ul{margin:0;padding-left:20px;font-size:14px}details li{margin:4px 0}
.set{display:grid;gap:10px}.act{display:flex;flex-wrap:wrap;gap:6px}
.seg{display:inline-flex;border:1px solid var(--line);border-radius:10px;overflow:hidden}.seg button{height:40px;border:0;background:var(--bg);padding:0 12px;font-size:15px}.seg button[aria-pressed=true]{background:var(--accent);color:var(--bg);font-weight:600}.seg button:focus-visible{outline-offset:-3px}
.g{position:relative;overflow:hidden}
canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:grab}canvas:active{cursor:grabbing}canvas:focus-visible{outline-offset:-3px}
.z{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:var(--bg)}
.z button{width:44px;height:44px;border:0;background:none;display:grid;place-items:center}.z button+button{border-top:1px solid var(--line)}.z button:hover{background:var(--card)}
.z svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.pr{position:absolute;visibility:hidden}
@media(max-width:700px){.p:not(.in) .h{cursor:auto}.p:not(.in){left:0;right:0;bottom:0;width:auto;height:min(94dvh,100dvh);border-radius:16px 16px 0 0;border-width:1px 0 0;padding-bottom:env(safe-area-inset-bottom)}.p .bigb{display:none}
.b{grid-template-columns:1fr;grid-template-rows:minmax(200px,46%) 1fr}.g{order:-1;border-bottom:1px solid var(--line)}.s{border-right:0}.z{flex-direction:row}.z button+button{border-top:0;border-left:1px solid var(--line)}.keys{grid-template-columns:repeat(9,1fr)}}
@media print{.p:not(.in){display:none}}`;
const I={x:'<path d="M6 6l12 12M18 6L6 18"/>',d:'<path d="M6 9l6 6 6-6"/>',p:'<path d="M12 5v14M5 12h14"/>',m:'<path d="M5 12h14"/>',h:'<path d="M4 11l8-7 8 7M6 10v10h12V10"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
const EX=["y = 2x + 1","y = x² − 4x + 3","y = x³ − 3x","y = 2 sin(x)","y = mx + c","x² + y² = 25","y > x − 2","y = 2^x"];
const KEYS=[["x","x"],["y","y"],["=","="],["(","("],[")",")"],[",",","],["x²","²"],["xⁿ","^"],["√","√()",1],["|x|","||",1],["π","π"],["÷","/"],["sin","sin()",1],["cos","cos()",1],["tan","tan()",1],["ln","ln()",1],["eˣ","e^"],["≤","≤"]];
const pretty=s=>s.replace(/\^2(?![\d.])/g,"²").replace(/\^3(?![\d.])/g,"³").replace(/sqrt/gi,"√").replace(/\bpi\b/gi,"π").replace(/<=/g,"≤").replace(/>=/g,"≥").replace(/-/g,"−");
const KEY="yerra-graph";
const page=document.getElementById("graph-here");
let S={rows:[],deg:/\/(junior-cycle|matamaitic\/|eolaiocht\/|lca)/.test(location.pathname+"/"),vals:{}},shared=false;
const cleanState=o=>{const r=Array.isArray(o.rows)?o.rows.slice(0,20):[];return{rows:r.map(q=>typeof q==="string"?{t:q}:q).filter(q=>q&&typeof q.t==="string").map(q=>({t:q.t.slice(0,200),off:!!q.off})),deg:!!o.deg,vals:Object.fromEntries(Object.entries(o.vals||{}).filter(([k,v])=>/^[a-z]$/.test(k)&&isFinite(v)).map(([k,v])=>[k,+v]))}};
try{const s=JSON.parse(localStorage.getItem(KEY));if(s)S=cleanState(s)}catch(e){}
if(page&&location.hash.length>1)try{const q=new URLSearchParams(location.hash.slice(1));if(q.has("g")){S=cleanState({rows:q.getAll("g"),deg:q.get("deg")==="1",vals:Object.fromEntries((q.get("v")||"").split(",").filter(Boolean).map(z=>[z[0],+z.slice(1)]))});shared=true}}catch(e){}
if(!S.rows.length)S.rows=[{t:""}];
const save=()=>{if(shared)return;try{localStorage.setItem(KEY,JSON.stringify({rows:S.rows.map(r=>({t:r.t,off:r.off})),deg:S.deg,vals:S.vals}))}catch(e){}};
const edited=()=>{shared=false;save()};

let host,root,panel,cv,ctx,W=0,H=0,V={x:0,y:0,ux:.03,uy:.03,auto:true},COL={},items=[],marks=[],tip=null,raf=0,last=null,opened=false,uid=0;
S.rows.forEach(r=>r.id=++uid);
const $=q=>root.querySelector(q);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);

function build(){host=document.createElement("div");host.id="yerra-graph";root=host.attachShadow({mode:"open"});
 root.innerHTML=`<style>${CSS}</style><section class="p${page?" in":""}" role="${page?"region":"dialog"}" ${page?"":"hidden"}><div class="h"><h2></h2>${page?"":`<button class="bigb" type="button"></button><button class="cl" type="button"></button>`}</div><div class="b"><div class="s"><div class="rows" style="display:grid;gap:8px"></div><div class="sls" hidden></div><button class="add" type="button"></button><div class="keys" role="group"></div><div class="ex"></div><details class="se"><summary></summary><div class="set"></div></details><details class="he"><summary></summary><ul></ul></details></div><div class="g"><canvas tabindex="0" role="img"></canvas><div class="z"><button type="button" data-z="in">${svg("p")}</button><button type="button" data-z="out">${svg("m")}</button><button type="button" data-z="home">${svg("h")}</button></div></div></div><div class="sr" aria-live="polite"></div><span class="pr"></span></section>`;
 (page||document.body).append(host);if(page){host.style.cssText="display:block;height:100%"}
 panel=$(".p");cv=$("canvas");ctx=cv.getContext("2d");
 /* keep typing here away from the page's own keyboard shortcuts */
 for(const e of["keydown","keyup","keypress"])host.addEventListener(e,v=>v.stopPropagation());
 panel.addEventListener("keydown",e=>{if(e.key==="Escape"&&!page)close()});
 if(!page){$(".cl").onclick=close;$(".bigb").onclick=()=>{panel.classList.toggle("big");place();words()};drag($(".h"))}
 $(".add").onclick=()=>add("");
 $(".keys").addEventListener("mousedown",e=>e.preventDefault());
 $(".keys").onclick=e=>{const b=e.target.closest("button");if(b)press(KEYS[+b.dataset.i])};
 $(".ex").onclick=e=>{const b=e.target.closest("button");if(!b)return;const r=S.rows.find(r=>!r.t.trim());if(r){r.t=b.textContent;rows();update();edited()}else add(b.textContent)};
 $(".z").onclick=e=>{const b=e.target.closest("button");if(b)b.dataset.z==="home"?home():zoom(W/2,H/2,b.dataset.z==="in"?1/1.5:1.5)};
 rowEvents();canvasEvents();settingEvents();
 new ResizeObserver(size).observe($(".g"));
 matchMedia("(prefers-color-scheme:dark)").addEventListener("change",()=>{colours();draw()});
 new MutationObserver(()=>{const n=isGa()?T.ga:T.en;if(n!==L){L=n;words();rows();update()}colours();draw()}).observe(document.documentElement,{attributes:true,attributeFilter:["lang","data-theme"]});
 words();rows();size();update()}

/* move the panel by its title bar. It can hang off the sides or the bottom, but
   enough of the bar always stays on screen to drag it back. Phones: a fixed sheet. */
let pos=null;
function place(){const s=panel.style;if(!pos||panel.classList.contains("big")||innerWidth<=700){s.left=s.top=s.bottom="";return}
 const w=panel.offsetWidth;pos.x=Math.max(140-w,Math.min(innerWidth-140,pos.x));pos.y=Math.max(0,Math.min(innerHeight-52,pos.y));s.left=pos.x+"px";s.top=pos.y+"px";s.bottom="auto"}
function drag(bar){let g=null;
 bar.addEventListener("pointerdown",e=>{if(e.button||e.target.closest("button")||panel.classList.contains("big")||innerWidth<=700)return;const r=panel.getBoundingClientRect();g={x:e.clientX-r.left,y:e.clientY-r.top};bar.setPointerCapture(e.pointerId);panel.classList.add("mv")});
 /* without this, the browser can start dragging a link that the moving pop-up has just uncovered */
 bar.addEventListener("mousedown",e=>{if(!e.target.closest("button"))e.preventDefault()});
 bar.addEventListener("pointermove",e=>{if(g){pos={x:e.clientX-g.x,y:e.clientY-g.y};place()}});
 for(const k of["pointerup","pointercancel"])bar.addEventListener(k,()=>{g=null;panel.classList.remove("mv")});
 addEventListener("resize",()=>{if(!panel.hidden)place()})}

function words(){const q=(s,t)=>{const e=$(s);if(e)e.textContent=t},a=(s,t)=>{const e=$(s);if(e){e.setAttribute("aria-label",t);e.title=t}};
 panel.setAttribute("aria-label",L.title);q("h2",L.title);q(".cl",L.close);q(".bigb",panel.classList.contains("big")?L.small:L.big);q(".add",L.add);
 $(".keys").setAttribute("aria-label",L.help);$(".keys").innerHTML=KEYS.map((k,i)=>`<button type="button" data-i="${i}">${k[0]}</button>`).join("");
 $(".ex").innerHTML=`<p>${L.examples}</p>`+EX.map(e=>`<button type="button">${esc(e)}</button>`).join("");
 q(".se summary",L.settings);q(".he summary",L.help);$(".he ul").innerHTML=L.helpT.map(t=>`<li>${esc(t)}</li>`).join("");
 cv.setAttribute("aria-label",L.canvas);a("[data-z=in]",L.zin);a("[data-z=out]",L.zout);a("[data-z=home]",L.home);settings()}

/* ---------- rows ---------- */
function rows(){$(".rows").innerHTML=S.rows.map((r,i)=>`<div class="r" data-id="${r.id}" style="--k:var(--c${colour(r)})"><div class="l"><button class="sw" type="button" aria-pressed="${!r.off}" aria-label="${L.show}: ${L.row} ${i+1}" title="${L.show}"><i></i></button><input class="q" type="text" value="${esc(r.t)}" placeholder="${L.ph}" aria-label="${L.row} ${i+1}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done"><button class="ic mo" type="button" aria-expanded="${!!r.open}" aria-label="${L.more}" title="${L.more}">${svg("d")}</button><button class="ic de" type="button" aria-label="${L.del}: ${L.row} ${i+1}" title="${L.del}">${svg("x")}</button></div><p class="er" hidden></p><div class="x" hidden></div></div>`).join("")}
function colour(r){if(r.c===undefined){const used=S.rows.map(q=>q.c);let k=0;while(k<6&&used.includes(k))k++;r.c=k<6?k:S.rows.indexOf(r)%6}return r.c}
const rowOf=e=>{const d=e.target.closest(".r");return d&&S.rows.find(r=>r.id===+d.dataset.id)};
function add(t){if(S.rows.length>=20)return;const r={t,id:++uid};S.rows.push(r);rows();update();edited();const q=$(`[data-id="${r.id}"] .q`);q.scrollIntoView({block:"nearest"});if(!t||!matchMedia("(pointer:coarse)").matches)q.focus()}
function rowEvents(){const R=$(".rows");let timer;
 R.addEventListener("input",e=>{const r=rowOf(e);if(!r)return;if(e.target.matches(".q")){r.t=e.target.value;clearTimeout(timer);timer=setTimeout(()=>{update();edited()},120)}else if(e.target.dataset.t){r.tb[e.target.dataset.t]=e.target.value===""?NaN:+e.target.value;extra(r,true);draw()}});
 R.addEventListener("focusin",e=>{if(e.target.matches(".q"))last=e.target});
 R.addEventListener("focusout",e=>{if(e.target.matches(".q")){const r=rowOf(e),p=pretty(e.target.value);if(r&&p!==e.target.value){e.target.value=r.t=p;edited()}}});
 R.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches(".q")){e.preventDefault();const r=rowOf(e);if(matchMedia("(pointer:coarse)").matches){e.target.blur();return}const i=S.rows.indexOf(r);if(i<S.rows.length-1)$(`[data-id="${S.rows[i+1].id}"] .q`).focus();else if(r.t.trim())add("")}});
 R.addEventListener("click",e=>{const b=e.target.closest("button"),r=rowOf(e);if(!b||!r)return;
  if(b.matches(".sw")){r.off=!r.off;b.setAttribute("aria-pressed",!r.off);update();edited()}
  else if(b.matches(".de")){const i=S.rows.indexOf(r);S.rows.splice(i,1);if(!S.rows.length)S.rows.push({t:"",id:++uid});tip=null;last=null;rows();update();edited();$(`[data-id="${S.rows[Math.min(i,S.rows.length-1)].id}"] .q`).focus({preventScroll:true})}
  else if(b.matches(".mo")){r.open=!r.open;b.setAttribute("aria-expanded",r.open);extra(r);draw()}})}
function press(k){let q=last&&last.isConnected?last:null;if(!q){const e=[...root.querySelectorAll(".q")];q=e.find(z=>!z.value)||e[e.length-1]}
 const a=q.selectionStart??q.value.length,b=q.selectionEnd??a,sel=q.value.slice(a,b);let ins=k[1],pos;
 if(k[2]){ins=ins.slice(0,-1)+sel+ins.slice(-1);pos=a+ins.length-(sel?0:1)}else pos=a+ins.length;
 q.value=q.value.slice(0,a)+ins+q.value.slice(b);if(root.activeElement!==q)q.focus({preventScroll:true});q.setSelectionRange(pos,pos);q.dispatchEvent(new Event("input",{bubbles:true}))}

/* read every row again: definitions first, so rows can be in any order */
function update(){DEG=S.deg;P=Object.create(null);F=Object.create(null);const defs=new Set,dups=new Set;
 const heads=S.rows.map(r=>{const m=DEF.exec(norm(r.t));return m&&m[1]});heads.forEach((h,i)=>{if(!h)return;if(defs.has(h))dups.add(i);else defs.add(h)});
 const consts={},letters=new Set;
 items=S.rows.map((r,i)=>{const o={r,err:""};if(!r.t.trim())return o;try{if(dups.has(i))throw new Err(heads[i]+"(x) "+L.e.dup);const q=readRow(r.t,defs);if(q.def)F[q.def]=q.f;if(q.k==="const"){if(consts[q.name])throw new Err(q.name+" "+L.e.dup);consts[q.name]=q}Object.assign(o,q);o.ok=true}catch(e){o.err=e instanceof Err?e.message:L.e.bad}return o});
 /* f that calls itself, directly or in a ring */
 const by={};items.forEach(o=>{if(o.def)by[o.def]=o});const ring=(n,seen)=>by[n]&&[...by[n].calls].some(c=>seen.has(c)||ring(c,new Set([...seen,c])));
 items.forEach(o=>{if(o.def&&ring(o.def,new Set([o.def]))){o.ok=false;o.err=L.e.self}});
 items.forEach(o=>{if(o.ok)o.u.forEach(v=>{if(v!=="x"&&v!=="y"&&!consts[v])letters.add(v)})});
 letters.forEach(v=>{if(!isFinite(S.vals[v]))S.vals[v]=1;P[v]=S.vals[v]});
 for(let k=0;k<4;k++)for(const n in consts)P[n]=consts[n].f(0,0);
 items.forEach(o=>{const d=$(`[data-id="${o.r.id}"]`);if(!d)return;const e=d.querySelector(".er");e.hidden=!o.err;e.textContent=o.err;d.querySelector(".q").setAttribute("aria-invalid",!!o.err)});
 sliders([...letters].sort());
 $(".ex").hidden=S.rows.filter(r=>r.t.trim()).length>1;$(".ex").style.display=$(".ex").hidden?"none":"";
 if(V.auto)autoView();tip=null;draw()}
let slKey="";
function sliders(v){const box=$(".sls");box.hidden=!v.length;const key=v.join("")+L.slide;if(key===slKey)return;slKey=key;
 box.innerHTML=`<div class="sl">`+v.map(n=>{const m=Math.max(10,Math.ceil(Math.abs(S.vals[n])));return`<b>${n}</b><input type="range" min="${-m}" max="${m}" step="0.1" value="${S.vals[n]}" data-v="${n}" aria-label="${n}"><input type="number" step="0.1" value="${S.vals[n]}" data-v="${n}" aria-label="${n}">`}).join("")+`</div>`;
 box.oninput=e=>{const n=e.target.dataset.v,x=parseFloat(e.target.value);if(!n||!isFinite(x))return;S.vals[n]=x;for(const q of box.querySelectorAll(`[data-v="${n}"]`))if(q!==e.target){if(q.type==="range"&&Math.abs(x)>+q.max){q.max=Math.ceil(Math.abs(x));q.min=-q.max}q.value=x}
  P[n]=x;for(let k=0;k<4;k++)items.forEach(o=>{if(o.k==="const"&&o.ok)P[o.name]=o.f(0,0)});tip=null;draw();edited()}}

/* key points and table under a row */
const dp=()=>Math.max(2,Math.min(8,Math.ceil(-Math.log10(V.ux*W/2000))));
const num=(v,d)=>{if(!isFinite(v))return"–";const a=Math.abs(v);if(a>=1e7)return v.toExponential(2).replace("-","−");d=d??dp();let s=(+v.toFixed(d)).toString();if(s==="-0")s="0";return s.replace("-","−")};
const pair=m=>`(${num(m.x)}, ${num(m.y)})`;
function extra(r,keep){const d=$(`[data-id="${r.id}"]`),b=d&&d.querySelector(".x"),o=items.find(q=>q.r===r);if(!b)return;b.hidden=!r.open||!o||!o.ok;if(b.hidden)return;
 if(o.k==="const"||o.k==="pts"||o.k==="ineq"){b.innerHTML=`<p class="n">${L.none}</p>`;return}
 const w=win(),my=marks.filter(m=>(m.o===o||m.o2===o)&&m.y>=w.y0&&m.y<=w.y1),of=k=>my.filter(m=>m.k===k);const li=[];
 if(of("root").length)li.push(`${L.roots} ${of("root").map(pair).join(", ")}`);if(of("yi").length)li.push(`${L.yint} ${of("yi").map(pair).join(", ")}`);
 for(const k of["max","min","cross"])if(of(k).length)li.push(`${L[k]}: ${of(k).map(pair).join(", ")}`);
 const key=li.length?li.map(t=>`<p>${t}</p>`).join("")+`<p class="n">${L.inview}</p>`:`<p class="n">${L.none}</p>`;
 if(o.k!=="fn"){b.innerHTML=key;return}
 r.tb=r.tb||{a:-3,b:3,s:1};
 const rowsH=table(r,o).map(p=>`<tr><td>${num(p[0],6)}</td><td>${num(p[1],3)}</td></tr>`).join("");
 if(!b.querySelector("table"))b.innerHTML=`<div class="kp"></div><h3>${L.table}</h3><div class="nums"><label>x ${L.from} <input type="number" data-t="a" value="${r.tb.a}"></label><label>${L.to} <input type="number" data-t="b" value="${r.tb.b}"></label><label>${L.step} <input type="number" data-t="s" min="0" step="any" value="${r.tb.s}"></label></div><table><thead><tr><th>x</th><th>y</th></tr></thead><tbody></tbody></table>`;
 b.querySelector(".kp").innerHTML=key;b.querySelector("tbody").innerHTML=rowsH}
function table(r,o){const{a,b,s}=r.tb,out=[];if(!(s>0)||!isFinite(a)||!isFinite(b))return out;for(let i=0;i<=60;i++){const x=+(a+s*i).toFixed(9);if(x>b+1e-9)break;out.push([x,o.f(x,0)])}return out}

/* ---------- settings ---------- */
function settings(){$(".set").innerHTML=`<div class="nums"><span>${L.angles}</span><span class="seg"><button type="button" data-d="1" aria-pressed="${S.deg}">${L.deg}</button><button type="button" data-d="0" aria-pressed="${!S.deg}">${L.rad}</button></span></div>
<div class="nums"><label>${L.xfrom} <input type="number" step="any" data-w="x0"></label><label>${L.to} <input type="number" step="any" data-w="x1"></label></div><div class="nums"><label>${L.yfrom} <input type="number" step="any" data-w="y0"></label><label>${L.to} <input type="number" step="any" data-w="y1"></label></div>
<div class="act"><button class="a2" type="button" data-a="png">${L.png}</button><button class="a2" type="button" data-a="link">${L.link}</button><button class="a2" type="button" data-a="clear">${L.clear}</button></div>`;fillWin()}
const win=()=>({x0:V.x-V.ux*W/2,x1:V.x+V.ux*W/2,y0:V.y-V.uy*H/2,y1:V.y+V.uy*H/2});
function fillWin(){if(!W)return;const w=win();for(const i of root.querySelectorAll("[data-w]"))if(root.activeElement!==i)i.value=+w[i.dataset.w].toFixed(dp())}
function settingEvents(){const box=$(".set");
 box.addEventListener("change",e=>{if(!e.target.dataset.w)return;const w=win();w[e.target.dataset.w]=+e.target.value;for(const i of box.querySelectorAll("[data-w]"))if(i!==e.target)w[i.dataset.w]=+i.value;
  if(w.x1-w.x0>1e-9&&w.y1-w.y0>1e-9){V={x:(w.x0+w.x1)/2,y:(w.y0+w.y1)/2,ux:(w.x1-w.x0)/W,uy:(w.y1-w.y0)/H,auto:false};draw()}else fillWin()});
 box.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.d){S.deg=b.dataset.d==="1";for(const q of box.querySelectorAll("[data-d]"))q.setAttribute("aria-pressed",q===b);if(items.some(o=>o.ok&&o.trig))V.auto=true;update();edited()}
  else if(b.dataset.a==="png")png();else if(b.dataset.a==="link")link(b);else{S.rows=[{t:"",id:++uid}];S.vals={};last=null;rows();home();update();edited();$(".q").focus()}})}
function link(b){const q=new URLSearchParams;S.rows.filter(r=>r.t.trim()).forEach(r=>q.append("g",r.t));if(S.deg)q.set("deg","1");const v=Object.keys(P).filter(n=>n in S.vals&&!items.some(o=>o.k==="const"&&o.name===n)).map(n=>n+S.vals[n]).join(",");if(v)q.set("v",v);
 const u="https://yerra.ie/graph-plotter/"+(L===T.ga?"?ga":"")+"#"+q;const ok=()=>{b.textContent=L.copied;$(".sr").textContent=L.copied;setTimeout(()=>b.textContent=L.link,2500)};
 const manual=()=>{let i=$(".lk");if(!i){i=document.createElement("input");i.className="lk";i.readOnly=true;i.setAttribute("aria-label",L.link);i.style.cssText="width:100%;height:44px;font-size:16px";$(".set").append(i)}i.value=u;i.focus();i.select()};
 navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(u).then(ok,manual):manual()}
function png(){tip=null;paint(true);cv.toBlob(b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=L===T.ga?"graf.png":"graph.png";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5e3);paint()})}

/* ---------- view ---------- */
function size(){const r=$(".g").getBoundingClientRect();if(!r.width||!r.height)return;const w=W,h=H;W=r.width;H=r.height;const d=Math.min(3,devicePixelRatio||1);cv.width=Math.round(W*d);cv.height=Math.round(H*d);
 if(!w||V.auto)autoView();else{const k=w/W;if(Math.abs(V.ux-V.uy)<1e-12*V.ux){V.ux*=k;V.uy=V.ux}else{V.ux*=k;V.uy*=h/H}}colours();paint()}
function autoView(){if(!W)return;V.x=V.y=0;V.auto=true;if(S.deg&&items.some(o=>o.ok&&o.trig&&(o.k==="fn"||o.k==="ineq"))){V.ux=800/W;V.uy=9/H}else V.ux=V.uy=Math.max(21/W,13/H)}
function home(){autoView();tip=null;draw()}
function zoom(px,py,k){const x=X(px),y=Y(py);const nx=V.ux*k,ny=V.uy*k;if(nx*W>1e9||nx*W<1e-6||ny*H>1e9||ny*H<1e-6)return;V.ux=nx;V.uy=ny;V.x=x-(px-W/2)*nx;V.y=y+(py-H/2)*ny;V.auto=false;tip=null;draw()}
const X=p=>V.x+(p-W/2)*V.ux,Y=p=>V.y-(p-H/2)*V.uy,px=x=>W/2+(x-V.x)/V.ux,py=y=>H/2-(y-V.y)/V.uy;
function canvasEvents(){const ps=new Map;let moved=0;
 const at=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 cv.addEventListener("pointerdown",e=>{if(e.button)return;ps.set(e.pointerId,at(e));try{cv.setPointerCapture(e.pointerId)}catch(_){}if(ps.size===1)moved=0;if(root.activeElement&&root.activeElement.matches(".q"))root.activeElement.blur()});
 cv.addEventListener("pointermove",e=>{const n=at(e);if(!ps.has(e.pointerId)){if(e.pointerType==="mouse")hover(n,12);return}
  const o=ps.get(e.pointerId);if(ps.size===1){const dx=n[0]-o[0],dy=n[1]-o[1];moved+=Math.abs(dx)+Math.abs(dy);if(moved<5)return;V.x-=dx*V.ux;V.y+=dy*V.uy;V.auto=false;tip=null}
  else{const q=[...ps].find(p=>p[0]!==e.pointerId)[1],a=Math.hypot(o[0]-q[0],o[1]-q[1]),b=Math.hypot(n[0]-q[0],n[1]-q[1]);moved=99;const mx=(o[0]+q[0])/2,my=(o[1]+q[1])/2;if(a>8&&b>8)zoom(mx,my,a/b);V.x-=(n[0]-o[0])/2*V.ux;V.y+=(n[1]-o[1])/2*V.uy}
  ps.set(e.pointerId,n);draw()});
 const up=e=>{if(!ps.delete(e.pointerId))return;if(moved<5&&e.type==="pointerup")hover(at(e),e.pointerType==="mouse"?12:26)};
 cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);cv.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse"&&tip){tip=null;draw()}});
 cv.addEventListener("wheel",e=>{e.preventDefault();const n=at(e);zoom(n[0],n[1],Math.exp(Math.max(-60,Math.min(60,e.deltaY*(e.deltaMode?30:1)))*.004))},{passive:false});
 cv.addEventListener("keydown",e=>{const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(m){V.x+=m[0]*V.ux*W/12;V.y+=m[1]*V.uy*H/12;V.auto=false;tip=null;draw()}else if(e.key==="+"||e.key==="=")zoom(W/2,H/2,1/1.5);else if(e.key==="-")zoom(W/2,H/2,1.5);else if(e.key==="0")home();else return;e.preventDefault()})}
function hover([a,b],reach){let best=null,d=reach;for(const m of marks){const q=Math.hypot(px(m.x)-a,py(m.y)-b);if(q<d){d=q;best=m}}
 if(!best)for(const o of items){if(!o.ok||o.r.off||o.k!=="fn")continue;for(let k=-reach;k<=reach;k+=2){const x=X(a+k),y=o.f(x,0),q=Math.hypot(k,py(y)-b);if(q<d){d=q;best={x,y,o,k:"on"}}}}
 if(best||tip){tip=best;draw()}}

/* ---------- drawing ---------- */
function colours(){const p=$(".pr");for(const k of["bg","ink","soft","grid1","grid2","axis","c0","c1","c2","c3","c4","c5"]){p.style.color=`var(--${k})`;COL[k]=getComputedStyle(p).color}}
function draw(){if(!raf&&W)raf=requestAnimationFrame(()=>{raf=0;paint()})}
const nice=t=>{const p=10**Math.floor(Math.log10(t)),m=t/p;return m<=1?p:m<=2?2*p:m<=5?5*p:10*p};
function steps(u,axis){const t=u*(axis?64:46);if(axis&&items.some(o=>o.ok&&!o.r.off&&o.trig)){if(S.deg){for(const s of[15,30,45,90,180,360,720])if(s>=t&&t>5)return{s,minor:3}}else for(const q of[.25,.5,1,2,5,10])if(q*Math.PI>=t&&t>.15)return{s:q*Math.PI,minor:q===5||q===10?5:4,pi:q}}
 const s=nice(t);return{s,minor:/^2/.test(s.toExponential())?4:5}}
const piText=(n,q)=>{const k=Math.round(n*q*4);if(!k)return"0";const g=k%4===0?4:k%2===0?2:1,a=Math.abs(k/g),b=4/g;return(k<0?"−":"")+(a===1?"":a)+"π"+(b===1?"":"/"+b)};
function grid(){ctx.fillStyle=COL.bg;ctx.fillRect(0,0,W,H);const sx=steps(V.ux,1),sy=steps(V.uy,0),w=win();
 const lines=(s,a,b,v,c)=>{ctx.beginPath();for(let i=Math.ceil(a/s);i*s<=b;i++){const p=Math.round(v?px(i*s):py(i*s))+.5;v?(ctx.moveTo(p,0),ctx.lineTo(p,H)):(ctx.moveTo(0,p),ctx.lineTo(W,p))}ctx.strokeStyle=c;ctx.lineWidth=1;ctx.stroke()};
 lines(sx.s/sx.minor,w.x0,w.x1,1,COL.grid1);lines(sy.s/sy.minor,w.y0,w.y1,0,COL.grid1);lines(sx.s,w.x0,w.x1,1,COL.grid2);lines(sy.s,w.y0,w.y1,0,COL.grid2);
 const ax=Math.round(px(0))+.5,ay=Math.round(py(0))+.5;ctx.strokeStyle=COL.axis;ctx.lineWidth=1.6;ctx.beginPath();if(ax>0&&ax<W){ctx.moveTo(ax,0);ctx.lineTo(ax,H)}if(ay>0&&ay<H){ctx.moveTo(0,ay);ctx.lineTo(W,ay)}ctx.stroke();
 return()=>{ctx.font="13px Lexend,system-ui,sans-serif";ctx.lineJoin="round";ctx.lineWidth=4;ctx.strokeStyle=COL.bg;ctx.fillStyle=COL.soft;const put=(t,x,y)=>{ctx.strokeText(t,x,y);ctx.fillText(t,x,y)};
  const lab=(v,s)=>num(v,Math.max(0,Math.min(12,1-Math.floor(Math.log10(s)))));
  ctx.textAlign="center";ctx.textBaseline="top";const ly=Math.max(4,Math.min(H-18,ay+5));for(let i=Math.ceil(w.x0/sx.s);i*sx.s<=w.x1;i++){if(!i)continue;const p=px(i*sx.s);if(p>14&&p<W-14)put(sx.pi?piText(i,sx.pi):lab(i*sx.s,sx.s),p,ly)}
  ctx.textBaseline="middle";const right=ax<44;ctx.textAlign=right?"left":"right";const lx=right?Math.max(6,ax+6):Math.min(W-6,ax-6);for(let i=Math.ceil(w.y0/sy.s);i*sy.s<=w.y1;i++){if(!i)continue;const p=py(i*sy.s);if(p>10&&p<H-10&&!(p>ly-10&&p<ly+22&&(ly<=4||ly>=H-18)))put(lab(i*sy.s,sy.s),lx,p)}
  if(ax>16&&ax<W&&ay>0&&ay<H-16){ctx.textAlign="right";ctx.textBaseline="top";put("0",ax-6,ay+5)}
  ctx.font="600 15px Lexend,system-ui,sans-serif";ctx.fillStyle=COL.ink;if(ay>24&&ay<H-4){ctx.textAlign="right";ctx.textBaseline="bottom";put("x",W-8,ay-5)}if(ax>4&&ax<W-20){ctx.textAlign="left";ctx.textBaseline="top";put("y",ax+8,5)}}}
const lim=v=>Math.max(-9999,Math.min(9999,v));
/* follow y=f(x) one pixel at a time, breaking at jumps and at the ends of its domain */
function curve(f){ctx.beginPath();let on=false,a=X(-1),fa=f(a,0);const to=(x,y)=>{const p=px(x),q=lim(py(y));on?ctx.lineTo(p,q):ctx.moveTo(p,q);on=true};if(isFinite(fa))to(a,fa);
 for(let i=0;i<=W+1;i++){const b=X(i),fb=f(b,0),oa=isFinite(fa),ob=isFinite(fb);
  if(oa&&ob){if(Math.abs(fb-fa)/V.uy>30){let l=a,r=b,fl=fa,fr=fb,bad=false;const g=Math.abs(fb-fa);for(let k=0;k<34;k++){const m=(l+r)/2,fm=f(m,0);if(!isFinite(fm)){bad=true;break}if(Math.abs(fm-fl)>Math.abs(fr-fm)){r=m;fr=fm}else{l=m;fl=fm}}
    if(bad||Math.abs(fr-fl)>.3*g){to(l,fl);on=false;to(r,fr)}}to(b,fb)}
  else if(oa!==ob){let l=a,r=b,v=oa?fa:fb,e=oa?a:b;for(let k=0;k<40;k++){const m=(l+r)/2,fm=f(m,0),om=isFinite(fm);if(om){v=fm;e=m}if(om===oa)l=m;else r=m}
   if(oa){to(e,v);on=false}else{on=false;to(e,v);to(b,fb)}}
  else on=false;
  a=b;fa=fb}
 ctx.stroke()}
/* any other equation: walk a fine mesh and join up where it changes sign */
function contour(g){const c=4,nx=Math.ceil(W/c)+1,ny=Math.ceil(H/c)+1,v=new Float64Array(nx*ny);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)v[j*nx+i]=g(X(i*c),Y(j*c));
 const cut=(x1,y1,a,x2,y2,b)=>{if(!isFinite(a)||!isFinite(b)||(a>=0)===(b>=0))return null;const t=a/(a-b),x=x1+(x2-x1)*t,y=y1+(y2-y1)*t,m=g(X(x),Y(y));return Math.abs(m)<=Math.max(Math.abs(a),Math.abs(b))?[x,y]:null};
 ctx.beginPath();for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=v[j*nx+i],b=v[j*nx+i+1],d=v[(j+1)*nx+i],e=v[(j+1)*nx+i+1],s=(a>=0)+(b>=0)+(d>=0)+(e>=0);if(s===0||s===4)continue;const x=i*c,y=j*c;
  const t=cut(x,y,a,x+c,y,b),r=cut(x+c,y,b,x+c,y+c,e),o=cut(x,y+c,d,x+c,y+c,e),l=cut(x,y,a,x,y+c,d);const q=[t,r,o,l].filter(Boolean);
  if(q.length===2){ctx.moveTo(...q[0]);ctx.lineTo(...q[1])}else if(q.length===4){const m=g(X(x+c/2),Y(y+c/2))>=0===a>=0;const w=m?[t,r,o,l]:[t,l,r,o];ctx.moveTo(...w[0]);ctx.lineTo(...w[1]);ctx.moveTo(...w[2]);ctx.lineTo(...w[3])}}ctx.stroke()}
function vline(x){const p=px(x);if(!isFinite(p))return;ctx.beginPath();ctx.moveTo(p,0);ctx.lineTo(p,H);ctx.stroke()}
let mask;
function shade(o,col){const c=3,w=Math.ceil(W/c),h=Math.ceil(H/c);mask=mask||document.createElement("canvas");mask.width=w;mask.height=h;const m=mask.getContext("2d"),im=m.createImageData(w,h),k=/([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(col)||[0,90,90,90];
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=X((i+.5)*c),y=Y((j+.5)*c);let ok=true;for(const q of o.c)if(!(q.d(x,y)>0)){ok=false;break}if(ok){const z=(j*w+i)*4;im.data[z]=k[1];im.data[z+1]=k[2];im.data[z+2]=k[3];im.data[z+3]=48}}
 m.putImageData(im,0,0);ctx.imageSmoothingEnabled=true;ctx.drawImage(mask,0,0,w*c,h*c)}
function findMarks(){marks=[];const w=win(),live=items.filter(o=>o.ok&&!o.r.off),lines=live.filter(o=>o.k==="fn"||o.k==="imp"||o.k==="v");
 const put=(x,y,k,o,o2)=>{const z=v=>Math.abs(v)<1e-9*(V.ux*W+V.uy*H)?0:v;if(!isFinite(x)||!isFinite(y))return;x=z(x);y=z(y);marks.push({x,y,k,o,o2})};
 for(const o of lines){if(o.k==="fn"){const s=scan(x=>o.f(x,0),w.x0,w.x1);s.z.forEach(x=>put(x,0,"root",o));const y=o.f(0,0);if(w.x0<=0&&w.x1>=0&&Math.abs(y)>1e-9)put(0,y,"yi",o);s.ex.forEach(e=>put(e[0],e[1],e[2]>0?"max":"min",o))}
  else if(o.k==="imp"){scan(x=>o.f(x,0),w.x0,w.x1).z.forEach(x=>put(x,0,"root",o));scan(y=>o.f(0,y),w.y0,w.y1).z.forEach(y=>{if(Math.abs(y)>1e-9)put(0,y,"yi",o)})}else if(o.f(0,0))put(o.f(0,0),0,"root",o)}
 for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){let a=lines[i],b=lines[j];const rank={fn:0,v:1,imp:2};if(rank[a.k]>rank[b.k])[a,b]=[b,a];
  if(a.k==="fn"){if(b.k==="fn")scan(x=>a.f(x,0)-b.f(x,0),w.x0,w.x1).z.forEach(x=>put(x,a.f(x,0),"cross",a,b));else if(b.k==="v"){const x=b.f(0,0);put(x,a.f(x,0),"cross",a,b)}else scan(x=>b.f(x,a.f(x,0)),w.x0,w.x1).z.forEach(x=>put(x,a.f(x,0),"cross",a,b))}
  else if(a.k==="v"&&b.k==="imp"){const x=a.f(0,0);scan(y=>b.f(x,y),w.y0,w.y1).z.forEach(y=>put(x,y,"cross",a,b))}}
 for(const o of live)if(o.k==="pts")o.ps.forEach((p,i)=>put(p[0](0,0),p[1](0,0),"pt",o))}
function paint(forPicture){if(!W||!ctx)return;const d=cv.width/W;ctx.setTransform(d,0,0,d,0,0);const labels=grid(),live=items.filter(o=>o.ok&&!o.r.off),col=o=>COL["c"+colour(o.r)];
 for(const o of live)if(o.k==="ineq")shade(o,col(o));
 ctx.lineWidth=2.6;ctx.lineJoin="round";ctx.lineCap="round";
 for(const o of live){ctx.strokeStyle=col(o);if(o.k==="fn")curve(o.f);else if(o.k==="v")vline(o.f(0,0));else if(o.k==="imp")contour(o.f);else if(o.k==="ineq")for(const c of o.c){ctx.setLineDash(c.strict?[8,7]:[]);c.f?curve(c.f):c.v?vline(c.v(0,0)):contour(c.d);ctx.setLineDash([])}}
 labels();findMarks();
 const dot=(x,y,c,r,full)=>{const p=px(x),q=py(y);if(p<-9||p>W+9||q<-9||q>H+9)return;ctx.beginPath();ctx.arc(p,q,r,0,7);ctx.fillStyle=full?c:COL.bg;ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=full?COL.bg:c;ctx.stroke()};
 for(const o of live)if(o.k==="fn"&&o.r.open&&o.r.tb)table(o.r,o).forEach(p=>dot(p[0],p[1],col(o),4.5,1));
 for(const m of marks){if(m.k==="pt"){dot(m.x,m.y,col(m.o),5.5,1);ctx.font="600 14px Lexend,system-ui,sans-serif";ctx.textAlign="left";ctx.textBaseline="bottom";ctx.lineWidth=4;ctx.strokeStyle=COL.bg;ctx.fillStyle=COL.ink;const t=m.o.name+pair(m),p=px(m.x)+8,q=py(m.y)-5;ctx.strokeText(t,p,q);ctx.fillText(t,p,q)}else dot(m.x,m.y,m.k==="cross"?COL.ink:col(m.o),3.8)}
 if(tip){dot(tip.x,tip.y,tip.k==="cross"?COL.ink:col(tip.o),6.5,1);const t=[pair(tip)],n={root:L.root,yi:L.yi,max:L.max,min:L.min,cross:L.cross,pt:L.pt}[tip.k];if(n)t.unshift(n);ctx.font="600 14px Lexend,system-ui,sans-serif";const w=Math.max(...t.map(s=>ctx.measureText(s).width))+20,h=t.length*20+12;let x=px(tip.x)+12,y=py(tip.y)-h-10;if(x+w>W-4||(y<160&&x+w>W-58))x=px(tip.x)-w-12;if(x<4)x=4;if(y<4)y=Math.min(H-h-4,py(tip.y)+12);
  ctx.beginPath();ctx.roundRect(x,y,w,h,8);ctx.fillStyle=COL.ink;ctx.fill();ctx.fillStyle=COL.bg;ctx.textAlign="left";ctx.textBaseline="middle";t.forEach((s,i)=>ctx.fillText(s,x+10,y+16+i*20))}
 if(forPicture===true){ctx.font="600 15px Lexend,system-ui,sans-serif";ctx.textAlign="left";ctx.textBaseline="top";ctx.lineWidth=5;ctx.strokeStyle=COL.bg;live.forEach((o,i)=>{if(o.k==="const")return;ctx.fillStyle=col(o);ctx.strokeText(o.r.t,12,12+i*22);ctx.fillText(o.r.t,12,12+i*22)})}
 else{items.forEach(o=>{if(o.r.open)extra(o.r)});fillWin()}}

/* ---------- button and dock ---------- */
let btn;
function open(){if(!host)build();panel.hidden=false;if(!page)place();btn.setAttribute("aria-expanded","true");size();draw();window.dispatchEvent(new CustomEvent("yerra-tool-open",{detail:"graph"}));
 if(!matchMedia("(pointer:coarse)").matches)$(".q").focus({preventScroll:true});else $(page?"canvas":".cl").focus({preventScroll:true});
 if(!opened){opened=true;if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:"Opened: Graph plotter",title:"Graph plotter",event:true})}}
function close(){if(!panel||panel.hidden)return;const had=root.activeElement;panel.hidden=true;btn.setAttribute("aria-expanded","false");if(had)btn.focus({preventScroll:true})}
function dock(){let d=document.getElementById("yerra-tools");if(!d){d=document.createElement("div");d.id="yerra-tools";document.body.append(d)}
 if(!document.getElementById("yerra-tools-css")){const s=document.createElement("style");s.id="yerra-tools-css";s.textContent="#yerra-tools{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:900;display:flex;flex-direction:column;align-items:flex-end;gap:10px}@media print{#yerra-tools{display:none!important}}";document.head.append(s)}
 /* .yt-w is hidden on phones by yerra-calc.js, so the buttons shrink to icons */
 const s=document.createElement("style");s.textContent="#yerra-graph-btn{order:1;display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 18px 0 14px;border:2px solid #fff;border-radius:26px;background:#10343d;color:#fff;font:600 16px/1 Lexend,system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 18px -6px #000a}#yerra-graph-btn:hover{background:#0e6a78}#yerra-graph-btn:focus-visible{outline:3px solid #ffc83d;outline-offset:2px}#yerra-graph-btn svg{width:22px;height:22px}";document.head.append(s);
 btn=document.createElement("button");btn.type="button";btn.id="yerra-graph-btn";btn.setAttribute("aria-expanded","false");btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 3v17h17" stroke="#fff"/><path d="M7 6c2 13 9 13 12-1" stroke="#ffc83d"/></svg><span class="yt-w"></span>';
 const name=()=>{const t=isGa()?T.ga:T.en;btn.querySelector("span").textContent=t.btn;btn.setAttribute("aria-label",t.title);btn.title=t.title};name();
 btn.onclick=()=>panel&&!panel.hidden?close():open();d.append(btn);
 new MutationObserver(name).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
 window.addEventListener("yerra-tool-open",e=>{if(e.detail==="toolkit"||e.detail==="pop"||(e.detail!=="graph"&&innerWidth<=700))close()})}
if(page)build();else dock();
window.YerraGraph={open,close};
})();

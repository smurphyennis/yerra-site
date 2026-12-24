/* Pop-out scientific calculator for the maths, science and technical pages.
   Adds "Calculator" and "Maths tables" buttons in the bottom right corner (in #yerra-tools, shared with other tools).
   Maths tables opens the State Examinations Commission's Formulae and Tables booklet (one booklet, in both languages),
   from the Irish Mathematics Teachers' Association's site: examinations.ie shows a robot check first.
   The keys and menus follow the layout of the calculators most students bring to the exams.
   /calculator/ shows the same calculator filling its own window (data-full on the script tag).
   Three parts: exact numbers and the parser (engine), the screens, then the panel and keys. */
(function(){
"use strict";
if(window.yerraCalc)return;
const TABLES="https://imta.ie/wp-content/uploads/2024/10/BI-EX-7266997.pdf";
const doc=document,ME=doc.currentScript,FULL=!!(ME&&ME.dataset.full!==undefined);

/* ---------- 1. Numbers: x is the decimal value, e the exact value when there is one.
   e is a Map: "k:n" -> [num,den] (BigInt) meaning num/den * sqrt(n) * pi^k ---------- */
const B=BigInt,ab=a=>a<0n?-a:a,gcd=(a,b)=>{a=ab(a);b=ab(b);while(b)[a,b]=[b,a%b];return a};
const BIG=10n**24n;
const err=m=>{throw new Error(m)},MATH="Math ERROR",SYN="Syntax ERROR";
function rat(a,b){if(b<0n){a=-a;b=-b}const g=gcd(a,b)||1n;return[a/g,b/g]}
function val(e){let x=0;for(const[k,[a,b]]of e){const[p,n]=k.split(":");if(ab(a)>BIG||b>BIG)return{x:sum(e),e:null};x+=Number(a)/Number(b)*Math.sqrt(+n)*Math.PI**+p}
  return e.size>4?{x,e:null}:{x,e}}
function sum(e){let x=0;for(const[k,[a,b]]of e){const[p,n]=k.split(":");x+=Number(a)/Number(b)*Math.sqrt(+n)*Math.PI**+p}return x}
const Q=(a,b=1n)=>{const r=rat(B(a),B(b));return val(new Map(r[0]?[["0:1",r]]:[]))};
const F=x=>{if(!isFinite(x)||Math.abs(x)>=1e100)err(MATH);if(Math.abs(x)<1e-99)x=0;return Number.isInteger(x)&&Math.abs(x)<1e15?Q(x):{x,e:null}};
const isQ=v=>v.e&&(v.e.size===0||(v.e.size===1&&v.e.has("0:1"))),q=v=>v.e.get("0:1")||[0n,1n];
const isInt=v=>isQ(v)&&q(v)[1]===1n;
const chk=v=>{if(!isFinite(v.x)||Math.abs(v.x)>=1e100)err(MATH);return v};
function add(a,b,s=1n){
  if(a.e&&b.e){const m=new Map(a.e);for(const[k,[c,d]]of b.e){const[u,v]=m.get(k)||[0n,1n],r=rat(u*d+s*c*v,v*d);r[0]?m.set(k,r):m.delete(k)}return chk(val(m))}
  let x=a.x+Number(s)*b.x;if(Math.abs(x)<1e-14*Math.max(Math.abs(a.x),Math.abs(b.x)))x=0;return F(x)}
function sq(n){let o=1n;for(let i=2n;i*i<=n&&i<2000n;i++)while(n%(i*i)===0n){n/=i*i;o*=i}return[o,n]}
function mul(a,b){
  if(a.e&&b.e){let m=new Map;for(const[k,[c,d]]of a.e)for(const[l,[u,v]]of b.e){const[p,n]=k.split(":"),[r,s]=l.split(":"),[o,t]=sq(B(n)*B(s)),key=(+p+ +r)+":"+t,[y,z]=m.get(key)||[0n,1n],w=rat(y*d*v+c*u*o*z,z*d*v);w[0]?m.set(key,w):m.delete(key)}
    return chk(val(m))}
  return F(a.x*b.x)}
function inv(a){
  if(a.x===0)err(MATH);
  if(a.e&&a.e.size===1){const[[k,[c,d]]]=a.e,[p,n]=k.split(":");return val(new Map([[(-p)+":"+n,rat(d,c*B(n))]]))}
  if(a.e&&a.e.size===2&&[...a.e.keys()].every(k=>k.startsWith("0:"))){const[[k,u],[l,v]]=a.e,c=val(new Map([[k,u],[l,[-v[0],v[1]]]])),d=mul(a,c);if(isQ(d)&&d.x)return mul(c,inv(d))}
  return{x:1/a.x,e:null}}
const div=(a,b)=>{if(b.x===0)err(MATH);return a.e&&b.e?mul(a,inv(b)):F(a.x/b.x)};
const neg=a=>mul(a,Q(-1));
function sqrt(a){
  if(a.x<0)err(MATH);
  if(isQ(a)){const[n,d]=q(a),r=n*d;if(r<10n**14n){const[o,t]=sq(r);return r?val(new Map([["0:"+t,rat(o,d)]])):Q(0)}}
  return F(Math.sqrt(a.x))}
const iroot=(n,k)=>{const r=B(Math.round(Math.pow(Number(n),1/k)));return r**B(k)===n?r:null};
function root(k,a){ // k-th root
  if(k.x===0)err(MATH);if(k.x===2)return sqrt(a);
  const odd=isInt(k)&&q(k)[0]%2n!==0n;
  if(a.x<0&&!odd)err(MATH);
  if(isInt(k)&&k.x>0&&k.x<50&&isQ(a)){const[n,d]=q(a),r=iroot(ab(n),k.x),s=iroot(d,k.x);if(r!==null&&s!==null)return Q(n<0n?-r:r,s)}
  if(a.x===0&&k.x<0)err(MATH);
  return F(a.x<0?-Math.pow(-a.x,1/k.x):Math.pow(a.x,1/k.x))}
function pow(a,b){
  if(a.x===0){if(b.x<=0)err(MATH);return Q(0)}
  if(isInt(b)&&Math.abs(b.x)<=400){
    if(a.e&&Math.abs(b.x*Math.log10(Math.abs(a.x)||1))<26){let n=Math.abs(b.x),r=Q(1),s=a;while(n){if(n&1)r=mul(r,s);n>>=1;if(n)s=mul(s,s)}if(r.e)return b.x<0?inv(r):r}
    return F(Math.pow(a.x,b.x))}
  if(isInt(b))return F(Math.pow(a.x,b.x));
  if(isQ(b)){const[n,d]=q(b);if(d<1000n){if(a.x<0&&d%2n===0n)err(MATH);return pow(root(Q(d),a),Q(n))}}
  if(a.x<0)err(MATH);
  return F(Math.pow(a.x,b.x))}
const S=(...t)=>val(new Map(t.map(([n,a,b])=>["0:"+n,[B(a),B(b)]])));
const SIN={0:Q(0),15:S([6,1,4],[2,-1,4]),30:Q(1,2),45:S([2,1,2]),60:S([3,1,2]),75:S([6,1,4],[2,1,4]),90:Q(1)};
const PI=val(new Map([["1:1",[1n,1n]]]));
const PER={D:180,R:Math.PI,G:200};
function toDeg(a,u){ // exact degrees when possible
  if(u==="D")return a;
  if(u==="G")return mul(a,Q(9,10));
  if(a.x===0)return a;
  if(a.e&&a.e.size===1&&a.e.has("1:1"))return Q(...a.e.get("1:1").map((v,i)=>i?v:v*180n));
  return{x:a.x*180/Math.PI,e:null,rad:a.x}}
function fromDeg(a,u){return u==="D"?a:u==="G"?mul(a,Q(10,9)):a.e?mul(a,mul(PI,Q(1,180))):{x:a.x*Math.PI/180,e:null}}
function sinD(a){
  if(isQ(a)){const[n,d]=q(a),m=((n%(360n*d))+360n*d)%(360n*d);let t=Number(m)/Number(d),s=1;if(t>=180){t-=180;s=-1}if(t>90)t=180-t;
    if(SIN[t])return s<0?neg(SIN[t]):SIN[t];return F(s*(t<=45?Math.sin(t*Math.PI/180):Math.cos((90-t)*Math.PI/180)))}
  return F(Math.sin(a.rad!==undefined?a.rad:a.x*Math.PI/180))}
const cosD=a=>a.rad!==undefined?F(Math.cos(a.rad)):sinD(add(Q(90),a,-1n));
function tanD(a){const c=cosD(a);if(c.x===0)err(MATH);return div(sinD(a),c)}
function atrig(f,a){
  if(f!=="tan"&&Math.abs(a.x)>1)err(MATH);
  const d=(f==="sin"?Math.asin:f==="cos"?Math.acos:Math.atan)(a.x)*180/Math.PI,r=Math.round(d/15)*15;
  return Math.abs(d-r)<1e-11?Q(r):{x:d,e:null}}
const nat=(v,max=1e10)=>{if(!isInt(v)||v.x<0||v.x>=max)err(MATH);return q(v)[0]};
function perm(n,r,c){n=nat(n);r=nat(r);if(r>n)err(MATH);if(c&&r>n-r)r=n-r;if(r>1000n)err(MATH);let t=1n;for(let i=0n;i<r;i++){t*=n-i;if(c)t/=i+1n}return big(t)}
const big=t=>t>BIG?F(Number(t)):Q(t);
function fact(v){const n=nat(v,70);let t=1n;for(let i=2n;i<=n;i++)t*=i;return big(t)}

/* ---------- 2. Expressions. A row is an array of items: {v:"7"} or a template {t:"frac",a:[row,row]} ---------- */
const SLOTS={frac:2,mix:3,sqrt:1,root:2,pow:1,logb:2,abs:1,rec:1,e10:1};
const FN=["sin","cos","tan","asin","acos","atan","sinh","cosh","tanh","asinh","acosh","atanh","log","ln","Rnd","GCD","LCM","RanInt","Pol","Rec","f","g"];
const SHOW={asin:"sin⁻¹",acos:"cos⁻¹",atan:"tan⁻¹",asinh:"sinh⁻¹",acosh:"cosh⁻¹",atanh:"tanh⁻¹",RanInt:"RanInt#"};
const VARS=["A","B","C","D","E","F","x","y","z"];
const isFn=v=>v.endsWith("(")&&v!=="(";
const load=()=>{try{return JSON.parse(localStorage.getItem("yerra-calc"))||{}}catch(e){return{}}};
const pack=v=>({x:v.x,e:v.e?[...v.e].map(([k,[a,b]])=>[k,""+a,""+b]):0}),unpack=o=>({x:o.x,e:o.e?new Map(o.e.map(([k,a,b])=>[k,[B(a),B(b)]])):null});
const saved=load();
const set=Object.assign({io:"MathO",ang:"D",num:"Norm2",mixed:false},saved.set);
const mem={};VARS.concat("Ans").forEach(k=>{try{mem[k]=unpack(saved.mem[k])}catch(e){mem[k]=Q(0)}});
const fns={f:saved.f||[],g:saved.g||[]};
const save=()=>{try{localStorage.setItem("yerra-calc",JSON.stringify({set,f:fns.f,g:fns.g,pos,mem:Object.fromEntries(Object.entries(mem).map(([k,v])=>[k,pack(v)]))}))}catch(e){}};
let pos=saved.pos||null;

function evalRow(row,env,depth=0){
  if(depth>8)err("Circular ERROR");
  let i=0;const sub=r=>evalRow(r,env,depth),pk=()=>row[i],is=(...v)=>i<row.length&&v.includes(row[i].v);
  const starts=()=>{const t=pk();return t&&(t.t?t.t!=="pow"&&t.t!=="e10":/^[\d.]$/.test(t.v)||t.v==="("||isFn(t.v)||t.v==="π"||t.v==="e"||t.v==="Ans"||t.v==="Ran#"||VARS.includes(t.v))};
  function expr(){let a=term();while(is("+","−")){const s=row[i++].v==="+"?1n:-1n,b=term(),sx=a.s||b.s;a=add(a,b,s);if(sx)a={...a,s:1}}return a}
  function term(){let a=comb();while(is("×","÷")){const m=row[i++].v==="×",b=comb(),sx=(a.s||b.s)&&!(a.s&&b.s);a=m?mul(a,b):div(a,b);if(sx)a={...a,s:1}}return a}
  function comb(){let a=imp();while(is("nPr","nCr")){const c=row[i++].v==="nCr";a=perm(a,imp(),c)}return a}
  function imp(){let a=un();while(starts())a=mul(a,un());return a}
  function un(){if(is("−")){i++;const a=un(),r=neg(a);return a.s?{...r,s:1}:r}return post()}
  function post(){let a=prim();for(;;){const t=pk();if(!t)return a;
    if(t.t==="pow"){i++;a=pow(a,sub(t.a[0]))}
    else if(t.t==="e10"){i++;const k=sub(t.a[0]);if(!isInt(k))err(SYN);a=mul(a,pow(Q(10),k))}
    else if(t.v==="!"){i++;a=fact(a)}
    else if(t.v==="%"){i++;a=div(a,Q(100))}
    else if(t.v==="deg"||t.v==="rad"||t.v==="gra"){i++;a=fromDeg(toDeg(a,{deg:"D",rad:"R",gra:"G"}[t.v]),set.ang)}
    else return a}}
  function num(){let s="";while(i<row.length&&/^[\d.]$/.test(row[i].v||""))s+=row[i++].v;if(!/\d/.test(s)||s.split(".").length>2)err(SYN);
    const[a,b=""]=s.split(".");
    if(pk()&&pk().t==="rec"){const r=pk().a[0].map(t=>t.v||"?").join("");i++;if(!/^\d+$/.test(r)||!s.includes("."))err(SYN);const n=10n**B(b.length);return add(Q(B((a||"0")+b),n),Q(B(r),n*(10n**B(r.length)-1n)))}
    const v=Q(B((a||"0")+b),10n**B(b.length));return v}
  function args(n){const r=[expr()];while(is(",")){i++;r.push(expr())}if(r.length<n[0]||r.length>n[1])err(SYN);close();return r}
  function close(){if(is(")"))i++;else if(i<row.length)err(SYN)}
  function prim(){
    const t=pk();if(!t)err(SYN);
    if(t.t){i++;const s=t.a.map(r=>()=>sub(r));
      switch(t.t){
        case"frac":return div(s[0](),s[1]());
        case"mix":{const w=s[0](),n=s[1](),d=s[2]();if(![w,n,d].every(isInt))err(SYN);const f=div(n,d);return w.x<0?add(w,f,-1n):add(w,f)}
        case"sqrt":return sqrt(s[0]());
        case"root":return root(s[0](),s[1]());
        case"logb":return lg(s[1](),s[0]());
        case"abs":{const a=s[0]();return a.x<0?neg(a):a}
      }err(SYN)}
    if(/^[\d.]$/.test(t.v)){let a=num();
      if(is("°")){i++;a={...a,s:1};let k=60n;while(k<=3600n&&i<row.length&&/^[\d.]$/.test(row[i].v||"")){const b=num();if(!is("°"))err(SYN);i++;a={...add(a,div(b,Q(k))),s:1};k*=60n}}
      return a}
    i++;
    if(t.v==="("){const a=expr();close();return a}
    if(t.v==="π")return PI;if(t.v==="e")return{x:Math.E,e:null};
    if(t.v==="Ran#")return Q(Math.floor(Math.random()*1000),1000);
    if(env&&t.v in env)return env[t.v];
    if(t.v==="Ans"||VARS.includes(t.v))return mem[t.v];
    if(isFn(t.v)){const f=t.v.slice(0,-1),u=set.ang;
      if(f==="GCD"||f==="LCM"){const[a,b]=args([2,2]);if(!isInt(a)||!isInt(b))err(MATH);const m=q(a)[0],n=q(b)[0],g=gcd(m,n);return f==="GCD"?big(g):g?big(ab(m*n)/g):Q(0)}
      if(f==="RanInt"){const[a,b]=args([2,2]);if(!isInt(a)||!isInt(b)||a.x>=b.x)err(MATH);return Q(a.x+Math.floor(Math.random()*(b.x-a.x+1)))}
      if(f==="Pol"||f==="Rec"){const[a,b]=args([2,2]);if(i<row.length||depth)err(SYN);
        const r=f==="Pol"?[sqrt(add(mul(a,a),mul(b,b))),fromDeg(a.x===0&&b.x===0?Q(0):polar(a,b),u)]:[mul(a,cosD(toDeg(b,u))),mul(a,sinD(toDeg(b,u)))];
        mem.x=r[0];mem.y=r[1];return{...r[0],pair:[f==="Pol"?["r","θ"]:["x","y"],r]}}
      if(f==="log"){const a=args([1,2]);return a.length===2?lg(a[1],a[0]):lg(a[0],Q(10))}
      const[a]=args([1,1]);
      if(f==="f"||f==="g"){if(!fns[f].length)err("Not Defined");return evalRow(fns[f],{x:a},depth+1)}
      if(f==="ln"){if(a.x<=0)err(MATH);return F(Math.log(a.x))}
      if(f==="Rnd")return rnd(a);
      if(f==="sin")return sinD(toDeg(a,u));if(f==="cos")return cosD(toDeg(a,u));if(f==="tan")return tanD(toDeg(a,u));
      if(/^a(sin|cos|tan)$/.test(f))return fromDeg(atrig(f.slice(1),a),u);
      if(Math[f]){if(Math.abs(a.x)>230&&!f.startsWith("a"))err(MATH);return F(Math[f](a.x))}}
    err(SYN)}
  const v=expr();if(i<row.length)err(SYN);return v}
function polar(a,b){const d=Math.atan2(b.x,a.x)*180/Math.PI,r=Math.round(d/15)*15;return Math.abs(d-r)<1e-11?Q(r):{x:d,e:null}}
function lg(a,b){if(a.x<=0||b.x<=0||b.x===1)err(MATH);const v=b.x===10?Math.log10(a.x):b.x===2?Math.log2(a.x):Math.log(a.x)/Math.log(b.x);
  // exact when both are whole powers, e.g. log 8 to base 4
  for(let d=1;d<=6;d++){const n=Math.round(v*d);if(Math.abs(v*d-n)<1e-11&&isQ(a)&&isQ(b)&&Math.abs(n)<60){const l=pow(a,Q(d)),r=pow(b,Q(n));if(l.e&&r.e&&add(l,r,-1n).x===0)return Q(n,d)}}
  return F(v)}

/* ---------- 3. Showing results ---------- */
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const grp=s=>s.replace(/^(-?)(\d+)/,(m,a,b)=>a+b.replace(/\B(?=(\d{3})+$)/g,"\u2009")).replace(/-/g,"−");
function parts(x){ // [mantissa, power of ten or null]
  const m=/^(Fix|Sci)(\d+)$/.exec(set.num),sci=d=>{const[a,b]=x.toExponential(d).split("e");return[a,+b]},trim=a=>a.includes(".")?a.replace(/\.?0+$/,""):a;
  const a=Math.abs(x);
  if(m&&m[1]==="Sci")return sci((+m[2]||10)-1);
  if(m&&a<1e10){const s=dec(x,+m[2]);return[s,null]}
  if(x===0)return["0",null];
  const t=+x.toPrecision(10),lo=set.num==="Norm1"?.01:1e-9;
  if(Math.abs(t)<1e10&&Math.abs(t)>=lo){const w=Math.max(0,Math.floor(Math.log10(Math.abs(t)))+1);const s=trim(dec(t,Math.min(10,10-w)));return[s==="-0"?"0":s,null]}
  const s=sci(9);return[trim(s[0]),s[1]]}
function dec(x,n){ // toFixed that rounds halves up as shown in decimal
  const s=(+x.toPrecision(14)),k=Math.sign(s)*Number(Math.round(Number(Math.abs(s).toExponential().replace(/e(.*)$/,(m,e)=>"e"+(+e+n))))+"e-"+n);
  return isFinite(k)&&Math.abs(s)<1e10?k.toFixed(n):s.toFixed(n)}
function rnd(a){const[m,p]=parts(a.x);let[i,d=""]=m.split(".");const s=i.startsWith("-");const v=Q(B(i.replace("-","")+d),10n**B(d.length));const w=mul(v,pow(Q(10),Q(p||0)));return s?neg(w):w}
const H={ // html pieces, each with plain text for screen readers
  frac:(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`,
  sqrt:a=>`<span class="rt"><i>√</i><span>${a}</span></span>`,
  pow:a=>`<sup>${a}</sup>`};
const R=(h,p)=>({h,p});
function decimal(v){const[m,p]=parts(v.x);return p===null?R(grp(m),m):R(grp(m)+`<small>×10</small>`+H.pow(grp(""+p)),m+" times 10 to the power of "+p)}
const digits=(...n)=>n.reduce((s,a)=>s+String(ab(a)).length,0);
function fraction(v,mixed){if(!isQ(v))return null;const[n,d]=q(v);if(d===1n||digits(n,d)>9)return null;
  const s=n<0n,a=ab(n),w=a/d;
  if(mixed&&w){if(digits(w,a%d,d)>8)return null;return R((s?"−":"")+w+H.frac(a%d,d),`${s?"minus ":""}${w} and ${a%d} over ${d}`)}
  return R((s?"−":"")+H.frac(a,d),`${s?"minus ":""}${a} over ${d}`)}
function surd(v){
  const t=[...v.e].map(([k,[a,b]])=>{const[p,n]=k.split(":").map(Number);return{p,n,a,b}});
  if(t.length>2||t.some(u=>u.p&&(u.p!==1||u.n!==1||t.length>1)))return null;
  if(t[0].p){const{a,b}=t[0];if(digits(a,b)>8)return null;const s=a<0n?"−":"",c=ab(a),top=(c===1n?"":c)+"π";return R(b===1n?s+top:s+H.frac(top,b),`${s?"minus ":""}${c===1n?"":c+" "}pi${b===1n?"":" over "+b}`)}
  t.sort((a,b)=>(b.a>0n)-(a.a>0n)||a.n-b.n);
  const d=t.reduce((l,u)=>l*u.b/gcd(l,u.b),1n),c=t.map(u=>u.a*(d/u.b));
  if(d>=100n||c.some(a=>ab(a)>=(t.length>1?100n:1000n))||t.some(u=>u.n>=1000))return null;
  const one=(a,n,i)=>[(a<0n?"−":i?"+":"")+(n===1?ab(a):(ab(a)===1n?"":ab(a))+H.sqrt(n)),(a<0n?"minus ":i?"plus ":"")+(n===1?ab(a):(ab(a)===1n?"":ab(a)+" ")+"root "+n)];
  const o=t.map((u,i)=>one(c[i],u.n,i));
  if(t.length===1&&d!==1n&&c[0]<0n){const p=one(-c[0],t[0].n,0);return R("−"+H.frac(p[0],d),`minus ${p[1]} over ${d}`)}
  const h=o.map(a=>a[0]).join(""),p=o.map(a=>a[1]).join(" ");return d===1n?R(h,p):R(H.frac(h,d),`${p}, all over ${d}`)}
function standard(v,mixed=set.mixed){
  if(v.e&&v.e.size&&Math.abs(v.x)<1e10){const r=isQ(v)?fraction(v,mixed):surd(v);if(r)return r}
  return decimal(v)}
function sexa(v){if(Math.abs(v.x)>=1e7)return null;let t=Math.round(Math.abs(v.x)*360000);const s=(t%6000)/100,m=Math.floor(t/6000)%60,d=Math.floor(t/360000),n=v.x<0&&t?"−":"";return R(`${n}${d}°${m}′${s}″`,`${n?"minus ":""}${d} degrees ${m} minutes ${s} seconds`)}
function primes(v){if(!isInt(v)||v.x<2||v.x>=1e10)return null;let n=v.x;const f=[];for(let i=2;i*i<=n;i++){let c=0;while(n%i===0){n/=i;c++}if(c)f.push([i,c])}if(n>1)f.push([n,1]);
  return R(f.map(([p,c])=>p+(c>1?H.pow(c):"")).join("×"),f.map(([p,c])=>p+(c>1?" to the power of "+c:"")).join(" times "))}
function recur(v){if(!isQ(v))return null;let[n,d]=q(v);const s=n<0n;n=ab(n);const w=n/d;let r=n%d,o="";const seen=new Map;while(r&&!seen.has(r)&&o.length<60){seen.set(r,o.length);r*=10n;o+=r/d;r%=d}
  if(!r||!seen.has(r))return null;const k=seen.get(r),a=o.slice(0,k),b=o.slice(k);if(b.length>16)return null;
  return R(`${s?"−":""}${w}.${a}<u>${b}</u>`,`${s?"minus ":""}${w}.${a}, ${b} recurring`)}
function sciForm(v){if(!v.x)return null;const[a,b]=v.x.toExponential(9).split("e");const m=a.replace(/\.?0+$/,"");return R(grp(m)+"<small>×10</small>"+H.pow(grp(""+ +b)),`${m} times 10 to the power of ${+b}`)}
const answer=v=>v.s?sexa(v)||decimal(v):set.io==="MathO"?standard(v):decimal(v);

function rowHTML(row,cur){ // cur = {row,i} draws the cursor
  let h="";const c=`<b class="cur"></b>`;
  row.forEach((t,i)=>{if(cur&&cur.row===row&&cur.i===i)h+=c;h+=itemHTML(t,cur,row,i)});
  if(cur&&cur.row===row&&cur.i===row.length)h+=c;
  return h}
function itemHTML(t,cur){
  if(!t.t){const v=t.v;
    if(v==="nPr"||v==="nCr")return`<strong>${v[1]}</strong>`;
    if(isFn(v)){const f=v.slice(0,-1);return(SHOW[f]||f)+"("}
    if(VARS.includes(v))return`<em>${v}</em>`;
    if(v==="deg")return"°";if(v==="rad")return"<sup>r</sup>";if(v==="gra")return"<sup>g</sup>";
    return"+−×÷".includes(v)?`<span class="op">${v}</span>`:esc(v)}
  const s=t.a.map(r=>r.length||(cur&&cur.row===r)?rowHTML(r,cur):`<span class="box"></span>`);
  switch(t.t){
    case"frac":return H.frac(s[0],s[1]);case"mix":return s[0]+H.frac(s[1],s[2]);
    case"sqrt":return H.sqrt(s[0]);case"root":return`<sup class="ix">${s[0]}</sup>`+H.sqrt(s[1]);
    case"pow":return H.pow(s[0]);case"e10":return`<small>×10</small>`+H.pow(s[0]);
    case"logb":return`log<sub>${s[0]}</sub>(${s[1]})`;case"abs":return`<span class="abs">${s[0]}</span>`;case"rec":return`<u>${s[0]}</u>`}}
const clone=r=>JSON.parse(JSON.stringify(r));

/* An editor for one expression */
class Ed{
  constructor(row=[]){this.set(row)}
  set(row){this.root=row;this.row=row;this.i=row.length}
  clear(){this.set([])}
  find(row,from=this.root){for(const t of from)if(t.t)for(let s=0;s<t.a.length;s++){if(t.a[s]===row)return{p:from,t,s};const r=this.find(row,t.a[s]);if(r)return r}return null}
  left(){if(this.i>0){const t=this.row[this.i-1];if(t.t){this.row=t.a[t.a.length-1];this.i=this.row.length}else this.i--;return true}
    const u=this.find(this.row);if(!u)return false;if(u.s>0){this.row=u.t.a[u.s-1];this.i=this.row.length}else{this.row=u.p;this.i=u.p.indexOf(u.t)}return true}
  right(){if(this.i<this.row.length){const t=this.row[this.i];if(t.t){this.row=t.a[0];this.i=0}else this.i++;return true}
    const u=this.find(this.row);if(!u)return false;if(u.s<u.t.a.length-1){this.row=u.t.a[u.s+1];this.i=0}else{this.row=u.p;this.i=u.p.indexOf(u.t)+1}return true}
  vert(d){let u=this.find(this.row);while(u){const k=u.t.t==="frac"?u.s+d:u.t.t==="mix"&&u.s?u.s+d:-1;if(k>=(u.t.t==="mix"?1:0)&&k<u.t.a.length){this.row=u.t.a[k];this.i=this.row.length;return true}u=this.find(u.p)}return false}
  token(v){this.row.splice(this.i++,0,{v})}
  back(){ // where the operand before the cursor starts
    let k=this.i;const r=this.row;
    while(k>0){const t=r[k-1];
      if(t.v===")"){let d=1,j=k-1;while(j>0&&d){j--;const w=r[j].v||"";if(w===")")d++;else if(w.endsWith("("))d--}if(d)break;k=j;continue}
      if(!t.t&&("+−×÷,".includes(t.v)||t.v.endsWith("(")||t.v==="nCr"||t.v==="nPr"))break;k--}
    return k}
  tpl(t,fill,wrap){
    const it={t,a:Array.from({length:SLOTS[t]},()=>[])};let to=0;
    if(wrap){let k=this.i;const r=this.row;if(r[k]&&/^[\d.]$/.test(r[k].v||""))while(r[k]&&/^[\d.]$/.test(r[k].v||""))k++;else if(r[k]&&(r[k].v||"").endsWith("(")){let d=0;do{const w=r[k].v||"";if(w.endsWith("("))d++;else if(w===")")d--;k++}while(k<r.length&&d)}else if(r[k])k++;
      it.a[t==="root"||t==="logb"?1:0]=r.splice(this.i,k-this.i)}
    else if(t==="frac"){const k=this.back();if(k<this.i){it.a[0]=this.row.splice(k,this.i-k);this.i=k;to=1}}
    if(fill){it.a[0]=fill.split("").map(v=>({v}));this.row.splice(this.i++,0,it);return}
    this.row.splice(this.i,0,it);this.row=it.a[to];this.i=wrap?this.row.length:0}
  del(){
    if(this.i>0){const t=this.row[this.i-1];if(t.t&&t.a.some(a=>a.length)){this.row=t.a[t.a.length-1];this.i=this.row.length;if(!this.i||t.t==="pow"&&t.a[0].length===1){if(t.t==="pow"){const u=this.find(t.a[0]);this.row=u.p;this.i=u.p.indexOf(t);u.p.splice(this.i,1)}}}else this.row.splice(--this.i,1);return}
    const u=this.find(this.row);if(u){const k=u.p.indexOf(u.t),all=u.t.a.flat();const off=u.t.a.slice(0,u.s).flat().length;u.p.splice(k,1,...all);this.row=u.p;this.i=k+off}
    else if(this.row.length)this.row.splice(0,1)}
}

/* ---------- 4. Screens. Each has draw() and key(k); a stack holds menus over the app ---------- */
let stack=[],shift=false,ins=false,app;
const top=()=>stack[stack.length-1],push=s=>stack.push(s),popTo=()=>{stack=stack.slice(0,1)};
const INPUT={frac:["frac"],mix:["mix"],sqrt:["sqrt"],root:["root"],pow:["pow"],inv:["pow","−1"],sqr:["pow","2"],logb:["logb"],abs:["abs"],rec:["rec"],e10:["e10"]};
const isTok=k=>/^[\d.+−×÷(),!%°πe]$/.test(k)||VARS.includes(k)||["Ans","Ran#","nPr","nCr","deg","rad","gra"].includes(k)||(isFn(k)&&FN.includes(k.slice(0,-1)));
function typeInto(ed,k){
  if(INPUT[k]){ed.tpl(...INPUT[k].concat(INPUT[k][1]?[]:[undefined]).slice(0,2),ins&&!INPUT[k][1]);ins=false;return true}
  if(isTok(k)){ed.token(k);ins=false;return true}
  if(k==="DEL"){ed.del();return true}if(k==="INS"){ins=true;return true}
  if(k==="LEFT")return ed.left();if(k==="RIGHT")return ed.right();if(k==="UP")return ed.vert(-1);if(k==="DOWN")return ed.vert(1);
  if(k==="AC"){ed.clear();return true}
  return false}

function menu(title,items,opt={}){
  let sel=Math.max(0,items.findIndex(i=>i.on));
  const go=()=>{const it=items[sel];if(!it)return;if(it.sub){push(menu(it.l,typeof it.sub==="function"?it.sub():it.sub));return}
    if(!it.keep)popTo();it.run()};
  return{menu:1,
    draw(){return`<div class="mt">${esc(title)}</div><div class="ml">${items.map((it,i)=>`<div class="mi${i===sel?" sel":""}" data-i="${i}">${it.on!==undefined?`<span class="ra${it.on?" on":""}"></span>`:""}<span>${it.h||esc(it.l)}</span>${it.v?`<span class="mv">${it.v}</span>`:it.sub?`<span class="mv">›</span>`:""}</div>`).join("")}</div>`},
    say:()=>items[sel]?`${title}: ${items[sel].l}${items[sel].say?" "+items[sel].say():""}`:title,
    pick(i){sel=i;go()},
    key(k){
      if(k==="UP")sel=(sel+items.length-1)%items.length;else if(k==="DOWN")sel=(sel+1)%items.length;
      else if(k==="PGUP")sel=Math.max(0,sel-5);else if(k==="PGDN")sel=Math.min(items.length-1,sel+5);
      else if(k==="OK"||k==="EXE"||(k==="RIGHT"&&items[sel].sub))go();
      else if(k==="BACK"||k==="LEFT")stack.length>1?stack.pop():0;
      else if(k==="AC"&&stack.length>1)popTo();
      else if(/^[1-9]$/.test(k)&&items[k-1])this.pick(k-1)}}}
const ins1=(l,k)=>({l,run:()=>app.key(k)});

/* Calculate */
const hist=[];
function calcApp(){
  const ed=new Ed();let res=null,view=null,bad=null,at=-1,undo=null,last=null;
  const snap=()=>{undo=clone(ed.root)};
  return{name:"Calculate",ed,
    draw(){
      if(bad)return`<div class="ex">${rowHTML(ed.root)}</div><div class="er">${bad}</div><div class="hint">Press ◀ or ▶ to fix it</div>`;
      return`<div class="ex">${rowHTML(ed.root,res?null:ed)||""}</div><div class="rs">${res?view?view.h:pairHTML(res)||answer(res).h:""}</div>`},
    say(){return bad||(res?view?view.p:res.pair?res.pair[0].map((n,i)=>n+" equals "+standard(res.pair[1][i]).p).join(", "):answer(res).p:"")},
    result:()=>res,show(r){view=r},
    tools:()=>[{l:"Undo",run(){if(undo){const u=clone(ed.root);ed.set(undo);undo=u;res=bad=view=null}}},{l:"Clear History",run(){hist.length=0;at=-1}}],
    key(k){
      if(bad){if(k==="AC"){ed.clear();bad=null}else if(["LEFT","RIGHT","BACK","DEL","OK"].includes(k)){bad=null;ed.set(ed.root)}else if(isTok(k)||INPUT[k]){bad=null;ed.clear();typeInto(ed,k)}return}
      if(k==="EXE"||k==="APPROX"){
        if(res&&view){if(k==="EXE"){view=null;return}}
        if(!ed.root.length)return;
        try{const r=evalRow(ed.root);res=r;view=k==="APPROX"?decimal(r):null;mem.Ans={x:r.x,e:r.e};hist.unshift({row:clone(ed.root),res:r});hist.splice(30);at=0;save()}
        catch(e){bad=/ERROR|Defined/.test(e.message)?e.message:MATH;res=null}
        return}
      if((k==="UP"||k==="DOWN")&&(res||!typeInto(ed,k))){const n=res?at+(k==="UP"?1:-1):(k==="UP"&&hist.length?0:-1);if(n>=0&&n<hist.length){at=n;ed.set(clone(hist[n].row));res=hist[n].res;view=null}return}
      if(k==="UP"||k==="DOWN")return;
      if(k==="FORMAT"){if(res&&!res.pair)push(formatMenu(res,r=>{view=r}));return}
      if(k==="OK"||k==="BACK")return;
      if(k==="PGUP"||k==="PGDN"){res=view=null;ed.row=ed.root;ed.i=k==="PGUP"?0:ed.root.length;return}
      if(res){
        if(k==="AC"){ed.clear();res=view=null;return}
        if(k==="LEFT"){res=view=null;return}if(k==="RIGHT"){res=view=null;ed.row=ed.root;ed.i=0;return}
        if(k==="DEL"||k==="INS"){res=view=null;ed.set(ed.root);return typeInto(ed,k)}
        snap();ed.clear();res=view=null;
        if(["+","−","×","÷","!","%","nPr","nCr","pow","sqr","inv","frac","e10","deg","rad","gra"].includes(k))ed.token("Ans");
        return typeInto(ed,k)}
      if(k==="AC"||k==="DEL")snap();
      if(k==="LEFT"&&ed.row===ed.root&&ed.i===0){ed.i=ed.root.length;return}
      if(k==="RIGHT"&&ed.row===ed.root&&ed.i===ed.root.length){ed.i=0;return}
      typeInto(ed,k)}}}
const pairHTML=r=>r.pair&&r.pair[0].map((n,i)=>`<div><em>${n}</em>=${(set.io==="MathO"?standard:decimal)(r.pair[1][i]).h}</div>`).join("");
function formatMenu(v,cb){
  const o=[["Standard",()=>standard(v)],["Decimal",()=>decimal(v)],["Prime Factor",()=>primes(v)],["Recurring Decimal",()=>recur(v)],["Improper Fraction",()=>fraction(v,false)],["Mixed Number",()=>Math.abs(v.x)>1?fraction(v,true):null],["Standard Form",()=>sciForm(v)],["Sexagesimal",()=>sexa(v)]];
  return menu("Format",o.map(([l,f])=>({l,r:f()})).filter(i=>i.r).map(i=>({l:i.l,run:()=>cb(i.r)})))}

/* A list of labelled boxes filled in one at a time */
function form(title,fields,done){
  let at=0,bad="";const eds=fields.map(f=>new Ed(clone(f.row||[])));
  return{ed:()=>eds[at],
    draw(){return`<div class="mt">${esc(title)}</div>${bad?`<div class="er">${bad}</div>`:`<div class="ml">${fields.map((f,i)=>`<div class="mi fi${i===at?" sel":""}" data-i="${i}"><span>${f.h||esc(f.l)}</span><span class="mv">${rowHTML(eds[i].root,i===at?eds[i]:null)||"&nbsp;"}</span></div>`).join("")}</div>`}`},
    say:()=>bad||`${title}: ${fields[at].l}`,pick(i){at=i},
    key(k){
      if(bad){bad="";return}
      if(k==="BACK"){if(stack.length>1)stack.pop();return}
      if(k==="EXE"||k==="OK"){
        try{if(!fields[at].free)evalRow(eds[at].root);else if(eds[at].root.length)evalRow(eds[at].root,{x:Q(1)})}catch(e){if(!fields[at].free||e.message===SYN){bad=e.message;return}}
        if(at<fields.length-1){at++;return}
        try{done(eds.map((e,i)=>fields[i].free?e.root:evalRow(e.root)),eds)}catch(e){bad=e.message}
        return}
      if((k==="UP"||k==="DOWN")&&!typeInto(eds[at],k)){at=Math.min(fields.length-1,Math.max(0,at+(k==="UP"?-1:1)));return}
      if(k!=="UP"&&k!=="DOWN")typeInto(eds[at],k)}}}
const NUMROW=v=>{const n=v.x<0;const s=String(Math.abs(+v.x.toPrecision(12)));return/e/.test(s)?[]:(n?["−"]:[]).concat(s.split("")).map(v=>({v}))};
const defineFn=f=>push(form(`Define ${f}(x)`,[{l:f+"(x)=",h:`${f}(<em>x</em>)=`,row:fns[f],free:1}],([r])=>{fns[f]=clone(r);save();stack.length>1?stack.pop():0}));

/* Table */
function tableApp(){
  let type="fg",range=[Q(1),Q(5),Q(1)],rows=null,sel=0;
  const cols=()=>[["f",fns.f],["g",fns.g]].filter(([n,r])=>r.length&&type.includes(n)).map(c=>c[0]);
  const make=()=>{const[s,e,d]=range,max=cols().length>1?30:45,n=Math.floor((e.x-s.x)/d.x+1e-9)+1;
    if(d.x===0||!(n>=1)||n>max)err("Range ERROR");
    if(!cols().length)err("Not Defined");
    rows=[];for(let i=0;i<n;i++){const x=add(s,mul(d,Q(i)));rows.push([x,...cols().map(f=>{try{return evalRow(fns[f],{x},1)}catch(e){return null}})])}sel=0};
  const askRange=()=>push(form("Table Range",["Start","End","Step"].map((l,i)=>({l:l+":",row:NUMROW(range[i])})),v=>{range=v;make();popTo()}));
  const define=f=>push(form(`Define ${f}(x)`,[{l:f+"(x)=",h:`${f}(<em>x</em>)=`,row:fns[f],free:1}],([r])=>{fns[f]=clone(r);save();popTo();rows=null;if(cols().length)try{make()}catch(e){}}));
  const tools=()=>[{l:"Table Range",keep:1,run(){popTo();askRange()}},{l:"Define f(x)",keep:1,run(){popTo();define("f")}},{l:"Define g(x)",keep:1,run(){popTo();define("g")}},
    {l:"Table Type",sub:[["f(x)/g(x)","fg"],["f(x)","f"],["g(x)","g"]].map(([l,t])=>({l,on:type===t,run(){type=t;rows=null;try{make()}catch(e){}}}))}];
  try{make()}catch(e){}
  return{name:"Table",tools,start(){if(!fns.f.length&&!fns.g.length)define("f")},
    draw(){if(!rows)return`<div class="mt">Table</div><div class="hint">Press OK to choose f(x) and the range</div>`;
      return grid(["<em>x</em>",...cols().map(f=>f+"(<em>x</em>)")],rows.map(r=>r.map(v=>v?decimal(v).h:"ERROR")),sel,-1)},
    say:()=>rows?`x ${decimal(rows[sel][0]).p}, `+cols().map((f,i)=>`${f} of x ${rows[sel][i+1]?decimal(rows[sel][i+1]).p:"error"}`).join(", "):"Table",
    pick(i){sel=i},
    key(k){if(!rows){if(k==="OK"||k==="EXE")push(menu("Table",tools()));return}
      const n=rows.length;if(k==="UP")sel=Math.max(0,sel-1);if(k==="DOWN")sel=Math.min(n-1,sel+1);if(k==="PGUP")sel=Math.max(0,sel-4);if(k==="PGDN")sel=Math.min(n-1,sel+4);
      if(k==="OK"||k==="EXE")askRange()}}}
const grid=(head,rows,sel,col)=>`<table><tr><th></th>${head.map(h=>`<th>${h}</th>`).join("")}</tr>${rows.map((r,i)=>`<tr class="${i===sel?"sel":""}" data-i="${i}"><td>${i+1}</td>${r.map((c,j)=>`<td class="${i===sel&&j===col?"cell":""}">${c}</td>`).join("")}</tr>`).join("")}</table>`;

/* Statistics */
const REG=[["y=a+bx",{}],["y=a+b·ln(x)",{lx:1}],["y=a·e^(bx)",{ly:1,ea:1}],["y=a·b^x",{ly:1,ea:1,eb:1}],["y=a·x^b",{lx:1,ly:1,ea:1}],["y=a+b/x",{ix:1}]];
function statApp(){
  let two=false,freq=false,data=[],r=0,c=0,out=null,off=0;const ed=new Ed();let bad="";
  const W=()=>(two?2:1)+(freq?1:0),full=()=>data.filter(d=>d.some(v=>v)).map(d=>Array.from({length:W()},(_,j)=>d[j]||Q(freq&&j===W()-1?1:0)));
  const reset=()=>{data=[];r=c=0;out=null;ed.clear()};
  const type=()=>menu("Statistics",[["1-Variable",false],["2-Variable",true]].map(([l,t])=>({l,run(){two=t;reset()}})));
  const list=(title,rows)=>{out={title,rows};off=0};
  function stats(j){const D=full().map(d=>[d[j].x,freq?d[W()-1].x:1]);const n=D.reduce((s,d)=>s+d[1],0);if(!(n>0)||D.some(d=>d[1]<0))err(MATH);
    const s=D.reduce((t,d)=>t+d[0]*d[1],0),s2=D.reduce((t,d)=>t+d[0]**2*d[1],0),m=s/n,v=D.reduce((t,d)=>t+(d[0]-m)**2*d[1],0);return{D,n,s,s2,m,v}}
  function one(){const{D,n,s,s2,m,v}=stats(0);const o=[["x̄",m],["Σx",s],["Σx²",s2],["σ²x",v/n],["σx",Math.sqrt(v/n)],["s²x",n>1?v/(n-1):null],["sx",n>1?Math.sqrt(v/(n-1)):null],["n",n]];
    const S=D.filter(d=>d[1]>0).sort((a,b)=>a[0]-b[0]);
    if(S.every(d=>Number.isInteger(d[1]))){const at=k=>{for(const d of S){if(k<d[1])return d[0];k-=d[1]}return S[S.length-1][0]},med=(a,k)=>k%2?at(a+(k-1)/2):(at(a+k/2-1)+at(a+k/2))/2,h=Math.floor(n/2);
      o.push(["min(x)",S[0][0]],["Q₁",n>1?med(0,h):S[0][0]],["Med",med(0,n)],["Q₃",n>1?med(n-h,h):S[0][0]],["max(x)",S[S.length-1][0]])}
    list("1-Var Results",o)}
  function pair(){const X=stats(0),Y=stats(1),D=full(),w=d=>freq?d[2].x:1,t=(a,b)=>D.reduce((s,d)=>s+d[0].x**a*d[1].x**b*w(d),0),sd=(S,k)=>S.n>k?Math.sqrt(S.v/(S.n-k)):null;
    list("2-Var Results",[["x̄",X.m],["Σx",X.s],["Σx²",X.s2],["σx",sd(X,0)],["sx",sd(X,1)],["n",X.n],["ȳ",Y.m],["Σy",Y.s],["Σy²",Y.s2],["σy",sd(Y,0)],["sy",sd(Y,1)],["Σxy",t(1,1)]])}
  function reg([l,o]){const D=full().map(d=>[o.lx?Math.log(d[0].x):o.ix?1/d[0].x:d[0].x,o.ly?Math.log(d[1].x):d[1].x,freq?d[2].x:1]);if(D.some(d=>!isFinite(d[0])||!isFinite(d[1])))err(MATH);
    const n=D.reduce((s,d)=>s+d[2],0),mx=D.reduce((s,d)=>s+d[0]*d[2],0)/n,my=D.reduce((s,d)=>s+d[1]*d[2],0)/n,z=f=>D.reduce((s,d)=>s+f(d[0]-mx,d[1]-my)*d[2],0),xx=z(a=>a*a),yy=z((a,b)=>b*b),xy=z((a,b)=>a*b);
    if(!(n>1)||!(xx>0))err(MATH);const b=xy/xx,a=my-b*mx;
    list(l,[["a",o.ea?Math.exp(a):a],["b",o.eb?Math.exp(b):b],["r",yy>0?xy/Math.sqrt(xx*yy):null]])}
  const safe=f=>()=>{try{f()}catch(e){bad=e.message}};
  const results=()=>two?[{l:"2-Var Results",run:safe(pair)},{l:"Reg Results",sub:REG.map(g=>({l:g[0],run:safe(()=>reg(g))}))}]:[{l:"1-Var Results",run:safe(one)}];
  const commit=()=>{if(!ed.root.length)return true;try{const v=evalRow(ed.root);(data[r]=data[r]||[])[c]={x:v.x,e:v.e};ed.clear();return true}catch(e){bad=e.message;return false}};
  return{name:"Statistics",start(){push(type())},
    tools:()=>[...results(),{l:"Frequency",sub:[["On",true],["Off",false]].map(([l,f])=>({l,on:freq===f,run(){if(freq!==f){freq=f;reset()}}}))},{l:"Edit",sub:[{l:"Delete Row",run(){data.splice(r,1);out=null}},{l:"Delete All",run:reset}]},{l:"Change type",keep:1,run(){popTo();push(type())}}],
    draw(){
      if(bad)return`<div class="er">${bad}</div><div class="hint">Press AC to go back</div>`;
      if(out)return`<div class="mt">${esc(out.title)}</div><div class="ml">${out.rows.map(([n,v],i)=>`<div class="mi${i===off?" sel":""}" data-i="${i}"><span>${n}</span><span class="mv">${v===null?"ERROR":decimal({x:v}).h}</span></div>`).join("")}</div>`;
      const n=Math.max(data.length+(data[data.length-1]?1:0),r+1);
      return grid([...(two?["<em>x</em>","<em>y</em>"]:["<em>x</em>"]),...(freq?["Freq"]:[])],Array.from({length:n},(_,i)=>Array.from({length:W()},(_,j)=>data[i]&&data[i][j]?decimal(data[i][j]).h:freq&&j===W()-1&&data[i]?"1":"")),r,c)+`<div class="en">${rowHTML(ed.root,ed)}</div>`},
    say:()=>bad||(out?out.rows[off][0]+" equals "+(out.rows[off][1]===null?"error":decimal({x:out.rows[off][1]}).p):`Row ${r+1}, column ${c+1}`),
    pick(i){if(out)off=i;else if(commit())r=i},
    key(k){
      if(bad){bad="";return}
      if(out){const n=out.rows.length;if(k==="UP")off=Math.max(0,off-1);else if(k==="DOWN")off=Math.min(n-1,off+1);else if(k==="PGUP")off=Math.max(0,off-4);else if(k==="PGDN")off=Math.min(n-1,off+4);else if(["BACK","AC","OK","EXE"].includes(k))out=null;return}
      if(k==="OK"||k==="EXE"){
        if(!ed.root.length){if(full().length)push(menu("Statistics",results()));return}
        if(commit()){if(r<159)r++}return}
      if(!ed.root.length&&k==="DEL"){if(data[r]){data[r][c]=null;if(!data[r].some(v=>v))data.splice(r,1)}return}
      if(["UP","DOWN","PGUP","PGDN"].includes(k)||(!ed.root.length&&(k==="LEFT"||k==="RIGHT"))){if(!commit())return;
        if(k==="LEFT")c=Math.max(0,c-1);else if(k==="RIGHT")c=Math.min(W()-1,c+1);else r=Math.min(data.length,Math.max(0,r+({UP:-1,DOWN:1,PGUP:-4,PGDN:4})[k]));return}
      typeInto(ed,k)}}}

/* Ratio */
function ratioApp(){
  let res=null,kind=0;const T=["A:B=X:D","A:B=C:X"];
  const ask=()=>push(form(T[kind],(kind?["A","B","C"]:["A","B","D"]).map(l=>({l:l+":"})),v=>{res=kind?div(mul(v[1],v[2]),v[0]):div(mul(v[0],v[2]),v[1]);popTo()}));
  const pick=()=>push(menu("Ratio",T.map((l,i)=>({l,keep:1,run(){kind=i;popTo();ask()}}))));
  let view=null;
  return{name:"Ratio",start:pick,tools:()=>[{l:"Choose ratio",keep:1,run(){popTo();pick()}}],
    draw:()=>`<div class="mt">${T[kind]}</div>`+(res?`<div class="rs"><em>X</em>=${(view||answer(res)).h}</div>`:`<div class="hint">Press OK to start</div>`),
    say:()=>res?"X equals "+(view||answer(res)).p:"Ratio",
    key(k){if(k==="FORMAT"&&res){push(formatMenu(res,r=>{view=r}));return}if(["OK","EXE","AC","BACK"].includes(k)){view=null;pick()}}}}

const APPS=[["Calculate",calcApp],["Statistics",statApp],["Table",tableApp],["Ratio",ratioApp]],live={};
function open(n){const a=APPS.find(p=>p[0]===n),first=!live[n];app=live[n]=live[n]||a[1]();stack=[app];if(first&&app.start)app.start()}
const home=()=>push(menu("Home",APPS.map(([l])=>({l,run:()=>open(l)}))));
const opt=(k,l,v)=>({l,on:set[k]===v,run(){set[k]=v;save()}});
const settings=()=>menu("Settings",[
  {l:"Calc Settings",sub:()=>[
  {l:"Input/Output",sub:()=>[opt("io","MathI/MathO","MathO"),opt("io","MathI/DecimalO","DecO")]},
  {l:"Angle Unit",sub:()=>[opt("ang","Degree","D"),opt("ang","Radian","R"),opt("ang","Gradian","G")]},
  {l:"Number Format",sub:()=>[{l:"Fix",sub:()=>Array.from({length:10},(_,i)=>opt("num","Fix "+i,"Fix"+i))},{l:"Sci",sub:()=>Array.from({length:10},(_,i)=>opt("num","Sci "+(i+1),"Sci"+(i+1)))},opt("num","Norm 1","Norm1"),opt("num","Norm 2","Norm2")]},
  {l:"Fraction Result",sub:()=>[opt("mixed","Mixed Number",true),opt("mixed","Improper Fraction",false)]}]},
  {l:"Reset",sub:[{l:"Settings",run(){Object.assign(set,{io:"MathO",ang:"D",num:"Norm2",mixed:false});save()}},{l:"Variable Memory",run(){VARS.concat("Ans").forEach(k=>mem[k]=Q(0));save()}},{l:"Initialize All",run(){Object.assign(set,{io:"MathO",ang:"D",num:"Norm2",mixed:false});VARS.concat("Ans").forEach(k=>mem[k]=Q(0));fns.f=[];fns.g=[];hist.length=0;for(const k in live)delete live[k];save();open("Calculate")}}]}]);
const canType=()=>app.name==="Calculate"||top().ed||app.name==="Statistics";
/* Menus that insert something must put it in the screen they were opened from */
function insertMenu(m){const under=[...stack],to=top();const wrap=l=>l.map(i=>i.k?{l:i.l,v:i.v,say:i.say,run(){stack=under;to.key(i.k)}}:i.sub?{...i,sub:wrap(i.sub)}:i);push(menu(m[0],wrap(m[1])))}
const K=(l,k)=>({l,k});
const CATALOG=["Catalog",[
  {l:"Func Analysis",sub:[K("Logarithm(log)","log("),K("Logarithm(logab)","logb"),K("Natural Logarithm","ln(")]},
  {l:"Probability",sub:[K("%","%"),K("Factorial(!)","!"),K("Permutation(P)","nPr"),K("Combination(C)","nCr"),K("Random Number","Ran#"),K("Random Integer","RanInt(")]},
  {l:"Numeric Calc",sub:[K("GCD","GCD("),K("LCM","LCM("),K("Absolute Value","abs"),K("Recurring Decimal","rec"),K("Round Off","Rnd(")]},
  {l:"Angle/Coord/Sexa",sub:[K("Degrees","deg"),K("Radians","rad"),K("Gradians","gra"),K("Rect to Polar","Pol("),K("Polar to Rect","Rec("),K("Degs Mins Secs","°")]},
  {l:"Hyperbolic/Trig",sub:["sinh","cosh","tanh","asinh","acosh","atanh","sin","cos","tan","asin","acos","atan"].map(f=>K(SHOW[f]||f,f+"("))},
  {l:"Other",sub:[K("Ans","Ans"),K("π","π"),K("e","e"),K("√","sqrt"),K("ˣ√","root"),K("Reciprocal","inv"),K("Square","sqr"),K("Power","pow"),K("Minus sign","−"),K("Comma",","),K("(","("),K(")",")")]}]];
function variables(){const under=[...stack],to=top();
  push(menu("Variable",VARS.map(v=>({l:v+"=",h:`<em>${v}</em>=`,v:decimal(mem[v]).h,say:()=>decimal(mem[v]).p,sub:()=>[{l:"Recall",run(){stack=under;if(canType())to.key(v)}},{l:"Store",run(){stack=under;
      const r=to===live.Calculate&&to.result();if(!r&&to===live.Calculate&&to.ed.root.length)to.key("EXE");const w=(to===live.Calculate&&to.result())||mem.Ans;mem[v]={x:w.x,e:w.e};save();flash(v+" = "+decimal(w).p)}},
    {l:"Edit",keep:1,run(){stack=under.slice();push(form("Edit "+v,[{l:v+"=",h:`<em>${v}</em>=`,row:NUMROW(mem[v])}],([w])=>{mem[v]={x:w.x,e:w.e};save();stack=under}))}}]}))))}
let note="";const flash=t=>{note=t;setTimeout(()=>{note="";draw()},1500)};

function press(k){
  note="";
  if(k==="SHIFT"){shift=!shift;draw();return}
  const key=KEYS[k];if(shift&&key&&key.s)k=key.s;shift=false;
  if(k==="HOME"){popTo();home()}
  else if(k==="SETTINGS"){popTo();push(settings())}
  else if(k==="ON"){app=live.Calculate||(open("Calculate"),live.Calculate);stack=[app];app.key("AC");app.key("AC")}
  else if(top().menu)top().key(k);
  else if(k==="CATALOG"){if(canType())insertMenu(CATALOG)}
  else if(k==="TOOLS"){if(top()===app&&app.tools)push(menu("Tools",app.tools()))}
  else if(k==="VARIABLE")variables();
  else if(k==="FUNCTION"){const under=[...stack];insertMenu(["Function",[...(canType()?[K("f(x)","f("),K("g(x)","g(")]:[]),{l:"Define f(x)",keep:1,run(){stack=under.slice();defineFn("f")}},{l:"Define g(x)",keep:1,run(){stack=under.slice();defineFn("g")}}]])}
  else if(k==="OFF")close();
  else top().key(k);
  draw()}

/* ---------- 5. The keys: main label, shifted key and its label ---------- */
const fr=`<svg viewBox="0 0 20 24"><path d="M5 2h10v7H5zM5 15h10v7H5zM1 12h18"/></svg>`,mx=`<svg viewBox="0 0 26 24"><path d="M1 8h6v8H1zM12 2h10v7H12zM12 15h10v7H12zM9 12h16"/></svg>`,bx=`<i class="bx"></i>`;
const KEYS={
  SHIFT:{l:"SHIFT",c:"sh"},VARIABLE:{l:"<em>x</em>=",n:"Variable"},FUNCTION:{l:"f(<em>x</em>)",n:"Function"},CATALOG:{l:`<svg viewBox="0 0 24 24"><path d="M4 4h7a2 2 0 0 1 1 1 2 2 0 0 1 1-1h7v15h-7a2 2 0 0 0-1 1 2 2 0 0 0-1-1H4zM12 5v15"/></svg>`,n:"Catalog"},TOOLS:{l:"•••",n:"Tools"},
  x:{l:"<em>x</em>"},frac:{l:fr,n:"Fraction",s:"mix",sl:mx,sn:"mixed number"},sqrt:{l:"√"+bx,n:"Square root",s:"root",sl:"<sup>"+bx+"</sup>√"+bx,sn:"any root"},pow:{l:bx+"<sup>"+bx+"</sup>",n:"Power",s:"inv",sl:bx+"<sup>−1</sup>",sn:"reciprocal"},sqr:{l:bx+"<sup>2</sup>",n:"Squared"},logb:{l:"log<sub>"+bx+"</sub>"+bx,n:"Log to any base",s:"ln(",sl:"ln"},
  Ans:{l:"Ans"},"sin(":{l:"sin",s:"asin(",sl:"sin<sup>−1</sup>",sn:"inverse sin"},"cos(":{l:"cos",s:"acos(",sl:"cos<sup>−1</sup>",sn:"inverse cos"},"tan(":{l:"tan",s:"atan(",sl:"tan<sup>−1</sup>",sn:"inverse tan"},"(":{l:"(",n:"Open bracket"},")":{l:")",n:"Close bracket",s:",",sl:",",sn:"comma"},
  7:{s:"π",sl:"π",sn:"pi"},8:{s:"e",sl:"<em>e</em>"},9:{},DEL:{l:"⌫",n:"Delete",s:"INS",sl:"INS",sn:"insert",c:"rd"},AC:{l:"AC",s:"OFF",sl:"OFF",c:"rd"},
  4:{s:"A"},5:{s:"B"},6:{s:"C"},"×":{n:"Multiply"},"÷":{n:"Divide"},
  1:{s:"D"},2:{s:"E"},3:{s:"F"},"+":{n:"Add",s:"°",sl:"°′″",sn:"degrees minutes seconds"},"−":{n:"Subtract",s:"−",sl:"(−)"},
  0:{s:"x"},".":{l:"·",n:"Decimal point",s:"y"},e10:{l:"×10<sup><em>x</em></sup>",n:"Times ten to the power of",s:"z"},FORMAT:{l:"FORMAT",c:"sm"},EXE:{l:"EXE",s:"APPROX",sl:"≈",sn:"decimal answer",c:"ex"}};
const ROWS=[["SHIFT","VARIABLE","FUNCTION","CATALOG","TOOLS"],["x","frac","sqrt","pow","sqr","logb"],["Ans","sin(","cos(","tan(","(",")"],["7","8","9","DEL","AC"],["4","5","6","×","÷"],["1","2","3","+","−"],["0",".","e10","FORMAT","EXE"]];
function keyHTML(k,i){const o=KEYS[k],l=o.l||k,sl=o.s&&(o.sl||`<em>${o.s}</em>`),n=o.n||(/^</.test(l)?k:l);
  return`<button type="button" data-k="${esc(k)}" class="k ${o.c||(/^[\d.+−×÷]$|^e10$/.test(k)?"nu":"")}" aria-label="${n}${o.s?`, shift ${o.sn||o.s}`:""}"><span class="s">${sl||""}</span><span class="m">${l}</span></button>`}
const NAV=[["ON","⏻","On",1,1],["HOME",`<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></svg>`,"Home",1,2],["SETTINGS",`<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,"Settings",2,1],["BACK","↩","Back",2,2],["PGUP","⌃","Page up",1,5],["PGDN","⌄","Page down",2,5]];

/* ---------- 6. The panel ---------- */
const CSS=`
:host{all:initial}*{box-sizing:border-box}
.p{--u:min(1px,calc((100dvh - 20px)/652));font:calc(16*var(--u))/1.2 Lexend,system-ui,sans-serif;position:fixed;z-index:950;right:16px;bottom:12px;width:calc(336*var(--u));background:#14343d;color:#fff;border-radius:calc(26*var(--u));padding:calc(8*var(--u)) calc(14*var(--u)) calc(16*var(--u));box-shadow:0 0 0 1px #ffffff26,0 18px 44px #0007;user-select:none;-webkit-user-select:none;touch-action:manipulation}
.p[hidden]{display:none}
.bar{display:flex;align-items:center;gap:2px;cursor:grab;touch-action:none;height:calc(34*var(--u))}.bar:active{cursor:grabbing}
.bar span{flex:1;font-weight:700;padding-left:4px}.bar b{color:#ffc83d}
.bar button{all:unset;box-sizing:border-box;cursor:pointer;width:calc(38*var(--u));height:calc(34*var(--u));display:grid;place-items:center;border-radius:9px;color:#fff}.bar button:hover{background:#ffffff24}
button:focus-visible,.scr:focus-visible{outline:3px solid #ffc83d!important;outline-offset:1px}
svg{fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round;height:1.25em;display:inline-block;vertical-align:middle}
.scr{background:#dfe8dc;color:#101b16;border-radius:calc(10*var(--u));border:calc(5*var(--u)) solid #071c22;height:calc(150*var(--u));display:flex;flex-direction:column;overflow:hidden;outline:none}
.st{display:flex;gap:8px;font-size:calc(11*var(--u));font-weight:600;padding:2px 8px;height:calc(18*var(--u));border-bottom:1px solid #101b1630}.st .r{margin-left:auto}.st .sf{background:#101b16;color:#dfe8dc;padding:0 5px;border-radius:3px}
.bd{flex:1;min-height:0;overflow:auto;scrollbar-width:none;display:flex;flex-direction:column;font:500 calc(20*var(--u))/1.3 "STIX Two Math","Cambria Math","Times New Roman",serif}
.bd::-webkit-scrollbar,.ex::-webkit-scrollbar,.rs::-webkit-scrollbar,.en::-webkit-scrollbar{display:none}
.ex,.rs,.en{white-space:nowrap;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;padding:4px 8px;flex:none}.ex{min-height:calc(40*var(--u))}
.rs{margin-top:auto;text-align:right;font-size:1.15em}.en{position:sticky;bottom:0;margin-top:auto;background:#cbd8c8;border-top:1px solid #101b1640}
.er{padding:14px 10px 6px;font-weight:700}.hint{padding:4px 10px;font-size:.75em}
em{font-style:italic}.op{padding:0 .14em}small{font-size:.72em}sup,sub{font-size:.68em;line-height:1}sup{vertical-align:.62em}sub{vertical-align:-.35em}
.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;margin:0 .14em;font-size:.88em;line-height:1.15}.fr>span:first-child{border-bottom:1.5px solid;padding:0 .2em 1px}.fr>span:last-child{padding:1px .2em 0}
.rt{display:inline-flex;align-items:stretch;vertical-align:middle}.rt>i{font-style:normal;display:flex;align-items:center}.rt>span{border-top:1.5px solid;padding:1px .15em 0 .08em;margin-top:.12em}.ix{margin-right:-.35em}
.abs{border:solid;border-width:0 1.5px;padding:0 .2em;margin:0 .1em}u{text-decoration:none;border-top:1.5px solid}
.box{display:inline-block;width:.62em;height:.85em;border:1.5px dotted;vertical-align:-.1em;margin:0 1px}
.cur{display:inline-block;width:2px;height:1.1em;background:#101b16;vertical-align:-.2em;margin:0 -1px;animation:bl 1.1s steps(1) infinite}@keyframes bl{55%{opacity:0}}@media(prefers-reduced-motion:reduce){.cur{animation:none}}
.mt{font:600 calc(13*var(--u))/1.3 Lexend,system-ui,sans-serif;padding:3px 9px;background:#101b1618;position:sticky;top:0;z-index:1;flex:none}
.bd:has(.mt){background:linear-gradient(#cbd3c8,#cbd3c8) 0 0/100% 0 no-repeat}.mt{background:#cbd3c8}
.ml{font:500 calc(16*var(--u))/1.35 Lexend,system-ui,sans-serif}.mi{display:flex;gap:8px;align-items:center;padding:3px 9px;cursor:pointer;min-height:calc(27*var(--u))}.mi.sel{background:#101b16;color:#dfe8dc}.mi.sel .cur{background:#dfe8dc}.mv{margin-left:auto;white-space:nowrap;overflow:hidden}
.ra{width:.8em;height:.8em;border:1.5px solid;border-radius:50%;flex:none}.ra.on{background:currentColor;box-shadow:inset 0 0 0 2px #dfe8dc}.sel .ra.on{box-shadow:inset 0 0 0 2px #101b16}
table{border-collapse:collapse;width:100%;font-size:.82em}th{position:sticky;top:0;background:#cbd3c8;font-weight:600}td,th{border:1px solid #101b1640;padding:1px 6px;text-align:right;white-space:nowrap}td:first-child{width:1.8em;opacity:.7}tr.sel td{background:#101b1622}tr.sel td.cell{background:#101b16;color:#dfe8dc}
.nav{display:grid;grid-template-columns:1fr 1fr calc(112*var(--u)) .02fr 1fr;grid-template-rows:repeat(2,calc(36*var(--u)));gap:calc(7*var(--u));margin:calc(11*var(--u)) 0 calc(5*var(--u))}
.nav button,.dp button{all:unset;box-sizing:border-box;cursor:pointer;display:grid;place-items:center;background:#24505c;border-radius:10px;color:#fff}.nav button:active,.k:active .m,.dp button:active{filter:brightness(1.35)}
.dp{grid-column:3;grid-row:1/3;display:grid;grid-template:1fr 1.2fr 1fr/1fr 1.4fr 1fr;border-radius:18px;overflow:hidden;background:#24505c}.dp button{border-radius:8px;font-size:.75em}.dp .ok{background:#ffc83d;color:#14201b;font-weight:700}
.kr{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:calc(6*var(--u))}
.k{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;text-align:center}
.s{height:calc(16*var(--u));font-size:calc(12.5*var(--u));line-height:calc(16*var(--u));color:#ffd66b;white-space:nowrap}.s svg{height:1.2em}
.m{height:calc(33*var(--u));border-radius:9px;background:#2b5f6d;display:grid;grid-auto-flow:column;place-content:center;align-items:center;font-weight:600;font-size:calc(15*var(--u))}
.nu .m{background:#f1f4ee;color:#14262c;font-size:calc(19*var(--u))}.rd .m{background:#c9462f;color:#fff}.sh .m{background:#ffc83d;color:#14201b;font-size:calc(12*var(--u))}.sm .m{font-size:calc(10.5*var(--u))}.ex.k{overflow:visible;padding:0;min-height:0}.k.ex .m{background:#0e8f86}
.on .sh .m{box-shadow:0 0 0 3px #fff}.on .s:not(:empty){background:#ffc83d;color:#14201b;border-radius:4px}
.m sub{font-size:.72em;align-self:end}.m sup,.s sup{font-size:.72em;vertical-align:.5em;align-self:start}.m sup{position:relative;top:-.5em}.nu .m sup{top:-.1em}.m sub{position:relative;top:.2em}.m sup .bx,.m sub .bx{height:.62em;border-width:1.3px}.bx{display:inline-block;width:.6em;height:.72em;border:1.5px solid;border-radius:1px;margin:0 1px;vertical-align:-.05em}.s .bx{border-width:1px}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@media(max-width:700px){.p{--u:min(calc((100vw - 8px)/336),calc((100dvh - 8px)/652));right:50%;transform:translateX(50%);bottom:0;border-radius:calc(22*var(--u)) calc(22*var(--u)) 0 0}.bar{cursor:default}}
.p.full{--u:min(calc(100vw/336),calc(100dvh/652));right:50%;transform:translateX(50%);top:0;bottom:auto;box-shadow:none;border-radius:0}.full .bar{cursor:default}
@media print{.p{display:none}}
`;
let host,sh,P,BD,LIVE,btn;
const ga=()=>doc.documentElement.lang.startsWith("ga")||/[?&]ga\b/.test(location.search);
const T=(a,b)=>ga()?b:a;
function build(){
  host=doc.createElement("div");host.id="yerra-calc";sh=host.attachShadow({mode:"open"});
  sh.innerHTML=`<style>${CSS}</style><section class="p${FULL?" full":""}" role="${FULL?"region":"dialog"}" hidden><div class="bar"><span><b>yerra</b> <span class="ti"></span></span>${FULL?"":`<button type="button" class="po"><svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/></svg></button><button type="button" class="cl"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`}</div>
<div class="scr" tabindex="0" role="application"><div class="st"></div><div class="bd"></div></div><div class="sr" aria-live="polite"></div>
<div class="nav">${NAV.map(([k,l,n,r,c])=>`<button type="button" data-k="${k}" aria-label="${n}" style="grid-row:${r};grid-column:${c}">${l}</button>`).join("")}<div class="dp">${[["UP","▲","Up","1/2"],["LEFT","◀","Left","2/1"],["OK","OK","OK","2/2"],["RIGHT","▶","Right","2/3"],["DOWN","▼","Down","3/2"]].map(([k,l,n,g])=>`<button type="button" data-k="${k}" aria-label="${n}" class="${k==="OK"?"ok":""}" style="grid-area:${g}">${l}</button>`).join("")}</div></div>
${ROWS.map(r=>`<div class="kr">${r.map(keyHTML).join("")}</div>`).join("")}</section>`;
  doc.body.append(host);P=sh.querySelector(".p");BD=sh.querySelector(".bd");LIVE=sh.querySelector(".sr");
  const scr=sh.querySelector(".scr");
  P.addEventListener("pointerdown",e=>{if(e.target.closest("[data-k]")){e.preventDefault();scr.focus({preventScroll:true})}});
  P.addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(b){press(b.dataset.k);return}
    const i=e.target.closest(".bd [data-i]");if(i&&top().pick){top().pick(+i.dataset.i);draw();return}
    if(e.target.closest(".cl"))close();
    if(e.target.closest(".po")){const w=window.open("/calculator/"+(ga()?"?ga":""),"yerra-calculator","popup,width=360,height=700");if(w)close()}});
  P.addEventListener("keydown",e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    e.stopPropagation();
    if((e.key==="Enter"||e.key===" ")&&sh.activeElement&&sh.activeElement!==scr)return;
    if(e.key==="Escape"){if(top().menu)press("BACK");else if(FULL)press("AC");else close();e.preventDefault();return}
    const m={"*":"×","/":"÷","-":"−","^":"pow",Enter:"EXE","=":"EXE",Backspace:"DEL",Delete:"AC",ArrowLeft:"LEFT",ArrowRight:"RIGHT",ArrowUp:"UP",ArrowDown:"DOWN",PageUp:"PGUP",PageDown:"PGDN",Home:"HOME",p:"π",s:"sin(",c:"cos(",t:"tan(",l:"log(",f:"frac",r:"sqrt",x:"x",a:"Ans"}[e.key]||(/^[\d.+(),%!]$/.test(e.key)?e.key:"");
    if(m){e.preventDefault();shift=false;press(m)}});
  if(!FULL)drag(sh.querySelector(".bar"))}
function place(){if(FULL)return;if(innerWidth<=700){P.style.cssText="";return}
  if(!pos){P.style.right=btn.parentNode.offsetWidth+28+"px";return} // beside the buttons, so they stay in reach
  const w=P.offsetWidth,h=P.offsetHeight;P.style.right=Math.min(Math.max(0,pos.r),Math.max(0,innerWidth-w))+"px";P.style.bottom=Math.min(Math.max(0,pos.b),Math.max(0,innerHeight-h))+"px"}
function drag(bar){let s=null;
  bar.addEventListener("pointerdown",e=>{if(e.target.closest("button")||innerWidth<=700)return;const r=P.getBoundingClientRect();s={x:e.clientX,y:e.clientY,r:innerWidth-r.right,b:innerHeight-r.bottom};bar.setPointerCapture(e.pointerId)});
  bar.addEventListener("pointermove",e=>{if(s){pos={r:s.r-(e.clientX-s.x),b:s.b-(e.clientY-s.y)};place()}});
  const end=()=>{if(s){s=null;if(pos){pos={r:parseFloat(P.style.right)||0,b:parseFloat(P.style.bottom)||0};save()}}};bar.addEventListener("pointerup",end);bar.addEventListener("pointercancel",end);
  addEventListener("resize",()=>{if(!P.hidden)place()})}
let said="";
/* Thanks the maths teachers' association, whose copy of the booklet the Maths tables button opens */
let thanks,thanksT;
function credit(){
  clearTimeout(thanksT);if(thanks)thanks.remove();
  const n=thanks=doc.createElement("div"),off=()=>{clearTimeout(thanksT);n.remove()};n.setAttribute("role","status");n.id="yerra-tables-note";
  n.style.cssText="position:fixed;z-index:940;right:16px;bottom:calc(80px + env(safe-area-inset-bottom,0px));box-sizing:border-box;width:min(340px,calc(100vw - 32px));padding:14px 52px 14px 16px;border:2px solid #ffc83d;border-radius:16px;background:#14343d;color:#fff;font:400 16px/1.45 Lexend,system-ui,sans-serif;box-shadow:0 10px 30px #0006";
  const a=`<a href="https://imta.ie/" target="_blank" rel="noopener" lang="en" style="color:#ffc83d;font-weight:600;text-decoration:underline">Irish Mathematics Teachers’ Association (imta.ie)</a>`;
  n.innerHTML=T(`This copy of the official Formulae and Tables booklet is provided by the ${a}.`,`Tá an chóip seo den leabhrán oifigiúil Foirmlí agus Táblaí ar fáil ón ${a}.`)+`<button type="button" aria-label="${T("Close","Dún")}" style="all:unset;box-sizing:border-box;position:absolute;top:4px;right:4px;width:44px;height:44px;display:grid;place-items:center;cursor:pointer;border-radius:12px"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
  const x=n.querySelector("button");x.onclick=off;x.onfocus=()=>{x.style.outline=x.matches(":focus-visible")?"3px solid #ffc83d":""};x.onblur=()=>{x.style.outline=""};
  n.querySelector("a").onclick=()=>{if(window.goatcounter&&goatcounter.count)goatcounter.count({path:"imta.ie opened",title:"imta.ie opened",event:true})};
  doc.body.append(n);
  const wait=()=>{thanksT=setTimeout(()=>doc.hidden||!doc.hasFocus()||n.matches(":hover,:focus-within")?wait():off(),15000)};wait()} // stays while they're reading the booklet
function draw(){
  if(!P)return;const s=top();
  P.classList.toggle("on",shift);
  sh.querySelector(".st").innerHTML=`${shift?`<span class="sf">S</span>`:""}<span>${{D:"Deg",R:"Rad",G:"Gra"}[set.ang]}</span>${/^(Fix|Sci)/.test(set.num)?`<span>${set.num.slice(0,3).toUpperCase()}</span>`:""}${ins?"<span>INS</span>":""}${note?`<span>${esc(note)}</span>`:""}<span class="r">${app.name}</span>`;
  BD.innerHTML=s.draw();
  const c=BD.querySelector(".cur"),box=c&&c.closest(".ex,.en,.mv");
  if(box){const a=c.getBoundingClientRect(),b=box.getBoundingClientRect();if(a.right>b.right-10)box.scrollLeft+=a.right-b.right+24;else if(a.left<b.left+4)box.scrollLeft+=a.left-b.left-24}
  const e=BD.querySelector(".sel")||(c&&c.closest(".ex"));if(e&&e.matches(".sel")){const a=e.getBoundingClientRect(),b=BD.getBoundingClientRect(),hd=BD.querySelector(".mt,th"),t=b.top+(hd?hd.offsetHeight:0),f=BD.querySelector(".en"),bt=b.bottom-(f?f.offsetHeight:0);if(a.top<t)BD.scrollTop-=t-a.top;else if(a.bottom>bt)BD.scrollTop+=a.bottom-bt}
  else if(BD.scrollHeight>BD.clientHeight)BD.scrollTop=BD.querySelector(".rs")&&BD.querySelector(".rs").textContent?BD.scrollHeight:0;
  const t=s.say?s.say():"";if(t!==said){said=t;LIVE.textContent=t}}
function show(){
  if(!host){build();open("Calculate")}
  P.setAttribute("aria-label",T("Calculator","Áireamhán"));sh.querySelector(".ti").textContent=T("calculator","áireamhán");
  const po=sh.querySelector(".po");if(po){const a=T("Open in its own window","Oscail ina fhuinneog féin"),b=T("Close","Dún");po.title=a;po.setAttribute("aria-label",a);const c=sh.querySelector(".cl");c.title=b;c.setAttribute("aria-label",b)}
  P.hidden=false;place();draw();sh.querySelector(".scr").focus({preventScroll:true});
  if(btn){btn.setAttribute("aria-expanded","true");dispatchEvent(new CustomEvent("yerra-tool-open",{detail:"calc"}));if(window.goatcounter&&goatcounter.count)goatcounter.count({path:"Calculator opened",title:"Calculator opened",event:true})}}
function close(){if(FULL||!P)return;P.hidden=true;btn.setAttribute("aria-expanded","false");btn.focus({preventScroll:true})}
function dock(){
  let d=doc.getElementById("yerra-tools");
  if(!d){d=doc.createElement("div");d.id="yerra-tools";d.style.cssText="position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;align-items:flex-end;gap:10px;z-index:900";doc.body.append(d)}
  const st=doc.createElement("style");st.textContent="#yerra-tools>*:focus-visible{outline:3px solid #ffc83d;outline-offset:3px}@media(max-width:700px){#yerra-tools .yt-w{display:none}#yerra-tools>*{min-width:48px!important;padding:0!important;justify-content:center}}@media print{#yerra-tools{display:none!important}}";doc.head.append(st);
  const pill="order:2;box-sizing:border-box;display:flex;align-items:center;gap:8px;min-height:48px;width:auto;margin:0;padding:8px 18px 8px 14px;border:2px solid #ffc83d;border-radius:999px;background:#14343d;color:#fff;font:600 16px/1.2 Lexend,system-ui,sans-serif;text-decoration:none;cursor:pointer;box-shadow:0 4px 14px #0005";
  const tab=doc.createElement("a");tab.id="yerra-tables-btn";tab.href=TABLES;tab.target="_blank";tab.rel="noopener";tab.style.cssText=pill;
  tab.onclick=e=>{credit();if(window.goatcounter&&goatcounter.count)goatcounter.count({path:"Maths tables opened",title:"Maths tables opened",event:true});
    if(innerWidth<=700||e.ctrlKey||e.metaKey||e.shiftKey)return;
    const h=Math.min(900,screen.availHeight-80),w=window.open(TABLES,"yerra-tables",`popup,width=720,height=${h},left=20,top=20`);if(w){e.preventDefault();w.focus()}};
  if(!ME||ME.dataset.tables!=="off")d.append(tab);
  btn=doc.createElement("button");btn.type="button";btn.id="yerra-calc-btn";btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-haspopup","dialog");
  btn.style.cssText=pill;
  const label=()=>{btn.innerHTML=`<svg width="20" height="24" viewBox="0 0 20 24" fill="none" stroke="#ffc83d" stroke-width="2" aria-hidden="true"><rect x="2" y="1.5" width="16" height="21" rx="3"/><path d="M6 6.5h8M6 12h.01M10 12h.01M14 12h.01M6 17h.01M10 17h.01M14 17h.01" stroke-linecap="round" stroke-width="2.4"/></svg><span class="yt-w">${T("Calculator","Áireamhán")}</span>`;btn.setAttribute("aria-label",T("Calculator","Áireamhán"));
    tab.innerHTML=`<svg width="20" height="24" viewBox="0 0 20 24" fill="none" stroke="#ffc83d" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3 4.5A2.5 2.5 0 0 1 5.500 2H17v20H5.500A2.500 2.500 0 0 1 3 19.500zM3 19.500A2.500 2.500 0 0 1 5.500 17H17M7 6.500h6M7 11h6"/></svg><span class="yt-w">${T("Maths tables","Táblaí mata")}<small style="display:block;font-size:13px;font-weight:400">${T("from imta.ie","ó imta.ie")}</small></span>`;
    tab.setAttribute("aria-label",T("Maths tables: opens the official Formulae and Tables booklet, from imta.ie","Táblaí mata: osclaítear an leabhrán oifigiúil Foirmlí agus Táblaí, ó imta.ie"));tab.title=T("Formulae and Tables booklet (imta.ie)","Foirmlí agus Táblaí (imta.ie)")};label();
  new MutationObserver(label).observe(doc.documentElement,{attributes:true,attributeFilter:["lang"]});
  btn.onclick=()=>P&&!P.hidden?close():show();d.append(btn);
  addEventListener("yerra-tool-open",e=>{if(e.detail!=="calc"&&innerWidth<=700&&P&&!P.hidden){P.hidden=true;btn.setAttribute("aria-expanded","false")}})}
window.yerraCalc={open:show,close,evalRow,answer,decimal};
const go=()=>FULL?show():dock();
doc.body?go():addEventListener("DOMContentLoaded",go);
})();

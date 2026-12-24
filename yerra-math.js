/* Yerra maths: draws every formula on the subject pages, worksheets, exam questions and games.
   Content is written in a short markup, and YMATH(text) turns it into HTML. The text must be HTML-escaped first.
     x^{2}  x_{1}      power, subscript          x_{1}^{2}   both, one over the other
     [[a//b]]          fraction                  √(a + b)  √12  √x  √[[a//b]]   square root with its bar
     x²  H₂O  SO₄²⁻    the small Unicode characters are drawn the same way, so sizes always match
     ∫_{1}^{3}  ∫ₐᵇ    integral with its limits top and bottom
   All of these can go inside each other. YMATH(text, 1) gives a version for pasting into Word: a/b, √(a + b).
   Formulas are inline: a flex or grid box must hold them in one <span>, or its pieces fall onto separate lines. */
(()=>{"use strict";
const SUB="₀₁₂₃₄₅₆₇₈₉₊₋₌ₐₑᵢⱼₖₙₘₓₛₚᵣₜ",SUBP="0123456789+−=aeijknmxsprt",SUP="⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼ᵃᵇᵉⁱʲᵏⁿᵐˣᵗᴺᵂᴴᴿᴮ",SUPP="0123456789+−=abeijknmxtNWHRB";
const isB=c=>SUB.includes(c),isP=c=>SUP.includes(c);
/* run of small characters starting at i */
const run=(s,i,is)=>{let j=i;while(j<s.length&&is(s[j]))j++;return s.slice(i,j)};
const un=(s,a,b)=>[...s].map(c=>b[a.indexOf(c)]).join("");
/* end of the bracket opened at i, or -1 */
const close=(s,i,o,c)=>{let d=0;for(let j=i;j<s.length;j++){if(s[j]===o)d++;else if(s[j]===c&&!--d)return j}return -1};
/* [[a//b]] at i: [a, b, end], or null when it is only a pair of square brackets */
const frac=(s,i)=>{const st=["F"];let cut=-1,j=i+2;while(j<s.length){const top=st[st.length-1];
if(s.startsWith("[[",j)){st.push("F");j+=2}else if(s[j]==="["){st.push("[");j++}
else if(s[j]==="]"&&top==="["){st.pop();j++}else if(top==="F"&&s.startsWith("]]",j)){st.pop();if(!st.length)return cut<0?null:[s.slice(i+2,cut),s.slice(cut+2,j),j+2];j+=2}
else if(cut<0&&st.length===1&&s.startsWith("//",j)){cut=j;j+=2}else j++}return null};
const br=x=>/[ +−\-*/×]/.test(x.trim())?`(${x})`:x;
/* a fraction made of words may wrap on a phone */
const long=x=>x.length>24&&/\p{L}{4}/u.test(x);
const over=()=>document.documentElement.lang==="ga"?"ar":"over";
const HID=x=>`<i class="ym-h">${x}</i>`;
/* f: 1 for the version to paste. small: 1 inside a power or subscript, where fractions go on one line */
const go=(s,f,small,deep)=>{let out="",i=0;const box=x=>deep?x:`\u0003${x}\u0004`;while(i<s.length){const c=s[i];
if(c==="["&&s[i+1]==="["){const r=frac(s,i);if(r){const a=go(r[0],f,small,1),b=go(r[1],f,small,1);out+=f||small?`${br(r[0])===r[0]?a:`(${a})`}/${br(r[1])===r[1]?b:`(${b})`}`:box(`<span class="ym-fr${long(r[0])||long(r[1])?" ym-w":""}"><span>${a}</span>${HID(` ${over()} `)}<span>${b}</span></span>`);i=r[2];continue}}
if((c==="^"||c==="_")&&s[i+1]==="{"){const e=close(s,i+1,"{","}");if(e>0){const t=c==="^"?"sup":"sub",a=go(s.slice(i+2,e),f,1,1);let n=e+1;
if(s[n]===(c==="^"?"_":"^")&&s[n+1]==="{"){const e2=close(s,n+1,"{","}");if(e2>0){const b=go(s.slice(n+2,e2),f,1,1),lo=c==="_"?a:b,hi=c==="_"?b:a;out+=f?`<sub>${lo}</sub><sup>${hi}</sup>`:box(`<span class="ym-lim"><sub>${lo}</sub><sup>${hi}</sup></span>`);i=e2+1;continue}}
out+=`<${t}>${a}</${t}>`;i=n;continue}}
if(c==="∫"){out+=f?"∫":box('<span class="ym-int">∫</span>');i++;continue}
if(isP(c)||isB(c)){const p1=isP(c),r1=run(s,i,p1?isP:isB);let n=i+r1.length;
if(p1&&s[n]==="⁄"){const d=run(s,n+1,isB);if(d){const x=un(r1,SUP,SUPP),y=un(d,SUB,SUBP);out+=f||small?`${x}/${y}`:box(`<span class="ym-fr"><span>${x}</span>${HID(` ${over()} `)}<span>${y}</span></span>`);i=n+1+d.length;continue}}
const r2=n<s.length?run(s,n,p1?isB:isP):"";n+=r2.length;const lo=un(p1?r2:r1,SUB,SUBP),hi=un(p1?r1:r2,SUP,SUPP);
out+=f||!r2?(lo?`<sub>${lo}</sub>`:"")+(hi?`<sup>${hi}</sup>`:""):box(`<span class="ym-lim${p1?" ym-pre":""}"><sub>${lo}</sub><sup>${hi}</sup></span>`);i=n;continue}
if(c==="√"){const r=s.slice(i+1);let a=null,n=0,m;
if(r[0]==="("){const e=close(r,0,"(",")");if(e>0){a=r.slice(1,e);n=e+1;if(a.replace(/[\^_{}[\]]/g,"").length>34)a=null}}
else if(r.startsWith("[[")){const q=frac(r,0);if(q){a=r.slice(0,q[2]);n=q[2]}}
else if(m=/^(\d{1,3}(?:[ ,]\d{3})+(?!\d)|\d+)(\.\d+)?/.exec(r)){a=m[0];n=a.length}
else if(m=/^\p{L}\p{M}*[₀-₉]*/u.exec(r)){a=m[0];n=a.length;if(r.startsWith("_{",n)){const e=close(r,n+1,"{","}");if(e>0){a=r.slice(0,e+1);n=e+1}}}
if(a!==null){const h=go(a,f,small,1);out+=f?`√${/^[\p{L}\d.]+$/u.test(a)?h:`(${h})`}`:box(`<span class="ym-rt">${HID("√(")}<svg viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M.6 12.2 2.8 10.8 5.8 18.8 9.7.9"/></svg><span class="ym-rb">${h}</span>${HID(")")}</span>`);i+=1+n;continue}}
out+=c;i++}return out};
/* a fraction or root stays on the same line as whatever touches it, such as "2π" before or "," after.
   \u0003 and \u0004 mark the ends of each one while the text is put together */
const T="(?:&\\w+;|[^ \\t\\n<>&\u0001-\u0004])",NB=new RegExp(`${T}{0,10}(?:\u0003[^\u0004]*\u0004${T}{0,10})+`,"gu");
/* a short bracket such as (a − b) is never split over two lines */
const keep=s=>s.replace(/\([^()[\]<>]{3,18}\)/g,x=>/\p{L}{4}|, /u.test(x)?x:x.replace(/ /g,"\u00a0")).replace(/(^|[ +−(])([a-z]) (?=\[\[)/g,"$1$2\u00a0");
const YM=(s,flat)=>flat?go(String(s),1,0,1):go(keep(String(s)),0,0,0).replace(NB,x=>/^\u0003[^\u0004]*\u0004$/.test(x)?x:`<span class="ym-nb">${x}</span>`).replace(/[\u0003\u0004]/g,"");
/* plain text, for menus, where no HTML is allowed */
YM.text=s=>{const up=(x,A,B,o)=>[...x].every(c=>B.includes(c))?[...x].map(c=>A[B.indexOf(c)]).join(""):o+(x.length>1?`(${x})`:x);
return go(String(s),1,0,1).replace(/<sup>([^<]*)<\/sup>/g,(_,x)=>up(x,SUP,SUPP,"^")).replace(/<sub>([^<]*)<\/sub>/g,(_,x)=>up(x,SUB,SUBP,"_")).replace(/<[^>]*>/g,"")};
YM.css=`.ym-h{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ym-fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.3;margin:0 .18em;font-size:.94em;position:relative;white-space:nowrap}.ym-w{white-space:normal;max-width:calc(100% - 3em)}.ym-fr>span:first-child{border-bottom:.085em solid currentColor;padding:0 .25em .05em}.ym-fr>span:last-child{padding:.05em .25em 0}
.ym-rt{display:inline-block;position:relative;padding-left:.66em;margin:0 .06em;white-space:nowrap;line-height:1.2;vertical-align:baseline}/* !important: diagram boxes on the pages set the size of every svg inside them */
.ym-rt>svg{position:absolute!important;left:0!important;top:0!important;width:.68em!important;height:100%!important;min-width:0!important;max-width:none!important;margin:0!important;display:block!important;overflow:visible}.ym-rt path{fill:none!important;stroke:currentColor;stroke-width:.085em;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}.ym-rb{display:inline-block;border-top:.085em solid currentColor;padding:.06em .1em 0 .08em}
.ym-rt:has(.ym-fr){vertical-align:middle}
.ym-int{font:400 1.45em/1 "STIX Two Math","Cambria Math",Georgia,"Times New Roman",serif;vertical-align:-.14em;margin-right:.04em}
.ym-lim{display:inline-flex;flex-direction:column-reverse;justify-content:space-between;vertical-align:middle;line-height:1.1;margin-right:.18em;text-align:left;white-space:nowrap}.ym-pre{text-align:right;margin-right:.04em}.ym-lim>sub,.ym-lim>sup{position:static;vertical-align:baseline;line-height:1.15;font-size:max(.72em,10px)}.ym-int+.ym-lim{gap:.45em}
.ym-nb,sup,sub{white-space:nowrap}sup,sub{line-height:0;font-size:max(.72em,10px)}sup sup,sup sub,sub sup,sub sub{font-size:max(.88em,10px)}`;
globalThis.YMATH=YM;
const st=document.createElement("style");st.textContent=YM.css;document.head.append(st)})();

/* Diagram labels: names side by side that would run into each other are split over
   several lines, and labels that would run off the edge are moved back inside. */
(function(){
  if(!window.MutationObserver||typeof document==="undefined")return;
  var wrap=function(svg,v){
    var rows={},T=svg.querySelectorAll('text[text-anchor="middle"]');
    for(var i=0;i<T.length;i++){
      var t=T[i];if(t.__wrapped||t.children.length||t.closest("[transform]"))continue;
      var k=Math.round(+t.getAttribute("y"));(rows[k]=rows[k]||[]).push(t);
    }
    Object.keys(rows).forEach(function(k){
      var R=rows[k];if(R.length<2)return;
      R=R.map(function(t){return{t:t,x:+t.getAttribute("x"),w:t.getComputedTextLength(),s:t.textContent.trim()}}).sort(function(a,b){return a.x-b.x});
      var gap=1e9,hit=0;
      for(var i=1;i<R.length;i++){var d=R[i].x-R[i-1].x;if(d<1)continue;gap=Math.min(gap,d);if((R[i].w+R[i-1].w)/2>d-2)hit=1}
      if(!hit||gap<24||!R.some(function(r){return/[^\d\s.,%€+−-]{2}/.test(r.s)}))return;
      var fs=parseFloat(getComputedStyle(R[0].t).fontSize),long=0,room=gap-6;
      R.forEach(function(r){r.s.split(/\s+/).forEach(function(w){long=Math.max(long,w.length/r.s.length*r.w)})});
      var f=Math.min(1,room/long),two=f*fs<11;
      if(two){room=gap*2-6;f=Math.min(1,Math.max(11/fs,room/long))}
      var lh=fs*f*1.2,most=1;
      R.forEach(function(r){
        var c=r.w/r.s.length*f,L=[""];
        r.s.split(/\s+/).forEach(function(w){var l=L[L.length-1];if(l&&(l.length+1+w.length)*c>room)L.push(w);else L[L.length-1]=l?l+" "+w:w});
        r.L=L;most=Math.max(most,L.length);
      });
      var y=+k,up=y<v.y+v.height*.7;
      R.forEach(function(r,i){
        var drop=two&&i%2?most*lh:0,n=r.L.length,y0=up?y-(n-1)*lh-drop:y+drop;
        r.t.textContent="";r.t.__wrapped=1;if(f<1)r.t.style.fontSize=fs*f+"px";
        r.L.forEach(function(l,j){var e=document.createElementNS("http://www.w3.org/2000/svg","tspan");e.setAttribute("x",r.x);e.setAttribute("y",y0+j*lh);e.textContent=l;r.t.append(e)});
      });
      var end=y+(most*(two?2:1)-1)*lh+6;
      if(!up&&end>v.y+v.height)svg.setAttribute("viewBox",[v.x,v.y,v.width,end-v.y].join(" "));
    });
  };
  var inside=function(svg){
    var v=svg.viewBox&&svg.viewBox.baseVal;if(!v||!v.width||!svg.getClientRects().length)return;
    wrap(svg,v);
    var T=svg.querySelectorAll("text");
    for(var i=0;i<T.length;i++){
      var t=T[i];if(t.hasAttribute("transform")&&!t.__in||t.closest("g[transform]"))continue;
      if(t.__in){t.removeAttribute("transform");t.__in=0}
      var b;try{b=t.getBBox()}catch(e){continue}
      if(!b.width||b.width>v.width||b.x+b.width<v.x||b.x>v.x+v.width||b.y+b.height<v.y-30||b.y>v.y+v.height+30)continue;
      var x=Math.max(0,v.x+2-b.x)-Math.max(0,b.x+b.width-v.x-v.width+2),y=Math.max(0,v.y-b.y)-Math.max(0,b.y+b.height-v.y-v.height);
      if(x||y){t.setAttribute("transform","translate("+x+" "+y+")");t.__in=1}
    }
  };
  var S=".pic svg,.vxc svg,.vz .vg,.fig2>svg",all=function(){document.querySelectorAll(S).forEach(inside)};
  new MutationObserver(function(M){
    var done=[];
    M.forEach(function(m){
      var e=m.target.nodeType===1?m.target:m.target.parentElement;if(!e)return;
      var s=e.closest(S),L=s?[s]:m.addedNodes.length?e.querySelectorAll(S):[];
      for(var i=0;i<L.length;i++)if(done.indexOf(L[i])<0){done.push(L[i]);inside(L[i])}
    });
  }).observe(document.documentElement,{childList:true,subtree:true,characterData:true});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(all);
  window.addEventListener("load",all);
})();

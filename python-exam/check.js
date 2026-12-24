/* Marks a program's output against a test. Shared by the page and by the checks we run before publishing. */
{const has=(o,h)=>h instanceof RegExp?h.test(o):/^-?\d+(\.\d+)?$/.test(h)?new RegExp("(^|[^\\d.])"+h.replace(".","\\.")+(h.includes(".")?"":"(\\.0+)?")+"(?!\\.?\\d)").test(o):o.toLowerCase().replace(/\s+/g," ").includes(h.toLowerCase().replace(/\s+/g," "));
/* Python that makes the random functions give fixed values, so that a game can be marked */
const pre=r=>`import random as _r_\n_v_ = ${JSON.stringify(r)}\ndef _n_(*a):\n    return _v_.pop(0)\ndef _c_(s):\n    return s[(_v_.pop(0) - 1) % len(s)]\n_r_.randint = _n_\n_r_.randrange = _n_\n_r_.choice = _c_\n`;
/* what: "err" stopped with an error, "in" asked for more input than it should, "src" the code lacks something, "has" output missing, "no" output shouldn't be there */
const judge=(t,code,out,err)=>{if(t.src&&!t.src.test(code))return{ok:0,what:"src"};
 if(err)return{ok:0,what:/EOF(Error|.*input)/i.test(err)?"in":"err",err};
 for(const h of t.has||[])if(!has(out,h))return{ok:0,what:"has",x:h instanceof RegExp?null:h};
 for(const h of t.no||[])if(has(out,h))return{ok:0,what:"no",x:h instanceof RegExp?null:h};return{ok:1}};
const api={pre,judge};if(typeof module!=="undefined")module.exports=api;else globalThis.CHECK=api}

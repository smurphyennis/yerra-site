/* The critical path lab's sums. An arrow is {a: activity letter, or "" for a dummy, u: event it leaves, v: event it enters}.
   An activity is {id, after: [letters it depends on directly], t: time}. Nothing here touches the page. */
window.CPA=(()=>{"use strict";
/* everything that must be finished before each activity, however far back */
function before(acts){const by=Object.fromEntries(acts.map(a=>[a.id,a])),out={};
 const go=id=>out[id]||(out[id]=new Set(by[id].after.flatMap(b=>[b,...go(b)])));acts.forEach(a=>go(a.id));return out}
/* the events in an order that never goes against an arrow, or null when the arrows make a loop */
function order(edges){const ns=[...new Set(edges.flatMap(e=>[e.u,e.v]))],left=new Map(ns.map(n=>[n,edges.filter(e=>e.v===n).length])),out=[],q=ns.filter(n=>!left.get(n));
 while(q.length){const n=q.shift();out.push(n);for(const e of edges)if(e.u===n){left.set(e.v,left.get(e.v)-1);if(!left.get(e.v))q.push(e.v)}}
 return out.length===ns.length?out:null}
/* early and late times of the events, floats, and the critical path or paths. len gives the time of each activity */
function times(edges,len){const ns=order(edges),t=e=>e.a?len[e.a]:0,early={},late={};
 for(const n of ns)early[n]=Math.max(0,...edges.filter(e=>e.v===n).map(e=>early[e.u]+t(e)));
 const end=Math.max(...Object.values(early));
 for(const n of[...ns].reverse())late[n]=Math.min(end,...edges.filter(e=>e.u===n).map(e=>late[e.v]-t(e)));
 const spare=e=>late[e.v]-early[e.u]-t(e),A={};
 for(const e of edges)if(e.a)A[e.a]={es:early[e.u],lf:late[e.v],t:t(e),f:spare(e)};
 const paths=[],walk=(n,p)=>{const out=edges.filter(e=>e.u===n);if(!out.length){paths.push(p);return}for(const e of out)if(!spare(e))walk(e.v,e.a?[...p,e.a]:p)};
 walk(ns[0],[]);
 return{ns,early,late,end,A,crit:e=>!spare(e),paths:[...new Map(paths.map(p=>[p.join(),p])).values()]}}
/* what's wrong with a drawn network: [name of the problem, letters or arrows it's about], or null when it's right.
   Any correct drawing passes, not only the lab's own. start is the event where the project begins */
function check(edges,acts,start){const miss=acts.filter(a=>!edges.some(e=>e.a===a.id)).map(a=>a.id);if(miss.length)return["miss",miss];
 if(!order(edges))return["loop",[]];
 const orphan=edges.filter(e=>e.u!==start&&!edges.some(d=>d.v===e.u));if(orphan.length)return["source",orphan];
 const sinks=[...new Set(edges.filter(e=>!edges.some(d=>d.u===e.v)).map(e=>e.v))];if(sinks.length>1)return["sink",edges.filter(e=>sinks.includes(e.v))];
 for(const e of edges){const twin=edges.find(d=>d!==e&&d.u===e.u&&d.v===e.v);if(twin)return["twin",[e,twin]]}
 const need=before(acts),upto={},ns=order(edges);
 for(const n of ns)upto[n]=new Set(edges.filter(e=>e.v===n).flatMap(e=>[...upto[e.u],...(e.a?[e.a]:[])]));
 for(const kind of["wait","free"])for(const a of acts){const e=edges.find(e=>e.a===a.id),has=upto[e.u],want=need[a.id];
  const odd=kind==="wait"?a.after.filter(b=>!has.has(b)):[...has].filter(b=>!want.has(b));
  if(odd.length){const last=odd.filter(b=>kind==="wait"||!odd.some(c=>need[c].has(b)));return[kind,[a.id,last[0]],[e]]}}
 return null}
/* the greatest number of activities happening at once, and the number on each day */
function load(start,len,end){const day=Array(end).fill(0);for(const a in start)for(let i=start[a];i<start[a]+len[a];i++)day[i]++;return day}
/* the fewest workers that still finish on time, one worker to an activity, and start times that manage it */
function level(acts,T,len){const fix=acts.filter(a=>!T.A[a.id].f),move=acts.filter(a=>T.A[a.id].f).sort((a,b)=>T.A[a.id].es-T.A[b.id].es);
 const base=Object.fromEntries(fix.map(a=>[a.id,T.A[a.id].es])),total=acts.reduce((s,a)=>s+len[a.id],0),low=Math.ceil(total/T.end);
 for(let k=low;;k++){const day=load(base,len,T.end),s={...base};if(Math.max(...day)>k)continue;
  const put=i=>{if(i===move.length)return true;const a=move[i],{es,lf,t}=T.A[a.id];
   const from=Math.max(es,...a.after.map(b=>s[b]+len[b]));
   for(let x=from;x<=lf-t;x++){let ok=true;for(let d=x;d<x+t&&ok;d++)ok=day[d]<k;if(!ok)continue;
    for(let d=x;d<x+t;d++)day[d]++;s[a.id]=x;if(put(i+1))return true;for(let d=x;d<x+t;d++)day[d]--;delete s[a.id]}
   return false};
  if(put(0))return{k,s,low,total}}}
/* pairs where an activity starts before one that it depends on has finished */
const clash=(acts,s,len)=>acts.flatMap(a=>a.after.filter(b=>s[b]+len[b]>s[a.id]).map(b=>[a.id,b]));
/* new times for a project: one critical path, some floats, and a real saving to find in the workers step */
function fresh(acts,edges,old){for(let i=0;i<400;i++){const len=Object.fromEntries(acts.map(a=>[a.id,2+Math.floor(Math.random()*(a.t>7?11:7))])),T=times(edges,len);
  if(T.paths.length===1&&T.end<=36&&acts.some(a=>len[a.id]!==old[a.id])&&Object.values(T.A).filter(x=>x.f>0).length>=2){
   const es=Object.fromEntries(acts.map(a=>[a.id,T.A[a.id].es]));if(Math.max(...load(es,len,T.end))>level(acts,T,len).k||i>300)return len}}
 return old}
return{before,order,times,check,load,level,clash,fresh}})();

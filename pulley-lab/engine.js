/* The sums behind the pulley lab. No drawing here.
   PULLEY.solve(id, p) works out one run and returns
     a      acceleration of body A in its positive direction (0 when nothing moves)
     T      tension while the string is tight (the tow bar: negative means a push)
     F      friction on the block, positive when it acts up the slope or away from the pulley
     segs   the run in pieces of constant acceleration: {t0, t1, tight, A:{x,v,a}, B:{x,v,a}}, values at t0
     end    why the run stopped, slack = when the string went slack (or null)
   Positive directions. Pulleys: A towards the pulley (up, along the table, up the slope), B upwards. Tow bar: both forwards.
   Assumed throughout: light inextensible string, smooth light pulley, no bounce on landing, and
   the same coefficient of friction whether the block is still or sliding. */
(()=>{"use strict";
const g=9.8,EPS=1e-9;
/* slopes are kept as exact sines and cosines, so 3/4 and 5/12 give exact answers */
const ANGLES={"30":[.5,Math.sqrt(3)/2],"45":[Math.SQRT1_2,Math.SQRT1_2],"60":[Math.sqrt(3)/2,.5],"3/4":[.6,.8],"5/12":[5/13,12/13]};
/* room: how far the block can go before it meets the pulley */
const ROOM={table:1.9,slope:2.5};
const seg=(t0,t1,tight,A,B)=>({t0,t1,tight,A,B});
const at=(s,t)=>{const d=t-s.t0,f=b=>({x:b.x+b.v*d+b.a*d*d/2,v:b.v+b.a*d,a:b.a});return{A:f(s.A),B:f(s.B),tight:s.tight}};
function pulleys(id,p){
 const{m1,m2}=p,mu=p.mu||0,[s,c]=id==="slope"?ANGLES[p.ang]:[0,1],k=id==="movable"?2:1;
 let a=0,T=0,F=0;
 if(id==="hang"){a=(m2-m1)*g/(m1+m2);T=m1*(g+a)}
 if(id==="movable"){a=(2*m2-m1)*g/(m1+4*m2);T=m2*(g-2*a)}
 if(id==="table"||id==="slope"){const pull=m2*g-m1*g*s,lim=mu*m1*g*c;
  if(Math.abs(pull)<=lim+EPS){F=-pull;T=m2*g}
  else{F=pull>0?-lim:lim;a=(pull+F)/(m1+m2);T=m2*(g-a)}}
 if(Math.abs(a)<EPS)return{a:0,T,F,segs:[seg(0,0,true,{x:0,v:0,a:0},{x:0,v:0,a:0})],end:"still",slack:null,k};
 const h=p.h,up=a>0,dist=up?h/k:id==="movable"?h/2:h,t1=Math.sqrt(2*dist/Math.abs(a)),v=a*t1,x=up?dist:-dist;
 const segs=[seg(0,t1,true,{x:0,v:0,a},{x:0,v:0,a:-k*a})];
 /* the one that was falling has landed: the other carries on with a slack string */
 let r,end,dur;
 if(up){const dec=id==="hang"||id==="movable"?g:g*(s+mu*c);
  if(id==="hang"||id==="movable"){dur=2*v/g;end="tight"}
  else{const room=ROOM[id]-dist,stop=dec>EPS?v*v/(2*dec):Infinity;
   if(stop<=room){dur=v/dec;end="stops"}else{dur=dec>EPS?(v-Math.sqrt(v*v-2*dec*room))/dec:room/v;end="pulley"}}
  r=[{x,v,a:-dec},{x:-k*x,v:0,a:0}]}
 else{const w=-k*v;dur=2*w/g;end="tight";r=[{x,v:0,a:0},{x:-k*x,v:w,a:-g}]}
 segs.push(seg(t1,t1+dur,false,r[0],r[1]));
 return{a,T,F,segs,end,slack:t1,k,fall:dist,v:Math.abs(v),stops:up&&end==="stops"?v*v/(2*g*(s+mu*c)):null}}
function tow(p){const{m1,m2,R1,R2}=p,brake=p.mode==="brake",D=brake?-p.D:p.D,a=(D-R1-R2)/(m1+m2),T=m2*a+R2,u=brake?20:0;
 const both=(x,v,q)=>({x,v,a:q});
 if(brake){const t=-u/a;return{a,T,F:0,segs:[seg(0,t,true,both(0,u,a),both(0,u,a))],end:"stopped",slack:null,k:1,v:u}}
 if(!p.snap)return{a,T,F:0,segs:[seg(0,8,true,both(0,0,a),both(0,0,a))],end:"time",slack:null,k:1,v:8*a};
 const v=4*a,x=8*a,d=R2/m2,stop=v/d,dur=Math.min(8,stop);
 return{a,T,F:0,segs:[seg(0,4,true,both(0,0,a),both(0,0,a)),seg(4,4+dur,false,both(x,v,(D-R1)/m1),both(x,v,-d))],end:stop<=8?"trailer":"time",slack:4,k:1,v,stop}}
const solve=(id,p)=>{const r=id==="tow"?tow(p):pulleys(id,p);r.T1=r.segs[r.segs.length-1].t1;r.at=t=>{const s=r.segs.find(s=>t<s.t1)||r.segs[r.segs.length-1];return at(s,Math.min(t,s.t1))};return r};
globalThis.PULLEY={g,ANGLES,ROOM,solve};
})();

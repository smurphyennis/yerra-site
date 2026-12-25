/* The sums behind the bridge builder. No screen code here.
   The bridge is a flat pin-jointed truss, solved by the stiffness method. Units: metres, newtons, kilograms.
   The student draws one side. A real bridge has two sides the same, so each side takes half the load.
   A piece fails when it is pulled past its strength, squashed past its strength, or buckles (Euler's formula, pinned ends).
   BRIDGE.build(level, pieces) -> structure; .solve(structure, axle loads) -> forces; .test(...) drives a vehicle across. */
(()=>{"use strict";
const G=9.8,MAXLEN=6;
/* strength in N/mm2, E in N/mm2, A in mm2, I in mm4, kg per metre, price per metre of one side */
const MATS={
 wood:{ft:14.5,fc:21,E:11000,A:22500,I:150**4/12,kg:9.5,price:400},
 steel:{ft:275,fc:275,E:210000,A:1870,I:2.79e6,kg:14.7,price:900},
 heavy:{ft:275,fc:275,E:210000,A:4480,I:1.491e7,kg:35.1,price:2000},
 cable:{pull:645e3,E:100000,A:480,I:0,kg:4.2,price:500}};
const ROAD={ft:275,fc:275,E:210000,A:8000,kg:408};/* steel beams and deck for one side: very strong, and held straight by the deck */
/* axles: [metres behind the front axle, tonnes]; units: which axles each stiff part of the vehicle sits on */
const VEH={car:{axles:[[0,.8],[2.6,.7]],units:[[0,2.6]],over:[.9,.9]},
 bus:{axles:[[0,6.5],[6,11.5]],units:[[0,6]],over:[2.6,3]},
 truck:{axles:[[0,4],[4.4,8]],units:[[0,4.4]],over:[1.3,1.6]},
 artic:{axles:[[0,7],[3.7,11.5],[9.2,7],[10.5,7],[11.8,7.5]],units:[[0,3.7],[3.7,10.5]],over:[1.3,2.2]}};
for(const v of Object.values(VEH)){v.t=v.axles.reduce((s,a)=>s+a[1],0);v.len=v.axles[v.axles.length-1][0]}
const key=(x,y)=>x+","+y,dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const cap=(m,L)=>m==="cable"?{pull:MATS.cable.pull,push:0,bends:false}:(s=>{const crush=s.fc*s.A,euler=Math.PI**2*s.E*s.I/(L*1e3)**2;return{pull:s.ft*s.A,push:Math.min(crush,euler),bends:euler<crush}})(MATS[m]);

/* the joints a level offers: every second point of a 2 m grid */
const isRock=(lv,x,y)=>y<0&&(x===0||x===lv.w)&&lv.anchors.includes(y);
function grid(lv){const g=[];for(let y=lv.lo;y<=lv.hi;y+=2)for(let x=0;x<=lv.w;x+=2){if((x+y)/2%2)continue;if(y<0&&(x===0||x===lv.w)&&!isRock(lv,x,y))continue;g.push([x,y])}return g}
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const inside=(a,b,p)=>cross(a,b,p)===0&&dist(a,p)>0&&dist(b,p)>0&&Math.abs(dist(a,p)+dist(p,b)-dist(a,b))<1e-9;
const same=(p,q)=>p[0]===q[0]&&p[1]===q[1];
/* may this piece be added? returns "" or the reason why not */
function refuse(lv,list,a,b){if(same(a,b))return"same";if(dist(a,b)>MAXLEN)return"long";if(a[1]===0&&b[1]===0)return"road";
 for(const p of list){const col=cross(a,b,p.a)===0&&cross(a,b,p.b)===0;if(!col)continue;
  if((same(a,p.a)&&same(b,p.b))||(same(a,p.b)&&same(b,p.a)))return"there";
  if(inside(a,b,p.a)||inside(a,b,p.b)||inside(p.a,p.b,a)||inside(p.a,p.b,b))return"over"}return""}
const cost=list=>list.reduce((s,p)=>s+2*MATS[p.m].price*dist(p.a,p.b),0);

function build(lv,list){const nodes=[],at=new Map(),node=p=>{const k=key(...p);if(!at.has(k)){at.set(k,nodes.length);nodes.push({x:p[0],y:p[1],fx:false,fy:false})}return at.get(k)};
 const road=[];for(let x=0;x<=lv.w;x+=4)road.push(node([x,0]));
 nodes[road[0]].fx=nodes[road[0]].fy=true;nodes[road[road.length-1]].fy=true;
 const used=new Set();list.forEach(p=>{used.add(key(...p.a));used.add(key(...p.b))});
 const bars=[];for(let i=1;i<road.length;i++)bars.push({i:road[i-1],j:road[i],L:4,m:"road",id:-1});
 list.forEach((p,id)=>{const mid=[(p.a[0]+p.b[0])/2,(p.a[1]+p.b[1])/2],cut=used.has(key(...mid))||(mid[1]===0&&mid[0]%4===0)?[p.a,mid,p.b]:[p.a,p.b];
  for(let k=1;k<cut.length;k++)bars.push({i:node(cut[k-1]),j:node(cut[k]),L:dist(cut[k-1],cut[k]),m:p.m,id})});
 nodes.forEach(n=>{if(isRock(lv,n.x,n.y))n.fx=n.fy=true});
 return{lv,nodes,road,bars,gone:new Set()}}

/* loads: [[x, newtons on this side], ...]. Returns null if the shape can fold (a mechanism). */
function solve(S,loads){const N=S.nodes.length,live=S.bars.map((b,i)=>i).filter(i=>!S.gone.has(i));
 /* a piece held at one end only hangs loose and carries nothing */
 const deg=new Array(N).fill(0),loose=new Set();live.forEach(i=>{deg[S.bars[i].i]++;deg[S.bars[i].j]++});
 for(let more=true;more;){more=false;for(const i of live){if(loose.has(i))continue;const b=S.bars[i];for(const n of[b.i,b.j])if(deg[n]===1&&!S.nodes[n].fy){loose.add(i);deg[b.i]--;deg[b.j]--;more=true;break}}}
 const F=new Float64Array(2*N),act=live.filter(i=>!loose.has(i));
 for(const i of live){const b=S.bars[i],w=(b.m==="road"?ROAD.kg:MATS[b.m].kg)*b.L*G/2;F[2*b.i+1]-=w;F[2*b.j+1]-=w}
 for(const[x,f]of loads){if(x<0||x>S.lv.w)continue;const k=Math.min(S.road.length-2,Math.floor(x/4)),t=x/4-k;F[2*S.road[k]+1]-=f*(1-t);F[2*S.road[k+1]+1]-=f*t}
 const free=[];S.nodes.forEach((n,i)=>{if(!deg[i])return;if(!n.fx)free.push(2*i);if(!n.fy)free.push(2*i+1)});
 const n=free.length,pos=new Int32Array(2*N).fill(-1);free.forEach((d,i)=>{pos[d]=i});
 const geo=act.map(i=>{const b=S.bars[i],a=S.nodes[b.i],c=S.nodes[b.j],s=b.m==="road"?ROAD:MATS[b.m];return{i,cx:(c.x-a.x)/b.L,cy:(c.y-a.y)/b.L,k:s.E*s.A/b.L,d:[2*b.i,2*b.i+1,2*b.j,2*b.j+1],cable:b.m==="cable"}});
 const slack=new Set();let u=new Float64Array(2*N),force;
 for(let round=0;round<25;round++){const K=Array.from({length:n},()=>new Float64Array(n)),r=new Float64Array(n);
  for(const g of geo){const k=slack.has(g.i)?g.k*1e-6:g.k,v=[-g.cx,-g.cy,g.cx,g.cy];for(let a=0;a<4;a++){const p=pos[g.d[a]];if(p<0)continue;for(let b=0;b<4;b++){const q=pos[g.d[b]];if(q>=0&&q<=p)K[p][q]+=k*v[a]*v[b]}}}
  const dg=K.map((row,i)=>row[i]);for(let i=0;i<n;i++)r[i]=F[free[i]];
  for(let i=0;i<n;i++){for(let j=0;j<=i;j++){let s=K[i][j];for(let k=0;k<j;k++)s-=K[i][k]*K[j][k];if(i===j){if(!(s>dg[i]*1e-9))return null;K[i][i]=Math.sqrt(s)}else K[i][j]=s/K[j][j]}}
  for(let i=0;i<n;i++){for(let k=0;k<i;k++)r[i]-=K[i][k]*r[k];r[i]/=K[i][i]}
  for(let i=n-1;i>=0;i--){for(let k=i+1;k<n;k++)r[i]-=K[k][i]*r[k];r[i]/=K[i][i]}
  u=new Float64Array(2*N);free.forEach((d,i)=>{u[d]=r[i]});force=new Float64Array(S.bars.length);let change=false;
  for(const g of geo){const e=(u[g.d[2]]-u[g.d[0]])*g.cx+(u[g.d[3]]-u[g.d[1]])*g.cy;if(g.cable){if(e<0&&!slack.has(g.i)){slack.add(g.i);change=true}else if(e>0&&slack.has(g.i)){slack.delete(g.i);change=true}}force[g.i]=slack.has(g.i)?0:g.k*e}
  if(!change)break}
 for(const v of u)if(Math.abs(v)>.6)return null;/* only slack cables are holding it */
 let left=0,right=0;const R=new Float64Array(2*N);for(const g of geo){const f=force[g.i];R[g.d[1]]-=f*g.cy;R[g.d[3]]+=f*g.cy}
 S.nodes.forEach((nd,i)=>{if(nd.fy){const v=R[2*i+1]-F[2*i+1];if(nd.x===0)left+=v;else right+=v}});
 const use=S.bars.map((b,i)=>{const f=force[i];if(b.m==="road")return Math.abs(f)/(ROAD.ft*ROAD.A);const c=cap(b.m,b.L);return f>=0?f/c.pull:c.push?-f/c.push:0});
 return{u,force,use,left,right}}

/* each side of the bridge takes half of every axle */
const axles=(veh,front,scale=1)=>VEH[veh].axles.map(([d,t])=>[front-d,t*1e3*G/2*scale]);
const why=(S,i,f)=>{const b=S.bars[i];if(f>=0)return"pull";return b.m!=="road"&&cap(b.m,b.L).bends?"buckle":"push"};
/* break everything that is past its strength, again and again, until it holds (returns the answer) or folds (null) */
function settle(S,loads,broke){for(;;){const r=solve(S,loads);if(!r)return null;let w=-1;r.use.forEach((v,i)=>{if(v>1&&(w<0||v>r.use[w]))w=i});if(w<0)return r;
  S.gone.add(w);broke.push({bar:w,force:r.force[w],why:why(S,w,r.force[w])})}}
/* drive across in small steps, without breaking anything: the greatest use of each piece, and where */
function sweep(S,veh,scale=1){const peak=S.bars.map(()=>({use:0,force:0,at:0}));let worst={use:0,bar:-1,at:0};
 for(let x=0;x<=S.lv.w+VEH[veh].len;x+=.2){const r=solve(S,axles(veh,x,scale));if(!r)return null;r.use.forEach((v,i)=>{if(v>peak[i].use)peak[i]={use:v,force:r.force[i],at:x};if(v>worst.use)worst={use:v,bar:i,at:x}})}
 return{peak,worst}}

/* the fall: particles and sticks. Only for show, once the sums say it has folded. */
class Fall{constructor(S,u,veh,front,broke){const lv=S.lv;this.lv=lv;this.t=0;
  this.p=S.nodes.map((n,i)=>{const x=n.x+(u?u[2*i]:0),y=n.y+(u?u[2*i+1]:0);return{x,y,ox:x,oy:y,w:n.fx?0:1,roll:n.fy&&!n.fx}});this.s=[];this.road=[];this.wet=0;
  const cut=new Set(broke.map(b=>b.bar));
  S.bars.forEach((b,i)=>{if(cut.has(i)){const A=this.p[b.i],B=this.p[b.j],mx=(A.x+B.x)/2,my=(A.y+B.y)/2;for(const e of[b.i,b.j]){const k=this.p.length;this.p.push({x:mx,y:my-.15,ox:mx,oy:my,w:1.5});this.s.push({i:e,j:k,L:b.L/2,bar:i,m:b.m})}}else this.s.push({i:b.i,j:b.j,L:b.L,bar:i,m:b.m})});
  S.bars.forEach((b,i)=>{if(b.m==="road"&&!cut.has(i))this.road.push([b.i,b.j])});
  this.v=null;if(veh){const at=[...new Set(VEH[veh].units.flat())];this.v=at.map(d=>{const x=front-d,y=this.top(x)??0;return{x,y,ox:x-.05,oy:y,w:.12,d}});for(let k=1;k<this.v.length;k++)this.s.push({v:k,L:at[k]-at[k-1]})}}
 top(x){if(x<=0||x>=this.lv.w)return 0;for(const[i,j]of this.road){const a=this.p[i],b=this.p[j],lo=Math.min(a.x,b.x),hi=Math.max(a.x,b.x);if(x>=lo&&x<=hi&&hi>lo)return a.y+(b.y-a.y)*(x-a.x)/(b.x-a.x)}return null}
 ground(q){const{w,bed}=this.lv;if(q.y<bed)q.y=bed;if(q.w&&q.y<0){if(q.x<0){if(-q.x<-q.y)q.x=0;else q.y=0}else if(q.x>w){if(q.x-w<-q.y)q.x=w;else q.y=0}}}
 step(){const h=1/120,all=this.v?[...this.p,...this.v]:this.p;this.t+=h;
  for(const q of all){if(!q.w)continue;const wet=q.y<this.lv.water,d=wet?.93:.999,vx=(q.x-q.ox)*d,vy=(q.y-q.oy)*d;q.ox=q.x;q.oy=q.y;q.x+=vx;q.y+=vy-(wet?3:G)*h*h}
  for(let k=0;k<24;k++){for(const s of this.s){const a=s.v?this.v[s.v-1]:this.p[s.i],b=s.v?this.v[s.v]:this.p[s.j],dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy)||1e-6;if(s.m==="cable"&&L<s.L)continue;const W=a.w+b.w;if(!W)continue;const c=(L-s.L)/L/W;a.x+=dx*c*a.w;a.y+=dy*c*a.w;b.x-=dx*c*b.w;b.y-=dy*c*b.w}
   if(this.v)for(const q of this.v)for(const[i,j]of this.road){const a=this.p[i],b=this.p[j];if(q.x<Math.min(a.x,b.x)||q.x>Math.max(a.x,b.x)||Math.abs(b.x-a.x)<.3)continue;const t=(q.x-a.x)/(b.x-a.x),y=a.y+(b.y-a.y)*t,g=y-q.y;if(g<=0||g>1.2)continue;const wa=a.w*(1-t),wb=b.w*t,W=q.w+wa*(1-t)+wb*t;q.y+=g*q.w/W;a.y-=g*wa/W;b.y-=g*wb/W}
   for(const q of this.p){if(q.roll&&q.x>this.lv.w-.5&&q.y<0&&q.y>-1)q.y=0;this.ground(q)}if(this.v)this.v.forEach(q=>this.ground(q))}}}
const api={G,MATS,ROAD,VEH,MAXLEN,grid,refuse,cost,build,solve,settle,sweep,axles,cap,dist,why,isRock,Fall};
if(typeof module!=="undefined")module.exports=api;else window.BRIDGE=api})();

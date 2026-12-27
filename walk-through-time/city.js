/* Walk through time: Dublin itself. Metres, measured from the south end of Capel Street: x is east, z is south.
   Scenes: 0 = 841, 1 = 1275, 2 = 1800, 3 = May 1916. Real places are put where they stand (or stood) on the map;
   ordinary houses are filled in along the real streets. ev: 3 known, 2 likely, 1 guess. */
window.WTCity=()=>{"use strict";
const{TILE:K,Build}=WTKit;
const X0=-850,X1=1100,Z0=-950,Z1=950,CELL=10,NX=(X1-X0)/CELL+1,NZ=(Z1-Z0)/CELL+1;
const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,sm=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,pick=a=>a[rnd()*a.length|0],vary=(c,k)=>{const d=1+(rnd()-.5)*k,f=s=>cl(Math.round((c>>s&255)*d),0,255);return f(16)<<16|f(8)<<8|f(0)};
const line=(p,x)=>{if(x<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(x<=p[i][0])return lerp(p[i-1][1],p[i][1],(x-p[i-1][0])/(p[i][0]-p[i-1][0]));return p[p.length-1][1]};
/* the two banks of the Liffey */
const S0=[[-850,35],[-640,45],[-400,55],[-215,50],[-60,45],[100,30],[300,-20],[500,-120],[700,-150],[1100,-60]],S1=[[-850,20],[-640,5],[-345,0],[-215,-2],[-110,-15],[-60,0],[100,40],[300,-15],[500,-130],[900,-60],[1100,-40]],
S2=[[-850,-8],[-644,-9],[-345,-21],[-75,-43],[226,-119],[491,-229],[737,-296],[876,-292],[1100,-285]],
N0=[[-850,-75],[-644,-80],[-345,-115],[-75,-160],[226,-240],[491,-375],[737,-440],[876,-470],[1100,-520]],N1=[[-850,-70],[-644,-62],[-345,-92],[-75,-150],[226,-225],[491,-360],[737,-440],[876,-470],[1100,-520]],
N2=[[-850,-60],[-644,-57],[-345,-69],[-75,-91],[226,-170],[491,-282],[737,-347],[876,-357],[1100,-380]];
const SOUTH=[S0,S1,S2,S2],NORTH=[N0,N1,N2,N2];
const shore=(e,x,z)=>Math.max(z-line(SOUTH[e],x),line(NORTH[e],x)-z); /* metres inland; minus is in the river */
const segD=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=cl(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz));return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)};
const pathD=(x,z,p)=>{let m=1e9;for(let i=1;i<p.length;i++)m=Math.min(m,segD(x,z,p[i-1],p[i]));return m};
const PODDLE=[[-400,950],[-375,640],[-385,480],[-330,365],[-230,340],[-120,335],[10,310],[62,230],[66,120],[62,20]];
const noise=(x,z)=>Math.sin(x*.021+z*.013)*.5+Math.sin(x*.047-z*.038)*.3+Math.sin(z*.083+x*.061)*.2;
const pool=(e,x,z)=>Math.hypot((x-12)/(e?52:82),(z-312)/(e?36:62));
function raw(e,x,z){let h;const d=shore(e,x,z);
 if(z>line(S2,x)-60&&d>-400&&z>line(NORTH[e],x)){const crest=x<-60?1:sm(120,-60,x);h=4+13*crest*Math.exp(-(((z-180)/(z<180?95:115))**2))+sm(380,900,z)*9+sm(300,900,x)*1}else h=3.5+sm(-300,-950,z)*9;
 if(e<2)h+=noise(x,z)*1.1;
 if(e===1)h+=11*sm(34,6,Math.hypot(x-398,z-150));                      /* the Thingmote mound */
 if(e<2){h=lerp(-2.6,Math.max(h,1.6),d<0?0:sm(0,e?26:42,d)*.72+.28*sm(0,8,d));if(d<=0)h=lerp(-.9,-3.4,sm(0,-26,d));
  const p=pathD(x,z,PODDLE),w=e?5:7;if(h>-1&&p<w+14)h=Math.min(h,lerp(-1.2,h,sm(w-3,w+14,p)));const q=pool(e,x,z);if(q<1.5)h=Math.min(h,lerp(-2,h,sm(.86,1.5,q)));
  if(e===1){const m=pathD(x,z,[[-335,308],[-225,325],[-130,308],[-60,300]]);if(m<16)h=Math.min(h,lerp(-1,h,sm(4,16,m)))}}
 else h=d>0?Math.max(h,3.2):-3.4;
 return h}
const H=[0,1,2,3].map(e=>{const a=new Float32Array(NX*NZ);if(e===3)return null;for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++)a[j*NX+i]=raw(e,X0+i*CELL,Z0+j*CELL);return a});H[3]=H[2];
/* the ground's height, on the same triangles that are drawn */
const ground=(e,x,z)=>{const u=cl((x-X0)/CELL,0,NX-1.001),v=cl((z-Z0)/CELL,0,NZ-1.001),i=u|0,j=v|0,f=u-i,g=v-j,a=H[e],p=j*NX+i;return f+g<1?a[p]+(a[p+1]-a[p])*f+(a[p+NX]-a[p])*g:a[p+NX+1]+(a[p+NX]-a[p+NX+1])*(1-f)+(a[p+1]-a[p+NX+1])*(1-g)};

/* ---- streets: [first scene, last scene, half width, points, style] ---- */
const ST=[
[1,3,5,[[-850,186],[-600,168],[-520,172],[-400,176],[-290,198],[-200,192],[-118,187]],"main"],
[1,3,4.5,[[-600,172],[-640,210],[-612,560]]],[1,3,4.5,[[-330,198],[-335,300],[-365,480],[-365,640],[-345,700]]],[1,3,4,[[-240,198],[-225,310],[-215,640]]],
[1,3,4,[[-236,184],[-225,110],[-190,45],[-180,-2]]],[1,3,4,[[-338,160],[-338,108],[-345,2]]],[1,3,3.5,[[-592,72],[-345,66],[-215,72]]],[1,3,4,[[-600,160],[-615,95],[-642,12]]],
[1,1,4,[[-22,118],[60,102],[250,60],[380,45]]],[2,3,8,[[-120,150],[-22,112],[60,95],[250,52],[385,40],[452,50]],"main"],
[1,3,4,[[-650,-85],[-680,-400],[-690,-700]]],[1,1,3.5,[[-648,-150],[-430,-170],[-230,-190]]],[1,3,3.5,[[90,95],[90,330],[70,600],[60,900]]],[1,3,3.5,[[-150,372],[90,352],[250,340]]],
[2,3,4,[[-160,12],[100,-28],[300,-70],[420,-105]]],[2,3,7,[[-73,-36],[-50,96]]],[2,3,7,[[-76,-98],[-100,-400],[-120,-690]],"main"],[2,3,6,[[-92,-400],[130,-455],[418,-524]],"main"],[2,3,5,[[-82,-250],[150,-312],[452,-384]]],[2,3,8,[[470,-389],[770,-452]]],
[2,3,23,[[482,-296],[412,-545],[339,-840]],"grand"],[2,3,12,[[476,-212],[444,-14]],"main"],[2,3,9,[[506,-212],[560,-70]]],[2,3,20,[[395,50],[452,60]]],[2,3,6,[[422,96],[372,330],[330,560]],"main"],[2,3,7,[[452,122],[770,164]]],
[2,3,4.5,[[250,72],[240,520]]],[2,3,5,[[570,-112],[950,-150]]],[2,3,6,[[-110,-700],[110,-770],[322,-846]]],[2,3,6,[[640,-430],[560,-790]]],[2,3,7,[[442,-536],[580,-580],[860,-645]]],[2,3,8,[[840,-470],[760,-820]]],
[2,3,4,[[-655,-200],[-105,-205]]],[2,3,4,[[-285,-90],[-300,-570]]],[2,3,5,[[-688,-480],[-112,-560]]],[2,3,4,[[112,-318],[62,-745]]],[2,3,4,[[192,-195],[200,-462]]],[2,3,5,[[302,-506],[262,-812]]],
[2,3,5,[[-832,196],[-800,620]]],[2,3,5,[[-800,625],[-365,650]]],[2,3,5,[[-345,700],[60,712],[330,690]]],[2,3,4,[[-215,520],[70,545]]],[2,3,4,[[-480,-90],[-480,-480]]],[2,3,4,[[-600,250],[-360,440]]],
[2,3,5,[[340,-845],[560,-800],[760,-820]]],[2,3,6,[[470,220],[420,560]]],[2,3,5,[[640,170],[620,560]]],[2,3,6,[[330,575],[760,590]]]];
const quay=(s,off)=>s.filter(p=>p[0]<=900).map(p=>[p[0],p[1]+off]);
ST.push([2,3,7,quay(S2,8),"quay"],[2,3,7,quay(N2,-8),"quay"]);

/* ---- what stands where: 2 m squares ---- */
const GW=(X1-X0)/2,GH=(Z1-Z0)/2,occ=[0,1,2,3].map(()=>new Uint8Array(GW*GH)),road=[0,1,2,3].map(()=>new Uint8Array(GW*GH));
const cell=(x,z)=>{const i=(x-X0)/2|0,j=(z-Z0)/2|0;return i<0||j<0||i>=GW||j>=GH?-1:j*GW+i};
const cover=(x,z,a,w,d,f)=>{const c=Math.cos(a),s=Math.sin(a),nu=Math.ceil(w/1.8),nv=Math.ceil(d/1.8);for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const u=(i/nu-.5)*w,v=(j/nv-.5)*d,k=cell(x+u*c+v*s,z-u*s+v*c);if(f(k)===false)return false}return true};
const mark=(s,e,x,z,a,w,d)=>{for(let q=s;q<=e;q++)cover(x,z,a,w,d,k=>{if(k>=0)occ[q][k]=1})};
const free=(s,e,x,z,a,w,d)=>{for(let q=s;q<=e;q++)if(!cover(x,z,a,w,d,k=>k>=0&&!occ[q][k]&&!road[q][k]))return false;return true};
const wet=(e,x,z,a,w,d)=>{const c=Math.cos(a),s=Math.sin(a);for(const[u,v]of[[-1,-1],[1,-1],[1,1],[-1,1]])if(ground(e,x+u*w/2*c+v*d/2*s,z-u*w/2*s+v*d/2*c)<1.2)return true;return false};
for(const[s,e,w,p]of ST)for(let q=s;q<=e;q++)for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);cover((a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(-(b[1]-a[1]),b[0]-a[0]),L+w,w*2-1,k=>{if(k>=0)road[q][k]=1})}

const B=new Build();
/* put the frame down on the ground, reserve the space */
const put=(s,e,x,z,a,w,d,pad=0)=>{const c=Math.cos(a),n=Math.sin(a);let y=1e9;for(const[u,v]of[[0,0],[-1,-1],[1,-1],[1,1],[-1,1]])y=Math.min(y,ground(s,x+u*w/2*c+v*d/2*n,z-u*w/2*n+v*d/2*c));B.at(x,y,z,a).era(s,e);if(w)mark(s,e,x,z,a,w+pad,d+pad);return B};

/* ---- parts used by the big stone buildings ---- */
const STONE=0xd9d2c1,GRAN=0xb9b7b0,LEAD=0x6f7c80,COPPER=0x7fa692,SLATE=0x59636e;
const portico=(x,z,w,h,d,n,col=STONE)=>{for(let i=0;i<=2;i++)B.box(x,i*.35,z+d/2+.9-i*.45,w+1.6-i*.4,.35,d+.4,0,col);const r=w/n*.17;for(let i=0;i<n;i++){const u=x-w/2+w*(i+.5)/n;B.cyl(u,1.05,z+d-r,r,r*.85,h-1.6,10,0,col);B.box(u,1.05,z+d-r,r*2.6,.4,r*2.6,0,col);B.box(u,h-.9,z+d-r,r*2.7,.5,r*2.7,0,col)}
 B.box(x,h-.4,z+d/2,w+.6,1.8,d+.6,0,col);B.roof(x,h+1.4,z+d/2,w+.6,w*.16,d+.6,0,col,0,col,1,.3)};
const dome=(x,y,z,r,drum,col,win=1,dc=STONE)=>{B.cyl(x,y,z,r,r,drum,20,0,dc);if(win)for(let i=0;i<16;i++){const a=i/16*6.283;B.cyl(x+Math.cos(a)*(r+.5),y,z+Math.sin(a)*(r+.5),.45,.4,drum,6,0,dc)}B.cyl(x,y+drum,z,r+1.2,r+1.2,.9,20,0,dc);B.ball(x,y+drum+.9,z,r,20,12,col,.85,1);B.cyl(x,y+drum+r*.83,z,1.3,1.1,2.4,8,0,dc);B.ball(x,y+drum+r*.83+2.6,z,1.1,8,6,col)};
const crenel=(x0,z0,x1,z1,y,h,t,col,tile=K.rubble)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/9)),a=Math.atan2(-(z1-z0),x1-x0);for(let i=0;i<n;i++){const f=(i+.5)/n,x=lerp(x0,x1,f),z=lerp(z0,z1,f);const g=ground(1,x,z);B.at(x,Math.max(g,.5)-.6,z,a);B.box(0,0,0,L/n+.15,h+.6,t,tile,col);for(let k=0;k<4;k++)B.box((k-1.5)*L/n/4,h+.6,t/2-.25,L/n/8,1.1,.5,0,vary(col,.1));mark(B.s,B.e,x,z,a,L/n,t)}};
const tower=(x,z,r,h,col,cone=0,e0=1,e1=1)=>{put(e0,e1,x,z,0,r*1.8,r*1.8);const n=14;for(let j=0;j<4;j++)B.cyl(0,-2+(h+2)*j/4,0,r*(1.06-.015*j),r*(1.045-.015*j),(h+2)/4,n,K.rubble,col,j===3);if(cone){B.cyl(0,h,0,r+.7,0,r*1.2,n,K.slate,SLATE)}else for(let i=0;i<n;i+=2){const a=(i+.5)/n*6.283;B.cyl(Math.cos(a)*r*.9,h,Math.sin(a)*r*.9,.7,.7,1.2,4,0,col)}for(let i=0;i<4;i++){const a=i*1.57+.5;B.box(Math.cos(a)*r*1.0,h*.6,Math.sin(a)*r*1.0,.35,2,.35,0,0x201c18)}};

/* ================= 841 ================= */
B.ev=1;
const D_BANK=[[-66,262],[-74,218],[-48,178],[0,166],[40,178]];             /* the camp: a bank and fence, open to the pool */
for(let i=1;i<D_BANK.length;i++){const a=D_BANK[i-1],b=D_BANK[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/6),g=Math.atan2(-(b[1]-a[1]),b[0]-a[0]);for(let k=0;k<n;k++){if(i===3&&k===4)continue;const f=(k+.5)/n,x=lerp(a[0],b[0],f),z=lerp(a[1],b[1],f);put(0,0,x,z,g,L/n,5);
 const w=L/n+.6;B.quad([-w/2,-.5,3.4],[w/2,-.5,3.4],[w/2,2,.8],[-w/2,2,.8],K.debris,0x7d6a42);B.quad([w/2,-.5,-3.4],[-w/2,-.5,-3.4],[-w/2,2,-.8],[w/2,2,-.8],K.debris,0x7d6a42);B.quad([-w/2,2,.8],[w/2,2,.8],[w/2,2,-.8],[-w/2,2,-.8],0,0x8a7550);for(let q=0;q<9;q++){const hh=1.9+rnd()*.35;B.cyl(-w/2+w*(q+.5)/9,1.9,0,.34,.3,hh,5,K.planks,0x8b6a45,0);B.cyl(-w/2+w*(q+.5)/9,1.9+hh,0,.3,.02,.35,5,0,0xa98658)}}}
const hut=(s,e,x,z,a,w,d,wall,roof,ev,door=1)=>{B.ev=ev;put(s,e,x,z,a,w,d);const h=1.7;B.box(0,-1,0,w,h+1,d,wall,0xb39a72);B.roof(0,h,0,w,d*.62,d,K.thatch,roof,K.planks,0x9b7b50,0,.55);if(door)B.box(w*.12,0,d/2+.02,1,1.55,.1,0,0x2a1e15);B.bar([-w/2-.6,h+d*.62,0],[w/2+.6,h+d*.62,0],.1,0x6b5335)};
[[-42,232,.2],[-28,206,-.3],[-2,196,.1],[24,206,.5],[-46,212,1.5],[-12,226,.15],[20,232,-.2]].forEach(p=>hut(0,0,p[0],p[1],p[2],8.5,4.8,K.wattle,vary(0xb79a5c,.2),1));
[[36,212,.3],[38,226,-.3],[-32,244,.1],[4,240,.6]].forEach(([x,z,a])=>{B.ev=1;put(0,0,x,z,a,4,4);B.roof(0,0,0,4.2,2.9,4.4,0,vary(0xd9caa4,.1),0,0xcdbb90,1,.1);for(const q of[-2.3,2.3]){B.bar([-1.3,0,q],[.35,3.4,q],.06,0x5f4629);B.bar([1.3,0,q],[-.35,3.4,q],.06,0x5f4629)}});
/* longships */
const ship=(o)=>{const L=o.len,W=o.beam,D=o.deep,n=14,col=o.col||0x8a5a33,P=(i,j)=>{const t=i/n*2-1,w=W/2*Math.sqrt(Math.max(0,1-Math.abs(t)**2.6)),y=Math.abs(t)**3.2*(o.rise||1.7),q=j/4,s=Math.sin(q*1.57);return[t*L/2,y-D*(1-q**1.4)*(1-Math.abs(t)**4),w*(.12+.88*s)]};
 for(let i=0;i<n;i++)for(let j=0;j<4;j++){const a=P(i,j),b=P(i+1,j),c=P(i+1,j+1),d=P(i,j+1),k=j%2?col:vary(col,.0);const c2=j%2?col:((col>>1)&0x7f7f7f)+0x2a1a10;for(const s of[1,-1])B.quad([a[0],a[1],a[2]*s],[b[0],b[1],b[2]*s],[c[0],c[1],c[2]*s],[d[0],d[1],d[2]*s],K.hull,c2)}
 for(let i=1;i<n-1;i++){const a=P(i,3),b=P(i+1,3);B.quad([a[0],a[1]-.05,-a[2]],[b[0],b[1]-.05,-b[2]],[b[0],b[1]-.05,b[2]],[a[0],a[1]-.05,a[2]],K.planks,0x9b7a52)}
 return P};
const longship=(e,x,z,a,y,o={})=>{B.ev=o.ev||2;B.at(x,y,z,a).era(e,e);const L=o.len||22,P=ship({len:L,beam:3.6,deep:1.3,rise:1.9,col:0x8a5a33});
 for(const s of[-1,1]){B.bar([s*L*.495,1.5,0],[s*(L*.5+.7),3.1,0],.14,0x6e4526);B.bar([s*(L*.5+.7),3.1,0],[s*(L*.5+.35),3.75,0],.13,0x6e4526);B.ball(s*(L*.5+.12),3.72,0,.22,6,4,0x6e4526)}
 for(let i=3;i<12;i++){const p=P(i,4);for(const s of[-1,1]){const c=[0xc8a33a,0x9c2f27,0x2c3f55,0xe0d8c3][(i+(s>0))%4];B.leg=0;const q=[p[0],p[1]+.05,p[2]*s+s*.09];for(let k=0;k<10;k++){const A=k/10*6.283,C=(k+1)/10*6.283;B.tri([q[0]+Math.cos(A)*.44,q[1]+Math.sin(A)*.44,q[2]],[q[0]+Math.cos(C)*.44,q[1]+Math.sin(C)*.44,q[2]],[q[0],q[1],q[2]+s*.12],0,c)}B.ball(q[0],q[1],q[2]+s*.1,.12,6,4,0x9aa0a4)}}
 if(o.mast!==0){B.bar([0,-.4,0],[0,9.5,0],.13,0x7a5833);B.bar([-.1,8.7,-4.6],[-.1,8.7,4.6],.09,0x7a5833);if(o.sail){for(let i=0;i<6;i++){const f=k=>[-.15-Math.sin(k/6*3.14)*1.1,8.6-k*1.05];const[p,q]=f(i),[r,s]=f(i+1);B.quad([r,s,-4.4],[r,s,4.4],[p,q,4.4],[p,q,-4.4],K.sail,0xffffff)}}else B.bar([-.1,8.45,-4.3],[-.1,8.45,4.3],.24,0xd8cba6);for(const s of[-1,1])B.bar([0,9.3,0],[s*L*.46,1.4,0],.025,0x3c2f22)}};
longship(0,-2,290,.12,.35);longship(0,6,304,.05,.35,{len:24});longship(0,20,322,-.1,.35,{mast:0});longship(0,64,300,1.2,.35,{len:20});longship(0,-38,322,.5,.35,{mast:0,len:18});longship(0,30,-30,.35,.4,{sail:1,len:26});longship(0,150,-70,.42,.4,{sail:1});longship(0,-90,-12,.1,.4,{});longship(0,360,-160,.45,.4,{sail:1,len:26});
/* the monastery */
B.ev=1;for(let i=0;i<34;i++){const a=i/34*6.283;if(i===25||i===26)continue;const x=-120+Math.cos(a)*62,z=478+Math.sin(a)*52;put(0,0,x,z,-a+1.57,12,3);B.box(0,-.6,0,12.4,1.9,2.6,K.debris,0x6f7d43);B.box(0,1.3,0,12.2,.5,1.4,0,0x5f7a3a)}
B.ev=2;put(0,0,-120,470,0,10,6.5);B.box(0,-1,0,9,4.2,5.6,K.planks,0x8d6b45);B.roof(0,3.2,0,9,4.6,5.6,K.planks,0x7a5a38,K.planks,0x8d6b45,0,.4);B.box(-4.52,0,0,.08,2.2,1.2,0,0x2a1e15);for(const s of[-1,1]){B.bar([s*4.6,-.5,2.9],[s*4.6,8.6,-.4],.13,0x5d432a);B.bar([s*4.6,-.5,-2.9],[s*4.6,8.6,.4],.13,0x5d432a)}
B.ev=1;[[-150,498],[-138,512],[-96,508],[-84,484],[-90,450],[-150,452],[-112,440]].forEach(([x,z])=>{put(0,0,x,z,0,5,5);B.cyl(0,-.6,0,2.5,2.4,2.3,10,K.wattle,0xb39a72,0);B.cyl(0,1.7,0,3,0,2.9,10,K.thatch,vary(0xb0924f,.2));B.box(0,0,2.45,.8,1.4,.12,0,0x2a1e15)});
const cross=(x,z,s)=>{B.at(x,ground(0,x,z),z,0).era(0,0);B.box(0,-.4,0,.9*s,.8*s,.7*s,K.ashlar,0xb7b2a5);B.box(0,.4*s,0,.4*s,2.7*s,.3*s,K.ashlar,0xb7b2a5);B.box(0,2.1*s,0,1.5*s,.4*s,.3*s,K.ashlar,0xb7b2a5);for(let i=0;i<12;i++){const a=i/12*6.283;B.box(Math.cos(a)*.55*s,2.3*s+Math.sin(a)*.55*s-.08,0,.24*s,.17*s,.2*s,0,0xb7b2a5)}};cross(-104,474,1.1);
/* the ford of hurdles */
B.ev=2;for(let i=0;i<30;i++){const z=lerp(50,-84,i/29),x=-630-i*.6+Math.sin(i)*.7;B.at(x,.12,z,.1*Math.sin(i*2)).era(0,0);B.box(0,-.14,0,4.6,.18,4.9,K.wattle,vary(0x8c7146,.2));for(const s of[-2.2,2.2])B.cyl(s,-2,1.5,.09,.07,2.7,5,0,0x4f3b24)}
/* woods */
const tree=(e0,e1,x,z,k,ev)=>{const g=ground(e0,x,z);if(g<1.4)return;for(let q=e0;q<=e1;q++){const c=cell(x,z);if(c<0||occ[q][c]||road[q][c])return}B.ev=ev;B.at(x,g,z,rnd()*6).era(e0,e1);const h=(5+rnd()*5)*k,c=vary(pick([0x4f6f2f,0x5d7a35,0x436329,0x6b7f3a]),.2);B.cyl(0,-.5,0,.28*k,.18*k,h*.5,4,0,0x5b4630,0);B.ball(0,h*.66,0,h*.36,6,3,c,1.1);if(rnd()<.6)B.ball(h*.19,h*.5,h*.1,h*.25,5,3,vary(c,.15),.95)};
for(let i=0;i<2600;i++){const x=lerp(X0+10,X1-10,rnd()),z=lerp(Z0+10,Z1-10,rnd());if(noise(x*.35+90,z*.35)+rnd()*.5<.1)continue;if(Math.hypot(x+10,z-240)<120||Math.hypot(x+120,z-478)<74||pathD(x,z,[[-620,60],[-560,180],[-200,190]])<16)continue;tree(0,0,x,z,1.5,1)}
for(let i=0;i<620;i++){const x=lerp(X0+10,X1-10,rnd()),z=lerp(Z0+10,Z1-10,rnd());if(noise(x*.35+90,z*.35)+rnd()*.5<.35||(x>-660&&x<30&&z>10&&z<310))continue;tree(1,1,x,z,1,1)}

/* ================= 1275 ================= */
/* the castle */
B.ev=3;const CS=0xb3aa98,cw=[[-130,185],[10,172],[12,262],[-130,285]];tower(-130,185,8,19,CS);tower(10,172,8,19,CS);tower(-130,285,8.5,21,CS);B.dl=.2;tower(12,262,8.6,22,CS,0,1,3);
B.ev=2;B.era(1,1);crenel(-122,184,-78,180,0,11,2.6,CS);crenel(-52,178,2,173,0,11,2.6,CS);crenel(11,180,12,254,0,11,2.6,CS);crenel(4,264,-122,284,0,11,2.6,CS);crenel(-130,277,-130,193,0,11,2.6,CS);tower(-74,180,5.4,16,CS);tower(-56,178,5.4,16,CS);
put(1,1,-65,180,0,9,8);B.box(0,6,0,12,9,8,K.rubble,CS);B.box(0,0,3.6,6.4,6,.6,K.planks,0x4b3421);for(let i=0;i<7;i++)B.box(-3+i,0,4.1,.18,6,.18,0,0x2c2622);
B.ev=2;put(1,1,-64,252,.1,36,13);B.bays(0,-1,0,34,10,12,8.5,K.lancet,0xc6bba4);B.roof(0,9,0,34,7,12,K.slate,0x6b6a63,K.rubble,0xc6bba4);[[-100,220,1.5],[-20,215,1.6]].forEach(([x,z,a])=>hut(1,1,x,z,a,13,6,K.wattle,0xa98d52,1));
B.ev=1;put(1,1,-62,163,0,9,20);B.box(0,-.2,0,6,.5,24,K.planks,0x8b6a45);
/* the city wall, its gates and towers */
B.ev=3;B.era(1,1);const WALL=0xa9a192,W=[[-138,290],[-216,304]],go=(p,h=7.5)=>{B.era(1,1);for(let i=1;i<p.length;i++)crenel(...p[i-1],...p[i],0,h,2.2,WALL)};
go(W);go([[-234,304],[-326,296]]);go([[-344,292],[-430,262],[-520,212],[-590,182]]);go([[-612,158],[-636,100]]);go([[-646,82],[-652,30],[-650,18]],7);go([[-632,34],[-500,32],[-354,27]],7);go([[-336,26],[-215,24],[-192,22]],7);go([[-170,22],[-112,16]],7);go([[-102,20],[-34,106]],7);go([[-18,122],[4,164]],7);go([[-630,92],[-520,95]],7.5);go([[-510,95],[-348,86]],7.5);
const gate=(x,z,a,w,h,t=5,arch=3.4,ev=2)=>{B.ev=ev;put(1,1,x,z,a,0,0);mark(1,1,x-Math.cos(a)*(w/4+arch/4),z+Math.sin(a)*(w/4+arch/4),a,w/2-arch/2,t);mark(1,1,x+Math.cos(a)*(w/4+arch/4),z-Math.sin(a)*(w/4+arch/4),a,w/2-arch/2,t);const s=(w-arch)/2;for(const k of[-1,1])B.box(k*(arch/2+s/2),-1,0,s,h+1,t,K.rubble,WALL);B.box(0,4.2,0,arch,h-4.2,t,K.rubble,WALL);for(const k of[-1,1])B.quad([k*arch/2,3,t/2+.02],[k*arch/2,4.3,t/2+.02],[k*.4,4.3,t/2+.02],[k*.4,4.2,t/2+.02],0,0xc4bba8);for(let i=0;i<5;i++)for(const k of[-1,1])B.box(-w/2+w*(i+.5)/5,h,k*(t/2-.3),w/11,1.1,.5,0,WALL)};
gate(-600,170,1.35,15,14);gate(-225,305,0,13,11);gate(-335,296,.05,14,12);gate(-640,91,-1.4,11,10);gate(-26,114,.9,12,12);gate(-515,95,0,12,11,5,3.6,3);gate(-345,27,0,11,9);gate(-181,22,0,10,9);gate(-641,26,.1,11,11);
mark(1,1,-515,80,0,22,16);
B.ev=3;tower(-107,14,6.2,12,WALL);B.ev=2;tower(-430,262,6,11,WALL);tower(-520,212,5.5,11,WALL);tower(-652,24,5,11,WALL);tower(-440,30,4.5,10,WALL);
/* churches */
const church=(s,e,x,z,a,o)=>{B.ev=o.ev||2;const L=o.len,w=o.w,h=o.h,c=o.col||0xc3b9a4,r=o.roof||0x67685f;put(s,e,x,z,a,L,o.tr||w,2);B.bays(0,-1,0,L,h+1,w,w>9?6:5,K.lancet,c);B.roof(0,h,0,L,w*.62,w,K.slate,r,K.ashlar,c);
 if(o.aisle){for(const k of[-1,1]){B.bays(0,-1,k*(w/2+2.6),L-6,h*.5+1,5.2,6,K.lancet,c);B.quad([-L/2+3,h*.5,k*(w/2+5.2)],[L/2-3,h*.5,k*(w/2+5.2)],[L/2-3,h*.68,k*w/2],[-L/2+3,h*.68,k*w/2],K.slate,r)}}
 if(o.tr){B.bays(o.tx||0,-1,0,w*.9,h+1,o.tr,w*.45,K.lancet,c);B.roof(o.tx||0,h,0,w*.9,w*.55,o.tr,K.slate,r,K.ashlar,c,1)}
 if(o.tower){const[tx,tz,tw,th]=o.tower;for(let i=0;i<Math.round(th/tw);i++)B.box(tx,-1+(th+1)*i/Math.round(th/tw),tz,tw,(th+1)/Math.round(th/tw),tw,i===Math.round(th/tw)-1?K.lancet:K.ashlar,c);for(const u of[-1,1])for(const v of[-1,1])B.box(tx+u*tw*.42,th,tz+v*tw*.42,tw*.16,2.2,tw*.16,0,c)}};
church(1,3,-300,158,0,{len:50,w:11,h:15,aisle:1,tr:34,tx:8,tower:[8,0,11,30],ev:2});
church(1,3,-290,612,0,{len:84,w:11,h:16,aisle:1,tr:42,tx:12,tower:[-38,-10,11,33],ev:2});B.ev=3;B.at(-328,ground(1,-290,612),602,0).era(2,3);B.cyl(0,33,0,5.2,0,28,8,0,0xb5ada0);
church(1,3,-520,136,0,{len:26,w:9,h:8,tower:[-14,0,7,19]});church(1,3,-262,232,0,{len:18,w:7,h:7,tower:[-9,0,5,13]});church(1,1,-196,282,0,{len:15,w:7,h:7});church(1,1,-150,128,.1,{len:14,w:6.5,h:6.5});church(1,3,-668,-205,1.57,{len:24,w:9,h:8,tower:[-13,0,7,20]});church(1,1,-20,430,0,{len:17,w:7,h:7});church(1,1,180,120,0,{len:15,w:7,h:7,tower:[-8,0,4.5,12]});
church(1,1,-95,-262,0,{len:56,w:10,h:13,aisle:1,tr:32,tx:8,tower:[8,0,9,21],ev:2});B.ev=1;[[-95,-292,44,7,0],[-119,-0,0,0,0]].forEach(([x,z,w,d,a])=>{if(w){put(1,1,x,z-14,a,w,d);B.bays(0,-1,0,w,7,d,6,K.lancet,0xc3b9a4);B.roof(0,6,0,w,4,d,K.slate,0x6b6a63,K.ashlar,0xc3b9a4)}});
church(1,1,-480,-122,0,{len:40,w:9,h:11,tower:[6,0,6,17],ev:2});
/* the bridge */
const decks=[];
const span=(s,e,x,za,zb,w,y,n,col,ev,arch,a=0,rail=1)=>{B.ev=ev;const L=Math.abs(zb-za),z=(za+zb)/2;B.at(x,0,z,a).era(s,e);B.dl=.1;decks.push({s,e,x,z,a,w,L,y,arch:arch||0});const p=L/n;for(let i=0;i<n;i++){const z0=-L/2+p*i;if(arch){for(let k=0;k<8;k++){const u=k/8,v=(k+1)/8,f=t=>-2.5+(y+1.2)*Math.sqrt(Math.max(0,1-(2*t-1)**2)),r=(y1,q)=>y+arch*Math.sin((z0+p*q+L/2)/L*3.1416);for(const q of[-1,1])B.quad([q*w/2,f(u),z0+p*(.1+.8*u)],[q*w/2,f(v),z0+p*(.1+.8*v)],[q*w/2,r(0,.1+.8*v),z0+p*(.1+.8*v)],[q*w/2,r(0,.1+.8*u),z0+p*(.1+.8*u)],0,col)}for(const q of[0,.9]){B.box(0,-3,z0+p*(q+.05),w+(q?0:.0),y+3+arch*Math.sin((z0+p*(q+.05)+L/2)/L*3.1416),p*.1+.02,K.ashlar,col)}}else{for(const q of[-1,1])B.bar([q*w*.42,-3,z0+p/2],[q*w*.42,y,z0+p/2],.28,0x5b4129);B.bar([-w*.42,.4,z0+p/2],[w*.42,y-.3,z0+p/2],.12,0x5b4129)}}
 const m=arch?24:n;for(let i=0;i<m;i++){const f=q=>y+(arch||0)*Math.sin(q/m*3.1416),z0=-L/2+L*i/m,z1=-L/2+L*(i+1)/m;B.quad([-w/2,f(i),z0],[w/2,f(i),z0],[w/2,f(i+1),z1],[-w/2,f(i+1),z1],arch?K.setts:K.planks,arch?0xa9a59b:0x94714a);if(rail)for(const q of[-1,1])if(arch){B.quad([q*w/2,f(i)-.6,z0],[q*w/2,f(i+1)-.6,z1],[q*w/2,f(i+1)+1.1,z1],[q*w/2,f(i)+1.1,z0],0,col);B.quad([q*(w/2-.35),f(i),z0],[q*(w/2-.35),f(i+1),z1],[q*(w/2-.35),f(i+1)+1.1,z1],[q*(w/2-.35),f(i)+1.1,z0],0,col);B.quad([q*w/2,f(i)+1.1,z0],[q*w/2,f(i+1)+1.1,z1],[q*(w/2-.35),f(i+1)+1.1,z1],[q*(w/2-.35),f(i)+1.1,z0],0,col)}else{B.bar([q*w/2,f(i),z0],[q*w/2,f(i)+1.1,z0],.07,0x6b4d30);B.bar([q*w/2,f(i)+1.05,z0],[q*w/2,f(i+1)+1.05,z1],.06,0x6b4d30)}}};
span(1,1,-645,14,-70,5.5,4.2,14,0x94714a,1,0);
decks.push({s:1,e:1,x:-370,z:3,a:0,w:510,L:9,y:2.2,arch:0},{s:3,e:3,x:226,z:-145,a:.05,w:4.6,L:54,y:4,arch:2.6});
/* the timber wharf at Wood Quay and its ships */
B.ev=3;for(let i=0;i<54;i++){const x=-622+i*9.6,z=line(S1,x);if(x>-118)break;B.at(x,0,z,-.0).era(1,1);B.box(0,-3,4.5,9.7,5.2,9,[K.planks,K.planks,K.planks,K.planks,K.planks],0x8f7351);for(const s of[-3,0,3]){B.cyl(s,-3,-.2,.2,.18,6.1,6,0,0x5d452c);B.bar([s,1.9,.2],[s,-2,-3.4],.12,0x5d452c)}}
const cog=(e,x,z,a,o={})=>{B.ev=2;B.at(x,.5,z,a).era(e,e);ship({len:21,beam:7,deep:1.9,rise:1.2,col:0x7a5535});for(let i=0;i<9;i++){const t=-7+i*1.75,w=3.4*Math.sqrt(1-(t/10.5)**2);for(const s of[-1,1])B.box(t,.05,s*w,1.8,1.15,.15,K.hull,0x86603c)}B.box(-7.4,1.6,0,5,.25,4.8,K.planks,0x94714a);for(let i=0;i<5;i++)for(const s of[-1,1])B.box(-9.4+i,1.8,s*2.35,.5,.95,.15,0,0x86603c);for(const s of[-1,1])for(const t of[-9.3,-5.4])B.bar([t,0,s*2],[t,1.7,s*2],.12,0x5d452c);B.bar([.6,-1,0],[.6,14,0],.22,0x7a5833);B.bar([.6,12.6,-5.4],[.6,12.6,5.4],.12,0x7a5833);if(o.sail)for(let i=0;i<6;i++){const f=k=>[.8+Math.sin(k/6*3.14)*1.4,12.4-k*1.6];const[p,q]=f(i),[r,s]=f(i+1);B.quad([r,s,-5.2],[r,s,5.2],[p,q,5.2],[p,q,-5.2],0,i%2?0xe6dcc0:0xdacfb0)}else B.bar([.6,12.3,-5],[.6,12.3,5],.34,0xe0d4b4);for(const s of[-1,1])for(const t of[-9.6,9.6])B.bar([.6,13.6,0],[t,1.2,s*.6],.03,0x3c2f22)};
cog(1,-300,-12,0);cog(1,-255,-13,3.14);cog(1,-420,-10,.02);cog(1,60,-70,.35,{sail:1});cog(1,250,-130,.45,{sail:1});
B.ev=1;for(let i=0;i<46;i++){const x=-330+rnd()*140,z=6+rnd()*5;put(1,1,x,z,rnd()*3,0,0);if(rnd()<.6){B.cyl(0,.35+1.0,0,.42,.5,.55,9,K.planks,0x86603c);B.cyl(0,1.9,0,.5,.42,.5,9,K.planks,0x86603c)}else B.box(0,1.3,0,1,.8,.8,K.planks,0x9b7a52)}
/* the market cross and stalls in the main street */
B.ev=2;put(1,1,-286,199,0,2,2);B.cyl(0,-.2,0,1.9,1.9,.5,8,K.ashlar,0xb7b2a5);B.cyl(0,.3,0,1.3,1.3,.4,8,K.ashlar,0xb7b2a5);B.box(0,.7,0,.45,4,.45,K.ashlar,0xb7b2a5);B.box(0,3.6,0,1.7,.4,.4,K.ashlar,0xb7b2a5);
B.ev=1;for(let i=0;i<20;i++){const x=-560+i*13.2,z=line([[-600,168],[-520,172],[-400,176],[-290,198]],x)+(i%2?-3.2:3.2);if(Math.abs(x+338)<9||Math.abs(x+286)<6)continue;put(1,1,x,z,i%2?0:Math.PI,2.6,1.4);B.box(0,0,0,2.4,.9,1.1,K.planks,0x94714a);for(const s of[-1.2,1.2]){B.bar([s,0,-.6],[s,2.5,-.6],.05,0x5d452c);B.bar([s,0,.7],[s,2.1,.7],.05,0x5d452c)}B.quad([-1.5,2.05,1],[1.5,2.05,1],[1.5,2.6,-.8],[-1.5,2.6,-.8],0,pick([0xc7552f,0x3e6b7c,0xd6b34f,0xe5dcc3,0x6f7f3c]));for(let k=0;k<5;k++)B.ball(-.9+k*.45,1.0,.1,.17,6,4,pick([0xc9852c,0x8b9a3a,0xb7a07a,0x9a4a2c]))}

/* ---- ordinary houses, filled in along the streets ---- */
const BR=[0xa27460,0x94685a,0xb08a70,0x8c6355,0xb59a80,0x9a7565,0xa8907c],SOFT=[0xdccfb2,0xcfc09c,0xd9c9a8,0xc9b58d];
const ruinZone=(x,z)=>{const t=(z+296)/(-249),c=482-70*t,d=x-c;return z<-286&&z>-604&&d>10&&d<150&&!(z<-560&&d>70)||z<-392&&z>-560&&d<-10&&d>-112};
const chim=(x,y,z,h,c)=>{B.box(x,y,z,1.5,h,.8,K.brick,c);for(const s of[-.38,.38])B.cyl(x+s,y+h,z,.15,.12,.55,4,0,0xc08a5e,0)};
const townhouse=(w,d,h,old,grand)=>{const c=vary(old?pick([0xa07a68,0x96705c,0xae9078,0xa9977c]):pick(BR),.12),n=Math.max(1,Math.round(w/8.5)),t=old?K.old:grand?K.brick:pick([K.brick,K.brick,K.shopA,K.shopB,K.shopC]);
 for(let i=0;i<n;i++)B.quad([-w/2+w*i/n,-.2,d/2],[-w/2+w*(i+1)/n,-.2,d/2],[-w/2+w*(i+1)/n,h,d/2],[-w/2+w*i/n,h,d/2],t,c);B.quad([-w/2,-2,d/2],[w/2,-2,d/2],[w/2,-.2,d/2],[-w/2,-.2,d/2],0,0x8d8a84);
 B.quad([w/2,-1,-d/2],[-w/2,-1,-d/2],[-w/2,h-.8,-d/2],[w/2,h-.8,-d/2],K.old,c);B.quad([-w/2,-2,-d/2],[-w/2,-2,d/2],[-w/2,h-.8,d/2],[-w/2,h-.8,-d/2],K.brick===t?0:0,vary(c,.05));B.quad([w/2,-2,d/2],[w/2,-2,-d/2],[w/2,h-.8,-d/2],[w/2,h-.8,d/2],0,c);
 if(old&&rnd()<.7){B.roof(0,h-.8,0,w,w*.55,d,K.slate,vary(SLATE,.2),0,c,1,.05);B.tri([-w/2,h,d/2+.05],[w/2,h,d/2+.05],[0,h+w*.62,d/2+.05],0,c)}
 else{B.roof(0,h-.8,-.25,w,d*.24,d-.5,K.slate,vary(SLATE,.2),0,c,0,0);{const k=vary(0xc9beaa,.06),y=h-.8,z=d/2+.12;B.quad([-w/2,y,z],[w/2,y,z],[w/2,y+.95,z],[-w/2,y+.95,z],0,k);B.quad([-w/2,y+.95,z],[w/2,y+.95,z],[w/2,y+.95,z-.5],[-w/2,y+.95,z-.5],0,k)}}
 chim(w/2-.7,h-1,-d*.1,d*.24+1.8,c)};
const rows=(s0,e0,o)=>{for(const[s,e,hw,p,style]of ST){if(s0<s||s0>e)continue;for(const side of[-1,1])for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L,nx=-uz*side,nz=ux*side,ang=Math.atan2(-nx,-nz);let t=1;while(t<L-2){const w=o.w(style),d=o.d(style);const m=t+w/2,x=a[0]+ux*m+nx*(hw+o.set+d/2),z=a[1]+uz*m+nz*(hw+o.set+d/2);
 if(x<X0+12||x>X1-12||z<Z0+12||z>Z1-12||m+w/2>L+3||rnd()<o.gap(x,z)||!free(s0,e0,x,z,ang,w-(s0>1?3.4:.8),d-(s0>1?2.4:.6))||wet(s0,x,z,ang,w,d)){t+=3;continue}o.make(x,z,ang,w,d,style);t+=w+o.space}}}};
const inWalls=(x,z)=>x>-640&&x<0&&z>30&&z<298&&!(x<-430&&z>212);
rows(1,1,{w:()=>4.6+rnd()*1.8,d:()=>8+rnd()*3,set:.6,space:.5,gap:(x,z)=>inWalls(x,z)?.02:x<-580&&z<0?.12:Math.abs(x+225)<200&&z>300&&z<520?.2:x>30?.9:.35,make(x,z,a,w,d){B.ev=2;put(1,1,x,z,a,w,d);const two=rnd()<.35,h=two?4.8:2.9,c=pick(SOFT);B.quad([-w/2,-.3,d/2],[w/2,-.3,d/2],[w/2,h,d/2],[-w/2,h,d/2],two?K.timber:K.wattle,two?c:0xb39a72);if(!two)B.box(w*.1,0,d/2+.03,1,1.9,.08,0,0x2a1e15);B.box(0,-1.6,0,w,h+1.6,d,[0,K.wattle,K.wattle,K.wattle,0],two?c:0xa98f66);B.roof(0,h,0,w,w*.85,d,rnd()<.82?K.thatch:K.planks,vary(0xa98c55,.3),K.wattle,two?c:0xa98f66,1,.4)}});
/* backyards inside the walls */
for(let i=0;i<1400;i++){const x=lerp(-630,-10,rnd()),z=lerp(36,296,rnd()),a=rnd()<.5?0:1.57,w=4+rnd()*2,d=5+rnd()*2;if(!inWalls(x,z)||!free(1,1,x,z,a,w+1.5,d+1.5)||wet(1,x,z,a,w,d))continue;if(rnd()<.55){hut(1,1,x,z,a,w,d*.75,K.wattle,vary(0xa38650,.3),1,0)}else{put(1,1,x,z,a,w,d);B.quad([-w/2,.35,d/2],[w/2,.35,d/2],[w/2,.35,-d/2],[-w/2,.35,-d/2],K.wattle,0x6d7a3c)}}

/* ================= 1800 and 1916 ================= */
/* Parliament House, now the Bank of Ireland */
B.ev=3;put(2,3,383,2,-.06,84,52,3);B.bays(0,-1,-8,80,14,36,7,K.arched,STONE,0x8e938f);for(const s of[-1,1]){B.box(s*24,0,16,14,12,16,K.ashlar,STONE);for(let i=0;i<5;i++)B.cyl(s*16,1,11+i*3.2,.62,.55,9.2,9,0,STONE);B.box(s*16,10.2,17,2,1.8,17,0,STONE)}portico(0,8,22,12,10,6);B.box(0,10.2,9,34,1.8,2,0,STONE);dome(0,13,-10,9,2,LEAD,0);
B.at(431,ground(2,425,-12),-14,1.35).era(2,3);portico(0,-8,14,12,7,6);for(const p of[[372,1],[383,2.6],[394,1]]){B.at(p[0]+.5,ground(2,383,25)+13.4+p[1]*.7,25.6,0).era(2,3);B.man({skirt:.1,tunic:STONE,skin:STONE,hair:STONE,shoes:STONE,h:1.5})}
/* Trinity */
B.ev=3;put(2,3,474,58,Math.PI*1.5+.05,92,14,2);B.bays(0,-1,0,92,17,14,7,K.classic,0xcfc8b8,SLATE);B.box(0,15,0,18,3,15,K.ashlar,0xcfc8b8);for(const s of[-1,1])B.box(s*41,-1,1,11,20,16,K.classic,0xcfc8b8);portico(0,6.5,14,14,1.6,4,0xcfc8b8);B.box(0,0,8.6,3.4,5,.4,0,0x2b211a);
put(2,3,560,20,0,70,14);B.bays(0,-1,0,70,14,14,7,K.classic,0xcfc8b8,SLATE);put(2,3,560,96,0,70,14);B.bays(0,-1,0,70,14,14,7,K.classic,0xcfc8b8,SLATE);put(2,3,650,102,0,64,14);B.bays(0,-1,0,64,17,14,7,K.arched,0xc9c0ad,SLATE);
B.ev=1;for(let i=0;i<60;i++){const x=620+rnd()*170,z=-20+rnd()*140;tree(2,3,x,z,1.1,1)}
/* Royal Exchange, now City Hall */
B.ev=3;put(2,3,-44,136,Math.PI,32,32,2);B.bays(0,-1,0,30,15,30,6,K.classic,STONE,0x8e938f);portico(0,14.5,18,13,3,6);dome(0,14,0,8,3,COPPER,0);
/* the castle as a Georgian palace */
[[-66,232,0,108,12],[-62,284,.02,118,12],[-125,258,1.57,44,11],[-10,246,1.57,34,11]].forEach(([x,z,a,w,d])=>{B.ev=3;put(2,3,x,z,a,w,d);B.bays(0,-1.5,0,w,13,d,7,K.old,0xa27460);B.roof(0,11.5,0,w,3.5,d,K.slate,SLATE,0,0xa27460)});B.ev=3;B.at(-66,ground(2,-66,232),232,0).era(2,3);B.box(0,0,1,12,17,13,K.arched,STONE);dome(0,17,0,4,4,COPPER,0);
/* the Four Courts */
put(2,3,-466,-104,0,134,52,2);B.bays(0,-1,-4,46,18,42,7,K.classic,STONE,0x8e938f);portico(0,17,24,15,5,6);dome(0,17,-4,14,11,COPPER);for(const s of[-1,1]){B.bays(s*46,-1,-14,42,14,16,7,K.classic,STONE,SLATE);B.box(s*32,0,14,20,7,1.4,K.arched,STONE);B.bays(s*60,-1,6,12,14,28,6,K.classic,STONE,SLATE)}
/* the Custom House */
put(2,3,876,-404,-.03,116,60,2);B.bays(0,-1,18,112,15,16,7,K.arched,STONE,SLATE);B.bays(0,-1,-20,112,14,14,7,K.classic,STONE,SLATE);for(const s of[-1,1]){B.bays(s*49,-1,0,14,14,34,7,K.classic,STONE,SLATE);B.box(s*49,0,18,16,17,18,K.arched,STONE);B.box(s*49,17,18,8,2.5,8,0,STONE)}B.box(0,0,18,24,18,18,K.classic,STONE);portico(0,26,18,14,3,4);B.box(0,18,18,13,7,13,K.arched,STONE);for(const a of[-1,1])for(const b of[-1,1])B.cyl(a*5.6,18,18+b*5.6,.8,.7,8,8,0,STONE);dome(0,25,18,5.6,4,COPPER,0);B.at(876,ground(2,876,-404)+34.7,-386,0).era(2,3);B.man({skirt:.1,tunic:STONE,skin:STONE,hair:STONE,shoes:STONE,h:2});
/* Leinster-style mansions and the Rotunda hospital */
put(2,3,300,-894,-.2,44,18,2);B.bays(0,-1,0,42,15,16,7,K.classic,GRAN,SLATE);portico(0,8,12,13,1.6,4,GRAN);B.cyl(0,14,0,3.2,3,6,8,0,STONE);dome(0,20,0,3,1.5,COPPER,0);
/* bridges */
span(2,3,-644,-6,-60,9,4,3,GRAN,3,.9,.02);span(2,3,-345,-18,-72,10,4,3,GRAN,2,.9);span(2,3,-74,-40,-94,13,4,5,GRAN,3,1,.03);span(2,2,491,-226,-286,13,4.1,3,STONE,3,2.2,.2);span(3,3,491,-226,-286,42,4.1,3,STONE,3,.8,.2);
B.ev=3;B.at(226,0,-145,.05).era(3,3);for(let i=0;i<16;i++){const f=q=>4+2.6*Math.sin(q/16*3.1416),z0=-27+54*i/16,z1=-27+54*(i+1)/16;B.quad([-1.9,f(i),z0],[1.9,f(i),z0],[1.9,f(i+1),z1],[-1.9,f(i+1),z1],K.planks,0xd8d6cf);for(const s of[-1.9,1.9]){B.bar([s,f(i)+1.1,z0],[s,f(i+1)+1.1,z1],.06,0xf0efe9);B.bar([s,f(i),z0],[s,f(i)+1.1,z0],.05,0xf0efe9);B.bar([s,f(i)-.2,z0],[s,f(i+1)-.2,z1],.14,0xf0efe9);const g=q=>1+5*Math.sin(q/16*3.1416);B.bar([s,g(i),z0],[s,g(i+1),z1],.12,0xf0efe9);if(i%2)B.bar([s,g(i),z0],[s,f(i),z0],.06,0xf0efe9)}if(i===4||i===12){for(const s of[-1.9,1.9])B.bar([s,f(i),z0],[s,f(i)+4,z0],.05,0xf0efe9);B.bar([-1.9,f(i)+4,z0],[1.9,f(i)+4,z0],.05,0xf0efe9);B.ball(0,f(i)+4,z0,.28,6,5,0xfff0b8)}}
/* the Loop Line railway bridge */
B.ev=3;B.at(806,0,-330,.12).era(3,3);for(let i=0;i<9;i++){const z=-62+i*14;for(const s of[-4.5,4.5]){B.box(s,7.4,z+7,.4,2.6,14,K.wattle,0x5f6a68);if(i%3===1)B.cyl(s,-3,z+7,.9,.9,10.4,8,0,0x5f6a68)}B.box(0,7.4,z+7,9,.4,14,0,0x565f5e)}
/* quay walls */
for(const[s,o]of[[S2,1],[N2,-1]])for(let i=1;i<s.length;i++){const a=s[i-1],b=s[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),g=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),n=Math.round(L/10);for(let k=0;k<n;k++){const f=(k+.5)/n;B.ev=3;B.at(lerp(a[0],b[0],f),0,lerp(a[1],b[1],f)+o*.4,g).era(2,3);B.dl=.0;B.box(0,-4,0,L/n+.1,7.6,1.2,K.ashlar,0xaaa89f);B.box(0,3.6,0,L/n+.1,.9,.5,0,0xc2bfb5);B.quad([-L/n/2,3.62,o*.4],[L/n/2,3.62,o*.4],[L/n/2,3.62,o*17],[-L/n/2,3.62,o*17],K.setts,0x9a968c)}}
/* sailing ships, 1800 */
const brig=(x,z,a)=>{B.ev=3;B.at(x,.6,z,a).era(2,2);ship({len:27,beam:7.4,deep:2.2,rise:1.1,col:0x3f3027});for(let i=0;i<11;i++){const t=-11+i*2.2,w=3.6*Math.sqrt(Math.max(.1,1-(t/13.5)**2));for(const s of[-1,1])B.box(t,.1,s*w,2.25,1.2,.15,0,i%2?0xd9b45a:0xc9a44c)}B.bar([13,1.4,0],[19,3.6,0],.16,0x7a5833);for(const m of[-6,5]){B.bar([m,-1,0],[m,20,0],.22,0x7a5833);[8,13,17].forEach((y,k)=>{B.bar([m,y,-5.5+k*1.2],[m,y,5.5-k*1.2],.1,0x5b4129);B.bar([m+.1,y-.35,-5.2+k*1.2],[m+.1,y-.35,5.2-k*1.2],.25,0xe7dfca)});for(const s of[-1,1]){B.bar([m,18.5,0],[m-1.8,1.2,s*3.3],.03,0x2b231c);B.bar([m,13,0],[m-1,1.2,s*3.4],.03,0x2b231c)}}B.bar([5,19,0],[19,3.6,0],.03,0x2b231c)};
brig(850,-336,.02);brig(900,-318,3.1);brig(700,-312,.28);brig(960,-345,0);brig(610,-280,.42);
/* the GPO, 1916: only the walls */
const SA=Math.atan2(70,249),CX=z=>482-70*(z+296)/(-249); /* the line of Sackville Street */
const facade=(L,h,fl,nb,col,o={})=>{const bw=L/nb,fh=h/fl;for(let i=0;i<nb;i++){const top=o.top?o.top(i/nb):1;for(let f=0;f<fl;f++){const y=f*fh;if((f+.5)/fl>top)continue;const x=-L/2+bw*(i+.5),ww=bw*.42,wy=fh*.24,wh=fh*.56;for(const s of[-1,1])B.box(x+s*(bw-(bw-ww)/2)/2,y,0,(bw-ww)/2,fh,o.t||.8,0,vary(col,.08));B.box(x,y,0,ww,wy,o.t||.8,0,col);if((f+1)/fl<=top+.12)B.box(x,y+wy+wh,0,ww,fh-wy-wh,o.t||.8,0,vary(col,.1));if(rnd()<.7)B.box(x,y+wy+wh,(o.t||.8)/2+.02,ww*1.5,fh*.2,.05,0,0x37302b)}}if(o.cap)B.box(0,h,0,L+.4,.9,(o.t||.8)+.7,0,col)};
const inner=(x,z,a,f)=>{const o=B.o,c=B.ca,s=B.sa,b=B.base,dl=B.dl;B.at(o[0]+x*c+z*s,o[1],o[2]-x*s+z*c,Math.atan2(s,c)+a);B.base=b;B.dl=dl;f();B.o=o;B.ca=c;B.sa=s;B.base=b;B.dl=dl};
const debris=(x,z,w,d,h,n,s=3)=>{for(let i=0;i<n;i++){const u=(rnd()-.5)*w,v=(rnd()-.5)*d,k=Math.max(.15,1-Math.max(Math.abs(u)/w,Math.abs(v)/d)*1.7),q=.5+rnd()*1.7;inner(x+u,z+v,rnd()*3,()=>B.box(0,-.4,0,q*1.5,.4+h*k*rnd()+.2,q,0,vary(pick([0x9b7f6b,0x8a8078,0xa56a51,0x6d6259,0xb1a493]),.25)))}for(let i=0;i<n/9;i++){const u=(rnd()-.5)*w,v=(rnd()-.5)*d,a=rnd()*6;B.bar([x+u,0,z+v],[x+u+Math.cos(a)*4,h*.6+rnd()*2,z+v+Math.sin(a)*4],.13,pick([0x2b2522,0x3a2f28,0x5b4a3d]))}};
{const gx=CX(-478)-23-21,gz=-478+5.5;B.ev=3;put(3,3,gx,gz,Math.PI/2+SA,66,40,1);const G=0xbdb9ae;inner(0,19.4,0,()=>facade(66,14.5,3,15,G,{cap:1,t:1}));inner(0,-19.4,0,()=>facade(66,13,3,15,0xa39c90,{top:u=>.6+.4*Math.abs(Math.sin(u*9))}));inner(-32.6,0,1.571,()=>facade(38,14,3,8,0xa9a398,{top:u=>.8+.2*Math.sin(u*14)}));inner(32.6,0,1.571,()=>facade(38,14,3,8,0xa9a398));
 portico(0,19.8,24,14.5,4.6,6,0xd2ccbd);for(const s of[-9,0,9]){const o=B.o;inner(s,24,0,()=>{B.o=[B.o[0],o[1]+16.3+(s?0:3.6),B.o[2]];B.man({skirt:.1,tunic:0xd2ccbd,skin:0xd2ccbd,hair:0xd2ccbd,shoes:0xd2ccbd,h:1.55})})}
 debris(0,0,60,34,3.2,170);for(const s of[-20,-8,9,22])B.bar([s,0,-18],[s+3,9,2],.22,0x2f2a27);B.bar([-28,14.5,19],[-28,22,19],.08,0xd8d2c4)}
/* Nelson's Pillar */
B.ev=3;{const x=CX(-538),z=-538;put(3,3,x,z,SA,8,8,1);B.box(0,-.5,0,10,1,10,K.ashlar,GRAN);B.box(0,.5,0,7.4,8.4,7.4,K.ashlar,GRAN);B.box(0,8.9,0,8.4,1,8.4,0,GRAN);for(let j=0;j<6;j++)B.cyl(0,9.9+j*3.9,0,1.95-j*.055,1.9-j*.055,3.9,14,K.ashlar,GRAN,0);B.box(0,33.3,0,4.6,1,4.6,0,GRAN);for(const s of[-2.2,2.2]){B.bar([s,35.2,-2.2],[s,35.2,2.2],.05,0x3b4245);B.bar([-2.2,35.2,s],[2.2,35.2,s],.05,0x3b4245)}B.cyl(0,34.3,0,1.2,1.1,2.4,10,0,GRAN);const o=B.o;B.o=[o[0],o[1]+36.7,o[2]];B.man({skirt:.1,h:2.3,wide:1.5,tunic:STONE,skin:STONE,hair:STONE,legs:STONE,shoes:STONE,hat:"tricorn",hatCol:STONE});B.o=o}
/* O'Connell's monument */
{const x=CX(-318),z=-318;put(3,3,x,z,SA,7,7,1);B.cyl(0,-.4,0,4.4,4.4,.9,16,0,GRAN);B.cyl(0,.5,0,2.6,2.5,3.4,16,0,GRAN);B.cyl(0,3.9,0,2.1,2,2.6,16,0,0x4f5a52);for(let i=0;i<10;i++){const a=i/10*6.283,o=B.o;inner(Math.cos(a)*2.25,Math.sin(a)*2.25,Math.PI/2-a,()=>{B.o=[B.o[0],o[1]+4,B.o[2]];B.man({skirt:.1,tunic:0x46524a,skin:0x46524a,hair:0x46524a,shoes:0x46524a,h:1.2})})}for(let i=0;i<4;i++){const a=i*1.571+.785;B.ball(Math.cos(a)*3.5,1.9,Math.sin(a)*3.5,.6,7,5,0x46524a,1.5);for(const s of[-.5,.5])B.box(Math.cos(a+s*.3)*3.9,1.4,Math.sin(a+s*.3)*3.9,.3,2.2,.8,0,0x46524a)}const o=B.o;B.o=[o[0],o[1]+7,o[2]];B.man({skirt:.1,h:2.1,wide:1.6,tunic:0x46524a,skin:0x46524a,hair:0x46524a,shoes:0x46524a,cloak:0x3f4a43});B.o=o}
/* burnt-out buildings, east side: [z along the street, front, depth, height, floors, how much still stands] */
const ruin=(x,z,a,w,d,h,fl,col,keep,ev=3)=>{B.ev=ev;put(3,3,x,z,a,w,d);const nb=Math.max(2,Math.round(w/3.4)),ph=rnd()*9;inner(0,d/2-.4,0,()=>facade(w,h,fl,nb,col,{top:u=>cl(keep+.42*Math.sin(u*7+ph)*(1.05-keep)*2,.15,1)}));for(const s of[-1,1])if(rnd()<.8)inner(s*(w/2-.4),0,1.571,()=>{const k=keep*(.45+rnd()*.5),n=Math.max(2,Math.round(d/4));for(let i=0;i<n;i++)B.box(-d/2+d*(i+.5)/n,0,0,d/n+.02,Math.max(1.2,h*k*(.5+.6*Math.abs(Math.sin(i*2+ph)))),.6,K.brick,vary(0x8c6a5c,.2))});
 B.ev=1;debris(0,0,w*.96,d*.96,2.6,Math.round(w*d/7))};
const eastX=(z,d)=>CX(z)+23.5+d/2,east=(z,w,d,h,fl,col,k)=>ruin(eastX(z,d)*1,z+ (d/2+23)*.27,-Math.PI/2+SA,w,d,h,fl,col,k);
east(-300,17,20,17,5,0xa27460,.25);east(-319,15,22,18,5,0xc9b89a,.3);
{const z=-341,d=24;B.ev=3;put(3,3,eastX(z,d),z+(d/2+23)*.27,-Math.PI/2+SA,18,d);const C=0xa8705c;inner(0,d/2-.4,0,()=>facade(18,27,6,5,C,{cap:1}));inner(0,d/2-8,0,()=>facade(18,24,6,5,0x9a5a45,{top:u=>.55+.45*Math.sin(u*5+1)}));for(const s of[-1,1])inner(s*8.6,d/2-4.4,1.571,()=>facade(8,26,6,2,C));/* the bare iron frame of the tower */for(const y of[27.9,31.5,35.1]){for(const[a,b]of[[[-3,3],[3,3]],[[3,3],[3,-3]],[[3,-3],[-3,-3]],[[-3,-3],[-3,3]]])B.bar([a[0],y,a[1]+7],[b[0],y,b[1]+7],.14,0x3a3f42)}for(const[u,v]of[[-3,3],[3,3],[3,-3],[-3,-3]]){B.bar([u,27.5,v+7],[u,35.1,v+7],.16,0x3a3f42);B.bar([u,35.1,v+7],[0,40,7],.13,0x3a3f42)}B.bar([0,40,7],[0,43,7],.07,0x3a3f42);B.ev=1;debris(0,-4,16,14,3,44)}
east(-361,16,22,17,5,0xb49a7d,.3);east(-405,15,24,19,5,0x94685a,.35);east(-423,17,24,17,4,0xbda98c,.2);east(-442,15,24,18,5,0xa27460,.35);
{const z=-479,d=34;B.ev=3;ruin(eastX(z,d),z+(d/2+23)*.27,-Math.PI/2+SA,42,d,23,5,0xc7bca6,.72)}east(-513,16,26,18,5,0xa27460,.3);
/* west side: the Metropole, beside the GPO */
const west=(z,w,d,h,fl,col,k)=>ruin(CX(z)-23.5-d/2,z-(d/2+23)*-.27*-1+(d/2+23)*.0,Math.PI/2+SA,w,d,h,fl,col,k);
{const z=-420,d=26,w=28;ruin(CX(z)-23.5-d/2,z+(d/2+23)*.27,Math.PI/2+SA,w,d,20,5,0xcbbfa9,.3);B.ev=3;for(const s of[-9,1,10])inner(s,-6,0,()=>B.box(0,0,0,2.4,24,1.6,K.brick,0x94685a))}
/* Liberty Hall and the wrecked house beside it */
B.ev=3;put(3,3,770,-374,.05,28,18,1);B.bays(0,-1,0,26,14,16,8.6,K.old,0xb8ab93,0x5b5a55);B.box(0,12.5,8,8,2.4,.6,0,0xb8ab93);for(let i=0;i<34;i++){const s=rnd()<.5;B.box(s?(rnd()-.5)*24:13.05,1+rnd()*11,s?8.05:(rnd()-.5)*14,s?.7+rnd():.12,.6+rnd()*.9,s?.12:.7+rnd(),0,0x211b18)}ruin(745,-367,.2,13,15,13,4,0x94685a,.35);
/* a tram on its side, a barricade, tram posts */
B.ev=2;{const x=CX(-590)-6,z=-590;put(3,3,x,z,SA+1.45,9,3);B.quad([-4.4,.3,1.4],[4.4,.3,1.4],[4.4,1.5,2.4],[-4.4,1.5,2.4],0,0x2b2522);B.box(0,.2,0,8.8,2.2,3,[K.tram,K.tram,K.tram,K.tram,K.tram],0xffffff);for(const s of[-2.6,2.6])for(const q of[.6,1.8])B.cyl(s,q,1.55,.42,.42,.12,10,0,0x3a3f42)}
B.ev=3;for(let z=-330;z>-800;z-=42)for(const s of[-1,1]){if(Math.abs(z+538)<12)continue;const x=CX(z)+s*6.5;put(3,3,x,z,SA,.6,.6);B.cyl(0,0,0,.16,.09,8.4,7,0,0x2f3a36);B.bar([0,7.6,0],[-s*3,8,0],.05,0x2f3a36);B.ball(0,8.5,0,.2,6,5,0xefe8cf)}
B.ev=1;[[-444,1],[-480,1],[-350,1],[-407,-1],[-300,1]].forEach(([z,s])=>{B.at(CX(z)+s*(s<0?21:19),ground(3,CX(z),z),z,SA).era(3,3);debris(0,0,9,24,1.7,46)});
/* Sackville Street before the fires, and the rest of the Georgian city */
{const R=rows;const g=(s,e,skip)=>R(s,e,{w:st=>st==="grand"?9:st==="main"||st==="quay"?8:9.2,d:st=>st==="grand"?15:11.5,set:1,space:.05,gap:(x,z)=>skip(x,z)?2:(x<-330&&z>290||x<-560&&z<-300)?.16:.02,make(x,z,a,w,d,st){const old=!st&&x<-60&&rnd()<.75;put(s,e,x,z,a,w-.3,d);B.ev=st==="grand"?3:2;townhouse(w,d,st==="grand"?15.5:old?9+rnd()*2.4:11+rnd()*2.6,old,s===2&&st==="grand"&&z<-420)}});
 g(2,3,(x,z)=>ruinZone(x,z)||Math.hypot(x-745,z+370)<42);g(2,2,(x,z)=>!ruinZone(x,z)&&Math.hypot(x-745,z+370)>=60);
 /* 1916 rubble in the side streets that burned */
 rows(3,3,{w:()=>11,d:()=>13,set:1,space:.4,gap:(x,z)=>ruinZone(x,z)?0:2,make(x,z,a,w,d){ruin(x,z,a,w,d,14+rnd()*3,4,pick([0xa27460,0xb9a88c,0x94685a]),.15+rnd()*.35,2)}})}
/* yards, stables and workshops behind the terraces */
for(let i=0;i<2600;i++){const x=lerp(X0+30,X1-60,rnd()),z=lerp(-860,690,rnd()),w=6+rnd()*7,d=5+rnd()*4,a=rnd()<.5?SA:SA+1.57;if(x<-620&&z<-300||ruinZone(x,z)||(x>560&&x<800&&z>-40&&z<140)||x>640&&(z<-660||z>180)||Math.hypot(x-745,z+370)<45||!free(2,3,x,z,a,w+1,d+1)||wet(2,x,z,a,w,d)||shore(2,x,z)<16)continue;put(2,3,x,z,a,w,d);B.ev=1;const h=3+rnd()*4,k=vary(pick([0xa27460,0xa9977c,0x9a8d7c]),.15);for(const s of[-1,1]){B.quad([-w/2,-1,s*d/2],[w/2,-1,s*d/2],[w/2,h,s*d/2],[-w/2,h,s*d/2],0,k);B.quad([s*w/2,-1,-d/2],[s*w/2,-1,d/2],[s*w/2,h,d/2],[s*w/2,h,-d/2],0,k)}B.roof(0,h,0,w,d*.35,d,K.slate,vary(SLATE,.25),0,k,0,.1)}
/* trees in Stephen's Green and gardens */
for(let i=0;i<260;i++){const x=350+rnd()*420,z=606+rnd()*330;tree(2,3,x,z,1.1,2)}for(let i=0;i<500;i++){const x=lerp(X0,X1,rnd()),z=lerp(Z0,Z1,rnd());if(shore(2,x,z)<24||ruinZone(x,z))continue;tree(2,3,x,z,.8,1)}

/* ================= people ================= */
const M=(e,x,z,a,o,ev=1)=>{B.ev=ev;const y=o.y!==undefined?o.y:ground(e,x,z);B.at(x,y,z,a).era(e,e);o.lo=ev===1&&!o.hero;const h=B.man(o);if(o.prop)o.prop(h);return[x,y,z]};
const shield=(c1,c2)=>h=>{const[x,y,z]=h.left;for(let k=0;k<16;k++){const a=k/16*6.283,b=(k+1)/16*6.283;B.tri([x-.06+Math.cos(a)*.42,y+.12+Math.sin(a)*.42,z+.1],[x-.06+Math.cos(b)*.42,y+.12+Math.sin(b)*.42,z+.1],[x-.06,y+.12,z+.16],0,(k>>2)%2?c1:c2)}B.ball(x-.06,y+.12,z+.15,.1,8,6,0x8d949a);spear(h)};
const spear=h=>{const[x,y,z]=h.right;B.bar([x,0,z],[x,2.25,z],.022,0x7a5833);B.cyl(x,2.25,z,.05,0,.3,4,0,0xaab0b4)};
const axe=h=>{const[x,y,z]=h.right;B.bar([x,y-.55,z],[x,y+.5,z],.022,0x7a5833);B.box(x,y+.36,z+.12,.03,.18,.2,0,0xaab0b4)};
const rifle=h=>{const[x,y,z]=h.right;B.bar([x,.1,z],[x,1.35,z-.02],.028,0x5d4027);B.bar([x,.9,z],[x,1.62,z],.014,0x3a3f42)};
const basket=(c=0xb9c3c7)=>h=>{B.cyl(0,1.0,.38,.24,.32,.2,10,K.wattle,0xb08a55,0);for(let i=0;i<7;i++)B.ball(-.17+(i%4)*.11,1.2,.32+(i>3)*.12,.075,6,4,c)};
const FWD=s=>[[s*.3,1.12,.12],[s*.2,1.03,.36]];
const spots={},P=(e,id,x,z,y,ev,cam)=>{spots[id]={e,x,z,y:y+Math.max(0,ground(e,x,z)),ev,cam}};
/* named stops: scene, id, place, height of the marker, how sure we are, [distance, compass angle, tilt] for the camera */
P(0,"pool",20,330,5,3,[120,.5,.5]);P(0,"fort",-20,205,8,1,[110,-.6,.55]);P(0,"ship",6,304,9,2,[42,.75,.28]);P(0,"monks",-120,470,11,2,[95,.5,.42]);P(0,"ford",-636,-10,5,2,[130,1.0,.35]);
M(0,-24,250,.3,{tunic:0x8e2f26,legs:0x3f4a55,hair:0xb98a4a,beard:1,hat:"helmet",belt:0x3b2a1c,cloak:0x35506b,prop:shield(0xc8a33a,0x8e2f26),left:FWD(-1)},2);P(0,"warrior",-24,250,2.6,3,[6.2,.1,.1]);
M(0,-14,214,.7,{tunic:0x3f6076,skirt:.08,hair:0x9b9287,hat:"scarf",apron:0xb5562f,hatCol:0xe8dfca,prop:h=>{for(const s of[-.12,.12])B.ball(s,1.3,.2,.045,6,4,0xc9a24a);B.bar([-.12,1.27,.21],[.12,1.27,.21],.012,0xd98f2e);B.cyl(h.right[0],h.right[1]-.4,h.right[2],.02,.02,.4,4,0,0xe5dcc3);B.ball(h.right[0],h.right[1]-.42,h.right[2],.05,6,4,0x9b7a52)}},2);P(0,"woman",-14,214,2.6,3,[6,.45,.12]);
M(0,14,217,-.2,{tunic:0xa79a83,skirt:.1,hair:0x7b3f1f,long:1,right:[[.2,1.12,.14],[.05,1,.3]],left:[[-.2,1.12,.14],[-.05,1,.3]],prop:()=>{B.cyl(0,.97,.29,.09,.09,.06,8,0,0x7a5833);B.bar([0,.97,.32],[.6,.05,1],.018,0x7a5833)}},2);P(0,"captive",14,217,2.6,3,[6,-.2,.12]);
[[-30,236],[2,214],[10,222],[30,228],[-6,246],[14,242],[-50,240],[22,236],[52,222],[-40,254]].forEach(([x,z],i)=>M(0,x,z,rnd()*6,{tunic:pick([0x6b7f4a,0x7a5a3a,0x8e2f26,0x35506b,0xa58a5a]),hair:pick([0xb98a4a,0x5b3a21,0xa5562a]),beard:i%3>0,hat:i%4===0?"helmet":undefined,belt:0x3b2a1c,prop:i%3===0?axe:i%3===1?spear:undefined}));
[[-112,480,2],[-132,482,4],[-118,496,1]].forEach(([x,z,a])=>M(0,x,z,a,{tunic:0xd6cbb2,skirt:.08,bald:1,hair:0x5b3a21,belt:0x6b4d30}));
/* 1275 */
P(1,"castle",-65,168,22,3,[210,-2.75,.5]);P(1,"gate",-515,92,14,3,[46,-2.85,.2]);P(1,"christ",-292,150,33,2,[120,-2.6,.42]);P(1,"quay",-268,8,9,3,[95,-2.7,.4]);P(1,"bridge",-645,-28,8,1,[120,-2.2,.3]);
M(1,-430,170,0,{tunic:0x9a6a35,legs:0x5b5f42,hair:0x5b3a21,apron:0x6b4326,hat:"flat",hatCol:0x7d3f2a,left:FWD(-1),prop:h=>{const[x,y,z]=h.left;B.ball(x,y+.08,z+.05,.09,6,4,0x7a4a28,.7);B.cyl(x,y+.1,z-.02,.07,.08,.14,7,0,0x7a4a28);B.box(-1.1,0,.2,1.2,.75,.7,K.planks,0x94714a);for(let i=0;i<9;i++)B.box(-1.5+(i%3)*.38,.75,(i/3|0)*.22,.1,.1,.24,0,vary(0x6b4022,.4))}},2);P(1,"shoes",-430,170,2.6,3,[6,.25,.12]);
M(1,-262,9,.1,{y:2.25,tunic:0x2f4f6b,skirt:.35,hair:0x6d6259,beard:1,hood:0x8e2f26,belt:0xc9a24a,cloak:0x8e2f26,left:FWD(-1),prop:h=>{const[x,y,z]=h.left;B.box(x,y+.02,z+.03,.2,.05,.14,0,0xf1e8cf);B.box(1,0,.1,.9,.7,.7,K.planks,0x9b7a52);B.cyl(1,.7,.1,.2,.16,.34,9,0,0x6f8a4a)}},2);P(1,"merchant",-262,9,2.6,2,[6.8,.35,.16]);
M(1,-653,-128,.1,{tunic:0x5f7440,skirt:.08,hair:0xb98a4a,hat:"scarf",hatCol:0xe8dfca,apron:0xd9c9a8,prop:basket(0xc9852c)},2);M(1,-654.6,-127.4,.2,{h:.68,tunic:0xa5562a,skirt:.4,hair:0xc79a55});P(1,"ostman",-653,-128,2.6,2,[6.4,.35,.12]);
for(let i=0;i<60;i++){const s=pick([[-560,-300,ST[0][3]],[-560,-300,ST[0][3]],[-280,-200,ST[0][3]]]),x=lerp(s[0],s[1],rnd()),z=line(s[2],x)+(rnd()-.5)*8;const k=cell(x,z);if(occ[1][k])continue;const f=rnd()<.45;M(1,x,z,rnd()*6,{tunic:pick([0x8e2f26,0x35506b,0x6b7f4a,0x9a6a35,0xb0862f,0x6d5a74]),skirt:f?.08:.6,hat:f?"scarf":rnd()<.4?"flat":undefined,hood:!f&&rnd()<.35?pick([0x6b7f4a,0x8e2f26,0x4a3b2e]):0,hair:pick([0x5b3a21,0xa5562a,0x2f241c]),hatCol:f?0xe8dfca:0x4a3b2e,h:rnd()<.15?.7:1,prop:f&&rnd()<.4?basket(pick([0x8b9a3a,0xc9852c])):undefined})}
[[-72,168],[-58,168],[-519,88],[-511,88],[-606,164]].forEach(([x,z])=>M(1,x,z,x>-100||x<-600?0:Math.PI,{tunic:0x7d8388,legs:0x4a3b2e,hat:"kettle",belt:0x3b2a1c,prop:spear},2));
for(let i=0;i<14;i++)M(1,-335+rnd()*120,4+rnd()*6,rnd()*6,{y:2.25,tunic:pick([0x7a5a3a,0x6b7f4a,0x35506b]),hair:pick([0x5b3a21,0xa5562a])});
/* 1800 */
P(2,"parliament",383,26,20,3,[95,.35,.3]);P(2,"carlisle",491,-256,11,3,[130,.9,.35]);P(2,"custom",876,-380,40,3,[150,.35,.25]);P(2,"courts",-466,-90,44,3,[150,.45,.25]);P(2,"trinity",462,58,22,3,[110,-1.35,.3]);
const G=o=>Object.assign({skirt:.55,legs:0xe5dcc8,hair:0xd9d3c6,hat:"round",apron:0,sleeve:0},o);
{const x=-623,z=402;M(2,x,z,.15,{tunic:0x6d5a4a,skirt:.1,hair:0x3a2a1e,hat:"bonnet",apron:0xbdb4a0,prop:h=>{B.ball(.02,1.14,.27,.12,8,6,0xd8cba8,1.4);B.ball(.12,1.26,.27,.075,8,6,0xe3b493)}},2);M(2,x-1.2,z+.4,.3,{h:.66,tunic:0x7a6a55,skirt:.5,hair:0x5b3a21});M(2,x+1.2,z+.1,-.1,{h:.78,tunic:0x5d6b62,skirt:.12,hair:0xa5562a,long:1});P(2,"liberties",x,z,2.7,3,[7.5,.35,.13])}
M(2,462,-196,-.6,{tunic:0x7d3f4a,skirt:.12,skirtCol:0x4a5f73,hair:0x5b3a21,hat:"bonnet",hatCol:0xe8dfca,apron:0xd9d0ba,prop:basket()},2);P(2,"seller",462,-196,2.6,3,[6.2,-.3,.12]);
{const z=-650,x=CX(z)+20;M(2,x,z,-Math.PI/2+SA,{tunic:0x35424f,skirt:.1,hair:0x5b3a21,hat:"bonnet",apron:0xf2efe6,prop:h=>{const[a,b,c]=h.right;B.bar([a,.05,c+.1],[a,1.5,c],.018,0x7a5833);B.cyl(a,.02,c+.1,.13,.05,.22,7,K.thatch,0xb79a5c)}},1);P(2,"maid",x,z,2.6,1,[6.4,-1.15,.12])}
const coach=(e,x,z,a)=>{put(e,e,x,z,a,2.4,7);B.ev=2;B.box(0,.9,-1.6,1.7,1.5,2.2,0,0x5d1f1c);B.box(0,1.5,-1.6,1.74,.6,1.2,0,0x1d2226);B.box(0,2.4,-1.6,1.9,.12,2.4,0,0x1d1a18);for(const s of[-1,1])for(const[w,r]of[[-2.5,.7],[-.6,.55]])for(let k=0;k<12;k++){const p=k/12*6.283,q=(k+1)/12*6.283;B.bar([s*1.05,r+Math.cos(p)*r,w+Math.sin(p)*r],[s*1.05,r+Math.cos(q)*r,w+Math.sin(q)*r],.05,0xd9b45a);if(k%2)B.bar([s*1.05,r,w],[s*1.05,r+Math.cos(p)*r,w+Math.sin(p)*r],.03,0xd9b45a)}horse(0,2.2)};
const horse=(x,z,c=vary(0x5b3a24,.4))=>{B.ball(x,1.25,z,.42,8,6,c,.95);B.ball(x,1.25,z-.6,.42,8,6,c,1);B.ball(x,1.28,z+.5,.4,8,6,c,1);for(const a of[-.2,.2])for(const b of[-.85,.65])B.cyl(x+a,0,z+b,.06,.1,1.1,5,0,c,0);B.bar([x,1.4,z+.7],[x,2,z+1.15],.17,c);B.bar([x,2.02,z+1.1],[x,1.8,z+1.6],.12,c);B.bar([x,1.4,z-1],[x,.75,z-1.2],.06,0x241a14)};
[[CX(-420)-8,-420,SA+Math.PI],[CX(-610)+9,-610,SA],[300,40,1.7],[452,-120,.2],[-90,-300,.1],[410,38,1.6]].forEach(p=>coach(2,...p));
for(let i=0;i<70;i++){const g=pick([[-300,-780],[-300,-780],0,1]);let x,z;if(Array.isArray(g)){z=lerp(...g,rnd());x=CX(z)+(rnd()<.5?-1:1)*(17+rnd()*4)}else if(g){x=300+rnd()*140;z=30+rnd()*16}else{x=440+rnd()*8+rnd()*14;z=-205+rnd()*170;x=lerp(476,444,(z+212)/198)+(rnd()-.5)*18}if(occ[2][cell(x,z)])continue;const f=rnd()<.5;M(2,x,z,rnd()*6,f?{tunic:pick([0xb8707a,0x7d9a9a,0xd9c9a8,0x6d5a74,0xe5dcc8]),skirt:.06,hat:"bonnet",hair:pick([0x5b3a21,0x8a5a33])}:G({tunic:pick([0x35424f,0x5d3a2a,0x3f4a35,0x6d2222,0x2b2a33]),hair:pick([0xd9d3c6,0x5b3a21])}))}
/* 1916 */
P(3,"gpo",CX(-478)-24,-470,20,3,[85,.95,.24]);P(3,"pillar",CX(-538),-538,42,3,[110,.5,.12]);P(3,"imperial",CX(-479)+26,-470,24,3,[80,-1.25,.22]);P(3,"dbc",CX(-341)+27,-333,44,3,[85,-1.1,.16]);P(3,"liberty",770,-366,17,3,[75,.35,.22]);
{const z=-560,x=307;const k=line([[262,-812],[302,-506]].map(p=>[p[0],p[1]]),0);M(3,292,-590,.2,{tunic:0xd6dade,skirt:.12,skirtCol:0x5a6a78,hair:0x3a2a1e,hat:"scarf",hatCol:0xf6f4ee,apron:0xf6f4ee,right:[[.36,1.5,.1],[.42,1.78,.16]],prop:h=>{const[a,b,c]=h.right;B.bar([a,b-.3,c],[a,b+.65,c],.018,0x7a5833);B.quad([a,b+.2,c],[a+.55,b+.16,c+.05],[a+.55,b+.6,c+.05],[a,b+.63,c],0,0xffffff);B.box(0,1.24,.232,.05,.14,.01,0,0xc0322b);B.box(0,1.285,.232,.14,.05,.01,0,0xc0322b)}},2);P(3,"nurse",292,-590,2.9,3,[6.4,.45,.12])}
const TOMMY={tunic:0x7a7046,legs:0x6d643f,skirt:.72,hair:0x5b3a21,hat:"cap",hatCol:0x6d643f,belt:0x8a6b3f,shoes:0x3a2a1e,prop:rifle};
{const z=-306;M(3,CX(z)-13,z,SA+.2,TOMMY,2);P(3,"soldier",CX(z)-13,z,2.6,2,[6.2,.45,.12]);M(3,CX(z)-9.8,z+.6,SA-.2,TOMMY,2);B.ev=2;put(3,3,CX(z)+3,z+5,SA,18,1);for(let i=0;i<6;i++){for(const s of[-.6,.6])B.bar([-8+i*3.2-s,0,s],[-8+i*3.2+s,1.3,-s],.05,0x7a5833);if(i<5)B.bar([-8+i*3.2,.75,0],[-4.8+i*3.2,.75,0],.05,0x7a5833)}}
{const z=-432,x=CX(z)+11;M(3,x,z,-1.2,{h:.76,tunic:0x7f6a55,skirt:.35,legs:0x2f2a27,hair:0xa5562a,long:1,apron:0xd9d0ba,left:FWD(-1),right:FWD(1),prop:()=>{for(let i=0;i<7;i++)B.bar([-.42,.8+(i%3)*.07,.34+(i/3|0)*.08],[.42,.82+(i%3)*.07,.32+(i/3|0)*.08],.03,pick([0x3a2f28,0x6b4d30]))}},2);M(3,x+1.3,z-.8,-.9,{h:.66,tunic:0x4d4a45,skirt:.7,legs:0x5d5a52,hair:0x3a2a1e,hat:"flat"},1);P(3,"girl",x,z,2.2,3,[5.6,-.95,.14])}
{const z=-404;P(3,"rubble",CX(z)+36,z+9,9,1,[45,-1.1,.35])}
for(let i=0;i<64;i++){const z=lerp(-320,-790,rnd()),x=CX(z)+(rnd()-.5)*36;if(occ[3][cell(x,z)])continue;const f=rnd()<.45,k=rnd();M(3,x,z,rnd()*6,k<.13?TOMMY:f?{tunic:pick([0x3f3a44,0x5a4a3c,0x2f3f3a,0x6d5a74]),skirt:.12,hat:"round",hatCol:pick([0x2b2522,0x5a4a3c]),hair:0x5b3a21}:{tunic:pick([0x2b2a2c,0x4d4a45,0x3a3f47,0x54453a]),legs:0x34322f,skirt:.62,hat:rnd()<.5?"flat":"round",hatCol:pick([0x2b2522,0x4d4a45])})}
{const z=-600,x=CX(z)+12;put(3,3,x,z,SA,2,6);B.ev=2;B.box(0,.9,-1.2,1.6,.25,3,K.planks,0x7a5833);for(const s of[-1,1])for(let k=0;k<12;k++){const p=k/12*6.283,q=(k+1)/12*6.283;B.bar([s*.95,.7+Math.cos(p)*.7,-1.4+Math.sin(p)*.7],[s*.95,.7+Math.cos(q)*.7,-1.4+Math.sin(q)*.7],.05,0x5b4129)}horse(0,1.7,0x6d5a4a)}

/* people who walk up and down: [scene, looks, path] */
const ghosts=[];const walk=(e,p,o,s)=>{const b=new Build();b.at(0,0,0,0).era(e,e);b.dl=0;b.ev=1;const k=B;const h=b.man(o);ghosts.push({e,p,s,b})};
walk(0,[[-20,240],[28,250],[40,226],[-10,205]],{tunic:0x35506b,hair:0xb98a4a,beard:1,belt:0x3b2a1c},1.1);walk(0,[[-18,244],[16,240],[36,228]],{tunic:0x8e2f26,hair:0x5b3a21,beard:1},1.2);walk(0,[[-130,488],[-100,492],[-104,460],[-134,462]],{tunic:0xd6cbb2,skirt:.2,bald:1,hair:0x5b3a21},.7);
walk(1,[[-560,170],[-420,175],[-300,193]],{tunic:0x8e2f26,hair:0x5b3a21,hood:0x6b7f4a},1.1);walk(1,[[-250,192],[-380,176],[-500,173]],{tunic:0x35506b,skirt:.2,hat:"scarf",hatCol:0xe8dfca},1);walk(1,[[-338,150],[-338,108],[-344,40]],{tunic:0x9a6a35,hair:0xa5562a},1.2);walk(1,[[-645,-60],[-645,0]],{y:4,tunic:0x6b7f4a,hair:0x5b3a21},1);
for(const e of[2,3])for(const s of[-14,15])walk(e,[[CX(-330)+s,-330],[CX(-520)+s,-520],[CX(-770)+s,-770]],e===2?(s>0?{tunic:0xb8707a,skirt:.2,hat:"bonnet",hair:0x5b3a21}:G({tunic:0x35424f})):(s>0?{tunic:0x3f3a44,skirt:.25,hat:"round",hair:0x5b3a21}:{tunic:0x2b2a2c,legs:0x34322f,skirt:.62,hat:"flat"}),1.1+s*.01);
walk(2,[[448,-30],[474,-200]],G({tunic:0x5d3a2a}),1.2);walk(2,[[320,40],[430,46]],{tunic:0x7d9a9a,skirt:.2,hat:"bonnet",hair:0x8a5a33},1);
walk(3,[[300,-540],[278,-700]],{tunic:0x4d4a45,legs:0x34322f,hat:"flat"},1.1);

/* ---- street surfaces, laid on the ground ---- */
const R=new Build();for(const[s,e,w,p,style]of ST){const med=s===1;for(const[a,b,tile,col]of med&&e>1?[[1,1,K.debris,0x93846b],[2,3,K.setts,0x948f85]]:[[s,e,med?K.debris:K.setts,med?0x93846b:style==="grand"?0xa19b8f:0x948f85]]){R.ev=a===1?2:3;for(let i=1;i<p.length;i++){const A=p[i-1],C=p[i],L=Math.hypot(C[0]-A[0],C[1]-A[1]),n=Math.ceil(L/6),ux=(C[0]-A[0])/L,uz=(C[1]-A[1])/L,m=w>12?6:2;for(let k=0;k<n;k++)for(let q=0;q<m;q++){const f=(t,o)=>{const x=A[0]+ux*(t*L/n)-uz*o,z=A[1]+uz*(t*L/n)+ux*o;return[x,Math.max(ground(a,x,z),a>1?3.2:.6)+(style==="grand"?.34:.26)+(i%2)*.02,z]},o0=-w+2*w*q/m,o1=-w+2*w*(q+1)/m;R.at(0,0,0,0).era(a,b);R.base=ground(a,A[0],A[1]);R.dl=0;R.quad(f(k,o0),f(k+1,o0),f(k+1,o1),f(k,o1),tile,col)}}}}
for(const o of[-3.4,-2,2,3.4])for(let z=-300;z>-820;z-=10){R.at(0,0,0,0).era(3,3);R.ev=3;R.dl=0;const y=ground(3,CX(z),z)+.42,x=CX(z)+o,x2=CX(z-10)+o;R.base=y-.1;R.quad([x-.07,y,z],[x+.07,y,z],[x2+.07,y+.02,z-10],[x2-.07,y+.02,z-10],0,0x3a3f42)}

/* ---- the colour of the ground in each scene ---- */
const COL=[0,1,2,3].map(e=>{const a=new Uint8Array(NX*NZ*3);let k=0;const mix=(p,q,t)=>[lerp(p[0],q[0],t),lerp(p[1],q[1],t),lerp(p[2],q[2],t)];for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=X0+i*CELL,z=Z0+j*CELL,d=shore(e,x,z),n=noise(x*2,z*2)*.5+.5+(rnd()-.5)*.25;let c;
 if(e<2){c=mix([122,132,78],[100,116,64],n);const field=(Math.floor((x+z*.3)/70)+Math.floor((z-x*.2)/90))&3;if(e===1&&field)c=mix(c,[[150,146,92],[126,136,82],[164,150,104]][field-1],.55);if(d<26)c=mix([133,116,86],c,sm(-4,26,d));const w=pool(e,x,z);if(w<1.7)c=mix([112,100,74],c,sm(.9,1.7,w));if(e===0&&Math.hypot(x+8,z-226)<62)c=mix([130,115,90],c,sm(38,64,Math.hypot(x+8,z-226)));if(e===1&&(inWalls(x,z)||x>-640&&x<-100&&z>-10&&z<60))c=mix([126,113,92],[110,101,82],n)}
 else{c=mix([134,130,118],[118,118,102],n);const town=x<-600&&z<-350||z>700||x>620&&z<-650;if(town)c=mix([112,128,72],[128,134,84],n);if(x>345&&x<780&&z>600)c=mix([96,124,56],[108,132,62],n);if(x>600&&x<800&&z>-30&&z<130)c=[100,128,60];if(e===3&&ruinZone(x,z))c=mix([122,112,103],[104,97,90],n)}
 a[k++]=c[0];a[k++]=c[1];a[k++]=c[2]}return a});

/* fires and chimneys: [scene, x, y, z, size, darkness] */
const smoke=[];const puff=(e,x,z,h,s,d)=>smoke.push([e,x,ground(e,x,z)+h,z,s,d]);
[[-8,240],[18,218],[-44,222]].forEach(p=>puff(0,...p,1,1.1,.35));puff(0,-112,470,3,.8,.25);[[-460,120],[-300,110],[-180,130],[-560,120],[-410,215],[-90,240]].forEach(p=>puff(1,...p,7,1.2,.25));[[300,-400],[520,60],[0,60],[-300,240],[640,-560],[-500,240]].forEach(p=>puff(2,...p,15,1.5,.3));
[[-330,46],[-420,60],[-455,70],[-505,55]].forEach(([z,d])=>puff(3,CX(z)+d,z,3,4.2,.75));puff(3,CX(-478)-46,-470,4,4.6,.75);puff(3,CX(-425)-40,-420,3,3.6,.7);puff(3,640,-420,3,3.4,.65);

return{X0,X1,Z0,Z1,CELL,NX,NZ,H,COL,ground,occ,cell,build:B,roads:R,ghosts,smoke,spots,CX,decks};
};

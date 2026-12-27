/* Shape the land: the land itself. No drawing here. The land is a square grid of N by N heights in metres, CELL metres apart.
   Row 0 is the north edge and column 0 is the west edge. flow() finds where water runs, lakes(), sea() and flood() say where it
   stands, erode() cuts valleys, and glacier() plans the change that ice makes. All of it is a simple model: enough to give the
   right shapes, not a forecast for a real place. */
globalThis.YLAND=(()=>{"use strict";
const N=161,M=N*N,CELL=40,MAXH=900,MINH=-60,DI=[-1,1,-N,N,-N-1,-N+1,N-1,N+1],DX=[-1,1,0,0,-1,1,-1,1],DY=[0,0,-1,1,-1,-1,1,1],DD=[1,1,1,1,1.4142,1.4142,1.4142,1.4142];
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,sm=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)},lerp=(a,b,t)=>a+(b-a)*t;
/* the same "random" hills every time */
const hash=(x,y,s)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,2147483647)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967295};
const vn=(x,y,s)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*u*(u*(u*6-15)+10),b=v*v*v*(v*(v*6-15)+10);return lerp(lerp(hash(i,j,s),hash(i+1,j,s),a),lerp(hash(i,j+1,s),hash(i+1,j+1,s),a),b)*2-1};
const fbm=(x,y,s,o=4)=>{let r=0,a=.5,f=1;for(let k=0;k<o;k++){r+=a*vn(x*f,y*f,s+k*17);a*=.5;f*=2.03}return r};
const JIT=new Float32Array(M);for(let j=0;j<N;j++)for(let i=0;i<N;i++)JIT[j*N+i]=vn(i*.31,j*.31,77)*2+hash(i,j,5)*.5;

/* a small queue that always gives back the lowest cell */
const heap=(()=>{const a=new Int32Array(M*6),k=new Float32Array(M*6);let n=0;return{clear(){n=0},size:()=>n,push(c,v){let i=++n;while(i>1&&k[i>>1]>v){a[i]=a[i>>1];k[i]=k[i>>1];i>>=1}a[i]=c;k[i]=v},pop(){const r=a[1],c=a[n],v=k[n--];let i=1;for(;;){let j=i*2;if(j>n)break;if(j<n&&k[j+1]<k[j])j++;if(k[j]>=v)break;a[i]=a[j];k[i]=k[j];i=j}a[i]=c;k[i]=v;return r}}})();
const edge=c=>{const i=c%N,j=c/N|0;return i===0||j===0||i===N-1||j===N-1};

/* 1 for every cell the sea covers at height s. The sea comes in from the edges, so a hollow behind high ground stays dry */
function sea(h,s){const w=new Uint8Array(M),st=[];for(let i=0;i<N;i++)for(const c of[i,(N-1)*N+i,i*N,i*N+N-1])if(h[c]<s&&!w[c]){w[c]=1;st.push(c)}
while(st.length){const c=st.pop(),x=c%N,y=c/N|0;for(let d=0;d<4;d++){const X=x+DX[d],Y=y+DY[d];if(X<0||Y<0||X>=N||Y>=N)continue;const n=Y*N+X;if(!w[n]&&h[n]<s){w[n]=1;st.push(n)}}}return w}

/* where water goes from each cell (rec), the land with its hollows filled to the brim (fill), how many cells drain through
   each one (acc), and the cells from lowest to highest (order) */
function flow(h,w){const fill=new Float32Array(M),rec=new Int32Array(M).fill(-1),acc=new Float32Array(M).fill(1),order=new Int32Array(M),done=new Uint8Array(M);let k=0;heap.clear();
for(let c=0;c<M;c++)if(w[c]||edge(c)){done[c]=1;fill[c]=w[c]?h[c]:h[c]+JIT[c];heap.push(c,w[c]?-1e3+h[c]*.001:fill[c])}
while(heap.size()){const c=heap.pop();order[k++]=c;const x=c%N,y=c/N|0,f=w[c]?-1e3:fill[c];for(let d=0;d<8;d++){const X=x+DX[d],Y=y+DY[d];if(X<0||Y<0||X>=N||Y>=N)continue;const n=c+DI[d];if(done[n])continue;done[n]=1;fill[n]=Math.max(h[n]+JIT[n],f+.004*DD[d]);rec[n]=c;heap.push(n,fill[n])}}
for(let q=0;q<M;q++){const c=order[q];if(w[c]||edge(c))continue;const x=c%N,y=c/N|0;let best=0,r=rec[c];for(let d=0;d<8;d++){const X=x+DX[d],Y=y+DY[d];if(X<0||Y<0||X>=N||Y>=N)continue;const n=c+DI[d],s=((fill[c])-(w[n]?Math.min(h[n],fill[c]-1):fill[n]))/DD[d];if(s>best){best=s;r=n}}rec[c]=r}
for(let q=M-1;q>=0;q--){const c=order[q],r=rec[c];if(r>=0)acc[r]+=acc[c]}
return{fill,rec,acc,order}}

/* wear the land down by running water: big rivers on steep ground cut fastest. Then loose ground on the valley sides slides */
function erode(h,s,K=.02,talus=.75,n=1){for(let t=0;t<n;t++){const w=sea(h,s),F=flow(h,w);for(let q=0;q<M;q++){const c=F.order[q],r=F.rec[c];if(r<0||w[c]||F.fill[c]>h[c]+3)continue;const d=(Math.abs(r-c)===1||Math.abs(r-c)===N)?1:1.4142,f=K*Math.sqrt(F.acc[c])/d,b=w[r]?s:h[r];if(h[c]>b)h[c]=(h[c]+f*b)/(1+f)}slide(h,talus)}return h}
function slide(h,talus){const lim=talus*CELL;for(let c=0;c<M;c++){const x=c%N,y=c/N|0;for(let d=1;d<8;d+=2){const X=x+DX[d],Y=y+DY[d];if(X<0||Y<0||X>=N||Y>=N)continue;const n=c+DI[d],e=h[c]-h[n],m=lim*DD[d];if(e>m){const q=(e-m)*.25;h[c]-=q;h[n]+=q}else if(e<-m){const q=(-e-m)*.25;h[c]+=q;h[n]-=q}}}}
function blur(h,n=1,k=.5){const o=new Float32Array(M);for(let t=0;t<n;t++){for(let c=0;c<M;c++){const x=c%N,y=c/N|0;o[c]=lerp(h[c],(h[y*N+Math.max(0,x-1)]+h[y*N+Math.min(N-1,x+1)]+h[Math.max(0,y-1)*N+x]+h[Math.min(N-1,y+1)*N+x])/4,k)}h.set(o)}return h}

/* the biggest river: from its mouth up to its source, then turned round to run downstream */
function mainRiver(F,w,min=30){let m=-1,b=0;for(let c=0;c<M;c++)if(!w[c]&&F.acc[c]>b&&(F.rec[c]<0||w[F.rec[c]])){b=F.acc[c];m=c}return m<0?[]:upstream(F,m,min)}
function upstream(F,m,min){const kids=new Int32Array(M).fill(-1);for(let c=0;c<M;c++){const r=F.rec[c];if(r>=0&&(kids[r]<0||F.acc[c]>F.acc[kids[r]]))kids[r]=c}const p=[];let c=m;while(c>=0&&F.acc[c]>=min){p.push(c);c=kids[c]}return p.reverse()}
const downstream=(F,w,c)=>{const p=[c];while(F.rec[c]>=0&&!w[c]&&p.length<900){c=F.rec[c];p.push(c)}return p};
/* a path of cells as smooth points [x, y] */
function smooth(p,n=3){let q=p.map(c=>[c%N,c/N|0]);for(let t=0;t<n;t++)q=q.map((a,i)=>i&&i<q.length-1?[(q[i-1][0]+a[0]*2+q[i+1][0])/4,(q[i-1][1]+a[1]*2+q[i+1][1])/4]:a);return q}
/* for each cell: how far it is from a path (in cells) and which point of the path is nearest */
function near(pts,max){const d=new Float32Array(M).fill(1e9),at=new Int16Array(M).fill(-1);pts.forEach(([x,y],k)=>{for(let j=Math.max(0,Math.ceil(y-max));j<=Math.min(N-1,y+max);j++)for(let i=Math.max(0,Math.ceil(x-max));i<=Math.min(N-1,x+max);i++){const e=Math.hypot(i-x,j-y),c=j*N+i;if(e<d[c]){d[c]=e;at[c]=k}}});return{d,at}}

/* ---------- the starting landscapes ---------- */
function plain(h,s,share){const w=sea(h,s),F=flow(h,w),p=mainRiver(F,w,60);if(p.length<20)return h;const q=smooth(p,6),{d,at}=near(q,16),z=[];let lo=1e9;p.forEach((c,k)=>{lo=Math.min(lo,h[c]);z[k]=lo});
for(let c=0;c<M;c++){if(at[c]<0||w[c])continue;const k=at[c]/p.length,wd=lerp(1,11,sm(1-share,1,k));if(k<1-share)continue;const t=z[at[c]]+2+d[c]*.45+(d[c]>wd?(d[c]-wd)**1.7*4:0);if(h[c]>t)h[c]=lerp(h[c],t,sm(1-share,1.15-share,k))}return h}
const make={
valley(){const h=new Float32Array(M);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i/(N-1),y=j/(N-1),coast=.16+.09*vn(y*4,3,9)+.03*vn(y*11,8,14)+.1*Math.exp(-(((y-.5)/.1)**2)),up=sm(coast,.95,x),v=Math.abs(y-.5-.09*Math.sin(x*7+.6))*2;
let z=430*up**.85*(.34+.75*sm(.02,.55,v))+150*fbm(x*4.2,y*4.2,3)*sm(.1,.5,up)+50*up+26*fbm(x*9,y*9,63);const rim=sm(.9,1,Math.max(x,Math.abs(y-.5)*2));z+=rim*60*up;h[j*N+i]=x<coast?-52*sm(0,.17,coast-x)-1:z*sm(0,.05,x-coast)**.6+2}
erode(h,0,.032,.72,34);blur(h,1,.4);plain(h,0,.42);return blur(h,2,.4)},
island(){const h=new Float32Array(M);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i/(N-1)-.5,y=j/(N-1)-.5,a=Math.atan2(y,x),r=Math.hypot(x*1.02,y*1.16)/(.37+.05*Math.sin(a*3+1)+.05*Math.sin(a*5+.4)),n=fbm(x*5+9,y*5+4,21);const t=1-r;
h[j*N+i]=t<0?Math.max(-55,t*130):(430*t**1.25*(1+.55*n)+110*n*sm(0,.4,t)+70*Math.exp(-((x+.12)**2+(y-.05)**2)/.012))*sm(0,.09,t)+1}
erode(h,0,.03,.75,24);return blur(h,2,.4)},
lowland(){const h=new Float32Array(M);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i/(N-1),y=j/(N-1),c=.13+.04*vn(y*5,1,31),v=Math.abs(y-.52-.08*Math.sin(x*8))*2;let z=8+62*sm(c,1.1,x)+34*sm(.05,.8,v)*sm(c,.6,x)+26*fbm(x*6,y*6,41);h[j*N+i]=x<c?-30*sm(0,.13,c-x)-1:Math.max(1.5,z*sm(0,.06,x-c)+1.5)}
erode(h,0,.03,.5,14);blur(h,1,.4);plain(h,0,.75);return blur(h,3,.5)},
flat(){const h=new Float32Array(M);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i/(N-1),y=j/(N-1),c=.16+.02*Math.sin(y*6);h[j*N+i]=x<c?-40*sm(0,.16,c-x)-1:3+22*sm(0,.8,x-c)+2*vn(x*5,y*5,51)}return blur(h,2)}};

/* where the towns start: a port at the mouth of the main river, a town on the flood plain beside it, and a village on high ground */
function towns(h,s=0){const w=sea(h,s),F=flow(h,w),p=mainRiver(F,w,80),L=[],ok=c=>c>=0&&!w[c],put=(k,c)=>{if(c>=0)L.push({k,x:c%N,y:c/N|0})};
const find=(x,y,f,R=30)=>{let b=-1,e=1e9;for(let j=Math.max(6,y-R|0);j<=Math.min(N-7,y+R);j++)for(let i=Math.max(6,x-R|0);i<=Math.min(N-7,x+R);i++){const c=j*N+i;if(!ok(c)||F.acc[c]>40||L.some(t=>Math.hypot(t.x-i,t.y-j)<16))continue;const v=f(c,Math.hypot(i-x,j-y));if(v<e){e=v;b=c}}return b};
const slope=c=>Math.hypot(h[c+1]-h[c-1],h[c+N]-h[c-N])/2;
if(p.length>25){const m=p[p.length-4],u=p[Math.floor(p.length*.66)];put("port",find(m%N,m/N|0,(c,d)=>Math.abs(d-5)*2+Math.abs(h[c]-6)*1.2+slope(c)*2));put("river",find(u%N,u/N|0,(c,d)=>Math.abs(d-4)*3+Math.abs(h[c]-h[u]-4)*2+slope(c)*2))}
else put("port",find(30,N/2,(c,d)=>d*.3+Math.abs(h[c]-6)*2+slope(c)*2,60));
let top=0;for(let c=0;c<M;c++)top=Math.max(top,h[c]);const want=Math.min(170,top*.4);put("hill",find(N*.55,N*.3,(c,d)=>d*.5+Math.abs(h[c]-want)*.35+slope(c)*3,60));return L}

/* ---------- standing water ---------- */
/* the surface of any lake, or -999. Only a hollow that a good stream runs into becomes a lake: a small one soaks away */
function lakes(h,w,F,min){const L=new Float32Array(M).fill(-999),seen=new Uint8Array(M);for(let c0=0;c0<M;c0++){if(seen[c0]||w[c0]||F.fill[c0]-JIT[c0]-h[c0]<1.5)continue;const g=[c0];let a=0,lv=1e9;seen[c0]=1;for(let q=0;q<g.length;q++){const c=g[q],x=c%N,y=c/N|0;a=Math.max(a,F.acc[c]);lv=Math.min(lv,F.fill[c]);for(let d=0;d<4;d++){const X=x+DX[d],Y=y+DY[d];if(X<0||Y<0||X>=N||Y>=N)continue;const n=c+DI[d];if(!seen[n]&&!w[n]&&F.fill[n]-JIT[n]-h[n]>=1.5){seen[n]=1;g.push(n)}}}if(g.length>=5&&a>=min)for(const c of g)L[c]=lv}return L}
/* how deep a river is in flood, in metres, for the rain (0 to 3) and the number of cells that drain into it */
const stage=(rain,acc)=>rain<=1?0:[0,0,.045,.115][rain]*Math.sqrt(acc);
/* flood water spreads out from the rivers over any ground lower than it, so a bank high enough keeps it out. It doesn't run on
   down below the bed of the river it came from (bed): the river further down floods that ground itself */
function flood(h,w,F,rain,min){const L=new Float32Array(M).fill(-999);if(rain<2)return L;const done=new Uint8Array(M),bed=new Float32Array(M);heap.clear();for(let c=0;c<M;c++)if(!w[c]&&F.acc[c]>=min*4){const v=h[c]+stage(rain,F.acc[c]);L[c]=v;bed[c]=h[c]-1.5;heap.push(c,-v)}
while(heap.size()){const c=heap.pop();if(done[c])continue;done[c]=1;const v=L[c]-.32,x=c%N,y=c/N|0;for(let d=0;d<4;d++){const X=x+DX[d],Y=y+DY[d];if(X<0||Y<0||X>=N||Y>=N)continue;const n=c+DI[d];if(done[n]||w[n]||h[n]>=v||L[n]>=v||h[n]<bed[c])continue;L[n]=v;bed[n]=bed[c];heap.push(n,-v)}}return L}
/* how many cells must drain through a point before a stream shows there: the wetter it is, the more streams */
const least=rain=>[260,110,60,34][rain];

/* ---------- ice ---------- */
/* plans a glacier that starts at cell c0 (or the source of the main river) and runs down the valley. big is 0 to 1.
   Gives the path and, for every cell, the height it ends up at (to), how far down the glacier it is (at, 0 to 1) and the top of
   the ice (ice). Null if there is no high ground to start from */
function glacier(h,s,big=.6,c0=-1){const w=sea(h,s),F=flow(h,w);let p=c0>=0?downstream(F,w,c0):mainRiver(F,w,14);if(c0<0)while(p.length>40){const x=p[0]%N,y=p[0]/N|0;if(Math.min(x,y,N-1-x,N-1-y)>=13)break;p.shift()}if(p.length<14||h[p[0]]-s<150)return null;
const len=Math.max(14,Math.round(p.length*lerp(.45,1,big)));p=p.slice(0,len);const S=len-1,W=lerp(9,14,big),D=lerp(28,58,big),pts=smooth(p,5),z=[];let lo=1e9;p.forEach((c,k)=>{lo=Math.min(lo,h[c]);z[k]=lo});
const zs=z.map((_,k)=>{let a=0,n=0;for(let i=Math.max(0,k-4);i<=Math.min(S,k+4);i++){a+=z[i];n++}return a/n});
/* the floor of the new valley: it is dug deepest in two places, which later hold long narrow lakes */
const end=!!w[p[S]],fl=zs.map((v,k)=>{const t=k/S,dig=D*sm(0,.12,t)*(end?1:sm(1,.86,t))*(.42+.38*Math.exp(-(((t-.42)/.11)**2))+.55*Math.exp(-(((t-.74)/.1)**2)));return v-dig});
const{d,at}=near(pts,W*1.9),to=new Float32Array(h),pos=new Float32Array(M).fill(2),ice=new Float32Array(M).fill(-999);
/* the corrie: a deep bowl under the peak, with a lip on the downhill side */
const R=lerp(6,8.5,big),kc=Math.min(S,Math.round(R*.9)),bx=pts[kc][0],by=pts[kc][1],bz=zs[kc]-lerp(20,32,big);
for(let c=0;c<M;c++){const x=c%N,y=c/N|0,r=Math.hypot(x-bx,y-by)/R;if(r<1.9){const t=bz+16*r**2.2+(r>.95?(r-.95)**1.5*330:0);if(t<to[c]){to[c]=t;pos[c]=0}if(r<1.6)ice[c]=Math.max(ice[c],zs[kc]+88-34*r*r)}
if(at[c]<0||w[c]&&!end)continue;const k=at[c],t=k/S,wd=W*(.7+.3*sm(0,.25,t))*(k<kc?.75:1),q=d[c]/wd;if(k<kc&&r<1.3)continue;const u=fl[k]+9*q**1.5+(q>.52?((q-.52)/.48)**1.9*235:0);if(u<to[c]){to[c]=u}pos[c]=Math.min(pos[c],t);
const th=lerp(95,150,big)*(1-.35*t)*Math.sqrt(cl((1.02-t)*9));ice[c]=Math.max(ice[c],zs[k]+th*(1-.42*q*q)-(q>1.25?999:0))}
/* the moraine: a curved ridge of rubble where the ice stopped, if it stopped on land */
if(!end){const[ex,ey]=pts[S],[px,py]=pts[Math.max(0,S-6)],l=Math.hypot(ex-px,ey-py)||1,ux=(ex-px)/l,uy=(ey-py)/l;for(let c=0;c<M;c++){const x=c%N-ex,y=(c/N|0)-ey,a=x*ux+y*uy,b=-x*uy+y*ux,g=a+b*b*.055;if(Math.abs(b)<W*.95&&Math.abs(g)<7&&!w[c]){to[c]=Math.max(to[c],lerp(to[c],zs[S]+lerp(16,26,big),Math.exp(-((g/2.1)**2))*sm(W*.95,W*.5,Math.abs(b))));pos[c]=Math.min(pos[c],1)}}}
slide(to,1.5);slide(to,1.5);const f=blur(new Float32Array(to),2,.45);for(let c=0;c<M;c++)if(pos[c]<=1)to[c]=f[c];else if(Math.abs(to[c]-h[c])<.01)to[c]=h[c];
for(let c=0;c<M;c++){if(to[c]!==h[c]&&pos[c]>1)pos[c]=at[c]>=0?at[c]/S:0;if(ice[c]<Math.min(h[c],to[c])-60)ice[c]=-999}
return{pts,to,pos,ice,S,W,end,corrie:[bx,by],moraine:end?null:pts[S],mid:Math.round(S*.45)}}
/* the straight line across a path at point k, as two map points */
function across(pts,k,r){const a=pts[Math.max(0,k-5)],b=pts[Math.min(pts.length-1,k+5)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,c=pts[k],e=s=>[cl(c[0]+nx*r*s,1,N-2),cl(c[1]+ny*r*s,1,N-2)],p=e(1),q=e(-1);return p[0]<q[0]?[p,q]:[q,p]}
const at=(h,x,y)=>{x=cl(x,0,N-1.001);y=cl(y,0,N-1.001);const i=x|0,j=y|0,u=x-i,v=y-j,c=j*N+i;return(h[c]*(1-u)+h[c+1]*u)*(1-v)+(h[c+N]*(1-u)+h[c+N+1]*u)*v};
/* shape the land with a round brush: tool up, down or smooth. a is how strong */
function brush(h,tool,x,y,r,a){const R=Math.ceil(r*1.6),src=tool==="smooth"?new Float32Array(h):null;for(let j=Math.max(0,Math.round(y)-R);j<=Math.min(N-1,Math.round(y)+R);j++)for(let i=Math.max(0,Math.round(x)-R);i<=Math.min(N-1,Math.round(x)+R);i++){const c=j*N+i,g=Math.exp(-((i-x)**2+(j-y)**2)/(r*r*.42));if(g<.01)continue;
if(src){let s=0,n=0;for(let q=-2;q<=2;q++)for(let p=-2;p<=2;p++){const X=i+p,Y=j+q;if(X<0||Y<0||X>=N||Y>=N)continue;s+=src[Y*N+X];n++}h[c]+=(s/n-h[c])*cl(g*a*.05)}else h[c]=cl(h[c]+(tool==="up"?1:-1)*g*a,MINH,MAXH)}}
return{N,M,CELL,MAXH,MINH,sea,flow,erode,slide,blur,mainRiver,upstream,downstream,smooth,near,make,towns,lakes,flood,stage,least,glacier,across,at,brush,cl,sm,lerp}})();

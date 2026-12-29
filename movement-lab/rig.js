/* Movement lab: how the athlete is put together and how a pose is worked out. No drawing, so it runs in Node too.
   Axes: x is the athlete's left when facing +z, y is up, z is forward (towards the target). Angles are in degrees, lengths in metres.
   RIG(who) takes one athlete from athlete.json. solve(ch) takes the channels of one moment and gives the place and direction of every bone:
     px py pz pelvis · yaw pitch roll (pitch leans forward, roll leans to the athlete's left) · bf bs bt back bend, side bend, twist (left +)
     for each side, L or R: hf hip flexion, ha out to the side, hr turned out, k knee bend, a ankle (+ up), t toe bend
       fw 1 puts the foot at fx fy fz (the ball of the foot), with the heel lifted by fp, pointing fy_ (degrees left of +z), knee out by kn
       sf shoulder flexion, sa out to the side, sr turned in, e elbow bend, pr palm turned back, w wrist bend, g grip
       iw 1 puts the wrist at ix iy iz, es turns the elbow round the line from shoulder to wrist
     hurley: hx hy hz the end of the handle from the pelvis, haz hel which way it points, hro its turn, hwR hwL which hands are on it
     gx gy gz where the eyes look */
((G)=>{"use strict";
const D=Math.PI/180,clamp=(x,a,b)=>x<a?a:x>b?b:x,add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(a[0],a[1],a[2]),mul=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],unit=a=>mul(a,1/(len(a)||1)),mix=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];
// 3x3 matrices, row by row; the columns are the bone's x (left), y (up the bone) and z (front)
const mm=(a,b)=>{const o=new Array(9);for(let i=0;i<3;i++)for(let j=0;j<3;j++)o[i*3+j]=a[i*3]*b[j]+a[i*3+1]*b[3+j]+a[i*3+2]*b[6+j];return o},mv=(m,v)=>[m[0]*v[0]+m[1]*v[1]+m[2]*v[2],m[3]*v[0]+m[4]*v[1]+m[5]*v[2],m[6]*v[0]+m[7]*v[1]+m[8]*v[2]],tr=m=>[m[0],m[3],m[6],m[1],m[4],m[7],m[2],m[5],m[8]],col=(m,i)=>[m[i],m[3+i],m[6+i]],cols=(x,y,z)=>[x[0],y[0],z[0],x[1],y[1],z[1],x[2],y[2],z[2]];
const I=[1,0,0,0,1,0,0,0,1],rx=a=>{const c=Math.cos(a*D),s=Math.sin(a*D);return[1,0,0,0,c,-s,0,s,c]},ry=a=>{const c=Math.cos(a*D),s=Math.sin(a*D);return[c,0,s,0,1,0,-s,0,c]},rz=a=>{const c=Math.cos(a*D),s=Math.sin(a*D);return[c,-s,0,s,c,0,0,0,1]};
const axis=(u,a)=>{const c=Math.cos(a*D),s=Math.sin(a*D),t=1-c,[x,y,z]=u;return[t*x*x+c,t*x*y-s*z,t*x*z+s*y,t*x*y+s*z,t*y*y+c,t*y*z-s*x,t*x*z-s*y,t*y*z+s*x,t*z*z+c]};
const fYZ=(Y,Z)=>{Y=unit(Y);const X=unit(cross(Y,Z));return cols(X,Y,cross(X,Y))},fYX=(Y,X)=>{Y=unit(Y);const Z=unit(cross(X,Y));return cols(cross(Y,Z),Y,Z)};
const twist=(A,B)=>{// signed turn about y that takes frame A's front to frame B's
 const z=mv(tr(A),col(B,2));return Math.atan2(z[0],z[2])/D};
const mixM=(a,b,k)=>{if(k<=0)return a;if(k>=1)return b;const d=mm(tr(a),b),c=clamp((d[0]+d[4]+d[8]-1)/2,-1,1),an=Math.acos(c)/D;if(an<.01)return a;const u=[d[7]-d[5],d[2]-d[6],d[3]-d[1]];return len(u)<1e-6?a:mm(a,axis(unit(u),an*k))};
// parts of the body mass and how far down each one its centre is (de Leva 1996, men, rounded)
const MASS=[["head",.069],["trunk",.435],["ua",.027],["fa",.016],["hand",.006],["thigh",.142],["shin",.043],["foot",.014]];
const HURL=.91,GRIP=[.045,.150];// hurley length; where the top and lower hands hold it
function RIG(who){const j=who.j,r=who.r,L={},loc={};
 for(const s of"LR"){L["ua"+s]=len(sub(j["ua"+s],j["fa"+s]));L["fa"+s]=len(sub(j["fa"+s],j["hand"+s]));L["thigh"+s]=len(sub(j["thigh"+s],j["shin"+s]));L["shin"+s]=len(sub(j["shin"+s],j["foot"+s]));L["hand"+s]=len(sub(j["hand"+s],j["f1"+s]))}
 const rel=(a,b)=>sub(j[a],j[b]),footL={};for(const s of"LR"){const d=mv(tr(r["foot"+s]),rel("toe"+s,"foot"+s)),tp=mv(tr(r["foot"+s]),rel("toetip"+s,"foot"+s));footL[s]={toe:[0,d[1],d[2]],tip:[0,tp[1],tp[2]],h:j["foot"+s][1]-0,th:j["toe"+s][1]}}
 const ik=(A,B,a,b,pole)=>{const d=sub(B,A),n=len(d),D2=clamp(n,Math.abs(a-b)+.001,(a+b)*.9995),u=mul(d,1/n),x=(a*a-b*b+D2*D2)/(2*D2),h=Math.sqrt(Math.max(0,a*a-x*x));let p=add(pole,u,-dot(pole,u));p=len(p)<1e-5?[0,0,1]:unit(p);return{E:add(add(A,u,x),p,h),W:add(A,u,D2),miss:n-D2}};
 function solve(c){let s=once(c);if(c.hx!==undefined)for(let i=0;i<4&&s.pull;i++){c={...c,hx:c.hx+s.pull[0],hy:c.hy+s.pull[1],hz:c.hz+s.pull[2]};s=once(c)}return s}
 function once(c){let pull=null;const sample={};const v=(k,d=0)=>c[k]===undefined?d:c[k],B={},miss={};const set=(b,p,R)=>{B[b]={p,R};return B[b]};
  const Rp=mm(ry(v("yaw")),mm(rx(v("pitch")),rz(-v("roll")))),hipMid=[v("px"),v("py",.95),v("pz")],hm=mul(add(j.thighL,j.thighR),.5),P=add(hipMid,mv(Rp,sub(j.pelvis,hm)));set("pelvis",P,Rp);
  const half=mm(ry(v("bt")/2),mm(rx(v("bf")/2),rz(-v("bs")/2))),Rs=mm(Rp,half),ps=add(P,mv(Rp,rel("spine","pelvis")));set("spine",ps,Rs);const Rc=mm(Rs,half),pc=add(ps,mv(Rs,rel("chest","spine")));set("chest",pc,Rc);
  const pn=add(pc,mv(Rc,rel("neck","chest")));
  {let gz=c.gx===undefined?mv(Rc,[0,0,1]):sub([c.gx,c.gy,c.gz],add(pn,[0,.12,0]));const l=mv(tr(Rc),unit(gz));let ya=clamp(Math.atan2(l[0],l[2])/D,-72,72),pi=clamp(-Math.asin(clamp(l[1],-1,1))/D,-48,46);ya+=v("nt");pi+=v("nf");const h=mm(ry(ya*.45),rx(pi*.45)),Rn=mm(Rc,h),Rh=mm(Rc,mm(ry(ya),rx(pi)));set("neck",pn,Rn);const ph=add(pn,mv(Rn,rel("head","neck")));set("head",ph,Rh);B.top={p:add(ph,mv(Rh,rel("top","head")))}}
  // the hurley first, because the hands follow it
  let hur=null;if(c.hx!==undefined){const a=c.haz*D,e=c.hel*D,dir=[Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)],o=[c.px+c.hx,c.py+c.hy,c.pz+c.hz];const side=unit(cross(Math.abs(dir[1])>.98?[Math.cos(a),0,-Math.sin(a)]:[0,1,0],dir)),R0=cols(side,dir,cross(side,dir));hur={p:o,d:dir,R:mm(axis(dir,v("hro")),R0)}}
  for(const s of"LR"){const q=s==="L"?1:-1;
   // leg
   const H=add(hipMid,mv(Rp,sub(j["thigh"+s],hm)));let Rt=mm(Rp,mm(rx(-v("hf"+s)),mm(rz(q*v("ha"+s)),ry(q*v("hr"+s))))),Kp=add(H,col(Rt,1),-L["thigh"+s]),Rk=mm(Rt,rx(v("k"+s))),Ap=add(Kp,col(Rk,1),-L["shin"+s]),Rf=mm(Rk,rx(-v("a"+s)));let tb=v("t"+s);const w=clamp(v("fw"+s),0,1),F=footL[s];
   if(w>0){let fp=v("fp"+s);const Rf0=ry(v("fd"+s)),ball=[c["fx"+s],F.th+v("fy"+s),c["fz"+s]],mx=(L["thigh"+s]+L["shin"+s])*.997;let Rl,A2;for(let i=0;i<9;i++){Rl=mm(Rf0,rx(fp));A2=add(ball,mv(Rl,F.toe),-1);const o=len(sub(A2,H))-mx;if(o<=.0005||fp>76)break;fp+=Math.min(12,o*330)}const T=mix(Ap,A2,w),k1=mm(ry(v("fd"+s)+q*v("kn"+s)),I),pole=add(mul(col(k1,2),w),col(Rt,2),1-w),r2=ik(H,T,L["thigh"+s],L["shin"+s],add(pole,mul(col(Rp,2),.15)));miss["leg"+s]=r2.miss*w;Kp=r2.E;Ap=r2.W;
     const bend=unit(add(pole,mul(unit(sub(Ap,H)),-dot(pole,unit(sub(Ap,H))))));Rt=fYZ(sub(H,Kp),bend);Rk=fYZ(sub(Kp,Ap),bend);
     if(len(sub(H,Ap))<(L["thigh"+s]+L["shin"+s])*.985){const X=unit(cross(sub(H,Kp),sub(Kp,Ap)));/* the knee's hinge */const hx=dot(X,col(Rt,0))<0?mul(X,-1):X;Rt=fYX(sub(H,Kp),hx);Rk=fYX(sub(Kp,Ap),hx)}
     Rf=mixM(Rf,Rl,w);tb=tb*(1-w)+w*Math.max(0,fp)}
   if(w<1){const low=()=>{const b=add(Ap,mv(Rf,F.toe)),h=add(Ap,mv(Rf,[0,-F.h+.012,-.045])),t=add(b,mv(mm(Rf,rx(-tb)),sub(F.tip,F.toe)));return Math.max(0,F.th-b[1],.012-h[1],.018-t[1])},up=low();if(up>0){const T=add(Ap,[0,up,0]),X=col(Rk,0),pole=col(Rt,2),r2=ik(H,T,L["thigh"+s],L["shin"+s],add(pole,col(Rk,2),.5));Kp=r2.E;Ap=r2.W;Rt=fYX(sub(H,Kp),X);Rk=fYX(sub(Kp,Ap),X)}}
   set("thigh"+s,H,Rt);set("shin"+s,Kp,Rk);set("foot"+s,Ap,Rf);const Rtoe=mm(Rf,rx(-tb));set("toe"+s,add(Ap,mv(Rf,F.toe)),Rtoe);B["ball"+s]={p:add(Ap,mv(Rf,F.toe))};B["tip"+s]={p:add(B["ball"+s].p,mv(Rtoe,sub(F.tip,F.toe)))};
   // arm
   const el=Math.max(0,90-Math.abs(90-Math.hypot(v("sa"+s),0)))*0+clamp((Math.max(Math.abs(v("sf"+s)),v("sa"+s))-50)*.28,0,32),Rcl=mm(Rc,mm(ry(q*-v("cp"+s)),rz(q*(el+v("cl"+s))))),Cp=add(pc,mv(Rc,rel("clav"+s,"chest"))),S=add(Cp,mv(Rcl,rel("ua"+s,"clav"+s)));set("clav"+s,Cp,Rcl);
   let Ru=mm(Rc,mm(rx(-v("sf"+s)),mm(rz(q*v("sa"+s)),ry(q*-v("sr"+s))))),E=add(S,col(Ru,1),-L["ua"+s]),Ra=mm(Ru,rx(-v("e"+s,15))),W=add(E,col(Ra,1),-L["fa"+s]),Rh=mm(Ra,mm(ry(q*-v("pr"+s,10)),mm(rz(q*-v("w"+s)),rx(-v("wd"+s))))),g=v("g"+s,.35);
   const iw=clamp(v("iw"+s),0,1),hw=hur?clamp(v("hw"+s),0,1):0;
   const pole0=()=>mv(Rc,[q*v("ex"+s,.55),v("ey"+s,-1),v("ez"+s,-.35)]);
   const blend=(Ru2,Ra2,Rh2,k)=>{Ru=mixM(Ru,Ru2,k);Ra=mixM(Ra,Ra2,k);Rh=mixM(Rh,Rh2,k);E=add(S,col(Ru,1),-L["ua"+s]);W=add(E,col(Ra,1),-L["fa"+s])};
   if(iw>0){const r2=ik(S,[c["ix"+s],c["iy"+s],c["iz"+s]],L["ua"+s],L["fa"+s],pole0()),X=mul(unit(cross(sub(S,r2.E),sub(r2.W,r2.E))),-1),Ru2=fYX(sub(S,r2.E),X),Ra2=fYX(sub(r2.E,r2.W),X);miss["arm"+s]=r2.miss*iw;blend(Ru2,Ra2,c["hy"+s]!==undefined?mm(ry(c["hy"+s]),mm(rx(-v("hp"+s)),ry(q*-v("ht"+s)))):mm(Ra2,mm(ry(q*-v("pr"+s,10)),rz(q*-v("w"+s)))),iw)}
   if(hw>0){const at=s===(c.top||"R")?GRIP[0]:GRIP[1]+v("slide")*.35,hp=add(hur.p,hur.d,at);let el2=E,Y,wr,r2,RhT;const fix=c["rh"+s],e1=col(hur.R,0),e2=col(hur.R,2);let rh;for(let i=0;i<4;i++){const to=sub(add(el2,S,.25),mul(hp,1.25));Y=unit(add(to,hur.d,-dot(to,hur.d)));rh=Math.atan2(dot(Y,e2),dot(Y,e1))/D;if(fix!==undefined)Y=add(mul(e1,Math.cos(fix*D)),e2,Math.sin(fix*D));RhT=fYZ(Y,hur.d);const pal=mul(col(RhT,0),-q);wr=add(add(hp,pal,-.030),Y,L["hand"+s]*.98);r2=ik(S,wr,L["ua"+s],L["fa"+s],pole0());el2=r2.E}
     if(rh!==undefined)sample["rh"+s]=rh;
     // swing the elbow round to where the forearm has least to twist, keeping it off the ribs
     {const u=unit(sub(r2.W,S)),m0=add(S,u,dot(sub(r2.E,S),u)),off=sub(r2.E,m0);let sw=0,st=0,sc=0;for(let a=-100;a<=100;a+=10){const E3=add(m0,mv(axis(u,a),off)),X3=mul(unit(cross(sub(S,E3),sub(r2.W,E3))),-1),t3=twist(fYX(sub(E3,r2.W),X3),RhT),l=mv(tr(Rc),sub(E3,pc)),in3=Math.max(0,.21-Math.hypot(l[0],l[2]*1.35))*(l[1]>.32?0:1),co=(Math.max(0,Math.abs(t3)-70)/22)**2+(a/75)**2+(in3/.035)**2,w3=Math.exp(-co*1.2);sw+=w3;st+=w3*a}const a3=c["sz"+s]!==undefined?c["sz"+s]:sw>1e-9?st/sw:0;sample["sz"+s]=a3;r2.E=add(m0,mv(axis(u,a3),off))}
     const X=mul(unit(cross(sub(S,r2.E),sub(r2.W,r2.E))),-1);if(hw>.5&&r2.miss>.001)pull=add(pull||[0,0,0],unit(sub(S,wr)),r2.miss*(hw*2-1)*1.05);miss["arm"+s]=r2.miss*hw;blend(fYX(sub(S,r2.E),X),fYX(sub(r2.E,r2.W),X),RhT,hw);g=g*(1-hw)+hw}
   set("ua1"+s,S,Ru);const em=add(S,sub(E,S),.5);set("ua2"+s,em,Ru);set("fa1"+s,E,Ra);const tw=twist(Ra,Rh);set("fa2"+s,mix(E,W,.5),mm(Ra,ry(tw*.6)));set("hand"+s,W,Rh);B["fa1"+s].tw=tw;
   const cu=rz(q*-(18+62*g)),k1=add(W,mv(Rh,mv(tr(r["hand"+s]),rel("f1"+s,"hand"+s)))),R1=mm(Rh,cu),k2=add(k1,mv(R1,mv(tr(r["hand"+s]),rel("f2"+s,"f1"+s))));set("f1"+s,k1,R1);set("f2"+s,k2,mm(R1,rz(q*-(20+78*g))));B["palm"+s]={p:add(k1,mul(col(Rh,0),-q),.035)}}
  // centre of mass
  let com=[0,0,0],m=0;const put=(p,k)=>{com=add(com,p,k);m+=k};put(add(B.head.p,sub(B.top.p,B.head.p),.45),.069);put(mix(B.neck.p,hipMid,.52),.435);for(const s of"LR"){const q=(a,b,k,w)=>put(mix(B[a+s].p,B[b+s].p,k),w);q("ua1","fa1",.58,.027);q("fa1","hand",.46,.016);put(B["palm"+s].p,.006);q("thigh","shin",.41,.142);q("shin","foot",.44,.043);q("foot","ball",.6,.014)}com=mul(com,1/m);
  return{B,hur,com,miss,pull,sample,hip:hipMid}}
 // the matrix that carries each bone's skin from the rest pose, as 12 numbers (3x3 then place)
 const RB={pelvis:"pelvis",spine:"spine",chest:"chest",neck:"neck",head:"head"};
 function skin(S){const o={};const one=(b,rest,Rr)=>{const x=S.B[b],R=mm(x.R,tr(Rr));o[b]=[...R,...sub(x.p,mv(R,rest))]};for(const b of["pelvis","spine","chest","neck","head"])one(b,j[b],r[b]);
  for(const s of"LR"){one("clav"+s,j["clav"+s],I);one("ua1"+s,j["ua"+s],r["ua"+s]);one("ua2"+s,mix(j["ua"+s],j["fa"+s],.5),r["ua"+s]);one("fa1"+s,j["fa"+s],r["fa"+s]);const rt=twist(r["fa"+s],r["hand"+s]);one("fa2"+s,mix(j["fa"+s],j["hand"+s],.5),mm(r["fa"+s],ry(rt*.6)));one("hand"+s,j["hand"+s],r["hand"+s]);one("f1"+s,j["f1"+s],r["hand"+s]);one("f2"+s,j["f2"+s],r["hand"+s]);one("thigh"+s,j["thigh"+s],r["thigh"+s]);one("shin"+s,j["shin"+s],r["shin"+s]);one("foot"+s,j["foot"+s],r["foot"+s]);one("toe"+s,j["toe"+s],r["foot"+s])}return o}
 return{solve,skin,L,H:who.H,j,r}}
/* a movement's channels: {name:[[t,value],...]}. Smooth curves through the points, with no overshoot past a turning point. */
function curve(k){const n=k.length;if(n===1)return()=>k[0][1];const d=[],m=[];for(let i=0;i<n-1;i++)d.push((k[i+1][1]-k[i][1])/(k[i+1][0]-k[i][0]));m[0]=0;m[n-1]=0;for(let i=1;i<n-1;i++){if(d[i-1]*d[i]<=0)m[i]=0;else{const h0=k[i][0]-k[i-1][0],h1=k[i+1][0]-k[i][0],w1=2*h1+h0,w2=h1+2*h0;m[i]=(w1+w2)/(w1/d[i-1]+w2/d[i])}}
 return t=>{if(t<=k[0][0])return k[0][1];if(t>=k[n-1][0])return k[n-1][1];let i=0;while(t>k[i+1][0])i++;const h=k[i+1][0]-k[i][0],s=(t-k[i][0])/h,s2=s*s,s3=s2*s;return(2*s3-3*s2+1)*k[i][1]+(s3-2*s2+s)*h*m[i]+(-2*s3+3*s2)*k[i+1][1]+(s3-s2)*h*m[i+1]}}
function track(ch){const f={};for(const k in ch)f[k]=curve(ch[k]);return f}
const POS=/^(p[xyz]|f[xyz][LR]|h[xyz]|g[xyz]|i[xyz][LR])$/;
/* m.com gives the speed that the centre of gravity should have (y up, z forward, m/s; "fall" is free fall). carry works out how far to
   shift the hips, moment by moment, so that it does. */
function carry(rig,m){const N=Math.round(m.dur*100),K=rig.H/1.8,out={},{com,...rest}=m,rd=ready(rig,rest);for(const[ax,k]of[["y",1],["z",2]]){if(!com[ax])continue;const v=curve(com[ax]),fall=ax==="y"&&com.fall;let p=rd.at(0).com[k];const d=[];for(let i=0;i<=N;i++){const t=i/100;let S=rd.at(t);const c=rd.chans(t);d.push(p-S.com[k]);for(let j=0;j<2;j++){const e={...c};e["p"+ax]+=d[i];d[i]+=p-rig.solve(e).com[k]}
  for(let j=0;j<10;j++){const u=t+(j+.5)/1000;p+=.001*(fall&&u>fall[0]&&u<fall[1]?fall[2]-9.81*(u-fall[0]):v(u)*(ax==="z"?K:1))}}out["p"+ax]=t=>{const x=clamp(t*100,0,N),i=Math.min(N-1,Math.floor(x));return d[i]+(d[i+1]-d[i])*(x-i)}}return out}
/* a movement made ready for one athlete: at(t) gives the solved pose. fault is one of MLFAULTS (moves.js), and amount how much of it (0 to 1).
   For the hurley, the roll of the wrists and the swing of the elbows are worked out first and then smoothed over time. */
function ready(rig,m,fault,amount=1){const K=rig.H/1.8,f=track(m.ch),g=fault?track(fault.add):{},sc=fault&&fault.scale||{},fix={};let corr=null;const ease=(t,a)=>{const x=clamp((t-a)/.2,0,1);return x*x*(3-2*x)};
 const chans=t=>{const c={};for(const k in f)c[k]=f[k](t);for(const k in sc){const u=(fault.from?ease(t,fault.from):1)*amount;c[k]=c[k]*(1-u)+(sc[k][1]+c[k]*sc[k][0])*u}for(const k in g)c[k]=(c[k]||0)+g[k](t)*amount;if(fault&&fault.hands&&amount>.5)c.top=fault.hands;for(const k in c)if(POS.test(k))c[k]*=K;for(const k in fix)c[k]=fix[k](t);if(corr)for(const k in corr)c[k]+=corr[k](t);return c};
 if(m.ch.hx){const N=Math.round(m.dur*100);for(const kind of["rh","sz"])for(const s of"LR"){const k=kind+s,v=[];let was;for(let i=0;i<=N;i++){const S=rig.solve(chans(i/100));let x=S.sample[k];if(x===undefined){v.push(undefined);continue}if(kind==="rh"&&was!==undefined)x+=360*Math.round((was-x)/360);was=x;v.push(x)}const a=v.findIndex(x=>x!==undefined);if(a<0)continue;for(let i=0;i<a;i++)v[i]=v[a];for(let i=a;i<=N;i++)if(v[i]===undefined)v[i]=v[i-1];const w=v.map((_,i)=>{let p=0,q=0;for(let j=-12;j<=12;j++){const e=Math.exp(-j*j/40);p+=e*v[clamp(i+j,0,N)];q+=e}return p/q});fix[k]=t=>{const x=clamp(t*100,0,N),i=Math.min(N-1,Math.floor(x));return w[i]+(w[i+1]-w[i])*(x-i)}}}
 const at=t=>rig.solve(chans(t));if(m.com)corr=m.com&&(m["_c"+rig.H]||(m["_c"+rig.H]=carry(rig,m)));
 return{at,chans,K}}
/* the centre of gravity's velocity, and the push from the ground in body weights, smoothed */
function motion(rd,m){const N=Math.round(m.dur*100),p=[];for(let i=-14;i<=N+14;i++)p.push(rd.at(clamp(i/100,0,m.dur)).com);const vel=[],F=[];const sm=(f,s)=>{const o=[0,0,0];let q=0;for(let j=-12;j<=12;j++){const e=Math.exp(-j*j/(2*s*s));const v=f(j);for(let d=0;d<3;d++)o[d]+=e*v[d];q+=e}return o.map(x=>x/q)};
 for(let i=0;i<=N;i++){vel.push(sm(j=>{const k=clamp(i+14+j,1,p.length-2);return mul(sub(p[k+1],p[k-1]),50)},1.6))}for(let i=0;i<=N;i++){const a=sm(j=>{const k=clamp(i+j,1,N-1);return mul(sub(vel[k+1],vel[k-1]),50)},2.6);F.push([a[0]/9.81,a[1]/9.81+1,a[2]/9.81])}return{vel,F}}
G.MLRIG={RIG,track,curve,ready,motion,v:{add,sub,dot,cross,len,mul,unit,mix,mv,mm,tr,col,cols,rx,ry,rz,axis,fYZ,fYX,clamp},HURL,GRIP}})(globalThis);

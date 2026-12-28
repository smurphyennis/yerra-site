/* Engine workshop: the 3D engine. EWMODEL(canvas) builds a one-cylinder, four-stroke petrol engine out of plain shapes with
   three.js and gives back an object that can take parts off, put them on, cut the engine open and turn it.
   Everything is in engine units, with the crankshaft's centre line at 0,0 running along z. Seen from the front (+z) the
   inlet side is on the left and the crankshaft turns clockwise. th is the crank angle in degrees through one full cycle:
   0 to 180 induction, 180 to 360 compression, 360 to 540 power, 540 to 720 exhaust, with 0 and 360 at top dead centre.
   Every part can be sliced at z = 0: its hull is clipped there and a hatched red face, drawn in section(), closes the cut. */
globalThis.EWMODEL=canvas=>{"use strict";
const T=THREE,{PI,sin,cos,min,max,abs,hypot,asin,sqrt,atan2,floor}=Math,V=(x,y,z=0)=>new T.Vector3(x,y,z),D=PI/180;
const clamp=(x,a=0,b=1)=>min(b,max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
let R;try{R=new T.WebGLRenderer({canvas,antialias:true,powerPreference:"high-performance"})}catch(e){return null}
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.95;R.outputColorSpace=T.SRGBColorSpace;R.localClippingEnabled=true;
const S=new T.Scene();S.background=new T.Color("#20343b");S.fog=new T.Fog("#20343b",55,130);
{const p=new T.PMREMGenerator(R);S.environment=p.fromScene(new T.RoomEnvironment(),.04).texture;S.environmentIntensity=.62;p.dispose()}
const cam=new T.PerspectiveCamera(30,1,.5,220),root=new T.Group();S.add(root);
const sun=new T.DirectionalLight("#fff3de",2.3);sun.position.set(-9,20,14);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;Object.assign(sun.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:2,far:60});S.add(sun,sun.target);
const fill=new T.DirectionalLight("#bfe2ee",.7);fill.position.set(10,8,-12);S.add(fill);

/* ---- sizes ---- */
const Rb=1,THROW=.95,ROD=3,CROWN=.6,DECK=4.6,HB=4.66,SPLIT=7.58,TOP=8.45,BENCH=-2.9,TILT=.3,ST=sin(TILT),CT=cos(TILT);
const SEAT=[.54,4.87],LIFT=.22,CB=.42,CW=70,SCAM=2.84,CAMX=SEAT[0]+ST*SCAM,CAMY=SEAT[1]+CT*SCAM,INC=105,EXC=615,BELTZ=-1.55;
const roofY=x=>SEAT[1]+(SEAT[0]-abs(x))*ST/CT;
const lift=(th,c)=>{let d=((th-c)%720+720)%720;if(d>360)d-=720;const u=d/2/CW;return abs(u)>=1?0:LIFT*(1-u*u)**2};
const pinY=th=>THROW*cos(th*D)+sqrt(ROD*ROD-(THROW*sin(th*D))**2);

/* ---- materials: each part has its own copies, so that one part can light up or be cut on its own ---- */
const tex=(w,h,f,rep)=>{const c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...rep)}return t};
const hatch=s=>tex(64,64,(c,w)=>{c.fillStyle="#cf3a2b";c.fillRect(0,0,w,w);c.strokeStyle="#8f1f16";c.lineWidth=5;c.beginPath();for(let i=-1;i<3;i++){const x=i*32;c.moveTo(s>0?x:x+64,64);c.lineTo(s>0?x+64:x,0)}c.stroke()},[4.5,4.5]),HA=hatch(1),HB2=hatch(-1);
const DEF={alu:["#c3c8ca",.42,.75],cast:["#9ba2a5",.6,.6],steel:["#dfe3e6",.22,1],forged:["#8d9396",.38,.9],iron:["#6f7477",.5,.8],dark:["#24292c",.6,.35],black:["#15181a",.75,.05],rubber:["#1b1d1f",.9,0],cover:["#0f6f78",.38,.25],brass:["#d8a945",.3,.9],copper:["#c9764a",.35,.9],white:["#f4f1e8",.3,0],pipe:["#b59a86",.28,.95],blue:["#4f9be0",.32,.6],orange:["#e8793a",.32,.6],yellow:["#f5b21c",.5,.1],hole:["#0b0d0e",1,0],oil:["#c58a1c",.12,.1],green:["#3f9b5a",.45,.2]};
let P=null;const parts={},list=[];
const M=(n,o)=>{const k=n+(o?JSON.stringify(o):"");if(P.mats[k])return P.mats[k];const[c,r,m]=DEF[n];return P.mats[k]=new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,side:P.shell?T.DoubleSide:T.FrontSide,...(P.shell?{clippingPlanes:[P.plane],clipShadows:true}:{}),...o})};
const begin=(id,unit,shell)=>{P=parts[id]={id,unit,shell,g:new T.Group(),mats:{},plane:new T.Plane(V(0,0,-1),99),faces:[],k:0,to:0,glow:0,asm:{p:V(0,0),q:new T.Quaternion()}};P.g.userData.part=id;root.add(P.g);list.push(P);return P};
const add=(geo,m,x=0,y=0,z=0,to)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;(to||P.g).add(o);return o};
const inv=new T.MeshBasicMaterial({visible:false});
/* shapes */
const poly=a=>{const s=new T.Shape();a.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));s.closePath();return s};
const rr=(w,h,r,s=new T.Shape())=>{s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);return s};
const disc=(r,s=new T.Shape(),x=0,y=0)=>{s.absarc(x,y,r,0,PI*2,false);return s};
const holed=(s,...h)=>{s.holes.push(...h);return s};
const ext=(s,d,b=0,seg=20)=>new T.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:2,curveSegments:seg});
/* a slab standing on a plan shape, from y0 to y1; walls only when open */
const slab=(s,y0,y1,m,b=0,open)=>add(ext(s,y1-y0,b,24).rotateX(-PI/2),open?[inv,m]:m,0,y0+b,0);
/* a plate standing upright, drawn in x and y, from z0 to z1 */
const plate=(s,z0,z1,m,b=0,to)=>add(ext(s,z1-z0,b),m,0,0,z0+b,to);
const rod=(r,z0,z1,m,to,x=0,y=0,n=28)=>add(new T.CylinderGeometry(r,r,z1-z0,n).rotateX(PI/2),m,x,y,(z0+z1)/2,to);
const post=(r1,r2,y0,y1,m,x=0,z=0,n=24,to)=>add(new T.CylinderGeometry(r2,r1,y1-y0,n),m,x,(y0+y1)/2,z,to);
const lathe=(a,m,n=48,to)=>add(new T.LatheGeometry(a.map(p=>new T.Vector2(p[0],p[1])),n),m,0,0,0,to);
const hex=(r,y0,y1,m,x,z,to)=>post(r,r,y0,y1,m,x,z,6,to);
const section=(pts,mat,both=true)=>{for(const s of both?[1,-1]:[1]){const f=new T.Mesh(new T.ShapeGeometry(poly(pts.map(p=>[p[0]*s,p[1]]))),mat);f.position.z=.002;f.receiveShadow=true;f.visible=false;P.g.add(f);P.faces.push(f)}};
const cutM=(t=HA)=>P.mats["cut"+t.id]=P.mats["cut"+t.id]||new T.MeshStandardMaterial({map:t,roughness:.75});
const metal=c=>P.mats["m"+c]=P.mats["m"+c]||new T.MeshStandardMaterial({color:c,roughness:.5,metalness:.5});

/* ---- the block: crankcase, finned barrel and iron liner ---- */
begin("block","block",1);{const a=M("cast"),ring=()=>holed(rr(1.95,1.3,.35),disc(1.1,new T.Path()));
 slab(holed(disc(1.3),disc(1.1,new T.Path())),1.6,4.6,a,0,1);const fins=[];for(let y=1.92;y<4.3;y+=.29){fins.push(y);slab(ring(),y,y+.11,a,.02)}slab(ring(),4.44,DECK,a,.02);
 slab(holed(rr(2,1.3,.3),disc(1.1,new T.Path())),1.38,1.65,a,.03);
 for(const s of[-1,1]){add(new T.BoxGeometry(.28,2.72,2.2),a,s*1.86,.05,0);add(new T.BoxGeometry(.7,.24,1.5),a,s*2.3,-.1,0);hex(.13,.02,.14,M("steel"),s*2.42,.45);hex(.13,.02,.14,M("steel"),s*2.42,-.45);
  /* the front and back walls, with a half-round seat for the crankshaft that is open underneath */
  const w=new T.Shape();w.moveTo(-2,-1.3);w.lineTo(-.4,-1.3);w.lineTo(-.4,0);w.absarc(0,0,.4,PI,0,true);w.lineTo(.4,-1.3);w.lineTo(2,-1.3);w.lineTo(2,1.4);w.lineTo(-2,1.4);w.closePath();plate(w,s>0?.96:-1.3,s>0?1.3:-.96,a,.03);
  for(const x of[-1.72,1.72])for(const y of[-1,1.1])rod(.1,s>0?1.3:-1.36,s>0?1.36:-1.3,M("steel"),null,x,y,6)}
 add(new T.CylinderGeometry(Rb,Rb,3.2,64,1,true),M("steel",{roughness:.3}),0,3,0);
 for(const s of[-1,1])for(const z of[-1.02,1.02])post(.07,.07,4.6,4.75,M("steel"),s*1.6,z,12);
 const o=[[1.1,1.38],[1.1,4.6],[1.95,4.6],[1.95,4.44],[1.3,4.44]];for(const y of fins.slice().reverse())o.push([1.3,y+.11],[1.95,y+.11],[1.95,y],[1.3,y]);o.push([1.3,1.65],[2,1.65],[2,-1.3],[1.72,-1.3],[1.72,1.38]);section(o,cutM());section([[1,1.4],[1.1,1.4],[1.1,4.6],[1,4.6]],metal("#d9dee0"))}

begin("sump","sump",1);{const a=M("dark"),f=()=>holed(rr(2.06,1.32,.32),rr(1.84,1.12,.22,new T.Path()));slab(f(),-1.42,-1.3,a,.02);slab(rr(1.96,1.24,.3),-2.14,-1.42,a,.05,0);P.g.children.pop();
 slab(holed(rr(1.96,1.24,.3),rr(1.84,1.12,.22,new T.Path())),-2.06,-1.42,a);slab(rr(1.96,1.24,.3),-2.14,-2.02,a,.04);rod(.12,1.24,1.36,M("brass"),null,1.2,-1.85,6);
 const oil=add(new T.PlaneGeometry(3.68,1.12).rotateX(-PI/2),M("oil"),0,-1.72,-.56);oil.castShadow=false;const w=add(new T.PlaneGeometry(3.68,.3),new T.MeshStandardMaterial({color:"#c58a1c",roughness:.2,transparent:true,opacity:.85}),0,-1.87,0);w.visible=false;P.faces.push(w);
 for(const s of[-1,1])for(const z of[-1.2,1.2])hex(.08,-1.5,-1.42,M("steel"),s*1.6,z);section([[0,-2.14],[1.96,-2.14],[1.96,-1.42],[2.06,-1.42],[2.06,-1.3],[1.84,-1.3],[1.84,-2.02],[0,-2.02]],cutM(HB2))}

/* ---- the bottom end ---- */
begin("capMain","caps",1);for(const s of[-1,1]){const w=new T.Shape();w.moveTo(-.39,-1.28);w.lineTo(.39,-1.28);w.lineTo(.39,0);w.absarc(0,0,.37,0,PI,true);w.lineTo(-.39,0);w.closePath();plate(w,s>0?.98:-1.28,s>0?1.28:-.98,M("forged"),.02);for(const x of[-.25,.25])hex(.09,-1.4,-1.28,M("steel"),x,s*1.13)}
begin("crank","crank");{const st=M("steel"),f=M("forged"),pin=V(0,THROW);
 rod(.36,.54,1.95,st);rod(.36,-1.42,-.54,st);rod(.2,-2.62,-1.42,st);rod(.22,1.95,2.3,st);add(new T.BoxGeometry(.09,.1,.3),M("brass"),0,.22,2.12);
 for(const s of[-1,1]){const w=new T.Shape();w.moveTo(-.44,THROW);w.absarc(0,THROW,.44,PI,0,true);w.lineTo(.5,.1);w.lineTo(1.12,-.35);w.absarc(0,0,1.22,-.3,-PI+.3,true);w.lineTo(-.5,.1);w.closePath();plate(w,s>0?.31:-.56,s>0?.56:-.31,f,.04)}
 rod(.29,-.34,.34,st,null,0,THROW);plate(gear(.5,20,.05),BELTZ-.17,BELTZ+.17,f);const d=add(new T.CylinderGeometry(.06,.06,.05,16).rotateX(PI/2),M("yellow"),0,.34,BELTZ-.18);P.mark=d}
function gear(r,n,d,s=new T.Shape()){for(let i=0;i<n;i++)for(const[q,e]of[[0,-1],[.18,1],[.5,1],[.68,-1]]){const a=(i+q)/n*2*PI,R=r+d*e/2;i||q?s.lineTo(cos(a)*R,sin(a)*R):s.moveTo(cos(a)*R,sin(a)*R)}s.closePath();return s}
begin("flywheel","flywheel");{const h=[];for(let i=0;i<6;i++){const a=i*PI/3+.3;h.push(disc(.24,new T.Path(),cos(a)*1.05,sin(a)*1.05))}
 plate(holed(gear(1.72,84,.09),disc(1.5,new T.Path())),-2.32,-2.12,M("steel"));plate(holed(disc(1.56),...h),-2.4,-2.08,M("iron"),.03);plate(disc(.5),-2.5,-2.02,M("iron"),.04);rod(.24,-2.68,-2.48,M("steel"),null,0,0,6);const m=add(new T.BoxGeometry(.07,.3,.03),M("yellow"),0,1.35,-2.405);P.mark=m}
begin("rod","piston");{const m=M("forged"),w=new T.Shape();w.moveTo(-.48,-ROD);w.lineTo(-.5,-ROD+.12);w.quadraticCurveTo(-.42,-ROD+.55,-.19,-ROD+.85);w.lineTo(-.15,-.36);w.quadraticCurveTo(-.32,-.2,-.31,0);w.absarc(0,0,.31,PI,0,true);w.quadraticCurveTo(.32,-.2,.15,-.36);w.lineTo(.19,-ROD+.85);w.quadraticCurveTo(.42,-ROD+.55,.5,-ROD+.12);w.lineTo(.48,-ROD);w.lineTo(.3,-ROD);w.absarc(0,-ROD,.3,0,PI,false);w.closePath();w.holes.push(disc(.17,new T.Path()));plate(w,-.13,.13,m,.03);
 const f=new T.Shape();f.moveTo(-.19,-ROD+.8);f.lineTo(-.15,-.4);f.lineTo(-.09,-.4);f.lineTo(-.11,-ROD+.8);f.closePath();for(const s of[-1,1]){const g=f.clone();const e=plate(g,-.2,.2,m,.02);if(s<0)e.scale.x=-1,e.material=M("forged",{side:T.DoubleSide})}
 const ring=new T.Shape();ring.absarc(0,-ROD,.44,0,PI,false);ring.absarc(0,-ROD,.3,PI,0,true);plate(ring,-.26,.26,m,.02);plate(holed(disc(.27),disc(.17,new T.Path())),-.26,.26,m,.02)}
begin("capRod","caps");{const m=M("forged"),r=new T.Shape();r.moveTo(.3,0);r.absarc(0,0,.3,0,-PI,true);r.lineTo(-.56,0);r.lineTo(-.56,-.2);r.lineTo(-.4,-.24);r.absarc(0,0,.46,-PI+.55,-.55,false);r.lineTo(.56,-.2);r.lineTo(.56,0);r.closePath();plate(r,-.26,.26,m,.02);for(const x of[-.48,.48])hex(.08,-.3,-.2,M("steel"),x,0)}
begin("piston","piston");{const g=[];for(const y of[.5,.37,.24])g.push([.985,y+.03],[.9,y+.03],[.9,y-.03],[.985,y-.03]);
 lathe([[.001,CROWN],[.9,CROWN],[.97,CROWN-.03],...g,[.985,-.3],[.975,-.62],[.86,-.62],[.84,.05],[.6,.14],[.001,.16]],M("alu",{side:T.DoubleSide,metalness:.6}),72);for(const s of[-1,1]){rod(.27,s>0?.22:-.86,s>0?.86:-.22,M("alu",{side:T.DoubleSide,metalness:.6}));rod(.2,s>0?.95:-.975,s>0?.975:-.95,M("dark"))}
 const m=add(new T.CircleGeometry(.09,20).rotateX(-PI/2),M("dark"),-.6,CROWN+.004,0)}
begin("pin","piston");add(new T.CylinderGeometry(.165,.165,1.97,32,1,true).rotateX(PI/2),M("steel",{side:T.DoubleSide}));for(const s of[-1,1])add(new T.RingGeometry(.09,.165,28),M("steel",{side:T.DoubleSide}),0,0,s*.985);
begin("rings","piston");[.5,.37,.24].forEach((y,i)=>{const a=.05,s=new T.Shape(),t=i*2.1+.6;s.absarc(0,0,.998,t+a,t+2*PI-a,false);s.absarc(0,0,.9,t+2*PI-a,t+a,true);s.closePath();const m=add(ext(s,.055,0,60).rotateX(-PI/2),M(i<2?"steel":"brass"),0,y-.0275,0);m.userData.y=y});

/* ---- the top end ---- */
begin("gasket","gasket",1);slab(holed(rr(1.95,1.3,.35),disc(1.02,new T.Path())),DECK+.004,HB-.004,M("copper"));section([[1.02,DECK],[1.95,DECK],[1.95,HB],[1.02,HB]],metal("#d98150"));
/* the port runs from the valve seat out to the side; off() gives its edge */
const bez=(a,b,c,d,n)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t,f=k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k];return[f(0),f(1)]});
const off=(p,r)=>p.map((q,i)=>{const a=p[max(0,i-1)],b=p[min(p.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1]);return[q[0]-(b[1]-a[1])/l*r,q[1]+(b[0]-a[0])/l*r]});
/* drawn for the right (exhaust) side and mirrored for the inlet */
const PORT=bez(SEAT,[SEAT[0]+ST*.75,SEAT[1]+CT*.75],[1.25,5.72],[1.95,5.78],16),tube=(p,r,m,sx=1,n=24)=>add(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>V(q[0]*sx,q[1]))),p.length*3,r,n,false),m);
begin("head","head",1);{const a=M("alu"),c=()=>disc(1,new T.Path()),low=off(PORT,-.29),up=off(PORT,.29);low[16][0]=up[16][0]=1.95;
 slab(holed(rr(1.95,1.3,.35),c()),HB,4.94,a,.02);slab(holed(rr(1.95,1.3,.35),c()),5.1,5.2,a,.02);slab(rr(1.5,1.1,.3),4.9,5.4,a,0,1);slab(holed(rr(1.95,1.15,.3),c()),5.34,5.4,a);slab(rr(1.95,1.15,.3),5.36,6.1,a,0,1);slab(rr(2.26,1.2,.3),6.07,6.25,a,.02);
 for(const s of[-1,1]){add(new T.BoxGeometry(.16,1.34,1.9),a,s*2.18,6.91,0);const w=new T.Shape();w.moveTo(-2.26,6.24);w.lineTo(2.26,6.24);w.lineTo(2.26,SPLIT);w.lineTo(CAMX+.2,SPLIT);w.absarc(CAMX,SPLIT,.2,0,PI,true);w.lineTo(-CAMX+.2,SPLIT);w.absarc(-CAMX,SPLIT,.2,0,PI,true);w.lineTo(-2.26,SPLIT);w.closePath();plate(w,s>0?.98:-1.2,s>0?1.2:-.98,a,.02);
  tube(PORT,.29,M("dark",{color:s<0?"#50626d":"#6a5148",metalness:.4}),s);add(new T.CylinderGeometry(.46,.46,.1,32).rotateZ(PI/2),a,s*1.96,5.78,0);add(new T.CircleGeometry(.29,28).rotateY(s*PI/2),M("hole"),s*2.013,5.78,0);
  post(.075,.075,5.75,6.6,M("brass"),0,0,16).applyMatrix4(new T.Matrix4());const g=P.g.children[P.g.children.length-1];g.rotation.z=-s*TILT;g.position.set(s*(SEAT[0]+ST*1.3),SEAT[1]+CT*1.3,0)}
 add(new T.CylinderGeometry(.3,.3,SPLIT-6.25,28,1,true),a,0,(SPLIT+6.25)/2,0);add(new T.CylinderGeometry(.2,.2,SPLIT-5.6,28,1,true),M("dark"),0,(SPLIT+5.6)/2,0);add(new T.CylinderGeometry(.13,.13,.62,20,1,true),M("dark"),0,5.31,0);
 /* the roof of the combustion chamber, with holes where the valves sit */
 const g=new T.RingGeometry(.135,1,72,22).rotateX(PI/2),p=g.attributes.position,ix=[...g.index.array],keep=[];for(let i=0;i<p.count;i++)p.setY(i,roofY(p.getX(i)));for(let i=0;i<ix.length;i+=3){const t=[0,1,2].map(j=>ix[i+j]),x=t.reduce((s,j)=>s+p.getX(j),0)/3,z=t.reduce((s,j)=>s+p.getZ(j),0)/3;if(hypot((abs(x)-SEAT[0])/CT,z)>.29)keep.push(...t)}g.setIndex(keep);g.computeVertexNormals();add(g,M("steel",{color:"#aab0b3",roughness:.5}));
 {const n=72,a=[],f=[];for(let i=0;i<=n;i++){const t=i/n*2*PI,x=cos(t),z=sin(t);a.push(x,HB,z,x,roofY(x),z);if(i<n){const k=i*2;f.push(k,k+1,k+2,k+1,k+3,k+2)}}const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(a,3));g.setIndex(f);g.computeVertexNormals();add(g,M("steel",{color:"#aab0b3",roughness:.5}))}
 section([[1,HB],[1,roofY(1)],...low,[1.95,5.36],[1.5,5.36],[1.5,5.2],[1.95,5.2],[1.95,5.1],[1.5,5.1],[1.5,4.94],[1.95,4.94],[1.95,HB]],cutM(HB2));
 section([[.13,roofY(.13)],...up,[1.95,6.07],[2.26,6.07],[2.26,SPLIT],[2.1,SPLIT],[2.1,6.25],[.3,6.25],[.3,SPLIT],[.2,SPLIT],[.2,5.6],[.13,5.55]],cutM(HB2))}
for(const[id,c,s]of[["valveIn","blue",-1],["valveEx","orange",1]]){begin(id,"valves");P.s=s;lathe([[.001,-.05],[.34,-.05],[.36,-.02],[.36,.01],[.28,.07],[.13,.2],[.075,.42],[.07,2.36],[.001,2.36]],M("steel"),40);lathe([[.345,-.052],[.001,-.052]],M(c,{side:T.DoubleSide}),40);lathe([[.283,.071],[.133,.202],[.079,.42]],M(c,{side:T.DoubleSide}),40)}
for(const[id,s]of[["springIn",-1],["springEx",1]]){begin(id,"valves");P.s=s;const pts=[];for(let i=0;i<=150;i++){const t=i/150,a=t*PI*2*5.5;pts.push(V(cos(a)*.24,t,sin(a)*.24))}P.coil=add(new T.TubeGeometry(new T.CatmullRomCurve3(pts),240,.042,8),M("steel",{color:"#aeb6ba"}));post(.33,.33,-.05,.02,M("forged"),0,0,28);P.cap=new T.Group();P.g.add(P.cap);post(.31,.31,.02,.14,M("steel"),0,0,32,P.cap);post(.24,.3,-.06,.03,M("forged"),0,0,28,P.cap)}
const camShape=(()=>{const a=[],n=96;for(let i=0;i<n;i++){const f=(i/n*2-1)*PI,w=CW*D,u=f/w,on=abs(u)<1,p=CB+(on?LIFT*(1-u*u)**2:0),d=on?-4*LIFT*u*(1-u*u)/w:0;/* a flat follower touches the cam here */a.push([p*sin(f)+d*cos(f),p*cos(f)-d*sin(f)])}return a})();
for(const[id,s,c]of[["camIn",-1,"blue"],["camEx",1,"orange"]]){begin(id,"cams");P.s=s;const st=M("steel"),f=M("forged");rod(.16,-1.75,1.2,st);for(const z of[-1.09,1.09])rod(.19,z-.13,z+.13,st);plate(poly(camShape),-.22,.22,st,.02);const h=[];for(let i=0;i<5;i++){const a=i*PI*.4+.94;h.push(disc(.2,new T.Path(),cos(a)*.6,sin(a)*.6))}
 plate(holed(gear(1,40,.05),...h),BELTZ-.17,BELTZ+.17,f);rod(.24,BELTZ-.26,BELTZ-.1,M(c));P.mark=add(new T.CylinderGeometry(.09,.09,.06,20).rotateX(PI/2),M("yellow"),0,.8,BELTZ-.18)}
begin("cover","cover",1);{const c=M("cover"),h=()=>disc(.22,new T.Path());slab(holed(rr(2.32,1.26,.34),rr(2.1,1.04,.2,new T.Path())),SPLIT,SPLIT+.13,c,.02);slab(holed(rr(2.2,1.14,.3),rr(2.08,1.02,.2,new T.Path())),SPLIT+.1,TOP-.1,c);slab(holed(rr(2.2,1.14,.3),h()),TOP-.12,TOP,c,.05);
 for(let i=0;i<5;i++)for(const s of[-1,1])add(new T.BoxGeometry(1.35,.06,.07),c,s*1.3,TOP+.02,-.8+i*.4).visible=s>0;
 const l=tex(512,200,(x,w,h)=>{x.fillStyle="#fff";x.font="700 170px Fredoka,Lexend,system-ui,sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText("yerra",w/2,h*.44)}),m=add(new T.PlaneGeometry(1.5,.59).rotateX(-PI/2),M("white",{transparent:true}),-1.25,TOP+.006,0);m.material.map=l;m.castShadow=false;
 add(new T.CylinderGeometry(.24,.24,.12,24),M("black"),1.55,TOP+.1,-.0);add(new T.CylinderGeometry(.22,.22,TOP-SPLIT-.06,28,1,true),M("dark"),0,(TOP+SPLIT)/2,0);
 for(const s of[-1,1])for(const z of[-1.12,1.12])hex(.09,SPLIT+.13,SPLIT+.23,M("steel"),s*1.95,z);
 section([[.22,SPLIT+.02],[.32,SPLIT+.02],[.32,TOP-.12],[2.08,TOP-.12],[2.08,SPLIT+.12],[2.1,SPLIT],[2.32,SPLIT],[2.32,SPLIT+.13],[2.2,SPLIT+.13],[2.2,TOP],[.22,TOP]],cutM())}
begin("plug","plug");lathe([[.001,4.98],[.045,4.98],[.045,5.03],[.085,5.05],[.12,5.05],[.12,5.52],[.19,5.56],[.19,5.6]],M("steel",{side:T.DoubleSide}),28);for(let i=0;i<8;i++)add(new T.TorusGeometry(.12,.013,6,24).rotateX(PI/2),M("steel"),0,5.09+i*.055,0);hex(.19,5.58,5.82,M("steel"),0,0);lathe([[.13,5.82],[.12,6],[.1,6.05],[.11,6.1],[.1,6.15],[.11,6.2],[.09,6.5],[.001,6.5]],M("white"),24);post(.05,.05,6.5,6.66,M("brass"));add(new T.BoxGeometry(.03,.14,.05),M("steel"),.1,4.98,0);add(new T.BoxGeometry(.13,.03,.05),M("steel"),.05,4.905,0);
begin("coil","plug");post(.15,.17,6.4,8.4,M("black"));add(ext(rr(.42,.3,.1),.34,.04).rotateX(-PI/2),M("black"),.1,TOP+.02,0);add(new T.BoxGeometry(.3,.2,.26),M("green"),.6,TOP+.2,0);
/* pipes, with the cut faces of their walls */
const pipe=(p,r,R,m,c,s,t)=>{tube(p,R,m,s,28);tube(p,r,M("dark"),s,24);for(const k of[-1,1]){const a=off(p,k*r),b=off(p,k*R).reverse();section([...a,...b].map(q=>[q[0]*s,q[1]]),c,false)}add(new T.CylinderGeometry(.5,.5,.12,32).rotateZ(PI/2),t,s*2.08,5.78,0);for(const z of[-.52,.52]){const b=rod(.08,-.05,.05,M("steel"),null,0,0,6);b.geometry.rotateY(PI/2);b.position.set(s*2.16,5.78,z*.8)}};
const INP=bez([2.02,5.78],[2.7,5.8],[3,6],[3.75,6.75],20),EXP=bez([2.02,5.78],[3.2,5.85],[3.35,5.2],[3.3,3.2],24);
begin("inlet","inlet",1);{pipe(INP,.29,.37,M("dark",{color:"#3b454a"}),cutM(),-1,M("dark",{color:"#3b454a"}));const e=INP[20];const t=add(new T.CylinderGeometry(.56,.4,.42,32,1,true),M("alu"),0,0,0);t.position.set(-e[0]-.08,e[1]+.08,0);t.rotation.z=PI/4;const i=new T.Group();P.g.add(i);i.position.set(-2.62,6.32,0);i.rotation.z=.35;post(.09,.12,-.3,.2,M("brass"),0,0,20,i);post(.13,.13,.2,.5,M("green"),0,0,20,i);post(.08,.08,.5,.72,M("steel"),0,0,16,i);const b=add(new T.CylinderGeometry(.28,.28,.03,28),M("brass"),-INP[14][0],INP[14][1],0);b.rotation.z=.5;P.fly=b}
begin("exhaust","exhaust",1);{pipe(EXP,.29,.36,M("pipe"),cutM(HB2),1,M("iron"));const e=EXP[24];add(new T.CylinderGeometry(.42,.42,.16,28,1,true),M("iron"),e[0],e[1],0)}

/* the belt: the tight loop round three wheels */
const wheels=[{x:0,y:0,r:.53},{x:CAMX,y:SPLIT,r:1.03},{x:-CAMX,y:SPLIT,r:1.03}],loop=(()=>{const o=[];for(let i=0;i<3;i++){const a=wheels[i],b=wheels[(i+1)%3],z=wheels[(i+2)%3],tan=(p,q)=>{const d=hypot(q.x-p.x,q.y-p.y),t=atan2(q.y-p.y,q.x-p.x)-asin((q.r-p.r)/d)-PI/2+0;return t};/* outside tangents, going round anticlockwise */const t0=tan(z,a);let t1=tan(a,b);while(t1<t0)t1+=2*PI;const n=22;for(let k=0;k<=n;k++){const t=mix(t0,t1,k/n);o.push([a.x+a.r*cos(t),a.y+a.r*sin(t)])}}return o})();
const cum=[0];for(let i=0;i<loop.length;i++){const a=loop[i],b=loop[(i+1)%loop.length];cum.push(cum[i]+hypot(b[0]-a[0],b[1]-a[1]))}const LEN=cum[loop.length],TEETH=floor(LEN/.157);
const along=s=>{s=(s%LEN+LEN)%LEN;let i=0;while(cum[i+1]<s)i++;const a=loop[i],b=loop[(i+1)%loop.length],t=(s-cum[i])/(cum[i+1]-cum[i]||1);return[mix(a[0],b[0],t),mix(a[1],b[1],t),atan2(b[1]-a[1],b[0]-a[0])]};
begin("belt","belt");{const s=poly(off([...loop,loop[0],loop[1]],-.07).slice(1,-1)),h=new T.Path();loop.slice().reverse().forEach((p,i)=>i?h.lineTo(...p):h.moveTo(...p));s.holes.push(h);plate(s,BELTZ-.16,BELTZ+.16,M("rubber",{color:"#2b2f32"}));P.teeth=new T.InstancedMesh(new T.BoxGeometry(.07,.07,.3),M("rubber",{color:"#2b2f32"}),TEETH);P.line=new T.InstancedMesh(new T.BoxGeometry(.05,.012,.32),M("white",{color:"#e9e2c8"}),6);P.g.add(P.teeth,P.line)}
const m4=new T.Matrix4(),beltAt=s=>{const b=parts.belt,q=new T.Quaternion(),z=V(0,0,1),o=V(1,1,1);const set=(im,n,st,d)=>{for(let i=0;i<n;i++){const[x,y,a]=along(s+i*st);im.setMatrixAt(i,m4.compose(V(x-sin(a)*d,y+cos(a)*d,BELTZ),q.setFromAxisAngle(z,a),o))}im.instanceMatrix.needsUpdate=true};set(b.teeth,TEETH,LEN/TEETH,.03);set(b.line,6,LEN/6,-.075)};

/* ---- the bench and the stand ---- */
const still=new T.Group();S.add(still);P={mats:{},g:still,shell:0};{const wood=tex(1024,512,(c,w,h)=>{const r=(s=>()=>(s=s*16807%2147483647)/2147483647)(7);for(let i=0;i<4;i++){const v=r()*16;c.fillStyle=`rgb(${148+v},${104+v},${66+v})`;c.fillRect(0,i*128,w,128);for(let k=0;k<70;k++){c.fillStyle=`rgba(60,32,12,${.03+r()*.07})`;c.fillRect(0,i*128+r()*126,w,1+r()*2)}c.fillStyle="#3c2412";c.fillRect(0,i*128,w,2)}},[2,2]);
 const top=add(ext(rr(17,14,.6),.9,.08).rotateX(-PI/2),[new T.MeshStandardMaterial({map:wood,roughness:.8,color:"#b9a08a",envMapIntensity:.5}),new T.MeshStandardMaterial({color:"#5e3d22",roughness:.8,envMapIntensity:.5})],0,BENCH-.9,1.5);const uv=top.geometry.attributes.uv,ps=top.geometry.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,ps.getX(i)/20,ps.getZ(i)/10);
 const mat=add(ext(rr(5.2,3.5,.4),.05,.01).rotateX(-PI/2),new T.MeshStandardMaterial({color:"#123f3f",roughness:.95,envMapIntensity:.4}),0,BENCH,0);
 for(const s of[-1,1]){add(new T.BoxGeometry(.3,2.72,.9),M("yellow",{roughness:.45}),s*2.5,BENCH+1.36,0);add(new T.BoxGeometry(.9,.12,2.6),M("yellow",{roughness:.45}),s*2.6,BENCH+.1,0);for(const z of[-1,1])hex(.13,BENCH+.16,BENCH+.28,M("steel"),s*2.6,z)}
 const f=add(new T.CircleGeometry(120,48).rotateX(-PI/2),new T.MeshStandardMaterial({color:"#20343b",roughness:1,envMapIntensity:0}),0,-12,0);f.castShadow=false}
/* pointers for setting the timing, seen from the back */
const pointers=new T.Group();root.add(pointers);pointers.visible=false;{const m=new T.MeshBasicMaterial({color:"#ff5a4a",side:T.DoubleSide}),t=poly([[0,0],[.17,.34],[-.17,.34]]);for(const[x,y]of[[0,.62],[CAMX,SPLIT+1.12],[-CAMX,SPLIT+1.12]]){const p=new T.Mesh(new T.ShapeGeometry(t),m);p.position.set(x,y,BELTZ-.25);pointers.add(p)}}

/* ---- where every part goes: d is the way it comes off, a the height of its arc, w and t its place on the bench on a wide and
   on a tall screen (x, z), r its turn there, e its place in the exploded view ---- */
const Q=PI/2,PLACE={
 coil:{d:[0,3.2,0],a:2,w:[-11.6,4.6],t:[-6,8.2],r:[0,0,Q],e:[0,7,0]},plug:{d:[0,4,0],a:2,w:[-11.6,5.9],t:[-6,9.5],r:[0,0,Q],e:[0,5.2,0]},
 inlet:{d:[-1.6,0,0],a:1,w:[-11.8,1.3],t:[-6,-0.4],r:[-Q,0,0],e:[-2.4,2.4,0]},exhaust:{d:[1.6,0,0],a:1,w:[11.4,1.6],t:[6,-0.2],r:[-Q,0,0],e:[2.4,2.4,0]},
 cover:{d:[0,1.6,0],a:2,w:[-11.4,-3.4],t:[-4.7,-5.4],r:[0,0,0],e:[0,5.4,0]},flywheel:{d:[0,0,-1.6],a:3,w:[7.2,-3.6],t:[4.7,-5.4],r:[-Q,0,0],e:[0,0,-3.4]},belt:{d:[0,0,-1.8],a:3,w:[11.7,-5.6],t:[0,-10],r:[-Q,Q,0],e:[0,0,-2]},
 camIn:{d:[0,1.6,0],a:2,w:[-2.6,4.7],t:[2.1,8.4],r:[0,Q,0],e:[0,3.9,0]},camEx:{d:[0,1.6,0],a:2,w:[1.6,4.7],t:[5.7,8.4],r:[0,Q,0],e:[0,3.9,0]},
 head:{d:[0,2.2,0],a:2,w:[-6.2,-3],t:[-4.7,4.4],r:[0,0,0],e:[0,2.4,0]},springIn:{d:[0,1,0],a:1.5,w:[-7,4.6],t:[-1.6,8.6],r:[0,0,0],e:[-0.2,3.3,0]},springEx:{d:[0,1,0],a:1.5,w:[-6,4.6],t:[-0.6,8.6],r:[0,0,0],e:[0.2,3.3,0]},valveIn:{d:[0,-.02,0],a:1.5,w:[-9.4,4.6],t:[-3.8,8.6],r:[0,0,0],e:[0,1.2,0]},valveEx:{d:[0,-.02,0],a:1.5,w:[-8.3,4.6],t:[-2.8,8.6],r:[0,0,0],e:[0,1.2,0]},
 gasket:{d:[0,1.6,0],a:3,w:[-7.6,1.3],t:[0.2,5.4],r:[0,0,0],e:[0,0.7,0]},sump:{d:[0,-.6,0],a:0,w:[7,.4],t:[4.9,4.6],r:[0,0,0],e:[0,-2.9,0]},
 capMain:{d:[0,-.6,0],a:0,w:[5.4,6.6],t:[-0.4,14],r:[0,Q,0],e:[0,-2.2,0]},capRod:{d:[0,-.6,0],a:0,w:[7.4,6.6],t:[1.7,14],r:[0,0,0],e:[0,-1.3,5.6]},
 rings:{d:[0,3.9,0],a:2.6,w:[11.7,4.6],t:[6.6,12],r:[0,0,0],e:[0,1.1,5.6]},piston:{d:[0,3.9,0],a:2.6,w:[9,4.6],t:[3.9,12],r:[0,0,0],e:[0,0,5.6]},pin:{d:[0,3.9,0],a:2.6,w:[9.2,6.9],t:[4,14.4],r:[0,Q,0],e:[1.7,0,5.6]},rod:{d:[0,3.9,0],a:2.6,w:[5.2,4.5],t:[0.4,11.4],r:[-Q,Q,0],e:[0,-.5,5.6]},
 crank:{d:[0,-.55,0],a:0,w:[-0.6,8.2],t:[-4.6,12.3],r:[0,Q,0],e:[0,-1.7,0]},block:{d:[0,0,0],a:0,w:[0,0],t:[0,0],r:[0,0,0],e:[0,0,0]}};
for(const p of list){const L=PLACE[p.id];p.g.updateMatrixWorld(true);if(p.coil){p.coil.scale.y=.75;p.cap.position.y=.75}const b=new T.Box3().setFromObject(p.g);p.c=b.getCenter(V(0,0));p.d=V(...L.d);p.a=L.a;p.e=V(...L.e);p.bq=new T.Quaternion().setFromEuler(new T.Euler(...L.r,"YXZ"));p.g.quaternion.copy(p.bq);p.g.updateMatrixWorld(true);const b2=new T.Box3().setFromObject(p.g),c2=b2.getCenter(V(0,0));p.half=c2.y-b2.min.y;p.g.quaternion.identity()}

/* ---- gas: every speck's place depends only on the crank angle, so the engine can be turned either way by hand ---- */
const N=190,gas=new T.InstancedMesh(new T.SphereGeometry(.042,8,6),new T.MeshBasicMaterial({toneMapped:false}),N),specks=[];{let s=99;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<N;i++){const a=r()*PI,q=sqrt(r())*.9;specks.push({x:cos(a)*q,z:-sin(a)*q*.85+.08,h:r(),i:62+r()*150,o:495+r()*165,f:r()<.2,j:r()*6.3,k:(r()-.5)*.34,l:-r()*.2})}}gas.frustumCulled=false;gas.setColorAt(0,new T.Color());root.add(gas);
const IN3=new T.CatmullRomCurve3([...INP.slice().reverse().filter((_,i)=>i%4===0),...PORT.slice().reverse().filter((_,i)=>i%4===0)].map(p=>V(-p[0],p[1]))),EX3=new T.CatmullRomCurve3([...PORT.filter((_,i)=>i%4===0),...EXP.filter((_,i)=>i%4===0)].map(p=>V(p[0],p[1])));
const col={air:new T.Color("#4db4ff"),fuel:new T.Color("#ffe24a"),hot:new T.Color("#fff0a8"),fire:new T.Color("#ff7a1a"),ash:new T.Color("#9a8f88")},cc=new T.Color();
const glowT=tex(128,128,c=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"rgba(255,255,255,1)");g.addColorStop(.35,"rgba(255,255,255,.55)");g.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=g;c.fillRect(0,0,128,128)});
const spr=(c,o={})=>{const s=new T.Sprite(new T.SpriteMaterial({map:glowT,color:c,transparent:true,depthWrite:false,blending:T.AdditiveBlending,...o}));s.visible=false;root.add(s);return s};
const flame=spr("#ff9a2e"),spark=spr("#cfe8ff",{depthTest:false}),flash=new T.PointLight("#ffa04a",0,7,1.5);root.add(flash);
const puffs=Array.from({length:26},()=>{const s=spr("#fff",{blending:1,opacity:0,toneMapped:false});s.userData.t=9;return s});let puffN=0,puffWait=0;
const v=V(0,0),v2=V(0,0),qq=new T.Quaternion(),one=V(1,1,1),zero=V(0,0,0);
const drawGas=(th,t)=>{const crown=pinY(th)+CROWN+.05;for(let i=0;i<N;i++){const s=specks[i];let show=1;v.set(s.x+sin(t*2+s.j)*.02,mix(crown,roofY(s.x)-.06,s.h),s.z);
 if(th<s.i){const u=(th-s.i+60)/45;if(u<0)show=0;else if(u<1){IN3.getPoint(u,v);v.y+=s.k;v.z+=s.l}else{IN3.getPoint(1,v2);v.lerpVectors(v2,v,ease((th-s.i+15)/15))}}
 else if(th>s.o){const u=(th-s.o)/15;EX3.getPoint(clamp((u-1)/3),v2);if(u<1)v.lerp(v2,ease(u));else if(u<4){v.copy(v2);v.x+=s.k*.9;v.y+=s.k*.4;v.z+=s.l}else show=0}
 const tb=350+hypot(s.x,s.z)*42;if(th<tb)cc.copy(s.f?col.fuel:col.air);else{const u=th-tb;u<45?cc.copy(col.hot).lerp(col.fire,u/45):cc.copy(col.fire).lerp(col.ash,clamp((u-45)/80))}
 gas.setColorAt(i,cc);gas.setMatrixAt(i,m4.compose(v,qq.identity(),show?one:zero))}gas.instanceMatrix.needsUpdate=true;gas.instanceColor.needsUpdate=true;
 const f=th>350&&th<470?th-350:-1;flame.visible=f>=0;if(f>=0){const a=f<30?f/30:1-(f-30)/90;flame.position.set(0,mix(4.95,crown,.35),.12);flame.scale.set(.5+min(f,45)*.045,.5+min(f,60)*.03,1);flame.material.opacity=a*.95}flash.position.set(0,4.7,.7);flash.intensity=f>=0?26*(f<30?f/30:1-(f-30)/90):0;
 spark.visible=th>338&&th<354;spark.position.set(0,4.94,.06);spark.scale.setScalar(.5+.25*sin(th*3))};

/* ---- state ---- */
const st={th:0,camIn:0,camEx:0,cut:2.7,cutTo:2.7,ex:0,exTo:0,gas:false,tall:false,smoke:null,shake:0,pick:null,hover:null,flow:1};
const order=list.map(p=>p.id),pose=(p,th)=>{const a=p.asm;a.q.identity();a.p.set(0,0,0);const z=V(0,0,1);switch(p.id){
 case"crank":case"flywheel":a.q.setFromAxisAngle(z,-th*D);break;
 case"rod":a.p.set(0,pinY(th),0);a.q.setFromAxisAngle(z,asin(THROW*sin(th*D)/ROD));break;
 case"capRod":a.p.set(THROW*sin(th*D),THROW*cos(th*D),0);a.q.setFromAxisAngle(z,asin(THROW*sin(th*D)/ROD));break;
 case"piston":case"pin":case"rings":a.p.set(0,pinY(th),0);break;
 case"camIn":case"camEx":{const i=p.s<0,c=i?INC:EXC;a.p.set(p.s*CAMX,CAMY,0);
  /* the nose of the lobe points down the valve at angle c. The lobe is drawn nose up and turned to suit, so the yellow mark is up at 0 */
  a.q.setFromAxisAngle(z,-(th/2+st[p.id])*D);break}
 case"valveIn":case"valveEx":{const l=valveLift(p.s,th);a.q.setFromAxisAngle(z,-p.s*TILT);a.p.set(p.s*(SEAT[0]-ST*l),SEAT[1]-CT*l,0).add(v2.set(-p.s*ST*.004,-.004,0));break}
 case"springIn":case"springEx":{const l=p.k>.02?.0:valveLift(p.s,th);a.q.setFromAxisAngle(z,-p.s*TILT);a.p.set(p.s*(SEAT[0]+ST*1.52),SEAT[1]+CT*1.52,0);const h=2.28-1.52-l;p.coil.scale.y=h;p.cap.position.y=h;break}}
 return a};
/* no camshaft, no lift */
const valveLift=(s,th)=>parts[s<0?"camIn":"camEx"].k>.02?0:lift(th+2*st[s<0?"camIn":"camEx"],s<0?INC:EXC);
/* turn each lobe so that its nose meets the valve at the right moment while the mark stays put */
for(const[id,c]of[["camIn",INC],["camEx",EXC]]){const p=parts[id],dir=atan2(-p.s*-ST,-CT);/* angle z that turns +y to point down the valve */const need=dir+c/2*D;p.g.children[3].rotation.z=need}
const inHead={valveIn:1,valveEx:1,springIn:1,springEx:1},hm=new T.Matrix4(),pq=new T.Quaternion(),bp=V(0,0),ap=V(0,0),md=V(0,0),sc=V(0,0);
const place=()=>{for(const id of ["block","sump","capMain","crank","flywheel","rod","capRod","piston","pin","rings","gasket","head","valveIn","valveEx","springIn","springEx","camIn","camEx","cover","plug","coil","inlet","exhaust","belt"]){const p=parts[id],a=pose(p,st.th),g=p.g,k=p.k;let aq=a.q;ap.copy(a.p);
 if(inHead[id]&&parts.head.k>0){const h=parts.head.g;ap.applyQuaternion(h.quaternion).add(h.position);aq=aq.premultiply(h.quaternion)}
 if(!k){g.position.copy(ap);g.quaternion.copy(aq)}else{const L=PLACE[id],b=st.tall?L.t:L.w;bp.set(b[0],BENCH+p.half,b[1]);/* centre of the part */md.copy(p.c).applyQuaternion(aq).add(ap);const u=clamp(k/.35),w=ease(clamp((k-.25)/.75));v.copy(p.d).multiplyScalar(ease(u));md.add(v);md.lerp(bp,w);md.y+=sin(w*PI)*p.a;pq.copy(aq).slerp(p.bq,w);g.quaternion.copy(pq);g.position.copy(md).sub(v2.copy(p.c).applyQuaternion(pq))}
 if(st.ex){g.position.addScaledVector(p.e,st.ex);g.position.y+=3.2*st.ex}
 g.updateMatrixWorld(true);if(p.shell){const cut=st.cut<2.6&&k<.01||st.cut<2.6&&st.ex;v.set(0,0,-1).transformDirection(g.matrixWorld);p.plane.setFromNormalAndCoplanarPoint(v,v2.set(0,0,cut?st.cut:9).applyMatrix4(g.matrixWorld));const on=cut&&st.cut<.01;for(const f of p.faces)f.visible=on}}
 beltAt(-st.th*D*.53);const f=parts.inlet.fly;f.rotation.z=mix(1.9,.75,st.flow)};

/* ---- the camera ---- */
const view={t:V(0,2.7,0),d:24,az:-.5,el:.22},goal={t:V(0,2.7,0),d:24,az:-.5,el:.22};let bar=0,zoom=1,W=1,H=1,fresh=6;
const fit=(w,h)=>{const f=Math.tan(15*D);return max(h/f*H/(H-bar),w/(f*cam.aspect))};
const VIEWS={engine:()=>({t:[0,2.9,0],d:fit(4.3,6.4),az:-.5,el:.2}),cut:()=>({t:[0,3.15,0],d:fit(4.1,6.1),az:-.16,el:.12}),top:()=>({t:[0,5.6,0],d:fit(3.6,3.9),az:-.14,el:.16}),back:()=>({t:[0,3.6,0],d:fit(3.4,5.8),az:PI+.12,el:.06}),bench:()=>st.tall?{t:[0,-1,3.9],d:fit(7.6,10.5),az:0,el:.76}:{t:[0,.2,1.2],d:fit(14.4,8),az:0,el:.5},exploded:()=>({t:[.4,8.3,.6],d:fit(7.4,11.6),az:-.62,el:.14})};
let last="engine";const look=(n,now)=>{last=n;const o=VIEWS[n]();goal.t.set(...o.t);goal.d=o.d;goal.el=o.el;let a=o.az;while(a-view.az>PI)a-=2*PI;while(a-view.az<-PI)a+=2*PI;goal.az=a;zoom=1;if(now){view.t.copy(goal.t);view.d=goal.d;view.az=goal.az;view.el=goal.el}fresh=6};
const size=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h||w===W&&h===H)return;W=w;H=h;R.setPixelRatio(min(devicePixelRatio||1,2));R.setSize(w,h,false);cam.aspect=w/h;/* the buttons lie along the top of the picture, so the engine is drawn a little lower and smaller */bar=min(60,h*.17);cam.setViewOffset(w,h,0,-bar/2,w,h);st.tall=cam.aspect<1.05;const o=VIEWS[last]();goal.t.set(...o.t);goal.d=o.d;fresh=6};
const ray=new T.Raycaster(),hit=(x,y)=>{const b=canvas.getBoundingClientRect();ray.setFromCamera(new T.Vector2((x-b.left)/b.width*2-1,1-(y-b.top)/b.height*2),cam);for(const h of ray.intersectObjects(list.map(p=>p.g),true)){let o=h.object;if(!o.visible||o.isSprite)continue;while(o&&!o.userData.part)o=o.parent;if(!o)continue;const p=parts[o.userData.part];if(p.shell&&p.plane.distanceToPoint(h.point)<-.001)continue;return p.id}return null};
const E=new T.Color();const light=(p,t)=>{const want=st.pick&&st.pick.includes(p.id)?.42+.16*sin(t*5):st.hover===p.id?.28:0;if(abs(want-p.glow)<.004&&!want&&!p.glow)return;p.glow=want;E.set("#ffb400");for(const k in p.mats){const m=p.mats[k];if(m.emissive){m.emissive.copy(E);m.emissiveIntensity=want}}};
/* one step in time; returns true while anything is still moving */
let clock=0;const step=dt=>{clock+=dt;let busy=false;size();
 for(const p of list)if(p.k!==p.to){p.k=p.k<p.to?min(p.to,p.k+dt/p.dur):max(p.to,p.k-dt/p.dur);busy=true}
 if(st.cut!==st.cutTo){st.cut=st.cut<st.cutTo?min(st.cutTo,st.cut+dt*3.4):max(st.cutTo,st.cut-dt*3.4);busy=true}
 if(st.ex!==st.exTo){st.ex=st.ex<st.exTo?min(st.exTo,st.ex+dt/1.3):max(st.exTo,st.ex-dt/1.3);busy=true}
 const c=1-Math.exp(-dt*5);let mv=abs(goal.d*zoom-view.d)/50+view.t.distanceTo(goal.t)/10+abs(goal.az-view.az)+abs(goal.el-view.el);if(mv>.0008){view.t.lerp(goal.t,c);view.d=mix(view.d,goal.d*zoom,c);view.az=mix(view.az,goal.az,c);view.el=mix(view.el,goal.el,c);busy=true}
 for(const s of puffs)if(s.userData.t<1.6)busy=true;
 return busy||st.pick||fresh-->0};
const draw=(dt=0)=>{place();for(const p of list)light(p,clock);root.position.set(0,0,0);if(st.shake)root.position.set(sin(clock*71)*st.shake,cos(clock*83)*st.shake,0);
 gas.visible=st.gas&&st.cut<.01;if(gas.visible)drawGas(st.th,clock);else{flame.visible=spark.visible=false;flash.intensity=0}
 if(st.smoke){puffWait-=dt;if(puffWait<=0){puffWait=.09;const s=puffs[puffN++%puffs.length];s.userData.t=0;s.userData.x=(Math.random()-.5)*.8;s.material.color.set(st.smoke);const o=st.smokeAt||[3.3,3.1,0];s.userData.o=o}}
 for(const s of puffs){const t=s.userData.t+=dt;s.visible=t<1.6;if(s.visible){const o=s.userData.o,up=st.smokeAt?1:-.25;s.position.set(o[0]+s.userData.x*t+t*.5,o[1]+up*t+t*t*.7,o[2]+.2);s.scale.setScalar(.7+t*1.7);s.material.opacity=.85*(1-t/1.6)}}
 const ce=cos(view.el);cam.position.set(view.t.x+sin(view.az)*ce*view.d,view.t.y+sin(view.el)*view.d,view.t.z+cos(view.az)*ce*view.d);cam.position.y=max(cam.position.y,BENCH+.5);cam.lookAt(view.t);R.render(S,cam)};
const spot=id=>{const p=parts[id];v.copy(p.c).applyQuaternion(p.g.quaternion).add(p.g.position).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H]};
return{st,parts,order,step,draw,look,hit,spot,pinY,valveLift,pointers,
 units:u=>list.filter(p=>p.unit===u).map(p=>p.id),
 move(u,out,dur=1.15){let i=0;for(const p of list)if(p.unit===u){p.to=out?1:0;p.dur=dur;i++}},set(u,out){for(const p of list)if(p.unit===u)p.k=p.to=out?1:0;fresh=6},isOut:u=>list.some(p=>p.unit===u&&p.to===1),
 cut(on){st.cutTo=on?0:2.7;fresh=6},explode(on){st.exTo=on?1:0;fresh=6},wake(){fresh=6},
 turn(dx,dy){goal.az-=dx;goal.el=clamp(goal.el+dy,-.12,1.45);view.az=goal.az;view.el=goal.el;fresh=6},zoom(f){zoom=clamp(zoom*f,.28,1.7);fresh=6},
 pan(){},info:R.info};
};

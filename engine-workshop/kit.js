/* Engine workshop: the kit that both 3D engines are built with (model.js, the small engine, and car.js, the car engine).
   EWKIT(canvas,{bench,axis}) sets up three.js and gives back the materials, the shape makers and the list of parts.
   bench is the height of the bench top. Every part can be sliced through the middle of the engine: its hull is clipped at
   z = 0 (axis "z") or x = 0 (axis "x"), and a hatched red face, drawn in section(), closes the cut.
   finish() takes what is special to one engine and gives back the object that app.js works with. */
globalThis.EWKIT=(canvas,opt)=>{"use strict";const{bench:BENCH,axis="z"}=opt;
const T=THREE,{PI,sin,cos,min,max,abs,hypot,asin,sqrt,atan2,floor}=Math,V=(x,y,z=0)=>new T.Vector3(x,y,z),D=PI/180;
const clamp=(x,a=0,b=1)=>min(b,max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
let R;try{R=new T.WebGLRenderer({canvas,antialias:true,powerPreference:"high-performance"})}catch(e){return null}
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.95;R.outputColorSpace=T.SRGBColorSpace;R.localClippingEnabled=true;
const S=new T.Scene();S.background=new T.Color("#20343b");S.fog=new T.Fog("#20343b",55,130);
{const p=new T.PMREMGenerator(R);S.environment=p.fromScene(new T.RoomEnvironment(),.04).texture;S.environmentIntensity=.62;p.dispose()}
const cam=new T.PerspectiveCamera(30,1,.5,220),root=new T.Group();S.add(root);
const sun=new T.DirectionalLight("#fff3de",2.3);sun.position.set(-9,20,14);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;Object.assign(sun.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:2,far:60});S.add(sun,sun.target);
const fill=new T.DirectionalLight("#bfe2ee",.7);fill.position.set(10,8,-12);S.add(fill);
const AX=axis==="x",IN=AX?V(-1,0,0):V(0,0,-1);
/* ---- materials: each part has its own copies, so that one part can light up or be cut on its own ---- */
const tex=(w,h,f,rep)=>{const c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...rep)}return t};
const hatch=s=>tex(64,64,(c,w)=>{c.fillStyle="#cf3a2b";c.fillRect(0,0,w,w);c.strokeStyle="#8f1f16";c.lineWidth=5;c.beginPath();for(let i=-1;i<3;i++){const x=i*32;c.moveTo(s>0?x:x+64,64);c.lineTo(s>0?x+64:x,0)}c.stroke()},[4.5,4.5]),HA=hatch(1),HB2=hatch(-1);
const DEF={alu:["#c3c8ca",.42,.75],cast:["#9ba2a5",.6,.6],steel:["#dfe3e6",.22,1],forged:["#8d9396",.38,.9],iron:["#6f7477",.5,.8],dark:["#24292c",.6,.35],black:["#15181a",.75,.05],rubber:["#1b1d1f",.9,0],cover:["#0f6f78",.38,.25],brass:["#d8a945",.3,.9],copper:["#c9764a",.35,.9],white:["#f4f1e8",.3,0],pipe:["#b59a86",.28,.95],blue:["#4f9be0",.32,.6],orange:["#e8793a",.32,.6],yellow:["#f5b21c",.5,.1],hole:["#0b0d0e",1,0],oil:["#c58a1c",.12,.1],green:["#3f9b5a",.45,.2]};
let P=null;const parts={},list=[];
const M=(n,o)=>{const k=n+(o?JSON.stringify(o):"");if(P.mats[k])return P.mats[k];const[c,r,m]=DEF[n];return P.mats[k]=new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,side:P.shell?T.DoubleSide:T.FrontSide,...(P.shell?{clippingPlanes:[P.plane],clipShadows:true}:{}),...o})};
const begin=(id,unit,shell)=>{P=parts[id]={id,unit,shell,g:new T.Group(),mats:{},plane:new T.Plane(IN.clone(),99),faces:[],k:0,to:0,glow:0,asm:{p:V(0,0),q:new T.Quaternion()}};P.g.userData.part=id;root.add(P.g);list.push(P);return P};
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
/* a cut face, given as points across and up. Across is x when the cut is at z = 0; when it is at x = 0, across is -z, so that it reads left to right */
const section=(pts,mat,both=true,holes=[])=>{for(const s of both?[1,-1]:[1]){const h=poly(pts.map(p=>[p[0]*s,p[1]]));for(const q of holes)h.holes.push(new T.Path(q.map(p=>new T.Vector2(p[0]*s,p[1]))));const f=new T.Mesh(new T.ShapeGeometry(h),mat);if(AX){f.rotation.y=PI/2;f.position.x=.002}else f.position.z=.002;f.receiveShadow=true;f.visible=false;P.g.add(f);P.faces.push(f)}};
const cutM=(t=HA)=>P.mats["cut"+t.id]=P.mats["cut"+t.id]||new T.MeshStandardMaterial({map:t,roughness:.75});
const metal=c=>P.mats["m"+c]=P.mats["m"+c]||new T.MeshStandardMaterial({color:c,roughness:.5,metalness:.5});
function gear(r,n,d,s=new T.Shape()){for(let i=0;i<n;i++)for(const[q,e]of[[0,-1],[.18,1],[.5,1],[.68,-1]]){const a=(i+q)/n*2*PI,R=r+d*e/2;i||q?s.lineTo(cos(a)*R,sin(a)*R):s.moveTo(cos(a)*R,sin(a)*R)}s.closePath();return s}
/* a curve through four control points, its edge at a distance r, and a tube along it */
const bez=(a,b,c,d,n)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t,f=k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k];return[f(0),f(1)]});
const off=(p,r)=>p.map((q,i)=>{const a=p[max(0,i-1)],b=p[min(p.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1]);return[q[0]-(b[1]-a[1])/l*r,q[1]+(b[0]-a[0])/l*r]});
const tube=(p,r,m,sx=1,n=24)=>add(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>V(q[0]*sx,q[1],q[2]||0))),p.length*3,r,n,false),m);
/* a toothed belt pulled tight round wheels {x,y,r}, given anticlockwise, at depth z. at(s) moves it along by s */
const m4=new T.Matrix4(),beltOn=(wheels,BELTZ)=>{const n=wheels.length;
 const loop=(()=>{const o=[];for(let i=0;i<n;i++){const a=wheels[i],b=wheels[(i+1)%n],z=wheels[(i+n-1)%n],tan=(p,q)=>{const d=hypot(q.x-p.x,q.y-p.y),t=atan2(q.y-p.y,q.x-p.x)-asin((q.r-p.r)/d)-PI/2+0;return t};/* outside tangents, going round anticlockwise */const t0=tan(z,a);let t1=tan(a,b);while(t1<t0)t1+=2*PI;for(let k=0;k<=22;k++){const t=mix(t0,t1,k/22);o.push([a.x+a.r*cos(t),a.y+a.r*sin(t)])}}return o})();
 const cum=[0];for(let i=0;i<loop.length;i++){const a=loop[i],b=loop[(i+1)%loop.length];cum.push(cum[i]+hypot(b[0]-a[0],b[1]-a[1]))}const LEN=cum[loop.length],TEETH=floor(LEN/.157);
 const along=s=>{s=(s%LEN+LEN)%LEN;let i=0;while(cum[i+1]<s)i++;const a=loop[i],b=loop[(i+1)%loop.length],t=(s-cum[i])/(cum[i+1]-cum[i]||1);return[mix(a[0],b[0],t),mix(a[1],b[1],t),atan2(b[1]-a[1],b[0]-a[0])]};
 {const s=poly(off([...loop,loop[0],loop[1]],-.07).slice(1,-1)),h=new T.Path();loop.slice().reverse().forEach((p,i)=>i?h.lineTo(...p):h.moveTo(...p));s.holes.push(h);plate(s,BELTZ-.16,BELTZ+.16,M("rubber",{color:"#2b2f32"}));P.teeth=new T.InstancedMesh(new T.BoxGeometry(.07,.07,.3),M("rubber",{color:"#2b2f32"}),TEETH);P.line=new T.InstancedMesh(new T.BoxGeometry(.05,.012,.32),M("white",{color:"#e9e2c8"}),6);P.g.add(P.teeth,P.line)}
 const b=P;return s=>{const q=new T.Quaternion(),z=V(0,0,1),o=V(1,1,1);const set=(im,n,st,d)=>{for(let i=0;i<n;i++){const[x,y,a]=along(s+i*st);im.setMatrixAt(i,m4.compose(V(x-sin(a)*d,y+cos(a)*d,BELTZ),q.setFromAxisAngle(z,a),o))}im.instanceMatrix.needsUpdate=true};set(b.teeth,TEETH,LEN/TEETH,.03);set(b.line,6,LEN/6,-.075)};};
const still=new T.Group();S.add(still);const wood=tex(1024,512,(c,w,h)=>{const r=(s=>()=>(s=s*16807%2147483647)/2147483647)(7);for(let i=0;i<4;i++){const v=r()*16;c.fillStyle=`rgb(${148+v},${104+v},${66+v})`;c.fillRect(0,i*128,w,128);for(let k=0;k<70;k++){c.fillStyle=`rgba(60,32,12,${.03+r()*.07})`;c.fillRect(0,i*128+r()*126,w,1+r()*2)}c.fillStyle="#3c2412";c.fillRect(0,i*128,w,2)}},[2,2]);
/* the bench top, w and d wide and deep from the middle, with a mat, and the floor under it */
const bench=(w,d,mw,md,cz=1.5,cx=0)=>{const old=P;P={mats:{},g:still,shell:0}; const top=add(ext(rr(w,d,.6),.9,.08).rotateX(-PI/2),[new T.MeshStandardMaterial({map:wood,roughness:.8,color:"#b9a08a",envMapIntensity:.5}),new T.MeshStandardMaterial({color:"#5e3d22",roughness:.8,envMapIntensity:.5})],cx,BENCH-.9,cz);const uv=top.geometry.attributes.uv,ps=top.geometry.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,ps.getX(i)/20,ps.getZ(i)/10);
 const mat=add(ext(rr(mw,md,.4),.05,.01).rotateX(-PI/2),new T.MeshStandardMaterial({color:"#123f3f",roughness:.95,envMapIntensity:.4}),0,BENCH,0);
 const f=add(new T.CircleGeometry(120,48).rotateX(-PI/2),new T.MeshStandardMaterial({color:"#20343b",roughness:1,envMapIntensity:0}),0,-12,0);f.castShadow=false;P=old};
/* what the specks of gas look like: air, petrol, burning and burnt */
const col={air:new T.Color("#4db4ff"),fuel:new T.Color("#ffe24a"),hot:new T.Color("#fff0a8"),fire:new T.Color("#ff7a1a"),ash:new T.Color("#9a8f88")},cc=new T.Color();
const glowT=tex(128,128,c=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"rgba(255,255,255,1)");g.addColorStop(.35,"rgba(255,255,255,.55)");g.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=g;c.fillRect(0,0,128,128)});
const spr=(c,o={})=>{const s=new T.Sprite(new T.SpriteMaterial({map:glowT,color:c,transparent:true,depthWrite:false,blending:T.AdditiveBlending,...o}));s.visible=false;root.add(s);return s};
const puffs=Array.from({length:26},()=>{const s=spr("#fff",{blending:1,opacity:0,toneMapped:false});s.userData.t=9;return s});let puffN=0,puffWait=0;
const v=V(0,0),v2=V(0,0),qq=new T.Quaternion(),one=V(1,1,1),zero=V(0,0,0);

/* ---- one engine: H has PLACE (where every part goes), VIEWS (the camera), pose (where a part sits at crank angle th),
   parent (parts carried by another), each (belts and so on), gas (draw or hide the gas) and lift (how high parts rise in the exploded view) ---- */
const st={th:0,camIn:0,camEx:0,cut:2.7,cutTo:2.7,ex:0,exTo:0,gas:false,tall:false,smoke:null,shake:0,pick:null,hover:null,flow:1,only:null,sys:null};
const finish=H=>{const{PLACE,VIEWS,pose,parent={}}=H,order=list.map(p=>p.id);
for(const p of list){const L=PLACE[p.id];p.g.updateMatrixWorld(true);if(H.ready)H.ready(p);const b=new T.Box3().setFromObject(p.g);p.c=b.getCenter(V(0,0));p.d=V(...L.d);p.a=L.a;p.e=V(...L.e);p.bq=new T.Quaternion().setFromEuler(new T.Euler(...L.r,"YXZ"));p.g.quaternion.copy(p.bq);p.g.updateMatrixWorld(true);const b2=new T.Box3().setFromObject(p.g),c2=b2.getCenter(V(0,0));p.half=c2.y-b2.min.y;p.g.quaternion.identity()}
const pq=new T.Quaternion(),bp=V(0,0),ap=V(0,0),md=V(0,0);
const place=()=>{for(const p of list){const id=p.id,a=pose(p,st.th),g=p.g,k=p.k;let aq=a.q;ap.copy(a.p);
 if(parent[id]&&parts[parent[id]].k>0){const h=parts[parent[id]].g;ap.applyQuaternion(h.quaternion).add(h.position);aq=aq.premultiply(h.quaternion)}
 if(!k){g.position.copy(ap);g.quaternion.copy(aq)}else{const L=PLACE[id],b=st.tall?L.t:L.w;bp.set(b[0],BENCH+p.half,b[1]);/* centre of the part */md.copy(p.c).applyQuaternion(aq).add(ap);const u=clamp(k/.35),w=ease(clamp((k-.25)/.75));v.copy(p.d).multiplyScalar(ease(u));md.add(v);md.lerp(bp,w);md.y+=sin(w*PI)*p.a;pq.copy(aq).slerp(p.bq,w);g.quaternion.copy(pq);g.position.copy(md).sub(v2.copy(p.c).applyQuaternion(pq))}
 if(st.ex){g.position.addScaledVector(p.e,st.ex);g.position.y+=H.lift*st.ex}
 g.updateMatrixWorld(true);if(p.shell){const cut=st.cut<2.6&&k<.01||st.cut<2.6&&st.ex;v.copy(IN).transformDirection(g.matrixWorld);p.plane.setFromNormalAndCoplanarPoint(v,v2.copy(IN).multiplyScalar(-(cut?st.cut:9)).applyMatrix4(g.matrixWorld));const on=cut&&st.cut<.01;for(const f of p.faces)f.visible=on}}
 if(H.each)H.each(st.th)};

/* ---- the camera ---- */
const view={t:V(0,2.7,0),d:24,az:-.5,el:.22},goal={t:V(0,2.7,0),d:24,az:-.5,el:.22};let bar=0,zoom=1,W=1,Hh=1,fresh=6;
const fit=(w,h)=>{const f=Math.tan(15*D);return max(h/f*Hh/(Hh-bar),w/(f*cam.aspect))};
let last="engine";const look=(n,now)=>{last=n;const o=VIEWS[n](fit);goal.t.set(...o.t);goal.d=o.d;goal.el=o.el;let a=o.az;while(a-view.az>PI)a-=2*PI;while(a-view.az<-PI)a+=2*PI;goal.az=a;zoom=1;if(now){view.t.copy(goal.t);view.d=goal.d;view.az=goal.az;view.el=goal.el}fresh=6};
const size=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h||w===W&&h===Hh)return;W=w;Hh=h;R.setPixelRatio(min(devicePixelRatio||1,level?level===1?1.4:1:2));R.setSize(w,h,false);cam.aspect=w/h;/* the buttons lie along the top of the picture, so the engine is drawn a little lower and smaller */bar=min(60,h*.17);cam.setViewOffset(w,h,0,-bar/2,w,h);st.tall=cam.aspect<1.05;const o=VIEWS[last](fit);goal.t.set(...o.t);goal.d=o.d;fresh=6};
const ray=new T.Raycaster(),hit=(x,y)=>{const b=canvas.getBoundingClientRect();ray.setFromCamera(new T.Vector2((x-b.left)/b.width*2-1,1-(y-b.top)/b.height*2),cam);for(const h of ray.intersectObjects(list.map(p=>p.g),true)){let o=h.object;if(!o.visible||o.isSprite)continue;while(o&&!o.userData.part)o=o.parent;if(!o)continue;const p=parts[o.userData.part];if(p.shell&&p.plane.distanceToPoint(h.point)<-.001)continue;return p.id}return null};
const E=new T.Color();/* parts light up when they are picked, and fade to glass when only one system is being shown */
const glass=p=>{const want=!!(st.only&&!st.only.includes(p.id));if(want===!!p.glass)return;p.glass=want;for(const k in p.mats){const m=p.mats[k];if(!m.color)continue;const o=m.userData.was||(m.userData.was={t:m.transparent,o:m.opacity,d:m.depthWrite});m.transparent=want||o.t;m.opacity=want?.09:o.o;m.depthWrite=want?false:o.d;m.needsUpdate=true}p.g.traverse(o=>{if(o.isMesh){if(o.userData.sh===undefined)o.userData.sh=o.castShadow;o.castShadow=want?false:o.userData.sh}})};
const light=(p,t)=>{const want=st.pick&&st.pick.includes(p.id)?.42+.16*sin(t*5):st.hover===p.id?.28:0;if(abs(want-p.glow)<.004&&!want&&!p.glow)return;p.glow=want;E.set("#ffb400");for(const k in p.mats){const m=p.mats[k];if(m.emissive){m.emissive.copy(E);m.emissiveIntensity=want}}};
/* one step in time; returns true while anything is still moving */
let clock=0;const step=dt=>{clock+=dt;let busy=false;size();
 for(const p of list)if(p.k!==p.to){p.k=p.k<p.to?min(p.to,p.k+dt/p.dur):max(p.to,p.k-dt/p.dur);busy=true}
 if(st.cut!==st.cutTo){st.cut=st.cut<st.cutTo?min(st.cutTo,st.cut+dt*3.4):max(st.cutTo,st.cut-dt*3.4);busy=true}
 if(st.ex!==st.exTo){st.ex=st.ex<st.exTo?min(st.exTo,st.ex+dt/1.3):max(st.exTo,st.ex-dt/1.3);busy=true}
 const c=1-Math.exp(-dt*5);let mv=abs(goal.d*zoom-view.d)/50+view.t.distanceTo(goal.t)/10+abs(goal.az-view.az)+abs(goal.el-view.el);if(mv>.0008){view.t.lerp(goal.t,c);view.d=mix(view.d,goal.d*zoom,c);view.az=mix(view.az,goal.az,c);view.el=mix(view.el,goal.el,c);busy=true}
 for(const s of puffs)if(s.userData.t<1.6)busy=true;
 return busy||st.sys||st.pick||fresh-->0};
/* on a slow phone or laptop, draw fewer pixels, and then no shadows, so that the engine still turns smoothly */
let seen=0,slow=0,runs=0,level=0;const pace=()=>{const n=performance.now(),d=n-seen;seen=n;if(d>250){runs=0;return}slow=runs++?slow*.95+d*.05:d;if(runs>50&&slow>34&&level<3){runs=0;level++;if(level<3)R.setPixelRatio(min(devicePixelRatio||1,level===1?1.4:1));else sun.castShadow=false}};
const draw=(dt=0)=>{pace();place();for(const p of list){light(p,clock);glass(p)};root.position.set(0,0,0);if(st.shake)root.position.set(sin(clock*71)*st.shake,cos(clock*83)*st.shake,0);
 H.gas(st.th,clock,st.gas&&st.cut<.01);
 if(st.smoke){puffWait-=dt;if(puffWait<=0){puffWait=.09;const s=puffs[puffN++%puffs.length];s.userData.t=0;s.userData.x=(Math.random()-.5)*.8;s.material.color.set(st.smoke);const o=st.smokeAt||H.pipe;s.userData.o=o}}
 for(const s of puffs){const t=s.userData.t+=dt;s.visible=t<1.6;if(s.visible){const o=s.userData.o,up=st.smokeAt?1:-.25;s.position.set(o[0]+s.userData.x*t+t*.5,o[1]+up*t+t*t*.7,o[2]+.2);s.scale.setScalar(.7+t*1.7);s.material.opacity=.85*(1-t/1.6)}}
 const ce=cos(view.el);cam.position.set(view.t.x+sin(view.az)*ce*view.d,view.t.y+sin(view.el)*view.d,view.t.z+cos(view.az)*ce*view.d);cam.position.y=max(cam.position.y,BENCH+.5);cam.lookAt(view.t);R.render(S,cam)};
const spot=id=>{const p=parts[id];v.copy(p.c).applyQuaternion(p.g.quaternion).add(p.g.position).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*Hh]};
return{st,parts,order,step,draw,look,hit,spot,point:(x,y,z)=>{v.set(x,y,z).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*Hh]},
 units:u=>list.filter(p=>p.unit===u).map(p=>p.id),
 move(u,out,dur=1.15){let i=0;for(const p of list)if(p.unit===u){p.to=out?1:0;p.dur=dur;i++}},set(u,out){for(const p of list)if(p.unit===u)p.k=p.to=out?1:0;fresh=6},isOut:u=>list.some(p=>p.unit===u&&p.to===1),
 cut(on){st.cutTo=on?0:2.7;fresh=6},explode(on){st.exTo=on?1:0;fresh=6},wake(){fresh=6},
 turn(dx,dy){goal.az-=dx;goal.el=clamp(goal.el+dy,-.12,1.45);view.az=goal.az;view.el=goal.el;fresh=6},zoom(f){zoom=clamp(zoom*f,.28,1.7);fresh=6},
 info:R.info}};
return{T,V,D,clamp,mix,ease,S,cam,root,hatch,HA,HB2,M,add,inv,poly,rr,disc,holed,ext,slab,plate,rod,post,lathe,hex,section,cutM,metal,gear,bez,off,tube,beltOn,bench,still,tex,col,cc,spr,parts,list,m4,st,finish,begin,on:g=>P={mats:{},g,shell:0}}};

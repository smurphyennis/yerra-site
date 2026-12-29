/* Wind turbine: the 3D picture, drawn with three.js out of plain shapes. One unit is 10 metres. The tower stands at 0,0,0 and, when
   nothing is turned, the rotor faces +z and the wind blows towards -z. WTSCENE(canvas) gives back st (what to show), draw(dt), look(view), turn, zoom, hit and pin. */
globalThis.WTSCENE=canvas=>{"use strict";
const T=THREE,{PI,sin,cos,min,max,abs,sqrt,hypot,exp,floor}=Math,D=PI/180,V=(x,y,z)=>new T.Vector3(x,y,z),mix=(a,b,t)=>a+(b-a)*t,clamp=(x,a=0,b=1)=>min(b,max(a,x)),ease=t=>t*t*(3-2*t);
let R;try{R=new T.WebGLRenderer({canvas,antialias:true,powerPreference:"high-performance"})}catch(e){return null}
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.outputColorSpace=T.SRGBColorSpace;
const S=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.3,600);S.fog=new T.Fog("#cfe3ea",60,330);
{const p=new T.PMREMGenerator(R);S.environment=p.fromScene(new T.RoomEnvironment(),.04).texture;S.environmentIntensity=.45;p.dispose()}
const sun=new T.DirectionalLight("#fff1d8",2.6),amb=new T.HemisphereLight("#d5ecf5","#5d6f45",1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0005;S.add(sun,sun.target,amb);
let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const HUB=10.5,OUT=.8,RO=7.5;
const mat=(c,r=.6,m=0,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o});
const add=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const tex=(w,h,f)=>{const c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};

/* ---- the sky, sea and land ---- */
const skyU={top:{value:new T.Color()},low:{value:new T.Color()}};
{const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:skyU,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform vec3 top;uniform vec3 low;void main(){float h=clamp(normalize(p).y*2.2,0.,1.);gl_FragColor=vec4(mix(low,top,pow(h,.7)),1.);\n#include <colorspace_fragment>\n}"});const o=new T.Mesh(new T.SphereGeometry(500,32,16),m);o.renderOrder=-9;S.add(o)}
const hump=(x,z,a,b,s,h)=>h*exp(-(((x-a)**2)+(z-b)**2)/(s*s));
const ground=(x,z)=>{const r=hypot(x,z);let y=-r*r*.0016/(1+r*.012);y+=hump(x,z,-70,-60,34,13)+hump(x,z,78,-86,42,17)+hump(x,z,-24,-120,30,10)+hump(x,z,60,40,30,5)+hump(x,z,-60,50,30,6);y+=(sin(x*.21+1)*cos(z*.17)+.6*sin(x*.09-z*.13))*.7*clamp((r-5)/20);return y};
{/* a patchwork of small fields with stone walls between them */
 const N=95,pts=Array.from({length:N},()=>[rnd()*1024,rnd()*1024,rnd()]);
 const map=tex(1024,1024,(c,w)=>{const im=c.createImageData(w,w),col=[[104,142,66],[122,155,74],[92,130,62],[138,160,84],[112,138,72],[150,158,92],[86,121,58]];
  for(let y=0;y<w;y++)for(let x=0;x<w;x++){let a=1e9,b=1e9,k=0;for(let i=0;i<N;i++){const d=hypot(pts[i][0]-x,pts[i][1]-y);if(d<a){b=a;a=d;k=i}else if(d<b)b=d}
   const i=(y*w+x)*4,q=col[k%7],n=(sin(x*.7+y*.31)*sin(y*.53-x*.2)+rnd()*2-1)*6,wall=b-a<1.8;for(let j=0;j<3;j++)im.data[i+j]=wall?[128,128,118][j]+n*2:q[j]+n;im.data[i+3]=255}c.putImageData(im,0,0)});
 const g=new T.PlaneGeometry(320,320,150,150).rotateX(-PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,ground(p.getX(i),p.getZ(i)));g.computeVertexNormals();const o=add(S,g,mat("#ffffff",1,0,{map,envMapIntensity:.4}));o.castShadow=false}
const sea=add(S,new T.PlaneGeometry(1400,1400).rotateX(-PI/2),mat("#3f7f93",.25,.1),0,-13,0);sea.castShadow=false;
const pad=add(S,new T.CylinderGeometry(1.9,2.1,.12,40),mat("#b9b3a5",1),0,.02,0);pad.castShadow=false;
{/* the crew's van, two people and a few sheep, to show the size */
 const van=new T.Group(),w=mat("#f2f4f3",.4),k=mat("#1c2529",.5);add(van,new T.BoxGeometry(.2,.17,.4),w,0,.145,-.04);add(van,new T.BoxGeometry(.19,.1,.14),w,0,.11,.22);add(van,new T.BoxGeometry(.17,.06,.02),k,0,.19,.165);for(const x of[-.09,.09])for(const z of[-.14,.2])add(van,new T.CylinderGeometry(.035,.035,.03,14).rotateZ(PI/2),k,x,.035,z);van.position.set(1.25,.08,1.05);van.rotation.y=.6;S.add(van);
 for(const[x,z,c]of[[.8,1.25,"#ff8a1f"],[.68,1.32,"#ffd21f"]]){const m=new T.Group();add(m,new T.CylinderGeometry(.022,.026,.09,8),mat("#22364a"),0,.045,0);add(m,new T.CylinderGeometry(.03,.026,.07,8),mat(c),0,.122,0);add(m,new T.SphereGeometry(.018,10,8),mat("#fff"),0,.176,0);m.position.set(x,.08,z);S.add(m)}
 const f=mat("#eee9dc",1),h=mat("#2a2622",1);for(let i=0;i<14;i++){const a=rnd()*2.2-.4,r=4+rnd()*6,x=sin(a)*r,z=cos(a)*r,g=new T.Group();const b=add(g,new T.SphereGeometry(.05,8,6),f,0,.08,0);b.scale.set(1,.85,1.5);add(g,new T.SphereGeometry(.022,6,5),h,0,.1,.08);for(const q of[-1,1])add(g,new T.BoxGeometry(.012,.06,.09),h,q*.025,.03,0);g.position.set(x,ground(x,z),z);g.rotation.y=rnd()*6;S.add(g)}}
const cloudT=tex(256,128,(c,w,h)=>{for(let i=0;i<46;i++){const x=w*(.18+rnd()*.64),y=h*(.38+rnd()*.3),r=12+rnd()*26,g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,"rgba(255,255,255,.28)");g.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=g;c.fillRect(0,0,w,h)}});
const clouds=Array.from({length:16},()=>{const s=new T.Sprite(new T.SpriteMaterial({map:cloudT,transparent:true,depthWrite:false,fog:false,opacity:.9}));const k=50+rnd()*70;s.scale.set(k,k*.42,1);s.userData.a=rnd()*2*PI;s.userData.y=45+rnd()*70;s.renderOrder=-5;S.add(s);return s});

/* ---- a blade: a round root that turns into a twisted wing. It points along +y, its front edge towards +x, the way it moves ---- */
const blade=(n,m)=>{const pos=[],idx=[];for(let i=0;i<=n;i++){const u=i/n,r=mix(.1,RO,u),q=clamp((u-.02)/.17),k=ease(q),ch=u<.19?mix(.25,.42,k):.42*(1-(u-.19)/.81)**.82*.86+.06,tw=-(14*(1-u)**2.2)*D,th=mix(1,mix(.36,.17,clamp((u-.19)/.5)),k),end=u>.985?1-(u-.985)/.015*.7:1;
  for(let j=0;j<=m;j++){const a=j/m*2*PI,x=(cos(a)+1)/2,s=sin(a);const nx=.5+.5*cos(a),yt=5*th*(.2969*sqrt(1-nx)-.126*(1-nx)-.3516*(1-nx)**2+.2843*(1-nx)**3-.1036*(1-nx)**4);
   let px=mix(cos(a)*.5,nx-.68,k)*ch*end,pz=mix(s*.5,(s>=0?1:-1)*yt+.03*sin(PI*x)*k,k)*ch*end;const c=cos(tw),e=sin(tw);pos.push(px*c+pz*e,r,-px*e+pz*c+.32*u**2.4)}}
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+m+1;idx.push(a,b,a+1,b,b+1,a+1)}
 const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g};
const white=mat("#f1f3f2",.38,0,{side:T.DoubleSide}),red=mat("#c93226",.5);
const turbine=(detail)=>{const g=new T.Group(),tower=add(g,new T.CylinderGeometry(.155,.23,HUB-.24,detail?48:10),white,0,(HUB-.24)/2,0),nac=new T.Group(),rot=new T.Group(),blades=[];nac.position.y=HUB;g.add(nac);rot.position.z=OUT;nac.add(rot);
 const bg=detail?blade(60,48):blade(8,6);for(let i=0;i<3;i++){const arm=new T.Group();arm.rotation.z=-i*2*PI/3;const b=add(arm,bg,white);rot.add(arm);blades.push(b)}return{g,tower,nac,rot,blades}};
const far=[[-44,-52],[-62,-38],[46,-62],[70,-70],[88,-58],[-20,-96]].map(([x,z],i)=>{const t=turbine(0);add(t.nac,new T.BoxGeometry(.4,.4,1.3),white,0,0,0);add(t.rot,new T.SphereGeometry(.24,10,8),white);t.g.position.set(x,ground(x,z)-.1,z);t.g.traverse(o=>{o.castShadow=false});S.add(t.g);t.ph=i*1.3;return t});
const main=turbine(1);S.add(main.g);const{nac,rot,blades}=main;
add(main.g,new T.BoxGeometry(.1,.2,.02),mat("#40545c"),0,.2,.232);
/* the housing and the nose cone, which turn to glass when you look inside */
const shell=mat("#eef1f0",.42,0,{transparent:true}),nose=mat("#eef1f0",.42,0,{transparent:true});
const rr=(w,h,r)=>{const s=new T.Shape();s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);return s};
const box=add(nac,new T.ExtrudeGeometry(rr(.23,.22,.06),{depth:1.42,bevelEnabled:true,bevelSize:.02,bevelThickness:.03,bevelSegments:3}),shell,0,.02,-.95);
const cone=add(rot,new T.SphereGeometry(.25,40,24),nose);cone.scale.z=1.15;cone.position.z=.02;

/* ---- the machinery ---- */
const inside=new T.Group();nac.add(inside);const groups={};const part=(id,p=inside)=>{const g=new T.Group();g.userData.part=id;p.add(g);groups[id]=groups[id]||[];groups[id].push(g);return g};
groups.blades=[];blades.forEach(b=>{b.userData.part="blades"});
const steel=()=>mat("#ccd3d6",.28,.95),dark=()=>mat("#3a464b",.5,.6),paint=c=>mat(c,.45,.25,{side:T.DoubleSide});
const zc=(r1,r2,z0,z1,n=36,open,a=0,l=2*PI)=>{const g=new T.CylinderGeometry(r2,r1,z1-z0,n,1,!!open,a,l).rotateX(PI/2);g.translate(0,0,(z0+z1)/2);return g};
const gear=(r,n,z0,z1,m,p,x=0,y=0)=>{const g=new T.Group(),s=new T.Shape(),d=.016;for(let i=0;i<n;i++)for(const[q,e]of[[0,-1],[.2,1],[.48,1],[.68,-1]]){const a=(i+q)/n*2*PI,k=r+d*e/2;i||q?s.lineTo(cos(a)*k,sin(a)*k):s.moveTo(cos(a)*k,sin(a)*k)}add(g,new T.ExtrudeGeometry(s,{depth:z1-z0,bevelEnabled:false}),m,0,0,z0);g.position.set(x,y,0);p.add(g);return g};
const bed=add(inside,new T.BoxGeometry(.34,.05,1.3),mat("#5b686d",.6,.4),0,-.19,-.24);
const pitchG=part("pitch",rot);for(let i=0;i<3;i++){const a=new T.Group();a.rotation.z=-i*2*PI/3;add(a,new T.CylinderGeometry(.13,.13,.035,36),steel(),0,.125,0);add(a,new T.CylinderGeometry(.022,.022,.11,16),mat("#ffc83d",.4,.2),.06,.075,-.08);pitchG.add(a)}add(pitchG,new T.SphereGeometry(.1,24,16),dark());
const shaftG=part("shaft"),slowS=new T.Group();shaftG.add(slowS);{const m=steel();add(slowS,zc(.05,.075,.2,.66),m);add(slowS,zc(.1,.1,.63,.67),m);const b=dark();for(let i=0;i<8;i++)add(slowS,zc(.008,.008,.61,.69,8),b,cos(i*PI/4)*.085,sin(i*PI/4)*.085,0);const s=paint("#2f7f8c");add(shaftG,zc(.1,.1,.4,.5),s);add(shaftG,new T.BoxGeometry(.2,.13,.1),s,0,-.11,.45)}
/* the gearbox, with one half of its case cut away: a big slow wheel turns three small ones round the middle, then a second pair */
const gearG=part("gearbox"),planets=[];let carrier,sunG,big,pin;{const c=paint("#2f7f8c");for(const[a,b,r]of[[.02,.2,.185],[-.14,.02,.15]])add(gearG,zc(r,r,a,b,48,1,PI,1.35*PI),c);for(const z of[.2,.02,-.14])add(gearG,new T.RingGeometry(z>.1?.055:.12,z<-.1?.15:.185,48),c,0,0,z);const m=steel(),y=mat("#d8a945",.32,.85),o=mat("#c9764a",.35,.85);
 add(gearG,zc(.172,.172,.07,.16,48,1,PI,1.35*PI),mat("#8d999e",.4,.8,{side:T.DoubleSide}));carrier=new T.Group();gearG.add(carrier);for(let i=0;i<3;i++){const a=i*2*PI/3,g=gear(.053,18,.075,.155,y,carrier,cos(a)*.108,sin(a)*.108);planets.push(g);add(g,zc(.014,.014,.06,.18,12),m)}add(carrier,zc(.13,.13,.17,.185,40),m);
 sunG=new T.Group();gearG.add(sunG);gear(.048,16,-.02,.155,o,sunG);gear(.105,40,-.1,-.05,o,sunG);pin=gear(.033,12,-.11,-.04,m,gearG,.142,0);add(pin,zc(.018,.018,-.2,-.04,20),m)}
const brakeG=part("brake"),disc=new T.Group();disc.position.x=.142;brakeG.add(disc);add(disc,zc(.075,.075,-.21,-.195,40),steel());for(let i=0;i<8;i++)add(disc,zc(.009,.009,-.213,-.192,10),mat("#11181b"),cos(i*PI/4)*.055,sin(i*PI/4)*.055,0);const cal=mat("#d23c2b",.4,.2);for(const s of[-.187,-.218])add(brakeG,new T.BoxGeometry(.05,.05,.013),cal,.142,.065,s);add(brakeG,new T.BoxGeometry(.05,.02,.045),cal,.142,.098,-.2025);
/* the generator, cut open: magnets on the turning part, copper coils round it */
const genG=part("generator"),gx=.09;let gen;{const c=paint("#27566b"),z0=-.56,z1=-.27;const s=new T.Group();s.position.x=gx-.0;genG.add(s);add(s,zc(.135,.135,z0,z1,48,1,PI,1.35*PI),c);for(const z of[z0,z1])add(s,new T.RingGeometry(.035,.135,48),c,0,0,z);const cu=mat("#d07b45",.3,.85);for(let i=0;i<12;i++){const a=(i+.5)/12*2*PI;if(cos(a)>.1&&sin(a)>-.45)continue;const g=new T.TorusGeometry(.105,.009,8,24);g.scale(.2,1.12,1).rotateX(PI/2);const o=add(s,g,cu,cos(a)*.112,sin(a)*.112,(z0+z1)/2);o.rotation.z=a+PI/2;o.scale.set(1,1,1)}
 gen=new T.Group();s.add(gen);add(gen,zc(.018,.018,z0-.02,-.2,20),steel());add(gen,zc(.062,.062,z0+.04,z1-.04,40),dark());for(let i=0;i<4;i++){const g=zc(.084,.084,z0+.045,z1-.045,10,0,i*PI/2+.12,PI/2-.24);add(gen,g,mat(i%2?"#d23c2b":"#2c6fc9",.4,.3,{side:T.DoubleSide}))}add(genG,new T.BoxGeometry(.22,.04,.24),dark(),gx,-.155,-.415)}
const trafo=part("transformer");{const m=paint("#6b7a80");add(trafo,new T.BoxGeometry(.3,.03,.2),m,0,.12,-.78);add(trafo,new T.BoxGeometry(.3,.03,.2),m,0,-.12,-.78);for(const x of[-.1,0,.1]){add(trafo,new T.CylinderGeometry(.04,.04,.2,28),mat("#d07b45",.35,.8),x,0,-.78);add(trafo,new T.CylinderGeometry(.045,.045,.05,28),mat("#8f2f22",.5),x,.05,-.78)}add(trafo,new T.BoxGeometry(.3,.02,.2),dark(),0,-.155,-.78);const cab=mat("#141a1d",.6);for(const x of[-.05,0,.05]){const o=add(trafo,new T.TubeGeometry(new T.CatmullRomCurve3([V(x,-.12,-.72),V(x*.8,-.16,-.55),V(x*.5,-.165,-.2),V(x*.4,-.17,-.03),V(x*.4,-.5,0),V(x*.4,-1.6,0)]),60,.009,8),cab)}}
const yawG=part("yaw");{add(yawG,new T.CylinderGeometry(.17,.17,.035,48),steel(),0,-.225,0);for(const[x,z]of[[-.12,.1],[.12,.1],[-.12,-.1],[.12,-.1]])add(yawG,new T.CylinderGeometry(.02,.02,.12,14),mat("#ffc83d",.4,.2),x,-.14,z)}
const vaneG=part("vane",nac);let cups,vane;{const m=dark();add(vaneG,new T.CylinderGeometry(.008,.008,.17,10),m,-.07,.34,-.86);add(vaneG,new T.CylinderGeometry(.008,.008,.17,10),m,.07,.34,-.86);cups=new T.Group();cups.position.set(-.07,.43,-.86);vaneG.add(cups);for(let i=0;i<3;i++){const a=new T.Group();a.rotation.y=i*2*PI/3;add(a,new T.CylinderGeometry(.004,.004,.055,6).rotateZ(PI/2),m,.028,0,0);add(a,new T.SphereGeometry(.018,14,10),red,.058,0,0);cups.add(a)}vane=new T.Group();vane.position.set(.07,.43,-.86);vaneG.add(vane);add(vane,new T.BoxGeometry(.006,.012,.13),m);add(vane,new T.BoxGeometry(.004,.055,.05),red,0,0,-.06);const l=add(vaneG,new T.CylinderGeometry(.018,.018,.03,14),mat("#ff3b28",.3,0,{emissive:"#ff2a18",emissiveIntensity:1}),0,.29,-.5)}
const PIN={blades:[0,1.05,OUT,1],pitch:[0,.0,OUT+.2],shaft:[0,.1,.38],gearbox:[0,.19,.06],brake:[.142,-.1,-.2],generator:[.1,.14,-.415],transformer:[0,.15,-.78],yaw:[.12,-.24,0],vane:[0,.46,-.86]};

/* ---- the wind: streaks that slow down and spread out as they pass through the rotor. White is full speed and gold is slowed ---- */
const windG=new T.Group();windG.position.y=HUB;S.add(windG);const N=320,FARZ=17,streak=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({transparent:true,opacity:.85,depthWrite:false,toneMapped:false,fog:false}),N);streak.frustumCulled=false;windG.add(streak);
const w0=new T.Color("#ffffff"),w1=new T.Color("#ff9d00"),cc=new T.Color(),m4=new T.Matrix4(),qq=new T.Quaternion(),pv=V(0,0,0),sv=V(1,1,1),zz=V(0,0,1);
const fl=Array.from({length:N},(_,i)=>({r:i<N*.72?sqrt(rnd())*RO:RO*(1+rnd()*.55),a:rnd()*2*PI,s:(rnd()*2-1)*FARZ}));for(let i=0;i<N;i++)streak.setColorAt(i,w0);
/* one second of wind: a train of drums of air, each as long as the wind goes in a second */
const slugM=[mat("#8fe0ff",1,0,{transparent:true,opacity:.24,side:T.DoubleSide,depthWrite:false}),mat("#ffd35a",1,0,{transparent:true,opacity:.3,side:T.DoubleSide,depthWrite:false})],slugs=new T.Group();windG.add(slugs);slugs.visible=false;
const drum=new T.CylinderGeometry(1,1,1,64,1,false).rotateX(PI/2),rim=new T.TorusGeometry(RO,.04,8,90),rimM=new T.MeshBasicMaterial({color:"#ffffff"}),sl=[0,1,2].map(i=>{const g=new T.Group(),d=new T.Mesh(drum,slugM[i===1?1:0]),a=new T.Mesh(rim,rimM),b=new T.Mesh(rim,rimM);g.add(d,a,b);slugs.add(g);return{g,d,a,b}});
const sweep=new T.Mesh(new T.RingGeometry(RO-.03,RO+.03,120),new T.MeshBasicMaterial({color:"#ffc83d",side:T.DoubleSide,transparent:true,opacity:.9}));nac.add(sweep);sweep.position.z=OUT+.3;
/* rain, in a storm */
const RN=700,rg=new T.BufferGeometry(),rp=new Float32Array(RN*3);for(let i=0;i<RN;i++){rp[i*3]=(rnd()-.5)*50;rp[i*3+1]=rnd()*30;rp[i*3+2]=(rnd()-.5)*50}rg.setAttribute("position",new T.BufferAttribute(rp,3));const rain=new T.Points(rg,new T.PointsMaterial({color:"#d9e8ee",size:.09,transparent:true,opacity:.6}));rain.frustumCulled=false;rain.visible=false;S.add(rain);

/* ---- the camera ---- */
const st={v:8,dir:0,yaw:0,beta:0,angle:0,w:.8,cp:.4,scale:1,inside:false,pick:null,slug:false,storm:0,calm:false};
const view={t:V(0,8.6,0),d:40,az:.62,el:.02},goal={t:V(0,8.6,0),d:40,az:.62,el:.02};let W=1,H=1,zoom=1,name="run",top=0,xr=0,level=0;
const fit=(w,h)=>{const f=Math.tan(16*D);return max(h/f/2*H/max(60,H-top),w/2/(f*cam.aspect))};
const VIEWS={run:()=>({t:[0,H<420?7.2:8,0],d:fit(16.5,H<420?23:21.6),az:.62,el:.0}),shift:()=>({t:[0,8.9,0],d:fit(16.5,19.8),az:.42,el:.06}),slug:()=>({t:[0,H<420?7.6:8.6,3],d:fit(22,H<420?23.5:21.5),az:1.02,el:.1}),inside:()=>({t:[0,HUB+.05,-.03],d:fit(2.15,1.0),az:1.15,el:.24})};
const look=(n,now)=>{name=n;const o=VIEWS[n]();goal.t.set(...o.t);goal.d=o.d;goal.az=o.az;goal.el=o.el;zoom=1;while(view.az-goal.az>PI)view.az-=2*PI;while(view.az-goal.az<-PI)view.az+=2*PI;if(now||st.calm){view.t.copy(goal.t);view.d=goal.d;view.az=goal.az;view.el=goal.el}};
const size=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h||w===W&&h===H)return;W=w;H=h;R.setPixelRatio(min(devicePixelRatio||1,level?level===1?1.3:1:2));R.setSize(w,h,false);cam.aspect=w/h;const o=VIEWS[name]();goal.d=o.d;goal.t.set(...o.t);top=min(56,h*.14);cam.setViewOffset(w,h,0,-top/2,w,h)};
const ray=new T.Raycaster(),hit=(x,y)=>{const b=canvas.getBoundingClientRect();ray.setFromCamera(new T.Vector2((x-b.left)/b.width*2-1,1-(y-b.top)/b.height*2),cam);const all=[...Object.values(groups).flat(),...blades];for(const h of ray.intersectObjects(all,true)){let o=h.object;while(o&&!o.userData.part)o=o.parent;if(o)return o.userData.part}return null};
const glow=(id,k)=>{const f=o=>{if(o.isMesh&&o.material.emissive){const m=o.material;if(m.userData.e===undefined){m.userData.e=m.emissive.getHex();m.userData.i=m.emissiveIntensity}if(k){m.emissive.set("#ffb400");m.emissiveIntensity=k}else{m.emissive.setHex(m.userData.e);m.emissiveIntensity=m.userData.i}}};if(id==="blades")f(blades[0]);else(groups[id]||[]).forEach(g=>g.traverse(f))};
let lit=null,clock=0,storm=0,seen=0,slowF=0,runs=0,shut=null;
/* on a slow phone or laptop, draw fewer pixels, and then no shadows */
const pace=()=>{const n=performance.now(),d=n-seen;seen=n;if(d>250){runs=0;return}slowF=runs++?slowF*.95+d*.05:d;if(runs>50&&slowF>34&&level<3){runs=0;level++;if(level<3)R.setPixelRatio(min(devicePixelRatio||1,level===1?1.3:1));else sun.castShadow=false}};
const C=h=>new T.Color(h),fair={top:C("#4f9fd0"),low:C("#d3e8f0"),sun:2.6,amb:1},foul={top:C("#4c5a64"),low:C("#8b999f"),sun:.75,amb:.75};
const draw=dt=>{pace();size();clock+=dt;const c=st.calm?1:1-exp(-dt*3.6);
 view.t.lerp(goal.t,c);view.d=mix(view.d,goal.d*zoom,c);view.az=mix(view.az,goal.az,c);view.el=mix(view.el,goal.el,c);
 storm+=(st.storm-storm)*min(1,dt*.8);if(st.calm)storm=st.storm;skyU.top.value.lerpColors(fair.top,foul.top,storm);skyU.low.value.lerpColors(fair.low,foul.low,storm);S.fog.color.copy(skyU.low.value);S.fog.far=mix(330,170,storm);sun.intensity=mix(fair.sun,foul.sun,storm);amb.intensity=mix(1,.75,storm);
 /* the turbine */
 nac.rotation.y=st.yaw*D;rot.rotation.z=-st.angle;for(const b of blades){b.rotation.y=-st.beta*D;b.scale.y=st.scale}
 xr+=((st.inside?1:0)-xr)*c;shell.opacity=mix(1,.17,xr);nose.opacity=mix(1,.16,xr);for(const m of[shell,nose])m.depthWrite=xr<.5;box.castShadow=cone.castShadow=xr<.5;inside.visible=xr>.02;pitchG.visible=xr>.02;
 const a=st.angle;slowS.rotation.z=-a;carrier.rotation.z=-a;planets.forEach(p=>p.rotation.z=a*2.2);sunG.rotation.z=-a*4.5;const f=(a*14)%(2*PI);pin.rotation.z=f;disc.rotation.z=f;gen.rotation.z=f;
 cups.rotation.y=clock*st.v*.8;vane.rotation.y=(st.dir-st.yaw)*D+sin(clock*3)*.05;
 for(const t of far){t.nac.rotation.y=.12;t.rot.rotation.z=-(a+t.ph)}
 if(lit!==st.pick){if(lit)glow(lit,0);lit=st.pick}if(lit)glow(lit,.38+.2*sin(clock*4.5));
 /* light and shadow close in on the machinery when we do */
 const close=view.d<12;if(close!==shut){shut=close;const q=close?1.5:15.5;Object.assign(sun.shadow.camera,{left:-q,right:q,top:q,bottom:-q,near:.5,far:90});sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=close?.002:.03;sun.target.position.set(0,close?HUB:7,0);sun.position.set(20,(close?HUB:7)+27,24);sun.target.updateMatrixWorld()}
 /* the wind */
 windG.rotation.y=st.dir*D;const ax=WTPHYS.slow(st.cp),on=!st.inside&&st.v>.2,R2=RO*st.scale,dd=OUT;streak.visible=on&&!(st.slug);
 if(streak.visible){for(let i=0;i<N;i++){const p=fl[i],s=p.s,inn=p.r<R2,g=inn?1-ax*(1+s/sqrt(s*s+R2*R2*.5)):1,u=st.v*g;p.s+=u*.1*dt*1.6;if(p.s>FARZ){p.s-=2*FARZ;p.a=rnd()*2*PI}const out=ax>.02?sqrt((1-ax)/max(.3,inn?g:1-ax*(1+s/sqrt(s*s+R2*R2*.5))*max(0,1-(p.r-R2)/RO))):1,r=p.r*out,an=p.a-(inn&&s>0?ax*s*.05:0),fade=min(1,(FARZ-abs(s))/4),L=(.12+u*.085)*fade;
   pv.set(cos(an)*r,sin(an)*r,dd-s);if(pv.y<-HUB+.4)sv.set(0,0,0);else{const k=.03*(view.d/34);sv.set(k,k,L)}m4.compose(pv,qq,sv);streak.setMatrixAt(i,m4);cc.lerpColors(w0,w1,inn?clamp((1-g)*2.6):0);streak.setColorAt(i,cc)}streak.instanceMatrix.needsUpdate=true;streak.instanceColor.needsUpdate=true}
 slugs.visible=st.slug&&!st.inside;if(slugs.visible){const h=max(.05,st.v*.1),off=st.calm?0:(clock%1)*h;sl.forEach((o,i)=>{const z=dd+.3+(i+.5)*h-off+(st.calm?0:h*.0);o.g.position.z=max(z,0);o.d.scale.set(RO*st.scale,RO*st.scale,h*.98);o.a.position.z=h*.49;o.b.position.z=-h*.49;o.a.scale.setScalar(st.scale);o.b.scale.setScalar(st.scale)})}
 sweep.visible=!st.inside&&st.slug;sweep.scale.setScalar(st.scale);
 for(const s of clouds){const q=s.userData;q.a+=dt*st.v*.00045;s.position.set(sin(q.a)*330,q.y,cos(q.a)*330);const g=mix(1,.5,storm);s.material.color.setRGB(g,g*1.02,g*1.05)}
 rain.visible=storm>.35&&!st.inside;if(rain.visible){const p=rg.attributes.position,sx=-sin(st.dir*D)*st.v*.1,sz=-cos(st.dir*D)*st.v*.1;for(let i=0;i<RN;i++){let x=p.getX(i)+sx*dt,y=p.getY(i)-dt*9,z=p.getZ(i)+sz*dt;if(y<0)y+=30;if(x<-25)x+=50;if(x>25)x-=50;if(z<-25)z+=50;if(z>25)z-=50;p.setXYZ(i,x,y,z)}p.needsUpdate=true;rain.material.opacity=.6*clamp((storm-.35)*2)}
 const ce=cos(view.el);cam.position.set(view.t.x+sin(view.az)*ce*view.d,view.t.y+sin(view.el)*view.d,view.t.z+cos(view.az)*ce*view.d);cam.position.y=max(cam.position.y,ground(cam.position.x,cam.position.z)+.35);const nr=clamp(view.d*.02,.02,.6);if(abs(nr-cam.near)>.004){cam.near=nr;cam.updateProjectionMatrix()}cam.lookAt(view.t);R.render(S,cam)};
const at=(p)=>{p.project(cam);return[(p.x+1)/2*W,(1-p.y)/2*H,p.z<1]};
const pin2=id=>{const q=PIN[id],p=V(q[0],q[1],q[2]);if(id==="blades"){const a=-st.angle%(2*PI/3);p.set(-sin(a)*.42,cos(a)*.42,OUT)}return at(p.applyAxisAngle(V(0,1,0),nac.rotation.y).add(V(0,HUB,0)))};
return{st,draw,look,hit,pin:pin2,ids:Object.keys(PIN),R,point:(x,y,z)=>at(V(x,y,z).applyAxisAngle(V(0,1,0),st.dir*D)),
 turn(dx,dy){goal.az-=dx;goal.el=clamp(goal.el+dy,-.12,1.35);view.az=goal.az;view.el=goal.el},zoom(f){zoom=clamp(zoom*f,.25,1.8)}}};

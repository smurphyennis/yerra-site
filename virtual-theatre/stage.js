/* Virtual theatre: the 3D stage. VTSTAGE(canvas) builds the theatre with three.js and gives back an object that
   shows a scene (set, costumes, actors), follows a picture (light, mist, positions) and moves the actors as they speak.
   One unit is one metre. The audience sits towards +z, so stage right is towards -x. The people are built like the
   little figures in a set designer's model box, on purpose: simple shapes, with faces that can be read from the back row. */
globalThis.VTSTAGE=canvas=>{"use strict";
const T=THREE,{PI,sin,cos,min,max,abs,hypot}=Math,V=(x,y,z)=>new T.Vector3(x,y,z);
let R;try{R=new T.WebGLRenderer({canvas,antialias:true,powerPreference:"high-performance"})}catch(e){return null}
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15;R.outputColorSpace=T.SRGBColorSpace;
const S=new T.Scene();S.background=new T.Color("#0b0709");
const cam=new T.PerspectiveCamera(40,1,.1,80);
const rnd=(s=>()=>(s=s*16807%2147483647)/2147483647)(41);
const mat=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.85,...o});
const tex=(w,h,f,rep)=>{const c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(...rep)}return t};
const mesh=(g,m,p,sh=1)=>{const o=new T.Mesh(g,m);if(p)o.position.set(...p);o.castShadow=!!(sh&1);o.receiveShadow=true;return o};
const box=(w,h,d,m,x,y,z,sh=1)=>mesh(new T.BoxGeometry(w,h,d),m,[x,y,z],sh),cyl=(r1,r2,h,m,x,y,z,n=16)=>mesh(new T.CylinderGeometry(r1,r2,h,n),m,[x,y,z]);

/* ---- the building ---- */
const house=new T.Group();S.add(house);
const planks=tex(1024,1024,(c,w,h)=>{for(let y=0,k=0;y<h;y+=64,k++){let x=-rnd()*300;while(x<w){const l=260+rnd()*260,v=92+rnd()*34|0;c.fillStyle=`rgb(${v+26},${v-2},${v-30})`;c.fillRect(x,y,l,64);for(let i=0;i<9;i++){c.fillStyle=`rgba(40,20,8,${.05+rnd()*.1})`;c.fillRect(x,y+rnd()*62,l,1+rnd()*2)}c.fillStyle="#2a1a10";c.fillRect(x,y,2,64);x+=l}c.fillStyle="#2a1a10";c.fillRect(0,y,w,2.5)}});planks.wrapS=planks.wrapT=T.RepeatWrapping;planks.repeat.set(1.5,1);
const floor=mesh(new T.PlaneGeometry(15,9.4),mat("#fff",{map:planks,roughness:.7}),[0,0,-.7],0);floor.rotation.x=-PI/2;house.add(floor);
const wood=mat("#3a2216"),gilt=mat("#c4933e",{roughness:.45,metalness:.3,emissive:"#6b4312",emissiveIntensity:.75}),plaster=mat("#5a2228",{emissive:"#2a0d12",emissiveIntensity:.8}),dark=mat("#120b0d");
house.add(box(15,1.2,.2,wood,0,-.6,4.05,0),box(15.2,.1,.26,gilt,0,-.02,4.06,0));
/* the frame round the stage */
for(const s of[-1,1]){house.add(box(3.4,8.4,.5,plaster,s*7.5,3.1,3.7,0),box(.34,6.9,.62,gilt,s*5.85,2.4,3.72,0),box(.7,.35,.75,gilt,s*5.85,-.05,3.74,0),box(.7,.3,.75,gilt,s*5.85,5.75,3.74,0));
 for(let i=0;i<3;i++){house.add(box(2.2,1.25,.1,mat("#3a141a"),s*7.5,.6+i*2,3.97,0));for(const y of[-.68,.68])house.add(box(2.3,.06,.14,gilt,s*7.5,.6+i*2+y,3.98,0));for(const x of[-1.12,1.12])house.add(box(.06,1.4,.14,gilt,s*7.5+x,.6+i*2,3.98,0))}}
house.add(box(18.4,2.4,.5,plaster,0,7.05,3.7,0),box(12,.32,.62,gilt,0,5.9,3.72,0));
{const m=mesh(new T.TorusGeometry(.52,.09,10,28),gilt,[0,6.75,3.98],0);house.add(m);const d=mesh(new T.CircleGeometry(.48,28),mat("#7a1a1f"),[0,6.75,3.97],0);house.add(d);const c=tex(128,128,(c)=>{c.fillStyle="#f2c65a";c.font="800 104px Fraunces,Georgia,serif";c.textAlign="center";c.textBaseline="middle";c.clearRect(0,0,128,128);c.fillText("y",64,54)}),q=new T.Mesh(new T.PlaneGeometry(.8,.8),new T.MeshBasicMaterial({map:c,transparent:true}));q.position.set(0,6.75,3.99);house.add(q)}
/* side drapes that hide the wings */
const cloth=(w,h,folds,depth,seg=120)=>{const g=new T.PlaneGeometry(w,h,seg,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)/w+.5;p.setZ(i,sin(u*folds*PI*2)*depth+sin(u*folds*PI*4+1)*depth*.25)}g.computeVertexNormals();return g};
const black=mat("#19151b",{side:T.DoubleSide});for(const s of[-1,1])for(const z of[-3.6,-1.1,1.4]){const m=mesh(cloth(2.4,6.6,5,.07,60),black,[s*6.5,3.2,z],0);house.add(m)}
house.add(box(14,.9,.1,black,0,6.1,1.4,0),box(14,.9,.1,black,0,6.1,-1.5,0));
/* the red curtains: each is one cloth that gathers to the side */
const velvet=mat("#a81824",{roughness:.95,side:T.DoubleSide,emissive:"#4a0810",emissiveIntensity:.55}),curt=[-1,1].map(s=>{const g=cloth(6,6.1,9,.13,220),m=mesh(g,velvet,[s*2.95,2.95,3.25],0);m.userData={s,x:Array.from({length:g.attributes.position.count},(_,i)=>g.attributes.position.getX(i)/6+.5)};house.add(m);return m});
const pelmet=mesh(cloth(12,.95,20,.1,260),velvet,[0,5.5,3.45],0);house.add(pelmet);house.add(box(12,.07,.1,gilt,0,5.02,3.5,0));
let open=1,openTo=1;const drawCurtain=()=>{for(const m of curt){const{s,x}=m.userData,w=6-5.1*open,p=m.geometry.attributes.position,d=.13+.16*open;for(let i=0;i<p.count;i++){const u=x[i];p.setX(i,(u-.5)*w);p.setZ(i,sin(u*9*PI*2)*d+sin(u*9*PI*4+1)*d*.25)}p.needsUpdate=true;m.geometry.computeVertexNormals();m.position.x=s*(6-w/2-.05)}};
/* the audience, from behind */
const seats=new T.Group();house.add(seats);const heads=[];{const seat=mat("#6a141c",{emissive:"#2a070b"}),hg=new T.SphereGeometry(.15,14,12),bg=new T.CapsuleGeometry(.23,.28,4,12),cols=["#241a18","#3b2618","#16110f","#5a4126","#2d2220"],coats=["#1d2530","#30202a","#23302a","#332a1e","#1f1d2b"];
 for(let r=0;r<5;r++){const z=6.2+r*1.3,y=-.8+r*.12;for(let i=-7;i<=7;i++){const x=i*.78+(r%2)*.39;seats.add(box(.62,.85,.12,seat,x,y+.1,z+.28,0));if(rnd()<.8){const g=new T.Group();g.position.set(x+(rnd()-.5)*.1,y+.35,z);const b=mesh(bg,mat(coats[rnd()*5|0],{emissive:"#120c10"}),[0,.1,0],0),h=mesh(hg,mat(cols[rnd()*5|0],{emissive:"#1d1210"}),[0,.56,0],0);h.scale.set(1,1.15,1.08);g.add(b,h);g.userData={k:rnd()*6.28,row:r};heads.push(g);seats.add(g)}}}
 const f=box(20,.1,14,mat("#24090d"),0,-1.35,11,0);seats.add(f)}

/* ---- light ---- */
const hemi=new T.HemisphereLight("#8fa0c8","#2a1a14",.25);S.add(hemi);const houseL=new T.PointLight("#ffb46b",0,30,1.6);houseL.position.set(0,6,9);S.add(houseL);
const spots=[0,1].map(i=>{const l=new T.SpotLight("#fff",0,30,.6,.55,1.1);l.castShadow=true;l.shadow.mapSize.set(i?512:1024,i?512:1024);l.shadow.bias=-.0006;l.shadow.normalBias=.03;l.shadow.camera.near=.5;l.shadow.camera.far=24;S.add(l,l.target);return l});
const back=new T.DirectionalLight("#fff",0);back.position.set(0,6,-6);S.add(back);
/* a beam you can see: brightest at the lamp, and stronger when there is mist */
const beamM=()=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{c:{value:new T.Color("#fff")},a:{value:0},t:{value:0}},vertexShader:"varying vec3 n,v,w;varying float h;void main(){h=uv.y;vec4 p=modelViewMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;v=normalize(-p.xyz);n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 c;uniform float a,t;varying vec3 n,v,w;varying float h;void main(){float e=pow(abs(dot(normalize(n),normalize(v))),1.6);float s=.75+.25*sin(w.x*1.7+w.y*2.3+t*.7)*sin(w.y*1.1-w.x*.9-t*.5);gl_FragColor=vec4(c,a*e*s*(.12+.88*h*h));}"});
const beams=[0,1].map(()=>{const g=new T.CylinderGeometry(.12,1,1,40,1,true);g.translate(0,-.5,0);g.rotateX(-PI/2);const m=new T.Mesh(g,beamM());m.renderOrder=5;S.add(m);return m});
const lampG=[0,1].map(()=>{const g=new T.Group();g.add(mesh(new T.CylinderGeometry(.13,.2,.42,14).rotateX(PI/2),dark,[0,0,-.1],0));const f=new T.Mesh(new T.CircleGeometry(.17,18),new T.MeshBasicMaterial({color:"#fff"}));f.position.z=.12;g.add(f);g.userData=f;S.add(g);return g});
/* mist: soft discs near the floor */
const puff=tex(128,128,c=>{const g=c.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,"rgba(255,255,255,.55)");g.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=g;c.fillRect(0,0,128,128)}),mist=[];for(let i=0;i<16;i++){const m=new T.Mesh(new T.PlaneGeometry(4.6,1.9),new T.MeshBasicMaterial({map:puff,transparent:true,opacity:0,depthWrite:false}));m.position.set((rnd()-.5)*11,.3+rnd()*.45,-3+rnd()*5.6);m.userData=rnd()*6;m.renderOrder=6;S.add(m);mist.push(m)}
/* the painted back wall. Its brightness follows the light */
const cyc=new T.Mesh(new T.PlaneGeometry(17,9.23),new T.MeshBasicMaterial({color:"#fff"}));cyc.position.set(0,3.55,-4.6);S.add(cyc);

/* ---- people ---- */
const eyeW=mat("#f7f3ea",{roughness:.4}),eyeB=mat("#1c120d",{roughness:.3}),mouthM=mat("#5a1f1f"),metal=mat("#c9ced6",{metalness:.7,roughness:.3}),gold=mat("#e0b24a",{metalness:.6,roughness:.35});
/* a body of revolution with folds that deepen towards the hem */
const robe=(pts,folds=0,depth=0,n=56)=>{const g=new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),n),p=g.attributes.position,y0=pts.reduce((a,b)=>min(a,b[1]),9),y1=pts.reduce((a,b)=>max(a,b[1]),-9);if(folds){for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),k=max(0,1-(y-y0)/(y1-y0))**1.3,f=1+depth*k*sin(a*folds)+depth*.4*k*sin(a*(folds*2+1)+1);p.setX(i,x*f);p.setZ(i,z*f)}g.computeVertexNormals()}return g};
function person(o){const g=new T.Group(),skin=mat(o.skin,{roughness:.65}),main=mat(o.main,{side:T.DoubleSide}),alt=mat(o.alt||o.main,{side:T.DoubleSide}),leg=mat(o.leg||o.main),shoe=mat(o.shoe||"#20150f"),hair=mat(o.hair||"#2a1a10");
 const hips=new T.Group();hips.position.y=.94;g.add(hips);const chest=new T.Group();chest.position.y=.06;hips.add(chest);
 const w=o.f?.9:1;chest.add(mesh(robe([[0,-.1],[.165*w,-.1],[.15*w,.08],[.185*w,.28],[.2*w,.4],[.15*w,.49],[.062,.53],[0,.53]]),main));chest.children[0].scale.z=.72;
 const neck=new T.Group();neck.position.y=.5;chest.add(neck);neck.add(cyl(.05,.055,.12,skin,0,.04,0));
 const head=new T.Group();head.position.y=.205;head.scale.setScalar(1.2);neck.add(head);const sk=mesh(new T.SphereGeometry(.125,26,20),skin);sk.scale.set(.92,1.14,1);head.add(sk);const jaw=mesh(new T.SphereGeometry(.085,18,14),skin,[0,-.075,.025]);jaw.scale.set(.95,.8,.95);head.add(jaw);
 head.add(mesh(new T.SphereGeometry(.022,10,8),skin,[0,-.018,.128]));for(const s of[-1,1])head.add(mesh(new T.SphereGeometry(.026,10,8),skin,[s*.116,-.01,0]));
 const eyes=[],brows=[];for(const s of[-1,1]){const e=new T.Group();e.position.set(s*.044,.022,.107);const wh=mesh(new T.SphereGeometry(.021,12,10),eyeW,null,0);wh.scale.set(1.15,.85,.6);const ir=mesh(new T.SphereGeometry(.0115,10,8),eyeB,[0,0,.0095],0);e.add(wh,ir);head.add(e);eyes.push(e);const b=mesh(new T.CapsuleGeometry(.0055,.036,3,6),hair,[s*.046,.062,.114],0);b.rotation.z=PI/2;head.add(b);brows.push([b,s])}
 const mouth=mesh(new T.SphereGeometry(.03,14,10),mouthM,[0,-.072,.1],0);mouth.scale.set(1,.16,.42);head.add(mouth);
 /* hair */
 const cap=(t,sx=1,sy=1,sz=1,y=.012,z=-.012,tilt=-.3)=>{const h=mesh(new T.SphereGeometry(.136,24,16,0,PI*2,0,t),hair,[0,y,z]);h.scale.set(sx,sy,sz);h.rotation.x=tilt;head.add(h);return h};
 /* hair swept from a parting to each side */const fringe=()=>{for(const s of[-1,1])for(let i=0;i<4;i++){const q=mesh(new T.SphereGeometry(.05,12,8),hair,[s*(.03+i*.026),.118-i*.021,.083-i*.02]);q.scale.set(1.05,.5,.62);q.rotation.z=-s*(.35+i*.22);head.add(q)}};
 if(o.style==="short"){cap(1.52,.97,1.1,1.02);/* locks of hair laid over the cap, thick at the crown and short at the neck */for(let i=0;i<90;i++){const a=rnd()*6.28,b=.15+rnd()*1.75,x=sin(b)*cos(a),y=cos(b),z=sin(b)*sin(a);if(z>.45&&y<.62||abs(x)>.75&&y<.12&&z>-.1||y<-.25)continue;const q=mesh(new T.SphereGeometry(.026,7,6),hair,[x*.122,.03+y*.133,z*.128-.012]);q.scale.set(1,.55,1.5);q.lookAt(x*.4,y+.9,z*.4+.3);head.add(q)}}else if(o.style==="curly"){for(let i=0;i<46;i++){const a=rnd()*6.28,b=rnd()*1.55,q=mesh(new T.SphereGeometry(.03+rnd()*.012,8,6),hair,[sin(b)*cos(a)*.128,.035+cos(b)*.125,sin(b)*sin(a)*.122-.02]);if(q.position.z>.07&&q.position.y<.1)continue;head.add(q)}cap(1.45,.96,1.1,1)}
 else if(o.style==="long"){cap(1.62,1.03,1.14,1.06,.016,-.016,-.62);fringe();const b=mesh(robe([[.05,-.36],[.115,-.3],[.135,-.1],[.13,.04],[.05,.1]],7,.08),hair,[0,.0,-.045]);b.scale.z=.62;head.add(b)}
 else if(o.style==="bun"){cap(1.66,1,1.12,1.04,.014,-.014,-.6);fringe();head.add(mesh(new T.SphereGeometry(.062,14,12),hair,[0,.06,-.15]))}
 else if(o.style==="cap"){cap(1.4,1,1.1,1);const c=mesh(new T.CylinderGeometry(.15,.142,.075,22),mat(o.capC||"#1b1b22"),[0,.105,-.015]);c.rotation.x=-.12;head.add(c)}
 if(o.beard){const b=mesh(new T.SphereGeometry(.092,18,14,0,PI*2,PI*.42,PI*.58),hair,[0,-.055,.03]);b.scale.set(1.04,1.05,1);head.add(b);mouth.position.z=.122}
 /* arms: shoulder, elbow, hand */
 const arms=[];for(const s of[-1,1]){const a=new T.Group();a.position.set(s*.2*w,.4,0);chest.add(a);a.add(mesh(new T.CapsuleGeometry(o.sleeve?.062:.045,.22,5,12),o.bareArm?skin:main,[0,-.13,0]));const e=new T.Group();e.position.y=-.28;a.add(e);e.add(mesh(o.sleeve?new T.CylinderGeometry(.05,.085,.25,16):new T.CapsuleGeometry(.038,.2,5,12),o.bareFore?skin:main,[0,-.12,0]));const h=new T.Group();h.position.y=-.27;e.add(h);const pm=mesh(new T.SphereGeometry(.043,12,10),skin);pm.scale.set(.8,1.25,.6);h.add(pm);for(let i=0;i<4;i++)h.add(mesh(new T.CapsuleGeometry(.0095,.045,3,6),skin,[(i-1.5)*.019,-.065,0]));const th=mesh(new T.CapsuleGeometry(.0105,.03,3,6),skin,[-s*.036,-.02,.012]);th.rotation.z=-s*.7;h.add(th);arms.push({a,e,h,s})}
 if(o.puff)for(const{a}of arms){const p=mesh(new T.SphereGeometry(.095,16,12),alt,[0,-.03,0]);p.scale.y=.85;a.add(p)}
 /* legs */
 const legs=[];for(const s of[-1,1]){const a=new T.Group();a.position.set(s*.088,0,0);hips.add(a);a.add(mesh(new T.CapsuleGeometry(.07,.34,5,12),leg,[0,-.22,0]));const k=new T.Group();k.position.y=-.45;a.add(k);k.add(mesh(new T.CapsuleGeometry(.053,.34,5,12),o.bareShin?skin:leg,[0,-.2,0]));const f=mesh(new T.CapsuleGeometry(.048,.13,5,10),shoe,[0,-.445,.055]);f.rotation.x=PI/2;f.scale.set(1,1,.8);k.add(f);legs.push({a,k})}
 let skirt=null;if(o.skirt){const[len,wd,fo,de]=o.skirt;skirt=mesh(robe([[.15*w,.06],[.19*w,-.04],[.19+wd*.45,-len*.5],[.19+wd,-len]],fo,de),o.skirtC?mat(o.skirtC,{side:T.DoubleSide}):main);skirt.scale.z=.86;hips.add(skirt)}
 if(o.front){const p=mesh(robe([[.2*w,.02],[.215+o.skirt[1]*.45,-o.skirt[0]*.5],[.2+o.skirt[1]*1.02,-o.skirt[0]*.99]],0,0,20),alt);p.geometry=new T.LatheGeometry([[.2*w,.02],[.215+o.skirt[1]*.47,-o.skirt[0]*.5],[.205+o.skirt[1]*1.03,-o.skirt[0]*.985]].map(q=>new T.Vector2(...q)),18,-.42,.84);p.scale.z=.9;hips.add(p)}
 if(o.toga){/* a cloth wrapped round the body and over one shoulder */const c=new T.CatmullRomCurve3([V(.2,-.12,.1),V(.05,.08,.185),V(-.12,.3,.16),V(-.2,.47,.02),V(-.13,.3,-.17),V(.06,.05,-.18),V(.21,-.12,-.06),V(.2,-.12,.1)],true);for(const[k,r]of[[0,.03],[.042,.028],[-.042,.028],[.08,.024],[-.08,.024]]){const m=mesh(new T.TubeGeometry(c,60,r,8,true),alt,[0,k,0]);chest.add(m)}const d=mesh(cloth(.3,.8,3,.02,24),alt,[-.17,.06,-.17]);d.rotation.y=PI;chest.add(d)}
 if(o.cape){const c=new T.LatheGeometry([[.12,.5],[.225,.42],[.27,.1],[.31,o.cape]].map(q=>new T.Vector2(...q)),30,PI*.62,PI*.76),p=c.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),a=Math.atan2(p.getZ(i),p.getX(i)),k=(.5-y)*.06;p.setX(i,p.getX(i)*(1+k*sin(a*13)));p.setZ(i,p.getZ(i)*(1+k*sin(a*13)))}c.computeVertexNormals();chest.add(mesh(c,alt))}
 if(o.armour){const a=mesh(robe([[.17,-.1],[.165,.08],[.2,.28],[.212,.4],[.15,.5]]),alt);a.scale.z=.78;chest.add(a);for(const s of[-1,1])chest.add(Object.assign(mesh(new T.SphereGeometry(.1,14,10,0,PI*2,0,PI*.5),alt,[s*.21,.4,0])));for(let i=0;i<12;i++){const t=i/12*PI*2,q=box(.07,.26,.014,mat(o.strap||"#7a3b22"),sin(t)*.195,-.2,cos(t)*.155);q.rotation.y=t;chest.add(q)}}
 if(o.ruff)for(const y of[.5,.52]){const r=mesh(new T.TorusGeometry(.088,.024,8,40),mat("#f6f1e6"),[0,y,0]);r.rotation.x=PI/2;chest.add(r)}
 if(o.lapel){const sh=mat("#f2efe8");chest.add(box(.075,.24,.012,sh,0,.35,.136));const tie=box(.028,.23,.012,mat(o.lapel),0,.335,.146);chest.add(tie);for(const s of[-1,1]){const l=box(.035,.27,.012,main,s*.05,.35,.144);l.rotation.z=s*.2;chest.add(l)}}
 if(o.bands){chest.add(box(.045,.13,.01,mat("#f8f5ec"),-.022,.4,.145),box(.045,.13,.01,mat("#f8f5ec"),.028,.4,.145))}
 if(o.chain){const c=mesh(new T.TorusGeometry(.12,.009,6,30),gold,[0,.36,.07]);c.rotation.x=-.45;c.scale.y=1.25;chest.add(c)}
 if(o.belt){const b=mesh(new T.TorusGeometry(.158*w,.016,8,30),mat(o.belt),[0,.05,0]);b.rotation.x=PI/2;b.scale.y=.76;chest.add(b)}
 if(o.wound)for(const[x,y,r]of[[.02,.2,.045],[-.08,.3,.035],[.09,.1,.04],[-.03,.07,.03],[.07,.34,.028]]){const m=mesh(new T.SphereGeometry(r,10,8),mat("#7c0f14"),[x,y,.142],0);m.scale.set(.8,1.5,.35);chest.add(m)}
 const held=o.held&&o.held();if(held)arms[1].h.add(held);
 g.scale.setScalar((o.size||1)*1.2);
 return{g,hips,chest,neck,head,eyes,brows,mouth,arms,legs,skirt,o,skin,seed:rnd()*6,cur:null}}
const knife=()=>{const g=new T.Group(),b=mesh(new T.ConeGeometry(.02,.3,4),metal,[0,-.05,.2]);b.rotation.x=PI/2;b.scale.x=.35;const h=cyl(.014,.014,.11,mat("#3a2010"),0,-.05,.01);h.rotation.x=PI/2;g.add(b,h);return g};
const paper=()=>{const g=new T.Group(),p=box(.17,.24,.006,mat("#f1e4c4"),0,-.07,.05);p.rotation.x=.9;g.add(p);return g};
const CAST={
caesar:{brutus:{period:{skin:"#c98f68",style:"short",hair:"#2c1d13",main:"#8e2a24",alt:"#6b4a2c",armour:1,skirt:[.36,.07,9,.06],bareArm:0,bareFore:1,leg:"#c98f68",bareShin:1,shoe:"#4a2c18",cape:-.62},modern:{skin:"#c98f68",style:"short",hair:"#2c1d13",main:"#59613f",leg:"#4b5236",shoe:"#1d1a14",belt:"#2a2a1e"},bare:{skin:"#c98f68",style:"short",hair:"#2c1d13",main:"#1b1a20",leg:"#1b1a20"}},
 ghost:{period:{skin:"#b9c3cc",style:"short",hair:"#d9dde2",main:"#e9e6dc",alt:"#f4f1e8",toga:1,skirt:[.86,.1,9,.07],wound:1,bareFore:1,size:1.04},modern:{skin:"#b9c3cc",style:"short",hair:"#d9dde2",main:"#d9d8d4",leg:"#cfcecb",lapel:"#7c0f14",wound:1,shoe:"#b9b9b4",size:1.04},bare:{skin:"#b9c3cc",style:"short",hair:"#d9dde2",main:"#eceae4",leg:"#eceae4",wound:1,shoe:"#d5d3cc",size:1.04}}},
romeo:{romeo:{period:{skin:"#8a5a3c",style:"curly",hair:"#1a100b",main:"#24507e",alt:"#d9b25a",puff:1,skirt:[.24,.05,10,.05],leg:"#e2d6bd",shoe:"#4a2c18",belt:"#c79a3e",cape:-.2},modern:{skin:"#8a5a3c",style:"curly",hair:"#1a100b",main:"#2f6d8c",leg:"#2b3550",shoe:"#efefef"},bare:{skin:"#8a5a3c",style:"curly",hair:"#1a100b",main:"#1b1a20",leg:"#1b1a20"}},
 juliet:{period:{f:1,skin:"#e3b490",style:"long",hair:"#6b3a1c",main:"#b33a4b",alt:"#f0dfc0",puff:1,front:1,skirt:[.92,.26,11,.05],belt:"#d9b25a",size:.94},modern:{f:1,skin:"#e3b490",style:"long",hair:"#6b3a1c",main:"#e8dfd0",leg:"#8fa6c4",shoe:"#f3f3f3",size:.94},bare:{f:1,skin:"#e3b490",style:"long",hair:"#6b3a1c",main:"#1b1a20",leg:"#1b1a20",size:.94}}},
merchant:{portia:{period:{f:1,skin:"#d8a27c",style:"cap",hair:"#3a2114",capC:"#16151c",main:"#23222b",alt:"#7a1f2b",sleeve:1,front:1,skirt:[.9,.14,9,.05],bands:1,held:paper,size:.96},modern:{f:1,skin:"#d8a27c",style:"bun",hair:"#3a2114",main:"#23222b",sleeve:1,skirt:[.72,.12,9,.05],leg:"#1b1b22",bands:1,held:paper,size:.96},bare:{f:1,skin:"#d8a27c",style:"bun",hair:"#3a2114",main:"#1b1a20",leg:"#1b1a20",held:paper,size:.96}},
 shylock:{period:{skin:"#cf9d78",style:"short",hair:"#6d6660",beard:1,main:"#4a3426",alt:"#2f4a4a",sleeve:1,skirt:[.88,.1,8,.05],belt:"#8a6a3a",held:knife},modern:{skin:"#cf9d78",style:"short",hair:"#6d6660",beard:1,main:"#3a3f4c",leg:"#33384a",lapel:"#3f5f7a",held:knife},bare:{skin:"#cf9d78",style:"short",hair:"#6d6660",beard:1,main:"#1b1a20",leg:"#1b1a20",held:knife}},
 antonio:{period:{skin:"#e0ae8a",style:"short",hair:"#8a5f36",main:"#ece4d2",alt:"#2f5d50",skirt:[.24,.05,10,.05],leg:"#2f5d50",belt:"#4a2c18"},modern:{skin:"#e0ae8a",style:"short",hair:"#8a5f36",main:"#ecebe6",leg:"#3b3f49"},bare:{skin:"#e0ae8a",style:"short",hair:"#8a5f36",main:"#ecebe6",leg:"#1b1a20"}}}};

/* ---- the sets ---- */
const stone=tex(512,512,(c,w,h)=>{for(let y=0,k=0;y<h;y+=64,k++)for(let x=(k%2)*-64;x<w;x+=128){const v=150+rnd()*36|0;c.fillStyle=`rgb(${v},${v-10},${v-28})`;c.fillRect(x+2,y+2,124,60);for(let i=0;i<14;i++){c.fillStyle=`rgba(60,45,30,${rnd()*.1})`;c.fillRect(x+rnd()*110,y+rnd()*56,6+rnd()*14,3+rnd()*6)}}},[1,1]);
const sky=(top,mid,bot,f)=>tex(1024,556,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,top);g.addColorStop(.6,mid);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,w,h);f&&f(c,w,h)});
const stars=(c,w,h,n)=>{for(let i=0;i<n;i++){c.fillStyle=`rgba(255,255,240,${.3+rnd()*.6})`;c.beginPath();c.arc(rnd()*w,rnd()*h*.6,.7+rnd()*1.3,0,7);c.fill()}};
const flameM=new T.MeshBasicMaterial({color:"#ffd27a"});let flames=[];const candle=(g,x,y,z,s=1)=>{g.add(cyl(.03*s,.035*s,.2*s,mat("#f0e6cf"),x,y+.1*s,z,10),cyl(.075*s,.085*s,.02,gold,x,y+.01,z,14));const f=new T.Mesh(new T.SphereGeometry(.026*s,10,10),flameM);f.scale.y=2;f.position.set(x,y+.25*s,z);const l=new T.PointLight("#ffae52",1.6*s,5,1.7);l.position.set(x,y+.36*s,z);g.add(f,l);flames.push([f,l,1.6*s])};
const table=(g,x,z,w,d,h,m)=>{g.add(box(w,.06,d,m,x,h,z));for(const a of[-1,1])for(const b of[-1,1])g.add(box(.06,h,.06,m,x+a*(w/2-.06),h/2,z+b*(d/2-.06)))};
const stool=(g,x,z,m)=>{g.add(cyl(.2,.2,.05,m,x,.45,z));for(let i=0;i<3;i++){const a=i*2.09;const l=cyl(.02,.025,.46,m,x+cos(a)*.13,.22,z+sin(a)*.13,8);g.add(l)}};
const scales=(g,x,y,z)=>{g.add(cyl(.1,.13,.03,gold,x,y+.015,z),cyl(.014,.014,.5,gold,x,y+.26,z,8),box(.52,.018,.018,gold,x,y+.5,z));for(const s of[-1,1]){g.add(mesh(new T.SphereGeometry(.1,16,8,0,PI*2,PI*.55,PI*.45),gold,[x+s*.25,y+.3,z]));for(const q of[-.07,.07])g.add(Object.assign(cyl(.003,.003,.24,gold,x+s*.25+q*.5,y+.39,z,5)))}};
const railing=(g,x0,x1,y,z,m,posts,r=.045)=>{const w=x1-x0;g.add(box(w,.09,.16,m,(x0+x1)/2,y+.86,z),box(w,.07,.16,m,(x0+x1)/2,y+.05,z));for(let i=0;i<=posts;i++)g.add(mesh(posts>14?new T.CylinderGeometry(.014,.014,.8,8):robe([[.03,0],[.06,.05],[.035,.14],[r+.03,.36],[.03,.62],[.05,.74]],0,0,14),m,[x0+.06+(w-.12)*i/posts,posts>14?y+.45:y+.09,z]))};
const leaves=(g,pts,m)=>{const q=new T.InstancedMesh(new T.SphereGeometry(.09,6,5),m,pts.length),M=new T.Matrix4();pts.forEach((p,i)=>{M.compose(V(...p),new T.Quaternion().setFromEuler(new T.Euler(rnd()*3,rnd()*3,0)),V(.7+rnd()*.7,.4,.8+rnd()*.6));q.setMatrixAt(i,M)});q.castShadow=true;g.add(q)};
const SETS={
caesar:{period(g){const canvasM=mat("#a8794a",{side:T.DoubleSide}),st=mat("#7c2b22",{side:T.DoubleSide});
  /* the tent: striped cloth walls and roof on poles */
  for(let i=-6;i<=6;i++){const w=mesh(new T.PlaneGeometry(.86,3.3),i%2?canvasM:st,[i*.84,1.62,-3.2-abs(i)*-.02],0);w.castShadow=false;g.add(w);const r=mesh(new T.PlaneGeometry(.86,2.3),i%2?canvasM:st,[i*.84,3.75,-2.3],0);r.rotation.x=1.05;r.castShadow=false;g.add(r)}
  for(const x of[-4.9,4.9])g.add(cyl(.05,.06,3.9,wood,x,1.95,-1.25,10));g.add(box(9.9,.08,.08,wood,0,3.9,-1.25));
  table(g,-3.1,-.6,1.5,.75,.78,mat("#5f3c22"));candle(g,-3.4,.81,-.6,1.2);const map=box(.6,.008,.42,mat("#e7d6ac"),-2.85,.82,-.55);map.rotation.y=.2;g.add(map);stool(g,-3.1,.15,mat("#5f3c22"));
  /* a standard and a shield */
  g.add(cyl(.028,.028,3,mat("#6b4a2a"),4.1,1.5,-2.1,8),box(.7,.75,.03,mat("#8e1f22"),4.1,2.4,-2.08),mesh(new T.TorusGeometry(.17,.035,8,20),gold,[4.1,3.1,-2.1]));const sh=mesh(new T.CylinderGeometry(.55,.55,1.05,24,1,true,-.55,1.1),mat("#8e1f22",{side:T.DoubleSide}),[3.2,.56,-2.75]);g.add(sh);g.add(mesh(new T.SphereGeometry(.11,14,10),gold,[3.2,.56,-2.2]));
  return sky("#0c1024","#1a1a34","#2b2030",(c,w,h)=>stars(c,w,h,140))},
 modern(g){const net=mat("#4e5638",{side:T.DoubleSide});for(let i=-5;i<=5;i++){const w=mesh(new T.PlaneGeometry(1.02,3.2),i%2?net:mat("#596242",{side:T.DoubleSide}),[i,1.6,-3.2],0);w.castShadow=false;g.add(w)}
  table(g,-3.1,-.6,1.6,.75,.76,mat("#6d7272",{metalness:.4}));candle(g,-3.55,.79,-.6,1.1);g.add(box(.5,.02,.34,dark,-2.85,.8,-.6));const s=box(.5,.32,.015,dark,-2.85,.97,-.78);s.rotation.x=-.25;g.add(s);stool(g,-3.1,.15,mat("#3b3f42"));
  for(const[x,y,z,r]of[[3.4,.3,-2.3,.1],[4.1,.3,-2.1,-.2],[3.7,.9,-2.2,.05]]){const b=box(.66,.58,.55,mat("#5b6440"),x,y,z);b.rotation.y=r;g.add(b)}g.add(box(.08,3.2,.08,mat("#6d7272"),-4.8,1.6,-2.4),box(.08,3.2,.08,mat("#6d7272"),4.8,1.6,-2.4));
  return sky("#0a0f1c","#17202c","#2b2f30",(c,w,h)=>stars(c,w,h,90))},
 bare(g){table(g,-3,-.6,1.1,.7,.76,dark);candle(g,-3,.79,-.6,1.2);stool(g,-3,.15,dark);return sky("#0d0d12","#101018","#17171f")}},
romeo:{period(g){const st=mat("#fff",{map:stone}),iv=mat("#3f6b34"),D=2.0;
  /* the house wall, a door with light in it and the balcony */
  g.add(box(4.4,5.6,.4,st,-3.1,2.8,-2.75,0),box(3.1,.22,1.5,st,-2.35,D-.11,-1.75));for(const x of[-3.6,-1.1]){g.add(cyl(.11,.13,D-.2,st,x,(D-.2)/2,-1.15,16),box(.34,.12,.34,st,x,.06,-1.15),box(.34,.1,.34,st,x,D-.27,-1.15))}
  const dg=new T.Mesh(new T.PlaneGeometry(1,2),new T.MeshBasicMaterial({color:"#ffcf86"}));dg.position.set(-2.7,D+1,-2.54);g.add(dg);const ar=mesh(new T.CircleGeometry(.5,24,0,PI),new T.MeshBasicMaterial({color:"#ffcf86"}),[-2.7,D+2,-2.54],0);g.add(ar);for(const x of[-3.27,-2.13])g.add(box(.12,2.1,.12,st,x,D+1.05,-2.5));const l=new T.PointLight("#ffb765",3,6,1.6);l.position.set(-2.7,D+1.4,-2.1);g.add(l);
  railing(g,-3.85,-.85,D,-1.08,mat("#cdbfa2"),10);const pts=[];for(let i=0;i<260;i++){const y=rnd()*5.4,x=-5.1+rnd()*(.5+sin(y*2)*.3+.5);pts.push([x,y,-2.5+rnd()*.08])}for(let i=0;i<120;i++){const y=rnd()*2.9;pts.push([-1.1+sin(y*4)*.14+(rnd()-.5)*.24,y,-1.02+(rnd()-.5)*.24])}leaves(g,pts,iv);
  /* garden: hedge, cypress trees, a bench */
  for(const[x,h,z]of[[2.6,3.7,-3.3],[4.2,4.4,-3],[5.2,3.5,-2.2]]){g.add(mesh(robe([[.05,0],[.32,.3],[.36,h*.3],[.24,h*.7],[0,h]],9,.1,30),mat("#24452c"),[x,.1,z]))}for(let i=0;i<7;i++)g.add(mesh(new T.SphereGeometry(.42,12,10),mat("#2f5632"),[.9+i*.62,.28,-3.35+sin(i)*.1]));g.add(box(1.2,.1,.4,st,3.9,.45,-1.1),box(.16,.42,.36,st,3.45,.21,-1.1),box(.16,.42,.36,st,4.35,.21,-1.1));
  return sky("#0b1230","#22326a","#4a4a80",(c,w,h)=>{stars(c,w,h,200);const x=w*.66,y=h*.27,q=c.createRadialGradient(x,y,20,x,y,150);q.addColorStop(0,"rgba(230,236,255,.5)");q.addColorStop(1,"rgba(230,236,255,0)");c.fillStyle=q;c.fillRect(0,0,w,h);c.fillStyle="#f4f3e6";c.beginPath();c.arc(x,y,36,0,7);c.fill();c.fillStyle="rgba(190,190,190,.35)";for(const[a,b,r]of[[-10,-8,8],[12,6,6],[-4,14,5]]){c.beginPath();c.arc(x+a,y+b,r,0,7);c.fill()}})},
 modern(g){const b=mat("#8d5a45"),con=mat("#a9a9a6"),st=mat("#50565e",{metalness:.5,roughness:.4});g.add(box(4.8,5.8,.4,b,-2.9,2.9,-2.75,0),box(3.1,.18,1.5,con,-2.35,1.91,-1.75));
  for(const[x,y,w,h,on]of[[-2.7,3.1,1.1,2.1,1],[-4.4,3.3,.8,1.1,0],[-1.2,3.3,.6,1.1,1],[-4.4,.95,.8,1.1,1],[-2.3,1,1,1.2,0]]){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:on?"#ffd694":"#26303c"}));m.position.set(x,y,-2.54);g.add(m,box(w+.12,.07,.1,con,x,y-h/2,-2.5))}const l=new T.PointLight("#ffc27a",3,6,1.6);l.position.set(-2.7,3.5,-2.1);g.add(l);
  railing(g,-3.85,-.85,2,-1.08,st,26);for(const x of[-3.75,-.95])g.add(cyl(.05,.05,1.9,st,x,.95,-1.15,10));
  g.add(cyl(.045,.06,3.6,st,4.3,1.8,-2.2,10),box(.7,.06,.1,st,4,3.6,-2.2));const f=mesh(new T.SphereGeometry(.1,12,8),new T.MeshBasicMaterial({color:"#ffe7b0"}),[3.7,3.53,-2.2],0);g.add(f);const p=new T.PointLight("#ffdf9e",3,6,1.6);p.position.set(3.7,3.35,-2.1);g.add(p);
  for(const[x,c]of[[2.5,"#2f6b46"],[3.15,"#33455f"]]){g.add(box(.52,.95,.55,mat(c),x,.5,-3),box(.56,.06,.6,mat("#20242a"),x,1,-2.99))}
  return sky("#0a1024","#1f2c50","#574a62",(c,w,h)=>{stars(c,w,h,60);for(let i=0;i<14;i++){const x=i*76,t=h*(.42+rnd()*.25);c.fillStyle="#141a2c";c.fillRect(x,t,72,h);for(let k=0;k<26;k++)if(rnd()<.45){c.fillStyle="#e7bf76";c.fillRect(x+8+(k%4)*16,t+12+(k/4|0)*22,8,11)}}})},
 bare(g){g.add(box(3.1,.16,1.5,dark,-2.35,1.92,-1.75));const st=mat("#33343c",{metalness:.4});for(const x of[-3.75,-.95])for(const z of[-1.12,-2.4])g.add(cyl(.04,.04,1.9,st,x,.95,z,10));railing(g,-3.85,-.85,2,-1.08,st,5,-.02);for(const x of[-.72,-.3])g.add(cyl(.025,.025,2.7,st,x,1.35,-1.6,8));for(let y=.3;y<2.6;y+=.32){const r=cyl(.018,.018,.42,st,-.51,y,-1.6,8);r.rotation.z=PI/2;g.add(r)}return sky("#0d0d12","#101018","#17171f")}},
merchant:{period(g){const m=mat("#d8c7a6"),wd=mat("#54301c"),rd=mat("#8c1f28",{side:T.DoubleSide});for(const x of[-4.9,-2.7,2.7,4.9]){g.add(mesh(robe([[.3,0],[.3,.12],[.21,.2],[.19,2.2],[.17,4],[.27,4.15],[.27,4.3]],0,0,24),m,[x,0,-3.1]))}g.add(box(11.4,.45,.5,m,0,4.5,-3.1));
  g.add(box(3.6,.25,1.5,wd,0,.125,-3.1),box(3,.22,1.2,wd,0,.36,-3.2),box(1.05,.5,.7,wd,0,.7,-3.35),box(1.15,1.7,.12,rd,0,1.4,-3.75),mesh(new T.SphereGeometry(.09,12,10),gold,[-.55,2.3,-3.7]),mesh(new T.SphereGeometry(.09,12,10),gold,[.55,2.3,-3.7]));
  for(const x of[-3.8,3.8]){const b=mesh(cloth(.95,2.5,2,.05,24),rd,[x,2.7,-3.25],0);g.add(b,box(1.1,.06,.06,gold,x,3.95,-3.2))}
  table(g,1,-1.35,1.7,.75,.8,wd);scales(g,.75,.83,-1.35);const bk=box(.34,.07,.24,mat("#7a4a22"),1.5,.87,-1.3);bk.rotation.y=.3;g.add(bk);stool(g,-3.8,-1.5,wd);
  return sky("#6d4a34","#8a6242","#5e3d2a",(c,w,h)=>{for(let i=0;i<3;i++){const x=w*(.25+i*.25);c.fillStyle="#cfe0ea";c.beginPath();c.arc(x,h*.34,44,PI,0);c.lineTo(x+44,h*.66);c.lineTo(x-44,h*.66);c.fill();c.strokeStyle="#4a2f20";c.lineWidth=6;c.stroke();c.beginPath();c.moveTo(x,h*.26);c.lineTo(x,h*.66);c.moveTo(x-44,h*.45);c.lineTo(x+44,h*.45);c.stroke()}})},
 modern(g){const wd=mat("#a27a50"),gr=mat("#565c66");for(let i=-5;i<=5;i++)g.add(box(.94,3.5,.08,i%2?wd:mat("#96704a"),i*.98,1.75,-3.5,0));g.add(box(3.6,1.15,.7,wd,0,.75,-3),box(3.8,.08,.85,gr,0,1.36,-3),box(4.2,.18,1.5,gr,0,.09,-3));g.add(box(.95,1.15,.12,dark,0,1.95,-3.42));
  table(g,1,-1.35,1.7,.75,.78,gr);scales(g,.7,.81,-1.35);const s=box(.44,.28,.015,dark,1.45,.97,-1.4);s.rotation.x=-.25;g.add(s,box(.44,.015,.3,dark,1.45,.82,-1.25));stool(g,-3.8,-1.5,gr);for(const x of[-1.1,1.1]){const mic=cyl(.008,.008,.34,dark,x,1.55,-2.8,6);mic.rotation.x=.4;g.add(mic)}
  return sky("#4c5562","#626c78","#3f4650")},
 bare(g){table(g,1,-1.35,1.5,.75,.8,dark);scales(g,1,.83,-1.35);stool(g,-3.8,-1.5,dark);return sky("#0d0d12","#101018","#17171f")}}};

/* ---- putting a scene on ---- */
let setG=null,actors={},scene=null,look=null,mark=null;
const ring=new T.Mesh(new T.RingGeometry(.36,.42,40),new T.MeshBasicMaterial({color:"#ffd54a",transparent:true,opacity:0,depthWrite:false}));ring.rotation.x=-PI/2;ring.renderOrder=4;S.add(ring);
const drop=g=>{g.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material&&!o.material.userData.keep&&o.isMesh&&![gilt,gold,metal,dark,wood,eyeW,eyeB,mouthM,flameM].includes(o.material))o.material.dispose()});S.remove(g)};
function load(id,lk){if(scene===id&&look===lk)return;if(setG)drop(setG);for(const a in actors)drop(actors[a].g);flames=[];setG=new T.Group();S.add(setG);const t=SETS[id][lk](setG);if(cyc.material.map)cyc.material.map.dispose();cyc.material.map=t;cyc.material.needsUpdate=true;
 const old=scene===id?actors:{};actors={};for(const a in CAST[id]){const p=person(CAST[id][a][lk]);p.id=a;p.home=a==="juliet"?2:0;if(old[a]){p.cur=old[a].cur}S.add(p.g);actors[a]=p}scene=id;look=lk}

/* a picture: what the lights and actors should do. The stage moves towards it a little on every frame */
let pic=null,now=null;const C=(h)=>new T.Color(h);
const ANG={front:[[-3.4,5.2,8.6],[3.4,5.2,8.6],1,.9],side:[[-7.4,2.7,1.8],[7.4,3.4,-1],1,.12],above:[[0,7.6,.3],[0,7.4,-1.2],1.25,.0],below:[[-1.4,.1,4.4],[1.6,.1,4.4],.95,.55],behind:[[-3,6.2,-4.4],[3,6.2,-4.4],1.5,1.2]};
const bg={col:C("#fff"),a:V(0,5,8),b:V(0,5,8),i:0,j:0,h:.2,bk:.5,m:0,ta:V(0,1,0),tb:V(0,1,0)};
function want(){const D=VTDATA.light,c=C(D.col[pic.col].c),v=D.lvl[pic.lvl].v,[a,b,i,j]=ANG[pic.ang],ids=Object.keys(pic.act),P=ids.map(k=>actors[k]?V(pic.act[k].x,(actors[k].home||0)+1,pic.act[k].z):V(0,1,0)),mid=P.reduce((q,p)=>q.add(p),V(0,0,0)).divideScalar(P.length);
 const single=pic.ang==="above";return{c,v,a:V(...a),b:V(...b),i:v*i*95,j:v*(single?1:j)*95*(single?1:1),h:({front:.34,side:.12,above:.2,below:.12,behind:.1})[pic.ang]*v+.04,bk:(({front:.62,side:.3,above:.26,below:.3,behind:.85})[pic.ang])*v,m:pic.haze==="yes"?1:0,ta:single?P[0].clone().setY(.6):mid,tb:single?P[P.length>1?1:0].clone().setY(.6):mid}}
const L=(a,b,k)=>a+(b-a)*k;
let talk=null,seat="stalls",look3=[0,0],calm=matchMedia("(prefers-reduced-motion:reduce)").matches,t=0,react=null,houseUp=0,cp=V(0,1.6,12),ct=V(0,2,0),snap=true;
const SEATS={stalls:[[0,2.25,12.4],[0,2.12,-.6],34],front:[[.35,.75,6.1],[0,1.75,-1],58],gods:[[-3.6,6.1,11.4],[.1,1.2,-.6],36],wings:[[5.6,2.2,-2.9],[-1.6,1.1,1.8],58]};

function poseOf(p,q,dt){const A=p.arms,me=pic.act[p.id],s=VTDATA.scenes[scene],pr=s.pair.includes(p.id)?s.pair:s.pair2,oid=s.pair2&&s.pair2.includes(p.id)&&p.id!=="antonio"&&(talk&&s.pair2.includes(talk.a)&&talk.a!==p.id||p.id==="portia")?s.pair2.find(x=>x!==p.id):pr.find(x=>x!==p.id),o=pic.act[oid]||{x:0,z:0},oh=actors[oid]?actors[oid].home:0;
 const to=Math.atan2(o.x-me.x,o.z-me.z);let ry=me.face==="out"?0:me.face==="away"?to+PI:to;/* actors cheat: they turn a little towards the audience so that they can be seen */ if(me.face==="to")ry=Math.atan2(sin(to)*1,cos(to)*.55+.45);if(me.face==="away")ry=Math.atan2(sin(to+PI),max(cos(to+PI),-.2)*.6+.1);
 const T0={ry,hy:.94,lean:0,hx:0,hyaw:0,a0x:.05,a0z:-.1,e0:-.18,a1x:.05,a1z:.1,e1:-.18,l0:0,k0:0,l1:0,k1:0,brow:0,browY:0,x:me.x,z:me.z,wide:1};
 const dy=(oh-p.home),dd=max(.6,hypot(o.x-me.x,o.z-me.z)),pitch=-Math.atan2(dy,dd);if(me.face==="to"){T0.hx=pitch*.75;T0.hyaw=0}else if(me.face==="away")T0.hx=.16;
 const k=me.pose;if(k==="kneel"){T0.hy=.5;T0.l0=-1.45;T0.k0=1.5;T0.l1=.12;T0.k1=1.42;T0.lean=.08;T0.a0x=-.55;T0.a1x=-.55;T0.e0=-1.1;T0.e1=-1.1;T0.a0z=.12;T0.a1z=-.12;T0.brow=.35}
 else if(k==="reach"){T0.a1x=-1.3-(me.face==="to"?-pitch*.9:0);T0.e1=-.12;T0.a1z=.08;T0.lean=.14;T0.l0=-.32;T0.k0=.2;T0.l1=.28;T0.k1=.08;T0.hy=.91;T0.a0x=.15;T0.brow=.15}
 else if(k==="back"){T0.lean=-.2;T0.a0x=-1.0;T0.a1x=-1.15;T0.e0=-1.55;T0.e1=-1.5;T0.a0z=.18;T0.a1z=-.2;T0.l1=.32;T0.k1=.12;T0.l0=-.12;T0.k0=.22;T0.hy=.915;T0.brow=.6;T0.wide=1.3}
 else{T0.a0x=.02;T0.a1x=p.o.held?-.55:.05;T0.e1=p.o.held?-1.05:-.18}
 if(p.id==="juliet"&&(k==="stand"||k==="reach")){T0.lean=k==="reach"?.5:.14;T0.a0x=k==="reach"?-.35:-.62;T0.e0=-.55;if(k!=="reach"){T0.a1x=-.62;T0.e1=-.55}}
 if(p.id==="ghost"){T0.browY=-.01;T0.brow-=.15}
 /* speaking: the body follows the voice */
 if(talk&&talk.a===p.id){const v=talk.v,e=q;if(v==="shout"){T0.lean+=.13;T0.wide=1.35;T0.brow=-.5;if(k!=="kneel"){T0.a0x=-.9-e*.35;T0.e0=-.5}T0.hx-=.08}
  else if(v==="whisper"){T0.lean+=.12;T0.hx+=.08;T0.wide=1.12;if(k==="stand"){T0.a0x=-1.2;T0.e0=-1.9;T0.a0z=.25}}
  else if(v==="shaky"){T0.brow=.65;T0.wide=1.15;if(k==="stand"){T0.a0x=-.8;T0.a1x=p.o.held?-.7:-.8;T0.e0=-1.7;T0.e1=-1.6;T0.a0z=.3;T0.a1z=-.3}}
  else if(v==="slow"){T0.hx+=.03;if(k==="stand"){T0.a0x=-.35-e*.1;T0.e0=-.7}}
  else if(v==="light"){T0.brow=.1;T0.browY=.012;T0.hx-=.07;T0.lean-=.05;if(k==="stand"){T0.a0x=-.5-e*.4;T0.a0z=-.35;T0.e0=-.9}}
  else if(k==="stand"){T0.a0x=-.4-e*.25;T0.e0=-.75}}
 return T0}
const turn=(a,b,k)=>{let d=(b-a)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;return a+d*k};
function moveActors(dt,k){for(const id in actors){const p=actors[id];let e=0;if(talk&&talk.a===id){const s=VTCUES[talk.key][talk.v][1],i=(performance.now()/1000-talk.t0)*20;e=i>=0&&i<s.length-1?L(+s[i|0],+s[(i|0)+1],i%1)/9:0}
  const w=poseOf(p,e,dt);if(!p.cur)p.cur={...w};const c=p.cur,kw=k?1:1-Math.exp(-dt*2.6),kp=k?1:1-Math.exp(-dt*6.5);const mv=hypot(w.x-c.x,w.z-c.z);
  const sp=k?mv:min(mv,dt*2.6);if(mv>.001){c.x+=(w.x-c.x)/mv*sp;c.z+=(w.z-c.z)/mv*sp}for(const q in w)if(q!=="x"&&q!=="z")c[q]=q==="ry"?turn(c[q],mv>.25&&!k&&!p.held&&!p.home?Math.atan2(w.x-c.x,w.z-c.z):w[q],kp):L(c[q],w[q],q==="ry"?kw:kp);
  const br=calm?0:sin(t*1.6+p.seed),walk=mv>.12&&!k&&!p.held?sin(t*9)*.5:0,sh=talk&&talk.a===id&&talk.v==="shaky"&&!calm?sin(t*38)*.02:0;
  p.g.position.set(c.x,p.home,c.z);p.g.rotation.y=c.ry;p.hips.position.y=c.hy+abs(walk)*.02;p.hips.rotation.x=0;p.chest.rotation.set(c.lean+br*.008,sin(t*.7+p.seed)*.02,sh);p.neck.rotation.x=c.hx-c.lean*.7+br*.01+e*.05;p.neck.rotation.y=sin(t*.5+p.seed*2)*.05*(calm?0:1);
  const[a,b]=p.arms;a.a.rotation.set(c.a0x-c.lean-walk*.6+sh*3,0,c.a0z-.06);a.e.rotation.x=c.e0;b.a.rotation.set(c.a1x-c.lean+walk*.6-sh*3,0,c.a1z+.06);b.e.rotation.x=c.e1;
  p.legs[0].a.rotation.x=c.l0+walk;p.legs[0].k.rotation.x=c.k0+max(0,-walk)*.9;p.legs[1].a.rotation.x=c.l1-walk;p.legs[1].k.rotation.x=c.k1+max(0,walk)*.9;
  if(p.skirt){const q=(c.hy-.04)/.9,l=p.o.skirt[0];const f=l>.6?min(1,q*.9/l*1.02):1;p.hips.children.forEach(m=>{if(m.isMesh){m.scale.y=f;m.scale.x=1+(1-f)*.7;m.scale.z=.88+(1-f)*.9}})}
  const o=max(e,0);p.mouth.scale.set(1-o*.18+(talk&&talk.a===id&&talk.v==="light"?.25:0),.16+o*.72,.42);const bl=!calm&&(t*.31+p.seed)%1<.018?.1:1;for(const y of p.eyes)y.scale.set(1,bl*c.wide,1);for(const[b,s]of p.brows){b.rotation.z=PI/2-s*-c.brow*.75;b.position.y=.062+c.browY+(c.wide-1)*.03}}}

function step(dt,jump){t+=dt;if(!pic||!scene)return;const w=want(),k=jump?1:1-Math.exp(-dt*2.4),dim=houseUp;
 bg.col.lerp(w.c,k);bg.a.lerp(w.a,k);bg.b.lerp(w.b,k);bg.ta.lerp(w.ta,k);bg.tb.lerp(w.tb,k);for(const q of["i","j","h","bk","m"])bg[q]=L(bg[q],w[q],k);
 const fl=flash>0?(flash=max(0,flash-dt*2.2),flash):0,cut=open<.05?0:1;
 [[bg.a,bg.ta,bg.i],[bg.b,bg.tb,bg.j]].forEach(([p,tg,i],n)=>{const l=spots[n],b=beams[n],g=lampG[n],ln=p.distanceTo(tg);l.position.copy(p);l.target.position.copy(tg);l.color.copy(bg.col);l.intensity=i*cut;const wide=pic.ang==="above"?.17:pic.ang==="behind"?.42:pic.ang==="below"?.78:pic.ang==="side"?.72:.42;l.angle=L(l.angle,wide,k);l.penumbra=pic.ang==="above"?.35:.6;
  const far=ln*1.12;b.position.copy(p);b.lookAt(tg);b.scale.set(Math.tan(l.angle)*far,Math.tan(l.angle)*far,-far);b.scale.z=far;b.material.uniforms.c.value.copy(bg.col);b.material.uniforms.t.value=calm?0:t;b.material.uniforms.a.value=(.035+.2*bg.m)*min(1,i/70)*cut*(pic.ang==="below"?.12:1);b.visible=i>4;g.position.copy(p);g.lookAt(tg);g.userData.material.color.copy(bg.col).multiplyScalar(i>4?1:.15);g.visible=p.y<6&&p.z<4.6});
 hemi.intensity=bg.h*2.1*cut+.12+fl*3;hemi.color.copy(bg.col).lerp(C("#b9c4e6"),.35);back.color.copy(bg.col);back.intensity=(pic.ang==="behind"?1.3:.35)*bg.h*4;
 const cc=cyc.material.color.copy(bg.col).lerp(C("#ffffff"),.35).multiplyScalar(min(1.3,bg.bk+.12)*cut+fl);
 houseL.intensity=L(houseL.intensity,dim*60,k);
 for(const m of mist){m.material.opacity=bg.m*.42;m.material.color.copy(bg.col).multiplyScalar(.32+bg.bk*.5);m.visible=bg.m>.02;m.quaternion.copy(cam.quaternion);if(!calm)m.position.x+=dt*.12*(1+sin(m.userData));if(m.position.x>6)m.position.x=-6}
 for(const[f,l,b]of flames){const n=calm?1:.82+.12*sin(t*11+l.position.x)+.1*sin(t*17.3);l.intensity=b*n*(scene==="caesar"&&ghosty?.35:1);f.scale.y=2*n*(scene==="caesar"&&ghosty?.7:1)}
 if(open!==openTo){open=jump?openTo:open<openTo?min(openTo,open+dt*.55):max(openTo,open-dt*.55);drawCurtain()}
 moveActors(dt,jump);
 if(mark&&actors[mark]){const p=actors[mark];ring.position.set(p.g.position.x,p.home+.02,p.g.position.z);ring.material.opacity=L(ring.material.opacity,.9,k)}else ring.material.opacity=L(ring.material.opacity,0,.2);
 for(const h of heads){const u=h.userData;h.rotation.x=0;h.position.y=h.userData.y0??(h.userData.y0=h.position.y);if(calm||!react)continue;if(react==="laugh"){h.position.y=u.y0+abs(sin(t*9+u.k))*.035;h.rotation.x=-.08}else if(react==="tense")h.rotation.x=-.16;else if(react==="clap")h.position.y=u.y0+abs(sin(t*7+u.k*2))*.02}
 const[P,Q,f]=SEATS[seat],as=cam.aspect,fv=as<1.85&&seat!=="front"&&seat!=="wings"?2*Math.atan(Math.tan(f*PI/360)*min(2.1,1.85/as))*180/PI:f;const kc=jump||snap?1:1-Math.exp(-dt*2.2);snap=false;cp.lerp(V(P[0]+look3[0]*2.4,P[1]+look3[1]*1.2,P[2]),kc);ct.lerp(V(...Q),kc);cam.position.copy(cp);cam.lookAt(ct);if(abs(cam.fov-fv)>.01){cam.fov=L(cam.fov,fv,kc);cam.updateProjectionMatrix()}
 seats.visible=true}
let flash=0,ghosty=false;
function size(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;const pr=min(devicePixelRatio||1,2);R.setPixelRatio(slow?min(pr,1):pr);R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();snap=true}
let slow=false,run=false,last=0,acc=[];const draw=()=>R.render(S,cam);
const loop=n=>{if(!run)return;requestAnimationFrame(loop);if(document.hidden)return;const dt=min(.05,(n-last)/1000||.016);acc.push(n-last);last=n;if(acc.length===50){const m=acc.slice().sort((a,b)=>a-b)[25];acc=[];if(m>38&&!slow){slow=true;spots[1].castShadow=false;size()}}step(dt);draw()};
/* picking up an actor with a finger or the mouse */
const ray=new T.Raycaster(),pt=new T.Vector2(),aim=(x,y)=>{const r=canvas.getBoundingClientRect();pt.set((x-r.left)/r.width*2-1,1-(y-r.top)/r.height*2);ray.setFromCamera(pt,cam)};
drawCurtain();
return{load,size,step,draw,start(){if(run)return;run=true;last=performance.now();requestAnimationFrame(loop)},stop(){run=false},
 show(p,o={}){pic=p;ghosty=!!o.ghosty;if(o.jump){step(0,true);snap=true}},
 speak(a,key,v,t0){talk=a?{a,key,v,t0}:null},curtain(o,j){openTo=o;if(j){open=o;drawCurtain()}},house(v){houseUp=v},flash(){flash=calm?.15:1},react(v){react=v},seat(s){seat=s;look3=[0,0]},pan(x,y){look3=[max(-1,min(1,look3[0]+x)),max(-.7,min(1,look3[1]+y))]},mark(a){mark=a},hold(a,v){if(actors[a])actors[a].held=v},
 pick(x,y){aim(x,y);let best=null,bd=.75;for(const id in actors){const g=actors[id].g.position,c=V(g.x,g.y+1.1,g.z),d=ray.ray.distanceToPoint(c);if(d<bd){bd=d;best=id}}return best},
 ground(x,y,h=0){aim(x,y);const q=V(0,0,0);return ray.ray.intersectPlane(new T.Plane(V(0,1,0),-h),q)?{x:q.x,z:q.z}:null},
 foot(id){const g=actors[id].g.position,q=V(g.x,0,g.z).project(cam),r=canvas.getBoundingClientRect();return[r.left+(q.x+1)/2*r.width,r.top+(1-q.y)/2*r.height]},
 place(id){const g=actors[id].g.position;return V(g.x,g.y+2.45,g.z).project(cam)},cam,info:()=>R.info.render}};

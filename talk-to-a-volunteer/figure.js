/* The 3D figure: loads volunteer-data.json (the shapes, with their numbers packed as base64), dresses him in the textures, and moves
   his face, eyes, head and breath. fig.mouth takes face shapes by name (jaw oo ee mm ff ...), fig.st.mood sets the resting face. */
import * as T from "./three.min.js";
const SIZE=3835332;   /* bytes in volunteer-data.json, for the loading count */
const HOLO={uHolo:{value:1},uT:{value:0},uRise:{value:0},uPx:{value:1},uCalm:{value:0}};
const MOOD={calm:{up:.3,smile:.1},warm:{smile:.3,up:.18,squint:.12},sad:{up:.62,frown:.28,squint:.15},hard:{up:.3,down:.32,frown:.2,squint:.2},hope:{up:.42,smile:.24}};
const damp=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt)),clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
/* scan lines, edge glow and the slow rise out of the projector, added to every normal material */
function holo(m){m.onBeforeCompile=s=>{Object.assign(s.uniforms,HOLO);
 s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vW;uniform float uT,uHolo,uCalm;")
  .replace("#include <project_vertex>",`vW=(modelMatrix*vec4(transformed,1.)).xyz;
#include <project_vertex>
float gl=step(.985,fract(sin(floor(uT*9.)*12.98)*43758.5))*step(.6,sin(vW.y*17.+uT*31.));mvPosition.x+=gl*.018*uHolo*(1.-uCalm);gl_Position=projectionMatrix*mvPosition;`);
 s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\nvarying vec3 vW;uniform float uT,uHolo,uRise,uPx,uCalm;")
  .replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
float edge=uRise-vW.y+.03*sin(vW.x*60.+uT*5.)*sin(vW.z*47.);if(edge<0.)discard;`)
  .replace("#include <opaque_fragment>",`{float l=dot(outgoingLight,vec3(.3,.59,.11));
vec3 h=mix(outgoingLight*vec3(.8,1.02,1.12),vec3(.3,.88,1.)*(l*1.25+.006),.56);
float fr=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.6);h+=vec3(.1,.5,.68)*fr*.55;
float sc=sin(gl_FragCoord.y*6.2832/(3.6*uPx));h*=.93+.1*sc;
float sw=fract(vW.y*.42-uT*.09);h*=1.+.22*smoothstep(.9,1.,sw)*(1.-uCalm);
h*=mix(1.,.97+.03*sin(uT*37.)*sin(uT*13.),1.-uCalm);
h=mix(vec3(.12,.62,.8)*(l+.12),h,smoothstep(-.02,.3,vW.y));
outgoingLight=mix(outgoingLight,h,uHolo);outgoingLight+=vec3(.35,.95,1.2)*smoothstep(.05,0.,edge)*1.6;}
#include <opaque_fragment>`)};return m}
export async function figure(canvas,{calm=false,progress}={}){
 const here=u=>new URL(u,import.meta.url).href;const res=await fetch(here("volunteer-data.json"));if(!res.ok)throw new Error("volunteer-data.json "+res.status);
 let text="";if(res.body&&progress){const r=res.body.getReader(),d=new TextDecoder;let n=0;for(;;){const{done,value}=await r.read();if(done)break;n+=value.length;text+=d.decode(value,{stream:true});progress(Math.min(1,n/SIZE))}}else text=await res.text();
 const meta=JSON.parse(text),raw64=atob(meta.b64),u8=new Uint8Array(raw64.length);for(let i=0;i<u8.length;i++)u8[i]=raw64.charCodeAt(i);const bin=u8.buffer;meta.b64=text="";
 const R=new T.WebGLRenderer({canvas,antialias:true,powerPreference:"high-performance"});
 R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;HOLO.uCalm.value=calm?1:0;
 const scene=new T.Scene,cam=new T.PerspectiveCamera(26,1,.1,30),tl=new T.TextureLoader;
 const tx=(n,srgb=1,rep=0)=>tl.loadAsync(here("tex/"+n+".webp")).then(t=>{t.flipY=true;if(srgb)t.colorSpace=T.SRGBColorSpace;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep,rep)}t.anisotropy=4;return t});
 const [skin,skinb,hair,eye,lash,brow,teeth,tongue,wool,wood,hide]=await Promise.all([tx("skin"),tx("skinb",0),tx("hair"),tx("eye"),tx("lash"),tx("brow"),tx("teeth"),tx("tongue"),tx("wool",0,.62),tx("wood",0,.5),tx("hide",0,.45)]);
 const fine=wool.clone();fine.repeat.set(1.1,1.1);fine.needsUpdate=true;
 /* a small studio of soft lamps for reflections in the eyes and skin */
 {const env=new T.Scene,box=(c,i,s,p)=>{const m=new T.Mesh(new T.BoxGeometry(...s),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i)}));m.position.set(...p);env.add(m)};
  env.add(new T.Mesh(new T.SphereGeometry(10,16,12),new T.MeshBasicMaterial({color:0x1b2b33,side:T.BackSide})));box(0xfff0dc,14,[3,3,.1],[-4,4,5]);box(0xbfe6ff,7,[2,4,.1],[6,2,2]);box(0x9fdcff,9,[5,1.5,.1],[0,5,-6]);
  const p=new T.PMREMGenerator(R);scene.environment=p.fromScene(env,.03).texture;scene.environmentIntensity=.42;p.dispose()}
 const S=(o)=>holo(new T.MeshStandardMaterial({vertexColors:true,...o}));
 const M={skin:holo(new T.MeshPhysicalMaterial({vertexColors:true,map:skin,bumpMap:skinb,bumpScale:.9,roughness:.56,specularIntensity:.55,emissive:0xff5a36,emissiveMap:skin,emissiveIntensity:.035,sheen:.25,sheenRoughness:.5,sheenColor:new T.Color(0xffc9b0)})),
  eyes:holo(new T.MeshPhysicalMaterial({vertexColors:true,map:eye,alphaTest:.5,roughness:.12,clearcoat:1,clearcoatRoughness:.03})),
  lash:S({map:lash,transparent:true,depthWrite:false,side:T.DoubleSide,roughness:.9}),brow:S({map:brow,transparent:true,depthWrite:false,side:T.DoubleSide,roughness:.9,polygonOffset:true,polygonOffsetFactor:-2}),
  teeth:S({map:teeth,color:0x9c9384,roughness:.5}),tongue:S({map:tongue,color:0xb08a84,roughness:.45}),
  hair:S({map:hair,alphaTest:.42,alphaToCoverage:true,side:T.DoubleSide,roughness:.82,envMapIntensity:.4}),
  cloth:S({color:0x8d9478,map:wool,bumpMap:wool,bumpScale:.55,roughness:.96,side:T.DoubleSide}),dark:S({color:0x3d5a42,map:wool,bumpMap:wool,bumpScale:.5,roughness:.96,side:T.DoubleSide}),
  puttee:S({color:0x929777,map:fine,bumpMap:fine,bumpScale:.6,roughness:.98,side:T.DoubleSide}),canvas:S({color:0xb9ad92,map:fine,bumpMap:fine,bumpScale:.5,roughness:.97,side:T.DoubleSide}),
  felt:S({color:0x4c553c,bumpMap:hide,bumpScale:.25,roughness:1,side:T.DoubleSide}),leather:S({color:0x6d3d1f,bumpMap:hide,bumpScale:.5,roughness:.52,side:T.DoubleSide}),boot:S({color:0x2c1a12,bumpMap:hide,bumpScale:.4,roughness:.45,side:T.DoubleSide}),
  wood:S({color:0x9a5a2e,map:wood,bumpMap:wood,bumpScale:.15,roughness:.42}),steel:S({color:0x5b6066,metalness:.9,roughness:.38,side:T.DoubleSide}),brass:S({color:0xb98a3c,metalness:.95,roughness:.32,side:T.DoubleSide})};
 const root=new T.Group,B={},bones=["root","chest","neck","head","eyeL","eyeR"].map(n=>{const b=new T.Bone;b.name=n;B[n]=b;return b});
 const at=meta.bones,rel=(n,p)=>{const a=at[n],q=p?at[p]:[0,0,0];B[n].position.set(a[0]-q[0],a[1]-q[1],a[2]-q[2])};
 rel("chest");rel("neck","chest");rel("head","neck");rel("eyeL","head");rel("eyeR","head");B.root.add(B.chest);B.chest.add(B.neck);B.neck.add(B.head);B.head.add(B.eyeL,B.eyeR);root.add(B.root);root.updateMatrixWorld(true);
 const sk=new T.Skeleton(bones),faces=[];
 for(const m of meta.meshes){const n=m.n,g=new T.BufferGeometry,raw=new Uint16Array(bin,m.p[0],n*3),pos=new Float32Array(n*3),ao=new Uint8Array(bin,m.ao[0],n),col=new Float32Array(n*3);
  for(let i=0;i<n*3;i++)pos[i]=m.lo[i%3]+raw[i]/65535*m.sc[i%3];
  const low={cloth:.38,dark:.4,puttee:.35,canvas:.45,felt:.4,leather:.35,boot:.3,wood:.45,steel:.6,brass:.6,skin:.55,hair:.45,teeth:.35,tongue:.35,brow:.8}[m.mat]??1;
  for(let i=0;i<n;i++){let c=low+(1-low)*Math.pow(ao[i]/255,.7);
   for(let k=0;k<3;k++)col[i*3+k]=m.mat==="skin"?Math.pow(c,k?1.25:1):c}
  g.setAttribute("position",new T.BufferAttribute(pos,3));g.setAttribute("normal",new T.BufferAttribute(new Int8Array(bin,m.nor[0],n*3),3,true));g.setAttribute("uv",new T.BufferAttribute(new Float32Array(bin,m.uv[0],n*2),2));g.setAttribute("color",new T.BufferAttribute(col,3));
  g.setAttribute("skinIndex",new T.BufferAttribute(new Uint8Array(bin,m.j[0],n*4),4));g.setAttribute("skinWeight",new T.BufferAttribute(new Uint8Array(bin,m.w[0],n*4),4,true));g.setIndex(new T.BufferAttribute(new Uint16Array(bin,m.t[0],m.t[1]),1));
  const names=Object.keys(m.mo);if(names.length){g.morphTargetsRelative=true;g.morphAttributes.position=names.map(k=>{const[s,a]=m.mo[k],r=new Int16Array(bin,a[0],n*3),f=new Float32Array(n*3);for(let i=0;i<f.length;i++)f[i]=r[i]/32512*s;return new T.BufferAttribute(f,3)});
   g.morphAttributes.normal=names.map(k=>{const r=new Int8Array(bin,m.mo[k][2][0],n*3),f=new Float32Array(n*3);for(let i=0;i<f.length;i++)f[i]=r[i]/63.5;return new T.BufferAttribute(f,3)})}
  const o=new T.SkinnedMesh(g,M[m.mat]);o.frustumCulled=false;o.renderOrder=m.mat==="brow"?1:m.mat==="lash"?2:0;root.add(o);o.bind(sk,o.matrixWorld);if(names.length)faces.push([o,names])}
 scene.add(root);
 const lamp=(c,i,p)=>{const l=new T.DirectionalLight(c,i);l.position.set(...p);scene.add(l);return l};
 const key=lamp(0xfff1de,2.5,[-1.6,2.6,2.6]),fill=lamp(0xa9dcff,.5,[2.4,1.3,1.6]),rim=lamp(0x9fe4ff,2.2,[1.2,2.4,-2.4]);lamp(0x9fe4ff,1,[-2,1.6,-1.8]);scene.add(new T.HemisphereLight(0xbfe3f2,0x2a1d18,.55));
 /* backdrop, projector, beam and dust */
 const glow=(frag,extra={})=>new T.ShaderMaterial({uniforms:HOLO,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,vertexShader:"varying vec2 u;varying vec3 n,v;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 u;varying vec3 n,v;uniform float uT,uHolo,uCalm;void main(){"+frag+"}",...extra});
 const bg=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:HOLO,depthTest:false,depthWrite:false,vertexShader:"varying vec2 u;void main(){u=position.xy;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"varying vec2 u;uniform float uHolo;void main(){float d=length(u*vec2(.8,.72)-vec2(0.,.05));vec3 a=mix(vec3(.046,.19,.24),vec3(.012,.048,.062),smoothstep(0.,1.05,d)),b=mix(vec3(.2,.165,.135),vec3(.03,.026,.024),smoothstep(0.,1.1,d));vec3 c=mix(b,a,uHolo);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/190.;gl_FragColor=vec4(c,1.);}"}));
 bg.frustumCulled=false;bg.renderOrder=-9;scene.add(bg);
 const base=new T.Mesh(new T.CylinderGeometry(.53,.59,.06,64),new T.MeshStandardMaterial({color:0x182328,metalness:.85,roughness:.38}));base.position.y=-.034;scene.add(base);
 const disc=new T.Mesh(new T.CircleGeometry(.53,64),glow("float r=length(u-.5)*2.;float a=smoothstep(.02,.0,abs(r-.93))*1.1+smoothstep(.012,.0,abs(r-.72))*.6+smoothstep(1.,.0,r)*.34;a+=smoothstep(.02,.0,abs(fract(r*1.-uT*.12)-.5))*.12*(1.-uCalm)*step(r,.9);gl_FragColor=vec4(vec3(.3,.86,1.)*a*uHolo,1.);"));disc.rotation.x=-Math.PI/2;disc.position.y=.001;disc.renderOrder=3;scene.add(disc);
 const beam=new T.Mesh(new T.CylinderGeometry(.66,.5,1.9,64,1,true),glow("float f=pow(abs(dot(normalize(n),normalize(v))),2.);gl_FragColor=vec4(vec3(.2,.72,.9)*f*pow(1.-u.y,1.7)*.3*uHolo,1.);"));beam.position.y=.95;beam.renderOrder=4;scene.add(beam);
 const N=calm?0:70,dp=new Float32Array(N*3),ds=[];for(let i=0;i<N;i++){const a=Math.random()*6.28,r=.2+.36*Math.sqrt(Math.random());ds.push([a,r,Math.random()*1.95,.02+Math.random()*.05])}
 const dg=new T.BufferGeometry;dg.setAttribute("position",new T.BufferAttribute(dp,3));const dust=new T.Points(dg,new T.PointsMaterial({color:0x8fe6ff,size:.007,transparent:true,opacity:.75,depthWrite:false,blending:T.AdditiveBlending}));dust.frustumCulled=false;scene.add(dust);
 /* state */
 const now={},want={},st={yaw:-.32,yawTo:-.32,spin:0,zoom:0,z:0,holo:1,rise:calm?2:0,t:0,blinkAt:2,blink:0,gx:0,gy:0,gt:0,hy:0,hp:0,nod:0,talk:0,mood:"calm",dpr:Math.min(devicePixelRatio||1,2),slow:0};
 const VIEW=[[.90,2.12,1.0],[1.44,.92,.72],[1.665,.50,.44]];
 function size(){const w=canvas.clientWidth||1,h=canvas.clientHeight||1;R.setPixelRatio(st.dpr);R.setSize(w,h,false);HOLO.uPx.value=st.dpr;cam.aspect=w/h;cam.setViewOffset(w,h,-w*.065,0,w,h);cam.updateProjectionMatrix()}
 function camera(){const z=st.z,i=Math.min(1,Math.floor(z)),f=z-i,e=f*f*(3-2*f),v=VIEW[i].map((x,k)=>x+(VIEW[i+1][k]-x)*e),t=Math.tan(cam.fov*Math.PI/360),d=Math.max(v[1]/2/t,v[2]/2/(t*cam.aspect));
  cam.position.set(0,v[0]+.05*d,d);cam.lookAt(0,v[0]-.02*v[1],0)}
 const fig={mouth:{},st,
  step(dt){st.t+=dt;HOLO.uT.value=st.t%600;if(st.rise<2)st.rise+=dt*.75;HOLO.uRise.value=st.rise;HOLO.uHolo.value=damp(HOLO.uHolo.value,st.holo,4,dt);
   st.yawTo+=st.spin*dt;st.spin=damp(st.spin,0,3,dt);st.yaw=damp(st.yaw,st.yawTo,9,dt);st.z=damp(st.z,st.zoom,3.2,dt);root.rotation.y=st.yaw;
   /* he keeps his eyes on you as far as a neck can turn */
   const y=Math.atan2(Math.sin(-st.yaw),Math.cos(-st.yaw)),far=Math.abs(y)>1.7,look=far?0:clamp(y,-.95,.95);
   if(st.t>st.gt){st.gt=st.t+(st.talk?1.1:2)+Math.random()*2.4;const away=Math.random()<(st.mood==="sad"?.4:.2);st.gx=away?(Math.random()-.5)*.5:(Math.random()-.5)*.05;st.gy=away?.1+Math.random()*.12:(Math.random()-.5)*.03}
   const hy=clamp(look*.62,-.42,.42)+Math.sin(st.t*.53)*.022+(calm?0:st.talk*Math.sin(st.t*1.7)*.03),hp=(st.mood==="sad"?.075:st.mood==="hope"?-.02:.02)+Math.sin(st.t*.71)*.012+st.talk*(calm?.2:1)*Math.sin(st.t*2.9)*Math.sin(st.t*1.3)*.035;
   st.hy=damp(st.hy,hy,4,dt);st.hp=damp(st.hp,hp,4,dt);B.neck.rotation.set(st.hp*.4,st.hy*.4,0);B.head.rotation.set(st.hp*.6,st.hy*.6,Math.sin(st.t*.37)*.014+(st.mood==="sad"?.03:0));
   const br=Math.sin(st.t*1.45);B.chest.rotation.x=br*.006;B.chest.position.z=at.chest[2]+br*.0016;B.chest.position.y=at.chest[1]+br*.0012;B.root.rotation.z=Math.sin(st.t*.41)*.004;
   const ex=clamp(look-st.hy,-.42,.42)+st.gx,ey=clamp(-st.hp*.6+.02+st.gy,-.25,.25);for(const e of[B.eyeL,B.eyeR]){e.rotation.y=damp(e.rotation.y,ex,22,dt);e.rotation.x=damp(e.rotation.x,ey,22,dt)}
   if(st.t>st.blinkAt){st.blink=1;st.blinkAt=st.t+1.8+Math.random()*3.6}st.blink=Math.max(0,st.blink-dt*4.6);const bl=Math.sin(Math.min(1,st.blink)*Math.PI);
   const md=MOOD[st.mood]||MOOD.calm;for(const k of meta.morphs){let v=(md[k]||0)+(fig.mouth[k]||0);if(k==="blink")v=Math.max(bl,.07+(md.squint||0)*.15);if(k==="lookdown")v=clamp(ey*1.6,0,.6);if(k==="smile"||k==="frown")v*=1-.35*st.talk;want[k]=v;
    now[k]=k==="blink"?v:damp(now[k]||0,v,k in fig.mouth||"jaw oo ee mm ff".includes(k)?19:3,dt)}
   for(const[o,names]of faces)names.forEach((k,i)=>o.morphTargetInfluences[i]=clamp(now[k],0,1.1));
   for(let i=0;i<N;i++){const p=ds[i];p[2]=(p[2]+p[3]*dt)%1.95;p[0]+=dt*.05;dp[i*3]=Math.cos(p[0])*p[1];dp[i*3+1]=p[2];dp[i*3+2]=Math.sin(p[0])*p[1]}if(N)dg.attributes.position.needsUpdate=true;dust.material.opacity=.75*HOLO.uHolo.value;
   key.intensity=2.5+.5*(1-HOLO.uHolo.value)},
  draw(){camera();R.render(scene,cam)},size,three:R,
  setHolo(v){st.holo=v?1:0},turn(a){st.yawTo+=a},zoom(d){st.zoom=clamp(st.zoom+d,0,2)}};
 size();fig.step(1/60);fig.draw();return fig}

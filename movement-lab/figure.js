/* Movement lab: draws the athlete from athlete.bin and athlete.json, and the see-through view with bones and muscles.
   MLFIG(data,which) gives {group, set(skin,solved), look(kind), ...}. The body, eyes, brows and hair are MakeHuman's (CC0). */
((G)=>{"use strict";
const X=THREE,V=MLRIG.v;
function load(base){return Promise.all([fetch(base+"athlete.json").then(r=>r.json()),fetch(base+"athlete.bin").then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()})]).then(([m,b])=>{m.bin=b;m.base=base;return m})}
const texs={};const tex=(d,n)=>texs[n]||(texs[n]=(()=>{const t=new X.TextureLoader().load(d.base+"tex/"+n+".webp");t.colorSpace=X.SRGBColorSpace;t.flipY=true;return t})());
function geo(d,p,w){const g=new X.BufferGeometry(),b=d.bin,n=p.nv,q=d.q,P=new Int16Array(b,p.p[w][0],n*3),f=new Float32Array(n*3);for(let i=0;i<n*3;i++)f[i]=P[i]*q;g.setAttribute("position",new X.BufferAttribute(f,3));g.setAttribute("normal",new X.BufferAttribute(new Int8Array(b,p.p[w][1],n*4),4,true));
 g.setAttribute("color",new X.BufferAttribute(new Uint8Array(b,p.c,n*4),4,true));g.setAttribute("skinIndex",new X.BufferAttribute(new Uint8Array(b,p.si,n*4),4));g.setAttribute("skinWeight",new X.BufferAttribute(new Uint8Array(b,p.sw,n*4),4,true));if(p.uv!==undefined)g.setAttribute("uv",new X.BufferAttribute(new Uint16Array(b,p.uv[w]===undefined?p.uv[0]:p.uv[w],n*2),2,true));g.setIndex(new X.BufferAttribute(new Uint16Array(b,p.i,p.nt),1));return g}
// the kit: painted on a small canvas, clear where a sleeve, leg or hem ends, so that the edges are clean
const TEAL="#0f7c86",GOLD="#ffc83d",NAVY="#12343f",kits={};
function kit(n){if(kits[n])return kits[n];const c=document.createElement("canvas");c.width=512;c.height=n==="jersey"?512:4;const g=c.getContext("2d"),H=c.height,box=(col,u0,u1,v0,v1)=>{g.fillStyle=col;g.fillRect(u0*512,(1-v1)*H,(u1-u0)*512,(v1-v0)*H)};
 if(n==="jersey"){const a=t=>.25+.75*t/.7;box(TEAL,0,a(.60),.075,.955);box(GOLD,a(.545),a(.60),0,1);box(GOLD,0,.2,.925,.955);box(GOLD,0,.13,.54,.62);box("#fff",0,.13,.53,.54);box("#fff",0,.13,.62,.63)}
 if(n==="shorts"){box(NAVY,0,.80,0,1);box(GOLD,.765,.80,0,1)}
 if(n==="socks"){box(TEAL,.20,1,0,1);box(GOLD,.215,.28,0,1);box("#fff",.30,.315,0,1)}
 const t=new X.CanvasTexture(c);t.colorSpace=X.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=t.magFilter=X.LinearFilter;return kits[n]=t}
function make(d,k,opt={}){const wi=k==="f"?1:0,who=d.who[k],rig=MLRIG.RIG(who),group=new X.Group(),bones=d.bones.map(()=>{const b=new X.Bone();b.matrixAutoUpdate=false;b.matrixWorldAutoUpdate=false;return b}),sk=new X.Skeleton(bones,bones.map(()=>new X.Matrix4()));
 const S=(c,r,o={})=>new X.MeshStandardMaterial({color:c,roughness:r,metalness:0,...o}),mats={skin:S("#fff",.62,{vertexColors:true}),jersey:S("#fff",.85,{map:kit("jersey"),alphaTest:.5,side:X.DoubleSide}),shorts:S("#fff",.85,{map:kit("shorts"),alphaTest:.5,side:X.DoubleSide}),socks:S("#fff",.9,{map:kit("socks"),alphaTest:.5,side:X.DoubleSide}),boots:S("#fff",.45,{vertexColors:true}),eyes:S("#fff",.25,{map:tex(d,"eyes")}),brow:S("#4a3020",.9,{map:tex(d,"brow"),transparent:true,depthWrite:false}),["hair_"+k]:S(k==="f"?"#d8a878":"#c89a70",.7,{map:tex(d,"hair_"+k),alphaTest:.42,side:X.DoubleSide})};
 // the see-through body: brighter at its edges
 const ghost=new X.MeshBasicMaterial({color:opt.ghost||"#7fd3e6",transparent:true,opacity:1,depthWrite:false,blending:opt.ghost?X.NormalBlending:X.AdditiveBlending});ghost.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying float vRim;").replace("#include <begin_vertex>","#include <begin_vertex>\nvec3 oN=normal;").replace("#include <project_vertex>",`#include <project_vertex>
#ifdef USE_SKINNING
vec3 sN=(skinMatrix*vec4(oN,0.)).xyz;
#else
vec3 sN=oN;
#endif
vRim=1.-abs(dot(normalize(normalMatrix*sN),normalize(-mvPosition.xyz)));`);s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\nvarying float vRim;").replace("#include <opaque_fragment>",(opt.ghost?"diffuseColor.a=.16+.8*pow(vRim,1.7);":"diffuseColor.a=.05+.75*pow(vRim,2.6);outgoingLight=diffuseColor.rgb*diffuseColor.a;")+"\n#include <opaque_fragment>");};if(opt.ghost)ghost.customProgramCacheKey=()=>"outline";
 // three only works out skinMatrix for unlit materials when it needs normals, so ask for it
 ghost.defines={USE_ENVMAP:0};delete ghost.defines.USE_ENVMAP;
 const meshes=[];for(const p of d.parts){if(p.who!==undefined&&p.who!==wi)continue;const m=new X.SkinnedMesh(geo(d,p,wi),mats[p.mat]);m.bind(sk,new X.Matrix4());m.frustumCulled=false;m.castShadow=true;m.userData={mat:mats[p.mat],name:p.name};meshes.push(m);group.add(m)}
 let kind="kit";const look=n=>{kind=n;const g=n!=="kit";for(const m of meshes){const face=["eyes","brow"].includes(m.userData.name)||m.userData.name.startsWith("hair");m.material=g?ghost:m.userData.mat;m.visible=!(g&&face);m.castShadow=!opt.only;m.renderOrder=g?5:0}if(helmet)helmet.visible=helmetOn&&!g};
 const M=new X.Matrix4();let solved=null;const set=s=>{solved=s;const t=rig.skin(s);d.bones.forEach((b,i)=>{const a=t[b];bones[i].matrixWorld.set(a[0],a[1],a[2],a[9],a[3],a[4],a[5],a[10],a[6],a[7],a[8],a[11],0,0,0,1)});if(helmet&&helmetOn)place(helmet,s.B.head)};
 const place=(o,b,p=b.p)=>{const r=b.R;o.matrixAutoUpdate=false;o.matrix.set(r[0],r[1],r[2],p[0],r[3],r[4],r[5],p[1],r[6],r[7],r[8],p[2],0,0,0,1);o.matrixWorldNeedsUpdate=true};
 // a hurling helmet: a shell with bars over the face
 let helmet=null,helmetOn=false;const wear=on=>{helmetOn=on;if(on&&!helmet)helmet=hat();if(helmet)helmet.visible=on&&kind==="kit";for(const m of meshes)if(m.userData.name==="hair_m")m.visible=!on&&kind==="kit"};
 function hat(){const g=new X.Group(),top=who.j.top[1]-who.j.head[1],cz=.012,cy=top*.50,R=[.098,.118,.121],shell=S("#ffc83d",.35,{side:X.DoubleSide}),bar=S("#d7dde0",.35,{metalness:.6});
  const sp=new X.SphereGeometry(1,40,28,0,Math.PI*2,0,Math.PI*.60),p=sp.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const f=Math.max(0,z);if(y<.28&&z>.35)y=.28+(y-.28)*.12;p.setXYZ(i,x*R[0],y*R[1],z*R[2])}sp.computeVertexNormals();const sh=new X.Mesh(sp,shell);sh.castShadow=true;g.add(sh);
  const tube=(pts,r)=>{const m=new X.Mesh(new X.TubeGeometry(new X.CatmullRomCurve3(pts.map(q=>new X.Vector3(...q))),24,r,6),bar);g.add(m)};
  for(const y of[-.005,-.036,-.066,-.094]){const w=.088-Math.max(0,-y-.05)*.35;tube([[-w,y+.004,.045],[-w*.72,y,.103],[0,y-.002,.134],[w*.72,y,.103],[w,y+.004,.045]],.0026)}
  for(const x of[-.034,0,.034])tube([[x,.034,.118-Math.abs(x)*.2],[x,-.03,.131-Math.abs(x)*.35],[x*.9,-.097,.130-Math.abs(x)*.4]],.0026);
  const h=new X.Group();g.position.set(0,cy,cz);g.updateMatrix();h.add(g);group.add(h);return h}
 return{group,set,look,wear,rig,place,meshes,bones,mats,get kind(){return kind}}}
G.MLFIG={load,make}})(globalThis);

/* Walk through time: the screen. Draws Dublin with three.js, moves it between the four scenes with the slider,
   and shows the stories in data.js. Finished tasks are kept only on the student's own device (localStorage "walktime"). */
(()=>{"use strict";
const D=window.WTDATA,ga=/[?&]ga\b/.test(location.search)?1:0,T=p=>p[ga],$=s=>document.querySelector(s);
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const W={title:["Walk through time: Dublin","Siúlóid tríd an am: Baile Átha Cliath"],
fly:["See it from above","Féach air ón spéir"],walk:["Walk the streets","Siúil na sráideanna"],ev:["Show what's real","Taispeáin cad atá fíor"],evOff:["Back to colour","Ar ais go dath"],
know:["We know","Tá a fhios againn"],likely:["Likely","Dealraitheach"],guess:["A guess","Buille faoi thuairim"],
k3:["There is direct evidence: it still stands, it was dug up, or someone recorded it at the time.","Tá fianaise dhíreach ann: tá sé fós ann, tochlaíodh é, nó thaifead duine éigin é ag an am."],k2:["It was there, but we worked out how it looked from similar places and later records.","Bhí sé ann, ach d'oibríomar amach an chuma a bhí air ó áiteanna cosúla agus ó thaifid níos déanaí."],k1:["Nobody knows how this looked, or even exactly where it was. We filled the gap.","Níl a fhios ag aon duine cén chuma a bhí air seo, ná fiú cá háit go díreach a raibh sé. Líonamar an bhearna."],
how:["How do we know?","Cá bhfios dúinn?"],today:["What's there now","Cad atá ann anois"],see:["Things to see","Rudaí le feiceáil"],basis:["Based on evidence","Bunaithe ar fhianaise"],gs:["What's a guess","Buillí faoi thuairim"],
hunt:["Can you find it?","An féidir leat é a aimsiú?"],start:["Start the search","Tosaigh an cuardach"],stop:["Stop searching","Stop an cuardach"],huntIn:["Three things are hidden in plain sight in this scene. Read the clue, then tap the right marker.","Tá trí rud i bhfolach os comhair do shúl sa radharc seo. Léigh an leid, agus ansin brúigh an marcóir ceart."],
yes:["Yes, that's it!","Sin é!"],no:["Not that one. Try another marker.","Ní hé sin é. Bain triail as marcóir eile."],nextc:["Next clue","An chéad leid eile"],allf:["You found all three. Move the slider and try another year.","D'aimsigh tú na trí cinn. Bog an sleamhnán agus bain triail as bliain eile."],again:["Search again","Cuardaigh arís"],found:["{n} of 3 found","{n} as 3 aimsithe"],
back:["All the things to see","Na rudaí go léir le feiceáil"],prev:["Previous","Roimhe seo"],next:["Next","Ar aghaidh"],close:["Hide","Folaigh"],open:["Read about this scene","Léigh faoin radharc seo"],
hold:["Keep the camera in one spot","Coinnigh an ceamara in aon áit amháin"],slider:["Move through time","Bog tríd an am"],near:["Zoom in","Zúmáil isteach"],far:["Zoom out","Zúmáil amach"],fwd:["Walk forward","Siúil ar aghaidh"],bk:["Walk back","Siúil siar"],lt:["Turn left","Cas ar chlé"],rt:["Turn right","Cas ar dheis"],
hintW:["Tap the ground to walk there, and drag to look around.","Brúigh ar an talamh chun siúl ann, agus tarraing chun féachaint thart."],hintF:["Drag to turn, pinch or scroll to zoom. Tap a number to find out more.","Tarraing chun casadh, agus úsáid dhá mhéar nó an roth chun zúmáil. Brúigh uimhir chun níos mó a fháil amach."],
src:["Where the facts come from","Cá bhfuarthas na fíricí"],about:["About this model","Faoin tsamhail seo"],aboutT:["The land, the river and the main streets are drawn to scale, and the famous buildings stand where they really stood. The hills are a little steeper than in real life. All the people except Elizabeth O'Farrell are made up, but they are based on people we know were there.","Tá an talamh, an abhainn agus na príomhshráideanna tarraingthe de réir scála, agus tá na foirgnimh cháiliúla san áit cheart. Tá na cnoic beagán níos géire ná mar atá siad i ndáiríre. Tá na daoine go léir cumtha seachas Éilís Ní Fhearghail, ach tá siad bunaithe ar dhaoine a bhí ann."],
learn:["Learn the topic","Foghlaim an topaic"],jcT:["Vikings and Normans in Ireland","Lochlannaigh agus Normannaigh in Éirinn"],jcR:["Ireland 1911 to 1923","Éire 1911 go 1923"],lcR:["Leaving Cert: the 1916 Rising","Ardteist: Éirí Amach 1916"],
nogl:["This device can't draw the 3D city, but you can still read about every scene here.","Ní féidir leis an ngléas seo an chathair 3T a tharraingt, ach is féidir leat léamh faoi gach radharc anseo."],load:["Building Dublin","Baile Átha Cliath á thógáil"]};
const L=(k,o={})=>T(W[k]).replace(/\{(\w)\}/g,(m,x)=>o[x]);
const IDS=["841","1275","1800","1916"],KN={3:"know",2:"likely",1:"guess"};
if(ga){document.documentElement.lang="ga";const n=["Baile Yerra","Sraith Shóisearach","Ardteist","English"],h=["../","../stair/","../stair-ardteist/","./"];document.querySelectorAll("nav.top a").forEach((a,i)=>{a.textContent=n[i];a.href=h[i]});$("nav [data-l]").lang="en"}
document.title=L("title")+" - Yerra";
let done={};try{done=JSON.parse(localStorage.getItem("walktime"))||{}}catch(e){}
const save=()=>{try{localStorage.setItem("walktime",JSON.stringify(done))}catch(e){}};
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,phone=()=>innerWidth<821;
let era=Math.max(0,IDS.indexOf(location.hash.slice(1).split("/")[0])),v=era,vTo=era,cur=null,hunting=-1,evOn=false,mode="fly",gl=null;

/* ---- the page around the picture ---- */
$("#app").innerHTML=`<canvas id="view" tabindex="0" role="img"></canvas><div id="pins"></div>
<header id="head"><p id="yr"></p><h1 id="nm" tabindex="-1"></h1><p id="wh"></p></header>
<div id="tools"><div class="seg" role="group"><button data-m="fly">${L("fly")}</button><button data-m="walk">${L("walk")}</button></div><button id="ev" aria-pressed="false">${L("ev")}</button></div>
<div id="clue" hidden></div><p id="hint"></p>
<div id="zoom"><button data-z="1" aria-label="${L("near")}">+</button><button data-z="-1" aria-label="${L("far")}">&minus;</button></div>
<div id="pad"><button data-k="u" aria-label="${L("fwd")}">&#9650;</button><button data-k="l" aria-label="${L("lt")}">&#9664;</button><button data-k="d" aria-label="${L("bk")}">&#9660;</button><button data-k="r" aria-label="${L("rt")}">&#9654;</button></div>
<aside id="panel"><button id="fold"></button><div id="read"></div></aside>
<div id="time"><div id="rail"><input id="sl" type="range" min="0" max="3" step="0.01" aria-label="${L("slider")}"><div id="ticks">${D.map((d,i)=>`<button data-e="${i}"><b>${d.y}</b><span>${E(T(d.name))}</span></button>`).join("")}</div></div><label id="holdL"><input type="checkbox" id="hold"> ${L("hold")}</label></div>
<div id="load"><p>${L("load")}</p></div>`;
const panel=$("#panel"),read=$("#read"),sl=$("#sl"),view=$("#view");
view.setAttribute("aria-label",L("title"));
const badge=k=>`<span class="bd k${k}">${L(KN[k])}</span>`;
const fold=o=>{document.body.classList.toggle("rd",o);panel.classList.toggle("shut",!o);$("#fold").textContent=o?L("close"):L("open");$("#fold").setAttribute("aria-expanded",o)};
$("#fold").onclick=()=>fold(panel.classList.contains("shut"));
const nFound=e=>(done[IDS[e]]||[]).length;
function overview(){cur=null;const d=D[era];read.innerHTML=`<p class="lead">${E(T(d.intro))}</p>
<section class="hunt"><h2>${L("hunt")}</h2><p>${L("huntIn")}</p><button class="go" id="hs">${nFound(era)>2?L("again"):L("start")}</button>${nFound(era)?`<span class="nf">${L("found",{n:nFound(era)})}</span>`:""}</section>
<h2>${L("see")}</h2><ol class="list">${d.stops.map((s,i)=>`<li><button data-s="${s.id}"><i class="k${s.k}">${i+1}</i><span>${E(T(s.n))}</span></button></li>`).join("")}</ol>
<h2>${L("basis")}</h2><ul>${d.know.map(p=>`<li>${E(T(p))}</li>`).join("")}</ul><h2>${L("gs")}</h2><ul>${d.guess.map(p=>`<li>${E(T(p))}</li>`).join("")}</ul>
<div class="key">${[3,2,1].map(k=>`<p>${badge(k)} ${L("k"+k)}</p>`).join("")}</div>
<h2>${L("learn")}</h2><p class="lk"><a href="../${ga?"stair":"junior-cycle-history"}/#bailte">${L("jcT")}</a><a href="../${ga?"stair":"junior-cycle-history"}/#1911-1923">${L("jcR")}</a><a href="../${ga?"stair-ardteist":"leaving-cert-history"}/#rising">${L("lcR")}</a></p>
<details><summary>${L("about")}</summary><p>${L("aboutT")}</p></details><details><summary>${L("src")}</summary><ul>${window.WTSRC.map(s=>`<li><a href="${s[1]}" lang="en">${E(s[0])}</a></li>`).join("")}</ul></details>`;
 read.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>press(b.dataset.s));$("#hs").onclick=startHunt;panel.scrollTop=0;pinState()}
function openStop(id,msg){const d=D[era],i=d.stops.findIndex(s=>s.id===id);if(i<0)return;const s=d.stops[i],n=d.stops.length;cur=id;fold(true);
 read.innerHTML=`<button class="bk" id="bk">${L("back")}</button>${msg||""}<h2 class="sn" tabindex="-1"><i class="k${s.k}">${i+1}</i>${E(T(s.n))}</h2><p class="lead">${E(T(s.t))}</p><section class="how"><h3>${L("how")}</h3><p>${badge(s.k)}</p><p>${E(T(s.h))}</p></section><h3>${L("today")}</h3><p>${E(T(s.d))}</p><div class="pn"><button data-g="${(i+n-1)%n}">${L("prev")}</button><button data-g="${(i+1)%n}">${L("next")}</button></div>`;
 $("#bk").onclick=()=>{overview();const b=read.querySelector(`[data-s="${id}"]`);b&&b.focus({preventScroll:false})};read.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>openStop(d.stops[b.dataset.g].id));
 panel.scrollTop=0;read.querySelector(".sn").focus({preventScroll:true});pinState();if(gl)gl.goto(id)}
/* ---- the search ---- */
function startHunt(){hunting=0;done[IDS[era]]=[];save();cur=null;if(phone())fold(false);else overview();clue();if(gl)gl.home();if(!gl)read.querySelector(".list").scrollIntoView()}
function clue(note){const c=$("#clue");if(hunting<0){c.hidden=true;return}c.hidden=false;const h=D[era].hunt[hunting];c.innerHTML=`<p><b>${hunting+1}/3</b> ${E(T(h[0]))}</p>${note?`<p class="nt" role="status">${note}</p>`:""}<button id="hx">${L("stop")}</button>`;$("#hx").onclick=()=>{hunting=-1;clue();if(!cur)overview()}}
function answer(id){const h=D[era].hunt[hunting];if(id!==h[1]){clue(L("no"));return}
 const a=done[IDS[era]]||(done[IDS[era]]=[]);if(!a.includes(id))a.push(id);save();const last=hunting===2;hunting=last?-1:hunting+1;$("#clue").hidden=true;
 openStop(id,`<div class="yes" role="status"><b>${L("yes")}</b>${last?`<p>${L("allf")}</p>`:`<button class="go" id="nc">${L("nextc")}</button>`}</div>`);if(!last)$("#nc").onclick=()=>{if(phone())fold(false);cur=null;if(!phone())overview();clue();if(gl)gl.home()}}
const press=id=>{if(hunting>=0)answer(id);else openStop(id)};
/* ---- markers on the picture ---- */
let pins=[];
function makePins(){$("#pins").innerHTML=D[era].stops.map((s,i)=>`<button class="pin k${s.k}" data-p="${s.id}"><i>${i+1}</i><span>${E(T(s.n))}</span></button>`).join("");pins=[...document.querySelectorAll(".pin")].map(el=>({el,id:el.dataset.p,w:0}));pins.forEach(p=>{p.el.onclick=()=>press(p.id)});pinState()}
const pinState=()=>pins.forEach(p=>p.el.classList.toggle("on",p.id===cur));
/* ---- changing scene ---- */
function setEra(e,first){era=e;const d=D[e];$("#yr").textContent=d.y;$("#nm").textContent=T(d.name);$("#wh").textContent=T(d.where);document.querySelectorAll("#ticks button").forEach((b,i)=>b.setAttribute("aria-current",i===e?"true":"false"));hunting=-1;clue();overview();makePins();sl.setAttribute("aria-valuetext",d.y+", "+T(d.name));
 if(!first){history.replaceState(null,"","#"+IDS[e])}const l=$("nav [data-l]");l.href=(ga?"./":"?ga")+"#"+IDS[e]}
const jump=e=>{vTo=e;if(e===era&&cur)overview();if(!gl||calm){v=e;sl.value=e;setEra(e);if(gl)gl.arrive();return}if(era!==e)setEra(e);gl.arrive()};
document.querySelectorAll("#ticks button").forEach(b=>b.onclick=()=>jump(+b.dataset.e));
sl.oninput=()=>{v=vTo=+sl.value;const e=Math.round(v);if(e!==era)setEra(e);if(gl){gl.dirty();gl.arrive(1)}};sl.onchange=()=>jump(Math.round(+sl.value));
sl.addEventListener("keydown",e=>{const k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(k){e.preventDefault();jump(Math.min(3,Math.max(0,Math.round(vTo)+k)))}});
sl.value=v;
addEventListener("hashchange",()=>{const i=IDS.indexOf(location.hash.slice(1));if(i>=0&&i!==era)jump(i)});
const evBtn=$("#ev");evBtn.onclick=()=>{evOn=!evOn;evBtn.setAttribute("aria-pressed",evOn);evBtn.textContent=L(evOn?"evOff":"ev");document.body.classList.toggle("evs",evOn);legend()};
function legend(){let k=$("#leg");if(!evOn){k&&k.remove();return}if(!k){k=document.createElement("div");k.id="leg";k.innerHTML=[3,2,1].map(badge).join("");$("#tools").after(k)}}
const setMode=m=>{mode=m;document.body.classList.toggle("wk",m==="walk");document.querySelectorAll("#tools [data-m]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m===m));hint(L(m==="walk"?"hintW":"hintF"))};
let hT;const hint=t=>{const h=$("#hint");h.textContent=t;h.classList.add("on");clearTimeout(hT);hT=setTimeout(()=>h.classList.remove("on"),6500)};
document.querySelectorAll("#tools [data-m]").forEach(b=>b.onclick=()=>{if(b.dataset.m===mode)return;setMode(b.dataset.m);if(phone())fold(false);if(gl)gl.mode()});
setEra(era,1);fold(!phone());setMode("fly");

/* ================= the 3D picture ================= */
const plain=()=>{document.body.classList.add("no3d");$("#load").remove();fold(true);const p=document.createElement("p");p.className="nogl";p.textContent=L("nogl");panel.prepend(p)};
const go=()=>{try{gl=start()}catch(e){console.error(e);gl=null;plain();return}$("#load").remove()};
requestAnimationFrame(()=>setTimeout(go,30));

function start(){const X=window.THREE,C=window.WTCity(),{Build,atlas}=window.WTKit;
const R=new X.WebGLRenderer({canvas:view,antialias:true,powerPreference:"high-performance"});
let ratio=Math.min(devicePixelRatio||1,phone()?1.6:1.75);R.setPixelRatio(ratio);R.shadowMap.enabled=true;R.shadowMap.type=X.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.toneMapping=X.ACESFilmicToneMapping;
const S=new X.Scene(),cam=new X.PerspectiveCamera(50,1,.3,5200);
/* light and air for each scene: sky top, horizon, sun colour, sun strength, sky light, sun direction, fog reach, exposure */
const AIR=[[0x6fa3c4,0xe9d9bd,0xffe2b0,3.1,1.5,[-.62,.42,.35],2000,1.0],[0x4f93cc,0xd3e2ea,0xfff0d2,3.3,1.65,[.5,.75,.55],2300,1.0],[0x5b9ad0,0xdde4e4,0xfff1d8,3.2,1.75,[.55,.6,.62],2400,1.0],[0x7d878f,0xc9bcae,0xffd2a0,2.3,1.6,[.7,.5,.62],1250,.98]].map(a=>({top:new X.Color(a[0]),hor:new X.Color(a[1]),sun:new X.Color(a[2]),si:a[3],hi:a[4],dir:new X.Vector3(...a[5]).normalize(),fog:a[6],ex:a[7]}));
const now={top:new X.Color,hor:new X.Color,dir:new X.Vector3};
const U={uV:{value:v},uEv:{value:0},uT:{value:0}};
S.fog=new X.Fog(0xffffff,200,2000);const hemi=new X.HemisphereLight(0xffffff,0x8b7d62,1.6),sun=new X.DirectionalLight(0xffffff,3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.35;S.add(hemi,sun,sun.target);
const sky=new X.Mesh(new X.SphereGeometry(4600,24,12),new X.ShaderMaterial({side:X.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:now.top},b:{value:now.hor},s:{value:now.dir}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform vec3 a,b,s;void main(){vec3 q=normalize(p);float h=clamp(q.y*2.2,0.,1.);vec3 c=mix(b,a,pow(h,.62));c+=vec3(1.,.8,.5)*(pow(max(dot(q,s),0.),420.)*1.4+pow(max(dot(q,s),0.),9.)*.13);gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}"}));sky.frustumCulled=false;S.add(sky);

/* the material shared by all buildings and people */
const A=atlas(),tex=new X.DataTexture(A.data,A.size,A.size,X.RGBAFormat);tex.colorSpace=X.SRGBColorSpace;tex.generateMipmaps=true;tex.minFilter=X.LinearMipmapLinearFilter;tex.magFilter=X.LinearFilter;tex.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());tex.needsUpdate=true;
const GROW=`float d_=aLife.z/255.;float up_=aLife.x<.5?1.:smoothstep(0.,1.,(uV-(aLife.x-.62+.3*d_))/.3);float dn_=aLife.y>2.5?0.:smoothstep(0.,1.,(uV-(aLife.y+.04+.3*d_))/.3);float gr_=up_*(1.-dn_);
 float sw_=aBase.y*sin((modelMatrix[3].x+modelMatrix[3].z)*2.6)*.42*clamp(.85-transformed.y,0.,.85);transformed.z+=sw_;
 transformed.y=aBase.x+(transformed.y-aBase.x)*gr_-(1.-gr_)*2.4;`;
const patch=(sh,frag)=>{sh.uniforms.uV=U.uV;sh.uniforms.uEv=U.uEv;sh.vertexShader="uniform float uV;attribute vec4 aLife;attribute vec2 aBase;varying float vK;\n"+sh.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\n"+GROW+"\nvK=aLife.w;");
 if(frag){sh.fragmentShader="uniform float uEv;varying float vK;\n"+sh.fragmentShader.replace("#include <map_fragment>","vec4 tx=texture2D(map,vMapUv);vec3 vc=pow(vColor.rgb,vec3(2.2));diffuseColor.rgb*=tx.rgb*mix(vec3(1.),vc,tx.a);").replace("#include <color_fragment>",`{float l=dot(diffuseColor.rgb,vec3(.3,.55,.15));vec3 e=vK>2.5?vec3(.05,.24,.72):vK>1.5?vec3(.98,.56,.05):vec3(.86,.09,.4);diffuseColor.rgb=mix(diffuseColor.rgb,e*(.45+1.1*sqrt(l)),uEv);}`)}};
const mat=new X.MeshLambertMaterial({map:tex,vertexColors:true,flatShading:true,side:X.DoubleSide});mat.onBeforeCompile=s=>patch(s,1);
const deep=new X.MeshDepthMaterial({depthPacking:X.RGBADepthPacking,side:X.DoubleSide});deep.onBeforeCompile=s=>patch(s,0);
const roadMat=new X.MeshLambertMaterial({map:tex,vertexColors:true,flatShading:true,side:X.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});roadMat.onBeforeCompile=s=>patch(s,1);
/* cut the big mesh into pieces by scene and by area, so that only what is needed is drawn */
const mesh=(b,m,split,shadow)=>{const n=b.p.length/3,key=new Uint8Array(n),cnt={};for(let i=0;i<n;i+=3){const s=b.m[i*4],e=b.m[i*4+1],k=s*4+e+(split?16*Math.min(3,Math.max(0,((b.p[i*3]+850)/480)|0)):0);key[i]=k;cnt[k]=(cnt[k]||0)+3}
 return Object.keys(cnt).map(k=>{k=+k;const q=cnt[k],p=new Float32Array(q*3),u=new Float32Array(q*2),c=new Uint8Array(q*4),l=new Uint8Array(q*4),a=new Float32Array(q*2);let j=0;for(let i=0;i<n;i+=3)if(key[i]===k)for(let t=i;t<i+3;t++,j++){for(let x=0;x<3;x++)p[j*3+x]=b.p[t*3+x];u[j*2]=b.u[t*2];u[j*2+1]=b.u[t*2+1];a[j*2]=b.b[t*2];a[j*2+1]=b.b[t*2+1];for(let x=0;x<4;x++){c[j*4+x]=b.c[t*4+x];l[j*4+x]=b.m[t*4+x]}}
 const g=new X.BufferGeometry();g.setAttribute("position",new X.BufferAttribute(p,3));g.setAttribute("uv",new X.BufferAttribute(u,2));g.setAttribute("color",new X.BufferAttribute(c,4,true));g.setAttribute("aLife",new X.BufferAttribute(l,4));g.setAttribute("aBase",new X.BufferAttribute(a,2));g.computeBoundingSphere();
 const o=new X.Mesh(g,m);o.customDepthMaterial=deep;o.castShadow=shadow;o.receiveShadow=true;o.userData={s:(k&15)>>2,e:k&3};S.add(o);return o})};
const parts=[...mesh(C.build,mat,1,true),...mesh(C.roads,roadMat,0,false)];C.build.p=C.build.u=C.build.c=C.build.m=C.build.b=C.roads.p=C.roads.u=C.roads.c=C.roads.m=C.roads.b=null;
const ghosts=C.ghosts.map(g=>{const o=mesh(g.b,mat,0,false)[0];let len=0;const seg=g.p.map((p,i)=>{const q=g.p[(i+1)%g.p.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),r={p,q,l,at:len};len+=l;return r});return{...g,o,seg,len,at:Math.random()*len}});

/* the ground: one sheet whose heights and colours slide from scene to scene, with a wide rim out to the horizon */
const{NX,NZ,CELL,X0,X1,Z0,Z1,H,COL}=C,GX=NX+2,GZ=NZ+2,tp=new Float32Array(GX*GZ*3),tc=new Uint8Array(GX*GZ*4),src=new Uint32Array(GX*GZ),rim=new Uint8Array(GX*GZ),ix=[];
for(let j=0;j<GZ;j++)for(let i=0;i<GX;i++){const k=j*GX+i,a=Math.min(NX-1,Math.max(0,i-1)),b=Math.min(NZ-1,Math.max(0,j-1));src[k]=b*NX+a;tp[k*3]=X0+a*CELL+(i===0?-3200:i===GX-1?3200:0);tp[k*3+2]=Z0+b*CELL+(j===0?-3200:j===GZ-1?3200:0);tc[k*4+3]=255;rim[k]=i<2||j<2||i>GX-3||j>GZ-3;if(i<GX-1&&j<GZ-1)ix.push(k,k+GX,k+1,k+1,k+GX,k+GX+1)}
const tg=new X.BufferGeometry();tg.setAttribute("position",new X.BufferAttribute(tp,3).setUsage(X.DynamicDrawUsage));tg.setAttribute("color",new X.BufferAttribute(tc,4,true).setUsage(X.DynamicDrawUsage));tg.setIndex(new X.BufferAttribute(new Uint32Array(ix),1));
const tm=new X.MeshLambertMaterial({vertexColors:true,flatShading:true});tm.onBeforeCompile=s=>{s.uniforms.uEv=U.uEv;s.fragmentShader="uniform float uEv;\n"+s.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb*=pow(vColor.rgb,vec3(2.2));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.33)))*1.25,uEv*.85);")};
const land=new X.Mesh(tg,tm);land.receiveShadow=true;land.frustumCulled=false;S.add(land);
let landV=-1;const setLand=()=>{if(landV===v)return;landV=v;const a=Math.min(2,Math.floor(v)),f=v-a,h0=H[a],h1=H[a+1],c0=COL[a],c1=COL[a+1],g=f*f*(3-2*f),still=h0===h1;for(let k=0;k<src.length;k++){const s=src[k];tp[k*3+1]=still?h0[s]:h0[s]+(h1[s]-h0[s])*g;const q=s*3;tc[k*4]=c0[q]+(c1[q]-c0[q])*g;tc[k*4+1]=c0[q+1]+(c1[q+1]-c0[q+1])*g;tc[k*4+2]=c0[q+2]+(c1[q+2]-c0[q+2])*g;if(rim[k]){tc[k*4]=118;tc[k*4+1]=130;tc[k*4+2]=82}}tg.attributes.position.needsUpdate=true;tg.attributes.color.needsUpdate=true};
/* water */
const wu={uT:U.uT,hor:{value:now.hor},top:{value:now.top},sd:{value:now.dir},ff:{value:2000},mud:{value:0},uEv:U.uEv};
const water=new X.Mesh(new X.PlaneGeometry(9000,9000).rotateX(-Math.PI/2),new X.ShaderMaterial({uniforms:wu,vertexShader:"varying vec3 w;varying float z;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;vec4 m=viewMatrix*p;z=-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:`varying vec3 w;varying float z;uniform float uT,ff,mud,uEv;uniform vec3 hor,top,sd;
float s(vec2 p){return sin(p.x*.31+uT*.9)*cos(p.y*.27-uT*.7)+.6*sin(p.x*.83-p.y*.61+uT*1.4)+.35*sin(p.x*1.9+p.y*2.3-uT*2.1);}
void main(){float fade=exp(-z*.013);vec2 q=w.xz;vec3 n=normalize(vec3((s(q)-s(q+vec2(.6,0.)))*.10*fade,1.,(s(q)-s(q+vec2(0.,.6)))*.10*fade));vec3 e=normalize(cameraPosition-w);float f=.06+.7*pow(1.-max(dot(n,e),0.),3.5);vec3 r=reflect(-e,n);vec3 sk=mix(hor,top,clamp(r.y*1.6,0.,1.));vec3 deep=mix(vec3(.055,.115,.12),vec3(.12,.115,.085),mud);vec3 c=mix(deep*(1.+.35*s(q*.13)*.3),sk*.85,f);c+=vec3(1.,.9,.7)*pow(max(dot(r,sd),0.),160.)*.8;c=mix(c,vec3(dot(c,vec3(.33)))*.9,uEv*.8);c=mix(c,hor,smoothstep(ff*.3,ff,z));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));S.add(water);
/* smoke */
const PN=16,sn=C.smoke.length*PN,sp=new Float32Array(sn*3),sa=new Float32Array(sn*4);C.smoke.forEach((s,i)=>{for(let k=0;k<PN;k++){const j=i*PN+k;sp.set([s[1],s[2],s[3]],j*3);sa.set([(k+.37*(i%3))/PN,s[4],s[5],s[0]],j*4)}});
const sg=new X.BufferGeometry();sg.setAttribute("position",new X.BufferAttribute(sp,3));sg.setAttribute("a",new X.BufferAttribute(sa,4));
const smoke=new X.Points(sg,new X.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uV:U.uV,uT:U.uT,px:{value:600}},vertexShader:"attribute vec4 a;uniform float uV,uT,px;varying float o,d;void main(){float t=fract(a.x+uT*.045);vec3 p=position;float s=a.y;p.y+=t*14.*s;p.x+=t*t*13.*s+sin(t*9.+a.x*40.)*s*.8;p.z+=sin(t*7.+a.x*23.)*s*.7;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(px*(1.+t*5.)*s/max(-m.z,1.),px*.5);o=smoothstep(0.,.12,t)*(1.-t)*.42*(1.-min(1.,abs(uV-a.w)*3.))*smoothstep(4.,16.,-m.z);d=a.z;}",fragmentShader:"varying float o,d;void main(){float r=length(gl_PointCoord-.5)*2.;float k=o*smoothstep(1.,.1,r);if(k<.004)discard;gl_FragColor=vec4(vec3(mix(.86,.24,d)),k);}"}));smoke.frustumCulled=false;S.add(smoke);

/* ---- the camera ---- */
const HOME=[[2,6,262,250,-.35,.5],[-300,10,130,430,-2.55,.62],[330,8,-150,560,.35,.52],[CXm(-470),12,-470,215,.12,.42]];function CXm(z){return C.CX(z)}
const HP=[[2,6,262,380,-.35,.62],[-300,10,130,560,-2.55,.75],[330,8,-150,760,.35,.62],[C.CX(-470),12,-470,330,.12,.52]];
const o={x:0,y:0,z:0,d:300,a:0,e:.5},to={...o},w={x:0,z:0,a:0,p:0,y:0,tx:null,tz:null};
const homeOf=e=>{const h=(innerWidth/innerHeight<1?HP:HOME)[e];return{x:h[0],y:h[1]+Math.max(0,C.ground(e,h[0],h[2]))*.5,z:h[2],d:h[3],a:h[4],e:h[5]}};
const near=(from,t)=>from+((t-from+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
const aim=(q,snap)=>{Object.assign(to,q);to.a=near(o.a,to.a);if(snap||calm)Object.assign(o,to);dirty()};
const START=[[-10,206,.12],[-470,173,-1.6],[402,68,3.32],[C.CX(-345)-4,-345,.28]];/* where a walk begins: x, z, facing */
const floor=(e,x,z)=>{let y=C.ground(e,x,z);for(const d of C.decks){if(e<d.s||e>d.e)continue;const c=Math.cos(d.a),s=Math.sin(d.a),dx=x-d.x,dz=z-d.z,u=dx*c-dz*s,t=dx*s+dz*c;if(Math.abs(u)<d.w/2-.5&&Math.abs(t)<d.L/2+1)y=Math.max(y,d.y+d.arch*Math.sin((Math.min(d.L,Math.max(0,t+d.L/2)))/d.L*Math.PI))}return y};
const solid=(e,x,z)=>{const k=C.cell(x,z);if(k<0||x<X0+30||x>X1-30||z<Z0+30||z>Z1-30)return true;if(floor(e,x,z)<.5)return true;return!!C.occ[e][k]};
const freeSpot=(e,x,z)=>{for(let r=0;r<60;r+=1.5)for(let k=0;k<12;k++){const X=x+Math.cos(k*.524)*r,Z=z+Math.sin(k*.524)*r;if(!solid(e,X,Z)&&!solid(e,X+1,Z)&&!solid(e,X-1,Z))return[X,Z]}return[x,z]};
const standAt=(x,z,a)=>{const p=freeSpot(era,x,z);w.x=p[0];w.z=p[1];w.a=a;w.p=0;w.tx=null;w.y=floor(era,w.x,w.z)+1.7;dirty()};
let shadowAt=null,need=3;const dirty=()=>{need=Math.max(need,2)};
const api={dirty(){shadowAt=null;dirty()},home(){if(mode==="walk"){setMode("fly")}aim(homeOf(era))},
 arrive(dragging){shadowAt=null;dirty();if(mode==="walk"){if(!$("#hold").checked&&!dragging)standAt(START[era][0],START[era][1],START[era][2]);else if(!dragging){const p=freeSpot(era,w.x,w.z);w.x=p[0];w.z=p[1]}return}if(!$("#hold").checked)aim(homeOf(era))},
 mode(){if(mode==="walk"){const s=cur&&C.spots[cur];if(s){const a=s.cam[1],r=Math.max(6,Math.min(s.cam[0]*.5,30));const x=s.x+Math.sin(a)*r,z=s.z+Math.cos(a)*r,p=freeSpot(era,x,z);standAt(p[0],p[1],Math.atan2(s.x-p[0],s.z-p[1]))}else standAt(...START[era])}else{const f=homeOf(era);o.x=w.x;o.z=w.z;o.y=w.y;o.d=12;o.a=w.a+Math.PI;o.e=.2;aim(f)}},
 goto(id){const s=C.spots[id];if(!s)return;if(mode==="walk"){const r=s.cam[0]<12?4.2:Math.min(s.cam[0]*.55,42),p=freeSpot(era,s.x+Math.sin(s.cam[1])*r,s.z+Math.cos(s.cam[1])*r);w.x=p[0];w.z=p[1];w.a=Math.atan2(s.x-p[0],s.z-p[1]);w.p=s.cam[0]<12?-.04:.12;w.tx=null;dirty();return}
  const g=Math.max(C.ground(era,s.x,s.z),0),small=s.cam[0]<12,k=innerWidth/innerHeight<1&&!small?1.35:1;aim({x:s.x,y:small?g+1.15:g+(s.y-g)*.42,z:s.z,d:s.cam[0]*k,a:s.cam[1],e:s.cam[2]})}};

/* fingers, mouse and keys */
const pt=new Map();let moved=0,gap=0,mid=null;
view.addEventListener("pointerdown",e=>{view.setPointerCapture(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY]);moved=0;gap=0;mid=null;$("#hint").classList.remove("on")});
view.addEventListener("pointermove",e=>{const p=pt.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);
 if(pt.size===2){const[a,b]=[...pt.values()],g=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(mode==="fly"){if(gap)zoom(gap/g);if(mid)pan(m[0]-mid[0],m[1]-mid[1])}gap=g;mid=m;return}
 if(mode==="walk"){w.a+=dx*.0045;w.p=Math.max(-.9,Math.min(1.1,w.p+dy*.0035))}else if(e.buttons===2||e.shiftKey)pan(dx,dy);else{to.a-=dx*.006;to.e=Math.max(.06,Math.min(1.45,to.e+dy*.005));o.a=to.a;o.e=to.e}dirty()});
const zoom=f=>{to.d=Math.max(4,Math.min(1300,to.d*f));dirty()},pan=(dx,dy)=>{const k=o.d*.0016,c=Math.cos(o.a),s=Math.sin(o.a);to.x-=(dx*c+dy*s*1.3)*k;to.z-=(-dx*s+dy*c*1.3)*k;to.x=Math.max(X0+80,Math.min(X1-80,to.x));to.z=Math.max(Z0+80,Math.min(Z1-80,to.z));o.x=to.x;o.z=to.z;dirty()};
const up=e=>{const had=pt.delete(e.pointerId);if(had&&e.type==="pointerup"&&!pt.size&&moved<9)tap(e);gap=0;mid=null};view.addEventListener("pointerup",up);view.addEventListener("pointercancel",up);view.addEventListener("contextmenu",e=>e.preventDefault());
view.addEventListener("wheel",e=>{e.preventDefault();if(mode==="fly")zoom(Math.exp(e.deltaY*.0011));else step(e.deltaY<0?1:-1,.6)},{passive:false});
document.querySelectorAll("#zoom button").forEach(b=>b.onclick=()=>zoom(b.dataset.z>0?.7:1.43));
const held={};const KEY={ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r"};
view.addEventListener("keydown",e=>{const k=KEY[e.code];if(k){held[k]=1;e.preventDefault();dirty()}if(e.key==="+"||e.key==="=")zoom(.8);if(e.key==="-")zoom(1.25)});view.addEventListener("keyup",e=>{const k=KEY[e.code];if(k)held[k]=0});view.addEventListener("blur",()=>{for(const k in held)held[k]=0});
document.querySelectorAll("#pad button").forEach(b=>{const k=b.dataset.k,off=()=>held[k]=0;b.addEventListener("pointerdown",e=>{e.preventDefault();b.setPointerCapture(e.pointerId);held[k]=1;w.tx=null});b.addEventListener("pointerup",off);b.addEventListener("pointercancel",off);b.addEventListener("click",e=>{if(e.detail===0){if(k==="u"||k==="d")step(k==="u"?1:-1,2);else w.a+=k==="l"?.3:-.3;dirty()}});b.addEventListener("contextmenu",e=>e.preventDefault())});
const step=(dir,m)=>{const x=w.x+Math.sin(w.a)*dir*m,z=w.z+Math.cos(w.a)*dir*m;moveTo(x,z);dirty()};
const moveTo=(x,z)=>{const n=Math.ceil(Math.hypot(x-w.x,z-w.z)/.5)||1,dx=(x-w.x)/n,dz=(z-w.z)/n;for(let i=0;i<n;i++){const r=.45,ok=(a,b)=>!solid(era,a+Math.sign(dx)*r,b)&&!solid(era,a,b+Math.sign(dz)*r)&&!solid(era,a,b);if(ok(w.x+dx,w.z+dz)){w.x+=dx;w.z+=dz}else if(ok(w.x+dx,w.z))w.x+=dx;else if(ok(w.x,w.z+dz))w.z+=dz;else return false}return true};
const V=new X.Vector3,ray=new X.Raycaster;
function tap(e){const r=view.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;let best=null,bd=46;for(const p of pins){if(p.sx===undefined||p.off)continue;const q=Math.hypot(p.bx-mx,p.by-my);if(q<Math.max(bd*.0+34,Math.min(90,p.rad||0))&&q<bd+40&&(!best||q<best.q))best={id:p.id,q}}
 if(mode==="walk"){ray.setFromCamera(new X.Vector2(mx/r.width*2-1,1-my/r.height*2),cam);const a=ray.ray.origin,d=ray.ray.direction;if(best&&best.q<30){press(best.id);return}for(let t=1;t<70;t+=.4){const x=a.x+d.x*t,y=a.y+d.y*t,z=a.z+d.z*t;const wall=C.cell(x,z);if(wall<0)break;if(y<=floor(era,x,z)+.05||(C.occ[era][wall]&&y<floor(era,x,z)+3)){w.tx=x;w.tz=z;w.t0=0;dirty();return}}return}
 if(best)press(best.id)}

/* ---- each frame ---- */
let size="";const fit=()=>{const b=view.parentElement,k=b.clientWidth+"x"+b.clientHeight+"@"+ratio;if(k===size)return;size=k;R.setPixelRatio(ratio);R.setSize(b.clientWidth,b.clientHeight,false);cam.aspect=b.clientWidth/b.clientHeight;
 /* keep the scene in the part of the window that the panel leaves free */const sh=phone()?0:Math.min(400,b.clientWidth*.34),tb=$("#time").offsetHeight;document.documentElement.style.setProperty("--nav",$("nav.top").offsetHeight+"px");b.style.setProperty("--tb",tb+"px");if(sh)cam.setViewOffset(b.clientWidth,b.clientHeight,sh/2,tb*.42,b.clientWidth,b.clientHeight);else if(!panel.classList.contains("shut"))cam.setViewOffset(b.clientWidth,b.clientHeight,0,b.clientHeight*.25,b.clientWidth,b.clientHeight);else cam.setViewOffset(b.clientWidth,b.clientHeight,0,tb*.3,b.clientWidth,b.clientHeight);cam.updateProjectionMatrix();smoke.material.uniforms.px.value=b.clientHeight*ratio*1.1;dirty()};
new MutationObserver(()=>{size=""}).observe(panel,{attributes:true,attributeFilter:["class"]});
const air=()=>{const a=Math.min(2,Math.floor(v)),f=v-a,p=AIR[a],q=AIR[a+1],l=(x,y)=>x+(y-x)*f;now.top.lerpColors(p.top,q.top,f);now.hor.lerpColors(p.hor,q.hor,f);now.dir.lerpVectors(p.dir,q.dir,f).normalize();sun.color.lerpColors(p.sun,q.sun,f);sun.intensity=l(p.si,q.si);hemi.intensity=l(p.hi,q.hi);hemi.color.copy(now.hor).lerp(new X.Color(0xffffff),.5);S.fog.color.copy(now.hor);const F=l(p.fog,q.fog);S.fog.near=F*.3;S.fog.far=F;wu.ff.value=F;wu.mud.value=1-Math.min(1,v/2);R.toneMappingExposure=l(p.ex,q.ex)};
const shade=()=>{const wk=mode==="walk",r=wk?75:Math.max(14,Math.min(430,o.d*1.05)),cx=wk?w.x:o.x,cz=wk?w.z:o.z,cy=wk?w.y:o.y;if(shadowAt&&Math.hypot(shadowAt[0]-cx,shadowAt[1]-cz)<r*.22&&Math.abs(shadowAt[2]/r-1)<.25&&shadowAt[3]===v)return;shadowAt=[cx,cz,r,v];const c=sun.shadow.camera;c.left=c.bottom=-r;c.right=c.top=r;c.near=1;c.far=1600;c.updateProjectionMatrix();sun.target.position.set(cx,cy,cz);sun.position.set(cx+now.dir.x*800,cy+now.dir.y*800,cz+now.dir.z*800);sun.shadow.normalBias=Math.min(.5,r*.0025);sun.target.updateMatrixWorld();R.shadowMap.needsUpdate=true};
const place=()=>{const B=view.clientWidth,Hh=view.clientHeight,set=Math.abs(v-era)<.02,safeR=phone()?B:B-Math.min(400,B*.34),used=[],box=q=>{const e=$(q);if(!e||e.hidden)return null;const r=e.getBoundingClientRect(),b=view.getBoundingClientRect();return[r.left-b.left,r.right-b.left,0,r.bottom-b.top]},veil=[box("#head"),box("#tools"),box("#clue")].filter(Boolean);
 for(const p of pins){const s=C.spots[p.id];V.set(s.x,s.y,s.z);const dist=V.distanceTo(cam.position);V.project(cam);p.sx=(V.x*.5+.5)*B;p.sy=(.5-V.y*.5)*Hh;p.dist=dist;p.off=!set||V.z>1||p.sx<8||p.sx>safeR-8||p.sy<20||p.sy>Hh-$("#time").offsetHeight||(mode==="walk"&&dist>160)||veil.some(b=>p.sx>b[0]-20&&p.sx<b[1]+20&&p.sy-42<b[3]);
  const g=Math.max(0,C.ground(era,s.x,s.z));V.set(s.x,g+(s.y-g)*.45,s.z).project(cam);p.bx=(V.x*.5+.5)*B;p.by=(.5-V.y*.5)*Hh;p.rad=Math.abs(p.by-p.sy)}
 const show=[...pins].sort((a,b)=>(b.id===cur)-(a.id===cur)||a.dist-b.dist);for(const p of show){p.el.hidden=p.off;if(p.off)continue;if(!p.w){p.el.classList.add("full");p.w=p.el.offsetWidth}const hit=(x0,x1,y0,y1)=>used.some(u=>x0<u[1]&&x1>u[0]&&y0<u[3]&&y1>u[2]);const hw=p.w/2;let y=p.sy,full=!hit(p.sx-hw-4,p.sx+hw+4,y-42,y+2)&&!veil.some(u=>p.sx-hw<u[1]&&p.sx+hw>u[0]&&y-42<u[3])&&p.sx-hw>4&&p.sx+hw<safeR-4;if(!full){let n=0;while(n++<4&&hit(p.sx-20,p.sx+20,y-42,y+2))y-=42}const h=full?hw:19;used.push([p.sx-h,p.sx+h,y-42,y+2]);p.el.classList.toggle("full",full);p.el.style.transform=`translate(${p.sx.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`;p.el.style.zIndex=1000-Math.min(900,p.dist|0)}};
let last=performance.now(),slow=0,frames=0,evV=0;
function tick(t){if(!api.paused)requestAnimationFrame(tick);if(document.hidden){last=t;return}const dt=Math.min(.08,(t-last)/1000);last=t;frame(dt)}
function frame(dt){fit();
 if(v!==vTo){const k=dt/1.5;v=Math.abs(vTo-v)<=k?vTo:v+Math.sign(vTo-v)*k;sl.value=v;dirty()}
 U.uV.value=v;U.uT.value+=calm?0:dt;const ez=evOn?1:0;if(evV!==ez){evV+=Math.sign(ez-evV)*Math.min(Math.abs(ez-evV),dt*2.5);dirty()}U.uEv.value=evV*.92;
 setLand();air();for(const m of parts)m.visible=v>m.userData.s-.63&&v<m.userData.e+.65;
 for(const g of ghosts){const on=Math.abs(v-g.e)<.6;g.o.visible=on;if(!on)continue;if(!calm)g.at=(g.at+dt*g.s)%g.len;const s=g.seg.find(q=>g.at<=q.at+q.l)||g.seg[0],f=(g.at-s.at)/s.l,x=s.p[0]+(s.q[0]-s.p[0])*f,z=s.p[1]+(s.q[1]-s.p[1])*f;g.o.position.set(x,floor(g.e,x,z)+(g.e?.27:0),z);g.o.rotation.y=Math.atan2(s.q[0]-s.p[0],s.q[1]-s.p[1])}
 if(mode==="walk"){if(held.l)w.a+=dt*1.5;if(held.r)w.a-=dt*1.5;if(held.u){w.tx=null;step(1,dt*5.5)}if(held.d){w.tx=null;step(-1,dt*4)}
  if(w.tx!==null){const dx=w.tx-w.x,dz=w.tz-w.z,q=Math.hypot(dx,dz),m=calm?q:Math.min(q,dt*Math.max(5.5,q*1.2));w.t0+=dt;if(q<.4||w.t0>7||!moveTo(w.x+dx/q*m,w.z+dz/q*m))w.tx=null}
  const y=floor(era,w.x,w.z)+1.7+(era?.25:0);w.y+=(y-w.y)*Math.min(1,dt*9);cam.fov=66;cam.position.set(w.x,w.y,w.z);cam.lookAt(w.x+Math.sin(w.a)*Math.cos(w.p),w.y+Math.sin(w.p),w.z+Math.cos(w.a)*Math.cos(w.p))}
 else{if(held.l)to.a-=dt*1.2;if(held.r)to.a+=dt*1.2;if(held.u)zoom(1-dt*.9);if(held.d)zoom(1+dt*.9);const k=1-Math.exp(-dt*4.2);for(const q of["x","y","z","a","e"])o[q]+=(to[q]-o[q])*k;o.d*=Math.pow(to.d/o.d,k);const h=Math.cos(o.e)*o.d;let cx=o.x+Math.sin(o.a)*h,cy=o.y+Math.sin(o.e)*o.d,cz=o.z+Math.cos(o.a)*h;cy=Math.max(cy,Math.max(0,C.ground(era,cx,cz))+1.4);cam.fov=innerWidth<innerHeight?56:44;cam.position.set(cx,cy,cz);cam.lookAt(o.x,o.y,o.z)}
 cam.near=mode==="walk"?.12:Math.max(.4,o.d*.02);cam.updateProjectionMatrix();cam.updateMatrixWorld();sky.position.copy(cam.position);shade();R.render(S,cam);place();
 /* slow device: draw fewer dots, then drop the shadows */if(!api.paused){frames++;slow+=dt;if(frames===40){const a=slow/40;if(a>.045&&ratio>1){ratio=Math.max(1,ratio*.72);size=""}else if(a>.06&&R.shadowMap.enabled&&ratio<=1){sun.castShadow=false}frames=0;slow=0}}}
Object.assign(o,homeOf(era));Object.assign(to,o);w.y=0;Object.assign(api,{frame,o,to,w,R,S,cam,C,standAt});Object.defineProperty(api,"v",{set(x){v=vTo=x;shadowAt=null}});
requestAnimationFrame(t=>{last=t;tick(t)});return api}
if(/[?&]test\b/.test(location.search))Object.defineProperty(window,"WT",{get:()=>gl});
})();

/* Engine workshop: the car engine, four cylinders in a row with one camshaft and eight valves. Everything is drawn in code.
   x runs across the engine (inlet side negative, exhaust side positive), y runs up and z runs along the crankshaft, with the
   belts at the front (positive z) and the clutch at the back. Cylinder 1 is at the front.
   The crankshaft is at the origin, clockwise is seen from the front, and all lengths are in cylinder radii.
   st.th is the crankshaft angle, 0 to 720, with cylinder 1 at the top at 0 and starting to draw in. The other cylinders run
   LATE degrees behind it, which gives the firing order 1, 3, 4, 2.
   The scene, the materials and the moving of parts are in kit.js. The engine is cut open along its length, at x = 0. */
globalThis.EWMODEL=canvas=>{"use strict";
const BENCH=-3.6,K=globalThis.EWKIT(canvas,{bench:BENCH,axis:"x"});if(!K)return null;
const{T,V,D,clamp,mix,ease,root,HB2,M,add,inv,poly,rr,disc,holed,ext,slab,plate,rod,post,lathe,hex,section,cutM,metal,gear,beltOn,bench,still,tex,col,cc,spr,parts,list,m4,st,finish}=K,{PI,sin,cos,min,max,abs,hypot,asin,sqrt,atan2}=Math;let P;const begin=(...a)=>P=K.begin(...a);

/* ---- sizes ---- */
const THROW=.95,ROD=3,CROWN=.6,DECK=4.6,HB=4.66,ROOF=4.95,CAMY=7.79,TOP=8.75,LIFT=.22,CB=.42,CW=70,INC=105,EXC=615;
const CYL=[3.75,1.25,-1.25,-3.75],LATE=[0,540,180,360],VO=.47,MAIN=[-5,-2.5,0,2.5,5],HL=5.35,HW=1.75,TB=5.9,AB=6.6;
const lift=(th,c)=>{let d=((th-c)%720+720)%720;if(d>360)d-=720;const u=d/2/CW;return abs(u)>=1?0:LIFT*(1-u*u)**2};
const pinY=th=>THROW*cos(th*D)+sqrt(ROD*ROD-(THROW*sin(th*D))**2),at=(i,th)=>((th-LATE[i])%720+720)%720;
/* draw something in its own group, so that it can move on its own */
const sub=(x,y,z,f)=>{const g0=P.g,g=new T.Group();g.position.set(x,y,z);g0.add(g);P.g=g;f(g);P.g=g0;return g};
const four=f=>{P.sub=CYL.map((z,i)=>sub(0,0,z,g=>f(g,i)))};
const rect=(a,b,y0,y1)=>[[a,y0],[b,y0],[b,y1],[a,y1]],ahead=d=>P.faces[P.faces.length-1].position.x=d,water=()=>metal("#3f8fd0");
const curve=p=>new T.CatmullRomCurve3(p.map(q=>V(...q))),pipe=(p,r,m,n=20)=>add(new T.TubeGeometry(p.isCurve?p:curve(p),36,r,n,false),m);
const box=(w,h,d,m,x,y,z,b=.06)=>{const o=add(ext(rr(w/2,h/2,min(b*2,w/3,h/3)),d,b),m,x,y,z-d/2+b);return o};
const bores=(s,r)=>holed(s,...CYL.map(z=>disc(r,new T.Path(),0,z)));

/* ---- the block ---- */
begin("block","block",1);{const a=M("cast");
 slab(bores(rr(HW,HL,.3),1.1),4.35,DECK,a,.02);slab(holed(rr(HW,HL,.3),rr(1.5,HL-.25,.2,new T.Path())),1.5,4.4,a);slab(bores(rr(HW+.12,HL,.3),1.1),1.4,1.65,a,.03);
 for(const z of CYL){add(new T.CylinderGeometry(1.1,1.1,2.95,48,1,true),a,0,3,z);add(new T.CylinderGeometry(1,1,3.2,64,1,true),M("steel",{roughness:.3}),0,3,z)}
 for(const s of[-1,1]){add(new T.BoxGeometry(.25,2.76,HL*2),a,s*1.78,.05,0);add(new T.BoxGeometry(.2,.2,HL*2),a,s*1.98,-1.2,0);
  /* ribs and round core plugs along the sides */
  for(const z of[-2.5,0,2.5])add(new T.BoxGeometry(.12,2.6,.16),a,s*1.8,2.95,z);for(const z of CYL){const c=add(new T.CylinderGeometry(.34,.34,.08,32),M("brass",{color:"#b79a5e"}),s*1.76,3.1,z);c.rotation.z=PI/2}
  for(const z of[-3.8,-1.3,1.3,3.8])add(new T.BoxGeometry(.1,2.3,.14),a,s*1.93,.1,z)}
 const w=new T.Shape();w.moveTo(-1.9,-1.3);w.lineTo(-.45,-1.3);w.lineTo(-.45,0);w.absarc(0,0,.4,PI,0,true);w.lineTo(.45,-1.3);w.lineTo(1.9,-1.3);w.lineTo(1.9,1.45);w.lineTo(-1.9,1.45);w.closePath();
 const u=new T.Shape();u.moveTo(-1.7,0);u.lineTo(-.4,0);u.absarc(0,0,.4,PI,0,true);u.lineTo(1.7,0);u.lineTo(1.7,1.45);u.lineTo(-1.7,1.45);u.closePath();
 for(const z of MAIN)plate(abs(z)>4?w:u,z>4?4.68:z<-4?-HL:z-.33,z>4?HL:z<-4?-4.68:z+.33,a,.03);
 for(const z of[1,-1])add(new T.BoxGeometry(2*HW,3,.02),a,0,3,z*(HL-.005));
 /* the cut face: the walls, the deck, the bearing walls and the water round the cylinders */
 const c=cutM();for(const z of[0,2.5])for(const q of z?[z]:[0]){section(rect(q-.25,q+.25,4.35,DECK),c,!!q);section(rect(q-.25,q+.25,1.4,1.65),c,!!q);section(rect(q-.15,q+.15,1.65,4.35),water(),!!q);section(rect(q-.33,q+.33,.4,1.4),c,!!q)}
 for(const z of[1.25,3.75])for(const s of[-1,1])section(rect(z+s*1.05-.05,z+s*1.05+.05,1.65,4.35),c);
 section(rect(4.75,HL,4.35,DECK),c);section(rect(HL-.25,HL,1.65,4.35),c);section(rect(4.85,HL-.25,1.65,4.35),water());section(rect(4.68,HL,.4,1.65),c)}

begin("sump","sump",1);{const a=M("dark",{color:"#2b3438"});slab(holed(rr(2.1,HL+.08,.3),rr(1.78,HL-.25,.2,new T.Path())),-1.42,-1.3,a,.02);slab(holed(rr(1.92,HL-.08,.35),rr(1.8,HL-.2,.25,new T.Path())),-2.5,-1.42,a);slab(rr(1.92,HL-.08,.35),-2.58,-2.46,a,.04);
 for(let z=-4;z<=4;z+=1)add(new T.BoxGeometry(3.2,.06,.12),a,0,-2.6,z);const b=add(new T.CylinderGeometry(.14,.14,.14,6),M("brass"),1.95,-2.2,-3);b.rotation.z=PI/2;
 const oil=add(new T.PlaneGeometry(1.8,2*HL-.4).rotateX(-PI/2),M("oil"),-.9,-1.85,0);oil.castShadow=false;const w=new T.Mesh(new T.PlaneGeometry(2*HL-.4,.62).rotateY(PI/2),new T.MeshStandardMaterial({color:"#c58a1c",roughness:.2,transparent:true,opacity:.85}));w.position.set(0,-2.16,0);w.visible=false;P.g.add(w);P.faces.push(w);
 for(const s of[-1,1])for(let z=-4.8;z<5;z+=1.6)hex(.08,-1.5,-1.42,M("steel"),s*1.98,z);section([[0,-2.58],[HL-.08,-2.58],[HL-.08,-1.42],[HL+.08,-1.42],[HL+.08,-1.3],[HL-.25,-1.3],[HL-.2,-2.46],[0,-2.46]],cutM(HB2))}

/* ---- the bottom end ---- */
begin("caps","crank");for(const z of MAIN){const w=new T.Shape(),c=abs(z)>4?.42:.62;w.moveTo(-c,-.62);w.lineTo(c,-.62);w.lineTo(c,0);w.lineTo(.37,0);w.absarc(0,0,.37,0,PI,true);w.lineTo(-c,0);w.closePath();const o=z>4?5:z<-4?-5:z;plate(w,o-.3,o+.3,M("forged"),.03);for(const s of[-1,1])hex(.1,-.74,-.62,M("steel"),s*(c-.14),o)}
begin("crank","crank");{const s=M("steel"),f=M("forged"),ZS=[...MAIN];
 for(const z of ZS)rod(.36,z-.72,z+.72,s);rod(.3,-5.75,-5.4,s);rod(.5,-5.72,-5.55,f);rod(.22,5.4,6.95,s);add(new T.BoxGeometry(.09,.1,.4),M("brass"),0,.22,6.7);
 CYL.forEach((z,i)=>{const up=i===0||i===3?1:-1,g=new T.Group();P.g.add(g);g.position.z=z;g.rotation.z=up>0?0:PI;for(const e of[-1,1]){const w=new T.Shape();w.moveTo(-.44,THROW);w.absarc(0,THROW,.44,PI,0,true);w.lineTo(.5,.1);w.lineTo(1.12,-.35);w.absarc(0,0,1.22,-.3,-PI+.3,true);w.lineTo(-.5,.1);w.closePath();plate(w,e>0?.31:-.56,e>0?.56:-.31,f,.04,g)}rod(.29,-.34,.34,s,g,0,THROW)});
 plate(gear(.5,20,.05),TB-.17,TB+.17,f)}
begin("rods","pistons");four(()=>{const m=M("forged"),w=new T.Shape(),R=ROD;w.moveTo(-.48,-R);w.lineTo(-.5,-R+.12);w.quadraticCurveTo(-.42,-R+.55,-.19,-R+.85);w.lineTo(-.15,-.36);w.quadraticCurveTo(-.32,-.2,-.31,0);w.absarc(0,0,.31,PI,0,true);w.quadraticCurveTo(.32,-.2,.15,-.36);w.lineTo(.19,-R+.85);w.quadraticCurveTo(.42,-R+.55,.5,-R+.12);w.lineTo(.48,-R);w.lineTo(.3,-R);w.absarc(0,-R,.3,0,PI,false);w.closePath();w.holes.push(disc(.17,new T.Path()));plate(w,-.13,.13,m,.03);
 const ring=new T.Shape();ring.absarc(0,-R,.44,0,PI,false);ring.absarc(0,-R,.3,PI,0,true);plate(ring,-.26,.26,m,.02);plate(holed(disc(.27),disc(.17,new T.Path())),-.26,.26,m,.02);
 const r=new T.Shape();r.moveTo(.3,-R);r.absarc(0,-R,.3,0,-PI,true);r.lineTo(-.56,-R);r.lineTo(-.56,-R-.2);r.lineTo(-.4,-R-.24);r.absarc(0,-R,.46,-PI+.55,-.55,false);r.lineTo(.56,-R-.2);r.lineTo(.56,-R);r.closePath();plate(r,-.26,.26,M("iron"),.02);for(const x of[-.48,.48])hex(.08,-R-.3,-R-.2,M("steel"),x,0)});
begin("pistons","pistons");four(()=>{const g=[];for(const y of[.5,.37,.24])g.push([.985,y+.03],[.9,y+.03],[.9,y-.03],[.985,y-.03]);const a=M("alu",{side:T.DoubleSide,metalness:.6});
 lathe([[.001,CROWN],[.9,CROWN],[.97,CROWN-.03],...g,[.985,-.3],[.975,-.62],[.86,-.62],[.84,.05],[.6,.14],[.001,.16]],a,56);for(const s of[-1,1]){rod(.27,s>0?.22:-.86,s>0?.86:-.22,a);rod(.165,s>0?.3:-.985,s>0?.985:-.3,M("steel"))}
 [.5,.37,.24].forEach((y,i)=>add(new T.CylinderGeometry(.997,.997,.055,56,1,true),M(i<2?"steel":"brass"),0,y,0))});

/* ---- the top end ---- */
begin("gasket","gasket",1);{const s=bores(rr(HW,HL,.3),1.02);for(const x of[-1.35,1.35])for(let z=-5;z<=5;z+=1.25)s.holes.push(disc(.13,new T.Path(),x,z));slab(s,DECK+.004,HB-.004,M("copper"));const c=metal("#d98150");section(rect(-.23,.23,DECK,HB),c,false);section(rect(2.27,2.73,DECK,HB),c);section(rect(4.77,HL,DECK,HB),c)}
/* the ports turn from the valve seat out to the side: the inlet to the left, the exhaust to the right */
const port=(s,z)=>[[0,ROOF,z],[0,ROOF+.35,z],[s*.25,ROOF+.62,z],[s*.8,5.72,z],[s*HW,5.75,z]];
begin("head","head",1);{const a=M("alu"),vh=()=>CYL.flatMap(z=>[1,-1].map(s=>disc(.29,new T.Path(),0,z+s*VO)));/* a slab's plan is drawn with z upside down, so everything in it is symmetrical */
 slab(bores(rr(HW,HL,.3),1),HB,ROOF,a,.02);slab(holed(rr(1.6,HL-.1,.3),...vh()),ROOF,ROOF+.1,M("steel",{color:"#aab0b3",roughness:.5}));slab(rr(HW,HL,.3),ROOF-.02,6.12,a,0,1);slab(rr(HW+.2,HL,.3),6.1,6.25,a,.02);slab(holed(rr(HW+.2,HL,.3),rr(HW,HL-.2,.2,new T.Path())),6.2,CAMY,a);
 const w=new T.Shape();w.moveTo(-HW,6.2);w.lineTo(HW,6.2);w.lineTo(HW,6.9);w.lineTo(.55,CAMY);w.lineTo(.2,CAMY);w.absarc(0,CAMY,.2,0,PI,true);w.lineTo(-.55,CAMY);w.lineTo(-HW,6.9);w.closePath();for(const z of[-5.02,-2.5,0,2.5,5.02])plate(w,z-.2,z+.2,a,.02);
 for(const z of CYL)for(const s of[-1,1]){const q=z-s*VO;pipe(port(s,q),.28,M("dark",{color:s<0?"#50626d":"#6a5148",metalness:.4,side:T.DoubleSide}));const f=add(new T.CylinderGeometry(.44,.44,.1,28),a,s*(HW+.03),5.75,q);f.rotation.z=PI/2;add(new T.CircleGeometry(.29,28).rotateY(s*PI/2),M("hole"),s*(HW+.085),5.75,q);post(.075,.075,5.75,6.6,M("brass"),0,q,16)}
 /* the holes for the spark plugs, leaning in from the exhaust side */
 for(const z of CYL){const c=add(new T.CylinderGeometry(.24,.24,.3,20),M("hole"),HW-.02,6.12-.45,z);c.rotation.z=-.95}
 const o=[[-HL,HB]];for(const z of[-3.75,-1.25,1.25,3.75]){o.push([z-1,HB],[z-1,ROOF]);for(const s of[-1,1]){const u=z+s*VO;o.push([u-.28,ROOF]);for(let i=0;i<=12;i++){const t=PI-i/12*PI;o.push([u+cos(t)*.28,ROOF+.55+sin(t)*.28])}o.push([u+.28,ROOF])}o.push([z+1,ROOF],[z+1,HB])}
 o.push([HL,HB],[HL,CAMY],[HL-.2,CAMY]);for(const z of[5.02,2.5,0,-2.5,-5.02]){if(z<5)o.push([z+.2,6.25]);if(z<5)o.push([z+.2,CAMY-.2]);else o.push([z+.13,CAMY-.2]);o.push([z-.2,CAMY-.2]);if(z>-5)o.push([z-.2,6.25])}o.push([-HL,CAMY-.2]);
 section(o,cutM(HB2),false);for(const z of[0,2.5]){section(rect(z-.3,z+.3,5.1,5.95),water(),!!z);ahead(.006);if(z){P.faces[P.faces.length-2].position.x=.006}}
 for(const z of CYL){section(rect(-z-.09,-z+.09,5.2,5.95),water(),false);ahead(.006)}for(const s of[-1,1]){section(rect(s*5.07-.13,s*5.07+.13,5.1,5.95),water(),false);ahead(.006)}
 /* where the hot water leaves for the radiator */
 const t=add(new T.CylinderGeometry(.34,.4,.45,28).rotateX(PI/2),a,1.35,5.6,HL+.2);t.castShadow=true}
const valve=c=>{lathe([[.001,-.05],[.34,-.05],[.36,-.02],[.36,.01],[.28,.07],[.13,.2],[.075,.42],[.07,2.36],[.001,2.36]],M("steel"),36);lathe([[.345,-.052],[.001,-.052]],M(c,{side:T.DoubleSide}),36);lathe([[.283,.071],[.133,.202],[.079,.42]],M(c,{side:T.DoubleSide}),36)};
begin("valveIn","valves");four(()=>valve("blue"));begin("valveEx","valves");four(()=>valve("orange"));
begin("springs","valves");{const pts=[];for(let i=0;i<=110;i++){const t=i/110,a=t*PI*2*5.5;pts.push(V(cos(a)*.24,t,sin(a)*.24))}const geo=new T.TubeGeometry(new T.CatmullRomCurve3(pts),170,.042,7);P.sub=[];
 for(let i=0;i<4;i++)for(const s of[1,-1])P.sub.push(sub(0,0,CYL[i]+s*VO,g=>{g.userData={i,s};g.coil=add(geo,M("steel",{color:"#aeb6ba"}));post(.33,.33,-.05,.02,M("forged"),0,0,28);g.cap=new T.Group();g.add(g.cap);post(.31,.31,.02,.14,M("steel"),0,0,28,g.cap);post(.24,.3,-.06,.03,M("forged"),0,0,24,g.cap)}))}
const camShape=(()=>{const a=[],n=80;for(let i=0;i<n;i++){const f=(i/n*2-1)*PI,w=CW*D,u=f/w,on=abs(u)<1,p=CB+(on?LIFT*(1-u*u)**2:0),d=on?-4*LIFT*u*(1-u*u)/w:0;/* a flat follower touches the cam here */a.push([p*sin(f)+d*cos(f),p*cos(f)-d*sin(f)])}return a})();
begin("cam","cam");{const s=M("steel"),f=M("forged");rod(.16,-5.2,6.1,s);for(const z of[-5.02,-2.5,0,2.5,5.02])rod(.19,z-.17,z+.17,s);
 /* each lobe is turned so that its nose points down at the valve at the right moment */
 CYL.forEach((z,i)=>{for(const[e,c,k]of[[1,INC,"blue"],[-1,EXC,"orange"]]){const l=plate(poly(camShape),-.2,.2,s,.02);l.position.z+=z+e*VO;l.rotation.z=PI+(c+LATE[i])/2*D;rod(.3,z+e*VO-.27,z+e*VO-.2,M(k))}});
 const h=[];for(let i=0;i<5;i++){const a=i*PI*.4+.94;h.push(disc(.2,new T.Path(),cos(a)*.6,sin(a)*.6))}plate(holed(gear(1,40,.05),...h),TB-.17,TB+.17,f);rod(.24,TB+.1,TB+.26,s);P.mark=add(new T.CylinderGeometry(.09,.09,.06,20).rotateX(PI/2),M("yellow"),0,.8,TB+.18)}
begin("cover","cover",1);{const c=M("cover");slab(holed(rr(HW+.24,HL+.02,.34),rr(HW,HL-.2,.2,new T.Path())),CAMY,CAMY+.13,c,.02);slab(holed(rr(HW+.08,HL-.1,.4),rr(HW-.04,HL-.22,.3,new T.Path())),CAMY+.1,TOP-.1,c);slab(rr(HW+.08,HL-.1,.4),TOP-.14,TOP,c,.06);
 for(let i=0;i<6;i++)add(new T.BoxGeometry(.08,.07,5.4),c,-1.2+i*.48,TOP+.02,-1.9);
 const l=tex(512,200,(x,w,h)=>{x.fillStyle="#fff";x.font="700 170px Fredoka,Lexend,system-ui,sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText("yerra",w/2,h*.44)}),m=add(new T.PlaneGeometry(3,1.17).rotateX(-PI/2).rotateY(PI/2),M("white",{transparent:true}),-.1,TOP+.01,2.55);m.material.map=l;m.castShadow=false;
 post(.34,.34,TOP,TOP+.2,M("black"),0,4.6);post(.4,.4,TOP+.14,TOP+.26,M("black"),0,4.6,10);
 for(const s of[-1,1])for(let z=-4.6;z<5;z+=2.3)hex(.09,CAMY+.13,CAMY+.23,M("steel"),s*(HW+.12),z);
 section([[0,TOP-.14],[HL-.22,TOP-.14],[HL-.22,CAMY],[HL+.02,CAMY],[HL+.02,CAMY+.13],[HL-.1,CAMY+.13],[HL-.1,TOP],[0,TOP]],cutM())}
const LEAN=-.95,plugAt=(z,f)=>sub(.42,ROOF+.02,z,g=>{g.rotation.z=LEAN;f(g)});
begin("plugs","plugs");P.sub=CYL.map(z=>plugAt(z,()=>{lathe([[.001,0],[.045,0],[.045,.05],[.085,.07],[.12,.07],[.12,.54],[.19,.58],[.19,.62]],M("steel",{side:T.DoubleSide}),24);for(let i=0;i<8;i++)add(new T.TorusGeometry(.12,.013,6,20).rotateX(PI/2),M("steel"),0,.11+i*.055,0);hex(.19,.6,.84,M("steel"),0,0);lathe([[.13,.84],[.12,1.02],[.1,1.07],[.11,1.12],[.1,1.17],[.11,1.22],[.09,1.52],[.001,1.52]],M("white"),24);post(.05,.05,1.52,1.68,M("brass"));add(new T.BoxGeometry(.13,.03,.05),M("steel"),.05,-.07,0);add(new T.BoxGeometry(.03,.14,.05),M("steel"),.1,0,0)}));
begin("coils","plugs",1);for(const z of CYL)plugAt(z,()=>{post(.15,.17,1.3,2.3,M("black"));add(ext(rr(.32,.34,.1),.5,.04).rotateX(-PI/2),M("black"),0,2.3,0);add(new T.BoxGeometry(.24,.2,.26),M("green"),0,2.62,.38)});

/* ---- the front: timing belt, pumps, drive belt and alternator ---- */
begin("timing","timing",1);const timingAt=beltOn([{x:0,y:0,r:.53},{x:.75,y:3.7,r:.38},{x:0,y:CAMY,r:1.03}],TB);rod(.38,TB-.18,TB+.18,M("steel"),null,.75,3.7);rod(.14,TB-.5,TB+.24,M("forged"),null,.75,3.7,6);
begin("oilpump","oilpump",1);{const a=M("alu",{color:"#aeb5b8"});plate(holed(disc(.95),disc(.26,new T.Path())),HL,HL+.3,a,.03);for(let i=0;i<5;i++){const t=i*PI*.4+.3;rod(.07,HL+.28,HL+.36,M("steel"),null,cos(t)*.8,sin(t)*.8,6)}plate(holed(gear(.5,9,.12),disc(.24,new T.Path())),HL+.28,HL+.34,M("brass"));
 pipe([[-.55,-.6,HL+.14],[-.7,-1.2,HL-.1],[-.7,-1.75,4.4],[-.7,-2,3.2]],.12,a,14);post(.42,.3,-2.3,-1.98,a,-.7,3.2,28);post(.4,.4,-2.33,-2.29,M("copper"),-.7,3.2,28)}
begin("pump","pump",1);{const a=M("alu",{color:"#b9c0c3"});sub(0,2.9,0,()=>{plate(holed(disc(.62)),HL,HL+.24,a,.03);rod(.4,HL+.2,HL+.34,a);rod(.12,HL+.3,AB+.1,M("steel"));P.turn=sub(0,0,0,()=>{plate(disc(.75),AB-.2,AB+.2,M("dark"),.02);for(let i=0;i<4;i++)rod(.08,AB+.2,AB+.26,M("steel"),null,cos(i*PI/2)*.35,sin(i*PI/2)*.35,6);rod(.16,AB+.18,AB+.3,M("steel"))})});
 pipe([[-.5,2.9,HL+.16],[-1.2,2.75,HL+.25],[-1.5,2.4,HL+.7]],.26,a);
 /* the paddle wheel that pushes the water, inside the block */
 }
begin("pulley","aux");plate(holed(disc(.8),disc(.21,new T.Path())),AB-.22,AB+.22,M("dark"),.03);plate(holed(disc(.6),disc(.45,new T.Path())),AB+.2,AB+.25,M("iron"));rod(.3,AB+.2,AB+.4,M("steel"),null,0,0,6);add(new T.BoxGeometry(.07,.28,.03),M("yellow"),0,.63,AB+.255);
begin("aux","aux",1);const auxAt=beltOn([{x:0,y:0,r:.82},{x:2.9,y:1.2,r:.42},{x:0,y:2.9,r:.77}],AB);
begin("alternator","alternator",1);{const a=M("alu"),X=2.9,Y=1.2;sub(X,Y,0,()=>{rod(.72,4.3,4.75,a);rod(.72,5.35,5.8,a);rod(.76,4.72,5.38,M("iron"));for(let i=0;i<14;i++){const t=i/14*2*PI;for(const z of[4.5,5.6]){const b=add(new T.BoxGeometry(.05,.2,.3),M("hole"),cos(t)*.72,sin(t)*.72,z);b.rotation.z=t}}for(let i=0;i<8;i++){const t=i/8*2*PI;const s=rod(.12,5.79,5.82,M("copper"),null,cos(t)*.45,sin(t)*.45,16);s.castShadow=false}
  P.turn=sub(0,0,0,()=>{rod(.1,5.7,AB+.2,M("steel"));plate(disc(.4),AB-.2,AB+.2,M("dark"),.02);rod(.16,AB+.18,AB+.3,M("steel"),null,0,0,6);add(new T.BoxGeometry(.05,.14,.02),M("yellow"),0,.27,AB+.205)});rod(.12,4.12,4.32,M("brass"),null,.3,.2);box(.5,.3,.3,M("black"),-.2,-.2,4.2)});
 box(1,.3,.5,a,2.15,.35,5.05);box(.9,.24,.4,a,2.2,1.85,5.05)}

/* ---- the back: flywheel, clutch and starter ---- */
begin("flywheel","flywheel");{const h=[];for(let i=0;i<6;i++){const a=i*PI/3+.3;h.push(disc(.11,new T.Path(),cos(a)*.38,sin(a)*.38))}plate(holed(gear(2.05,108,.08),disc(1.85,new T.Path())),-6,-5.78,M("steel"));plate(holed(disc(1.9),...h),-6.05,-5.74,M("iron"),.03);plate(holed(disc(1.62),disc(.7,new T.Path())),-6.07,-6.04,M("steel",{roughness:.35}))}
begin("clutch","clutch");{const s=M("steel");P.disc=1;plate(holed(disc(1.5),disc(.9,new T.Path())),-6.2,-6.08,M("copper",{color:"#8a5a3a",roughness:.9,metalness:.1}));plate(holed(disc(.95),disc(.2,new T.Path())),-6.17,-6.11,s);for(let i=0;i<4;i++){const t=i*PI/2+.4;const b=add(new T.CylinderGeometry(.13,.13,.3,14),M("yellow"),cos(t)*.6,sin(t)*.6,-6.16);b.rotation.z=t}
 plate(holed(disc(1.52),disc(.95,new T.Path())),-6.42,-6.22,M("iron"),.02);
 plate(holed(disc(1.72),disc(1.1,new T.Path())),-6.62,-6.4,M("forged"),.04);for(let i=0;i<6;i++){const t=i*PI/3;add(new T.BoxGeometry(.4,.4,.5),M("forged"),cos(t)*1.62,sin(t)*1.62,-6.3).rotation.z=t;rod(.09,-6.7,-6.6,s,null,cos(t)*1.55,sin(t)*1.55,6)}
 for(let i=0;i<16;i++){const t=i/16*2*PI,w=poly([[.42,-.05],[1.15,-.17],[1.15,.17],[.42,.05]]);const f=add(ext(w,.05),s,0,0,0);f.rotation.z=t;f.position.z=-6.66}}
begin("starter","starter",1);{const a=M("dark",{color:"#3a464b"});sub(-2.42,.75,0,()=>{rod(.42,-5,-3.1,a);rod(.36,-3.12,-2.98,M("alu"));rod(.44,-5.35,-4.98,M("alu"));rod(.12,-6.1,-5.3,M("steel"));plate(gear(.4,20,.08),-6.02,-5.76,M("brass"));sub(-.1,.62,0,()=>{rod(.25,-4.9,-3.6,M("copper"));rod(.2,-3.62,-3.5,M("black"));rod(.07,-3.5,-3.3,M("brass"),null,0,.08)})})}

/* ---- the sides: oil filter, inlet manifold, exhaust and catalytic converter ---- */
const side=(r0,r1,x0,x1,y,z,m,n=36)=>{const o=add(new T.CylinderGeometry(r1,r0,x1-x0,n),m,(x0+x1)/2,y,z);o.rotation.z=-PI/2;return o};
begin("filter","filter",1);side(.36,.36,1.88,2.05,.55,1.5,M("alu"));side(.52,.52,2.05,3.1,.55,1.5,M("white",{color:"#e9e4d2"}));side(.52,.4,3.1,3.24,.55,1.5,M("white",{color:"#e9e4d2"}));side(.53,.53,2.3,2.7,.55,1.5,M("cover"));side(.3,.3,3.2,3.3,.55,1.5,M("dark"),6);
const PX=-4.1,PY=6.7,run=z=>[[-HW-.1,5.75,z],[-2.5,5.8,z],[-3.3,5.75,z],[-3.95,5.95,z],[-4.1,6.5,z]];
begin("intake","intake",1);{const a=M("dark",{color:"#3b454a"}),g=M("alu");for(const z of CYL){const q=z+VO;pipe(run(q),.35,a);box(.14,.9,1,g,-HW-.17,5.75,q,.03);for(const s of[-1,1]){const b=side(.08,.08,-HW-.32,-HW-.2,5.75+s*.32,q+.36*s,M("steel"),6)}
  const i=sub(-2.55,6.3,q,g=>{g.rotation.z=.45;post(.09,.12,-.35,.15,M("brass"),0,0,18);post(.14,.14,.12,.5,M("green"),0,0,18)})}
 rod(.62,-4.2,4.8,a,null,PX,PY,40);for(const z of[-4.2,4.8]){const e=add(new T.SphereGeometry(.62,32,16),a,PX,PY,z);e.scale.z=.35}for(let z=-3.6;z<4.6;z+=.9)add(new T.TorusGeometry(.63,.035,8,40),a,PX,PY,z);
 rod(.14,-3.7,4.7,M("steel",{color:"#c9ced1"}),null,-2.78,6.86);
 rod(.42,4.9,5.7,g,null,PX,PY);add(new T.CylinderGeometry(.44,.44,.9,32,1,true).rotateX(PI/2),g,PX,PY,6);P.fly=add(new T.CylinderGeometry(.4,.4,.03,32).rotateX(PI/2),M("brass"),PX,PY,6.25);box(.4,.5,.5,M("black"),PX+.62,PY,6)}
const CX=3.35,CZ=-1.1,ex=(z,i)=>[[HW+.1,5.75,z],[2.4,5.7,z],[2.95,5.2,mix(z,CZ,.12)],[3.2,4.4,mix(z,CZ,.55)],[CX,3.3,CZ+(1.5-i)*.2]];
begin("exhaust","exhaust",1);{const m=M("pipe");CYL.forEach((z,i)=>{const q=z-VO;pipe(ex(q,i),.31,m);box(.14,.9,.95,M("iron"),HW+.17,5.75,q,.03);for(const s of[-1,1])side(.08,.08,HW+.22,HW+.32,5.75+s*.32,q-.34*s,M("steel"),6)});post(.42,.62,2.75,3.45,m,CX,CZ,32);post(.55,.55,2.62,2.76,M("iron"),CX,CZ,32)}
begin("cat","exhaust",1);{const m=M("steel",{color:"#b9b3a6",roughness:.35});post(.55,.55,2.48,2.62,M("iron"),CX,CZ,32);post(.72,.4,2.05,2.5,m,CX,CZ,36);post(.72,.72,.45,2.06,m,CX,CZ,36);post(.38,.72,0,.46,m,CX,CZ,36);for(const y of[.62,1.9])add(new T.TorusGeometry(.73,.04,8,40).rotateX(PI/2),m,CX,y,CZ);post(.36,.36,-.7,.05,M("pipe"),CX,CZ,28);post(.55,.55,-.82,-.68,M("iron"),CX,CZ,28);
 const s=add(new T.CylinderGeometry(.09,.09,.5,12),M("brass"),CX+.62,2.3,CZ);s.rotation.z=-1}

/* ---- the bench and the stand ---- */
bench(21,26,4.6,8.4,0,8);P=K.on(still);const arms=[];for(const s of[-1,1]){const y=M("yellow",{roughness:.45});for(const z of[-2.5,2.5]){const a=[add(new T.BoxGeometry(.34,3.5,.6),y,s*2.12,BENCH+1.75,z),add(new T.BoxGeometry(1.2,.14,1),y,s*2.3,BENCH+.1,z)];if(s>0)arms.push(...a)}}

/* ---- what only the see-through view shows: a radiator, its hoses and a battery ---- */
const only=(f)=>{const g=new T.Group();root.add(g);g.visible=false;P=K.on(g);f();return g};
const RZ=9.6,TOPH=[[1.35,5.6,HL+.4],[1.5,5.7,6.6],[2.2,5.6,8],[2.6,5.2,RZ-.4]],BOTH=[[-2.6,-.4,RZ-.4],[-2.6,.2,8.4],[-2.1,1.9,7],[-1.5,2.4,HL+.7]];
const EXTRA={cool:only(()=>{const a=M("alu"),b=M("black");box(7.4,.7,.9,b,0,5.5,RZ);box(7.4,.7,.9,b,0,-.8,RZ);box(6.9,5.7,.4,M("dark",{color:"#59666b"}),0,2.35,RZ,.02);for(let i=0;i<19;i++)add(new T.BoxGeometry(.07,5.6,.5),a,-3.4+i*.378,2.35,RZ);for(let i=0;i<22;i++)add(new T.BoxGeometry(6.9,.03,.46),a,0,-.3+i*.25,RZ);pipe(TOPH,.27,b);pipe(BOTH,.27,b)}),
 elec:only(()=>{box(2,2,3.2,M("black"),-7,BENCH+1,2.2);box(2.04,.4,3.24,M("cover"),-7,BENCH+2.05,2.2);for(const[z,m]of[[1.2,"dark"],[3.2,"orange"]]){post(.16,.14,BENCH+2.2,BENCH+2.5,M("steel"),-7,z);post(.24,.24,BENCH+2.2,BENCH+2.28,M(m),-7,z)}})};

/* ---- where every part goes on the bench. The bench is seen from the exhaust side, so along (a) runs from the front of the
   engine to the back and near (b) towards you. Each part is measured, and the rows below are filled from left to right ---- */
const Q=PI/2,GO={
 cover:{d:[0,2,0],e:[0,7.4,0]},coils:{d:[2,1.6,0],e:[4.6,4.6,0]},plugs:{d:[1.8,1.3,0],e:[3.2,3,0]},intake:{d:[-2,0,0],e:[-3.4,1.6,0]},exhaust:{d:[2,0,0],e:[5,.2,0]},cat:{d:[2,0,0],e:[5,-1.2,0]},
 aux:{d:[0,0,2],a:2,r:[-Q,0,0],e:[0,0,7]},pulley:{d:[0,0,2],a:2,r:[-Q,0,0],e:[0,0,5.4]},alternator:{d:[1,0,1],a:2,e:[2.4,0,3]},pump:{d:[0,0,1.6],r:[-Q,0,0],e:[0,0,4]},timing:{d:[0,0,1.6],a:3,r:[-Q,0,0],e:[0,0,2.8]},
 starter:{d:[-1.6,0,0],a:3,e:[-3,-.6,0]},filter:{d:[1.4,0,0],r:[0,0,Q],e:[3,-.6,0]},clutch:{d:[0,0,-1.6],a:3,r:[-Q,0,0],e:[0,0,-4.6]},flywheel:{d:[0,0,-1.6],a:3,r:[-Q,0,0],e:[0,0,-2.6]},
 cam:{d:[0,1.8,0],e:[0,5.6,0]},head:{d:[0,2.4,0],e:[0,3,0]},springs:{d:[0,1,0],e:[0,4.5,0]},valveIn:{d:[0,-.02,0],e:[0,1.9,0]},valveEx:{d:[0,-.02,0],e:[0,1.9,0]},gasket:{d:[0,1.8,0],a:3,e:[0,1.1,0]},
 sump:{d:[0,-.6,0],a:0,e:[0,-4.6,0]},oilpump:{d:[0,-.3,1.4],a:0,r:[0,Q,0],e:[0,-1,2.2]},pistons:{d:[0,4,0],a:3,e:[4.4,.9,0]},rods:{d:[0,4,0],a:3,r:[0,0,Q],e:[4.4,-.9,0]},crank:{d:[0,-.6,0],a:0,e:[0,-2.6,0]},caps:{d:[0,-.6,0],a:0,e:[0,-3.4,0]},block:{d:[0,0,0],a:0,e:[0,0,0]}};
/* [first along, last along, near edge of the first row, parts in order] */
const WIDE=[[-23,-7.6,-7.6,["intake","cover","head","sump","valveIn","valveEx","springs"]],[-7,7,4,["cam","crank","pistons","caps","alternator","starter","pump","oilpump"]],[7.6,23,-7.6,["exhaust","cat","gasket","timing","pulley","filter","aux","flywheel","clutch","rods","plugs","coils"]]];
const TALL=[[-6.3,6.3,4.2,["cam","crank","sump","head","cover","pistons","caps"]],[7,21.6,-6,["intake","exhaust","cat","gasket","timing","pump","filter","aux","flywheel","clutch","rods","starter","alternator","oilpump","pulley","valveIn","valveEx","springs","plugs","coils"]]];
const PLACE={};{timingAt(0);auxAt(0);const S={};for(const p of list){const L=GO[p.id];PLACE[p.id]={a:2,r:[0,0,0],...L,w:[0,0],t:[0,0]};p.g.updateMatrixWorld(true)}
 /* before anything is measured, put the springs at the length they have on the bench */
 for(const g of parts.springs.sub){g.coil.scale.y=.75;g.cap.position.y=.75}
 for(const p of list){const q=p.g.quaternion;q.setFromEuler(new T.Euler(...PLACE[p.id].r,"YXZ"));p.g.updateMatrixWorld(true);const s=new T.Box3().setFromObject(p.g).getSize(V(0,0));S[p.id]=[s.z,s.x];q.identity();p.g.updateMatrixWorld(true)}
  for(const[k,R]of[["w",WIDE],["t",TALL]])for(const[a0,a1,b0,ids]of R){let row=[],a=a0,b=b0;const flush=()=>{if(!row.length)return;const deep=max(...row.map(i=>S[i][1])),gap=(a1-a+.7)/(row.length+1);let x=a0+gap;for(const i of row){PLACE[i][k]=[b+deep/2,-(x+S[i][0]/2)];x+=S[i][0]+gap}b+=deep+.7;row=[];a=a0};
  for(const i of ids){if(row.length&&a+S[i][0]>a1)flush();row.push(i);a+=S[i][0]+.7}flush()}}

/* ---- gas in the cylinders: every speck's place depends only on the crank angle ---- */
const NC=75,N=NC*4,gas=new T.InstancedMesh(new T.SphereGeometry(.042,8,6),new T.MeshBasicMaterial({toneMapped:false}),N),specks=[];{let s=99;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<N;i++){const a=r()*PI,q=sqrt(r())*.9;specks.push({z:cos(a)*q,x:-sin(a)*q*.85+.08,h:r(),i:62+r()*150,o:495+r()*165,f:r()<.2,j:r()*6.3,k:(r()-.5)*.34,l:(r()-.5)*.34})}}gas.frustumCulled=false;gas.setColorAt(0,new T.Color());gas.visible=false;root.add(gas);
const INC3=CYL.map(z=>curve([...run(z+VO).slice(0,3).reverse(),...port(-1,z+VO).slice(0,4).reverse()])),EXC3=CYL.map((z,i)=>curve([...port(1,z-VO),...ex(z-VO,i).slice(1,3)]));
const flames=CYL.map(()=>spr("#ff9a2e")),sparks=CYL.map(()=>spr("#cfe8ff",{depthTest:false})),flash=new T.PointLight("#ffa04a",0,7,1.5);root.add(flash);
const v=V(0,0),v2=V(0,0),qq=new T.Quaternion(),one=V(1,1,1),zero=V(0,0,0);
const drawGas=(TH,t)=>{let glow=0;for(let c=0;c<4;c++){const th=at(c,TH),crown=pinY(th)+CROWN+.05,Z=CYL[c];for(let i=0;i<NC;i++){const n=c*NC+i,s=specks[n];let show=1;v.set(s.x,mix(crown,ROOF-.07,s.h),Z+s.z+sin(t*2+s.j)*.02);
  if(th<s.i){const u=(th-s.i+60)/45;if(u<0)show=0;else if(u<1){INC3[c].getPoint(u,v);v.y+=s.k;v.z+=s.l}else{INC3[c].getPoint(1,v2);v.lerpVectors(v2,v,ease((th-s.i+15)/15))}}
  else if(th>s.o){const u=(th-s.o)/15;EXC3[c].getPoint(clamp((u-1)/3),v2);if(u<1)v.lerp(v2,ease(u));else if(u<4){v.copy(v2);v.y+=s.k;v.z+=s.l}else show=0}
  const tb=350+hypot(s.x,s.z)*42;if(th<tb)cc.copy(s.f?col.fuel:col.air);else{const u=th-tb;u<45?cc.copy(col.hot).lerp(col.fire,u/45):cc.copy(col.fire).lerp(col.ash,clamp((u-45)/80))}
  gas.setColorAt(n,cc);gas.setMatrixAt(n,m4.compose(v,qq.identity(),show?one:zero))}
 const f=th>350&&th<470?th-350:-1,F=flames[c],k=sparks[c];F.visible=f>=0;if(f>=0){const a=f<30?f/30:1-(f-30)/90;F.position.set(.12,mix(ROOF,crown,.35),Z);F.scale.set(.5+min(f,45)*.045,.5+min(f,60)*.03,1);F.material.opacity=a*.95;if(a>glow){glow=a;flash.position.set(.8,4.7,Z)}}
 k.visible=th>338&&th<354;k.position.set(.42,ROOF-.02,Z);k.scale.setScalar(.6+.3*sin(th*3))}
 flash.intensity=glow*26;gas.instanceMatrix.needsUpdate=true;gas.instanceColor.needsUpdate=true};

/* ---- the see-through view: specks that flow along the pipes of one system ----
   Each path is a list of points; way gives the colour along it, from 0 to 1 */
const HOTC=new T.Color("#ff5a3c"),COOLC=new T.Color("#3fa9ff"),OILC=new T.Color("#ffb21f"),ELC=new T.Color("#ffe24a"),CLEAN=new T.Color("#8fe0a0"),GREY=new T.Color("#b9a79c"),two=(a,b,k0=0,k1=1)=>t=>cc.copy(a).lerp(b,clamp((t-k0)/(k1-k0)));
const COOLP=s=>[[0,2.9,HL-.2],[s*1.25,2.7,4.6],[s*1.3,2.5,1],[s*1.3,2.7,-2.6],[s*1.2,3.6,-4.7],[s*1.2,4.8,-4.7],[s*1.1,5.5,-3.4],[s*.9,5.6,-.5],[mix(1.35,s*.9,.4),5.6,3],...TOPH],RADP=x=>[[2.6,5.2,RZ-.4],[2.4,5.5,RZ],[x,5.3,RZ],[x,2.4,RZ],[x,-.5,RZ],[-2.4,-.7,RZ],...BOTH,[-.5,2.9,HL+.16],[0,2.9,HL-.2]];
const BAT=[-7,BENCH+2.5,3.2],SYS={
 air:{only:["intake","valveIn","valveEx","pistons"],speed:.34,p:[...CYL.map(z=>({n:34,w:two(col.air,col.air),p:[[PX,PY,8.4],[PX,PY,6],[PX,PY,z+VO+.9],[PX,PY-.1,z+VO],...run(z+VO).slice(0,4).reverse(),...port(-1,z+VO).slice(0,4).reverse(),[0,4.7,z+VO]],r:.24})),...CYL.map(z=>({n:14,w:()=>cc.copy(col.fuel),r:.05,p:[[-2.78,6.86,4.7],[-2.78,6.86,mix(4.7,z+VO,.5)],[-2.78,6.86,z+VO+.1],[-2.7,6.6,z+VO],[-2.45,6.05,z+VO],[-1.75,5.75,z+VO],[-.4,5.65,z+VO],[0,4.9,z+VO]]}))]},
 exh:{only:["exhaust","cat","valveEx","valveIn","pistons"],speed:.3,p:CYL.map((z,i)=>({n:44,r:.2,w:t=>t<.62?cc.copy(col.fire).lerp(GREY,t/.62):cc.copy(GREY).lerp(CLEAN,clamp((t-.7)/.14)),p:[[0,4.7,z-VO],...port(1,z-VO),...ex(z-VO,i).slice(1),[CX,2.6,CZ],[CX,1.3,CZ],[CX,.2,CZ],[CX,-.7,CZ],[CX,-1.8,CZ]]}))},
 cool:{only:["pump","aux","pulley","alternator"],speed:.12,p:[...[-1,1].map(s=>({n:110,r:.2,w:two(COOLC,HOTC,.12,.7),p:COOLP(s)})),...[-2.9,-1.45,0,1.45].map(x=>({n:46,r:.12,w:two(HOTC,COOLC,.2,.55),p:RADP(x)}))]},
 oil:{only:["sump","oilpump","filter","crank","cam","caps"],speed:.2,p:[{n:60,r:.07,w:()=>cc.copy(OILC),p:[[-.7,-2.2,3.2],[-.7,-1.75,4.4],[-.6,-.8,HL+.1],[0,.75,HL+.15],[1.4,.6,HL-.3],[1.95,.6,3.6],[2.1,.55,1.7],[2.7,.75,1.5],[2.7,.3,1.5],[1.9,.55,1.35],[1.4,.95,1.2]]},
  ...MAIN.map(z=>({n:26,r:.06,w:()=>cc.copy(OILC),p:[[1.4,.95,1.2],[1.4,.95,mix(1.2,z,.6)],[1.35,.95,z],[.6,.6,z],[.1,.3,z+.3],[-.2,-.7,z+.5],[-.2,-1.9,z+.4]]})),...[-5.02,-2.5,0,2.5,5.02].map(z=>({n:34,r:.06,w:()=>cc.copy(OILC),p:[[1.4,.95,1.2],[1.4,1.2,-4],[1.4,4,-5.1],[1.2,7,-5.1],[.3,7.7,-5],[.1,7.95,mix(-5,z,.5)],[.1,7.95,z],[-.6,7.2,z],[-1.35,6.3,z],[-1.45,4,z],[-1.4,0,z],[-1,-1.9,z]]}))]},
 elec:{only:["alternator","starter","plugs","coils","aux","pulley","flywheel"],speed:.45,p:[{n:46,r:.02,w:()=>cc.copy(ELC),p:[[2.9,1.5,4.1],[2.6,-1,4],[1.6,-3.1,4.4],[-3,-3.2,4.6],[-6,-2.6,4.2],BAT]},{n:34,r:.02,w:()=>cc.copy(HOTC),p:[BAT,[-6,-.2,1.6],[-4,1.6,-1.4],[-2.6,1.5,-3.2],[-2.45,.75,-4]]},
  ...CYL.map(z=>({n:30,r:.02,w:two(ELC,col.air,.7,1),p:[BAT,[-5.4,3,3.6],[-2.4,9.2,4.6],[1.2,9.6,mix(4.6,z,.6)],[2.7,8,z],[2.55,6.6,z],[1.1,5.5,z],[.42,ROOF,z]]}))]}};
let FN=0;for(const k in SYS)FN=max(FN,SYS[k].p.reduce((s,p)=>s+p.n,0));const flow=new T.InstancedMesh(new T.SphereGeometry(.085,8,6),new T.MeshBasicMaterial({toneMapped:false,transparent:true,depthTest:false}),FN);flow.setColorAt(0,new T.Color());flow.frustumCulled=false;flow.visible=false;flow.renderOrder=5;root.add(flow);
/* a faint line along each path, so that the way round can be followed */
for(const k in SYS){const y=SYS[k],m=new T.MeshBasicMaterial({color:k==="air"?"#4db4ff":k==="exh"?"#ff9a5a":k==="cool"?"#7cc4ff":"#ffd24a",transparent:true,opacity:k==="elec"?.55:.2,depthWrite:false});y.g=new T.Group();y.g.visible=false;root.add(y.g);y.p.forEach((p,j)=>{const c=curve(p.p),n=160;p.at=c.getSpacedPoints(n);p.len=c.getLength();if(k==="elec"||k==="oil"){const o=new T.Mesh(new T.TubeGeometry(c,80,k==="elec"?.055:.07,8,false),m);y.g.add(o)}p.s=Array.from({length:p.n},(_,i)=>[(i+((i*7919)%13)/26)/p.n,((i*5077)%97/97-.5)*2,((i*3331)%89/89-.5)*2])})}
const drawFlow=t=>{const y=SYS[st.sys];let n=0;for(const p of y.p)for(const s of p.s){let u=(s[0]+t*y.speed*9/p.len)%1;const f=u*160,i=f|0;v.lerpVectors(p.at[i],p.at[min(160,i+1)],f-i);v.x+=s[1]*p.r;v.y+=s[2]*p.r*.7;v.z+=s[2]*s[1]*p.r;p.w(u);flow.setColorAt(n,cc);const e=min(1,u*20,(1-u)*20);flow.setMatrixAt(n++,m4.compose(v,qq.identity(),v2.setScalar(e)))}while(n<FN)flow.setMatrixAt(n++,m4.compose(v,qq,zero));flow.instanceMatrix.needsUpdate=true;flow.instanceColor.needsUpdate=true};

/* ---- how it moves ---- */
const ZA=V(0,0,1),home=p=>ease(clamp(p.k/.3)),valveLift=(s,th,i=0)=>parts.cam.k>.02?0:lift(at(i,th),s<0?INC:EXC);
const pose=(p,th)=>{const a=p.asm;a.q.identity();a.p.set(0,0,0);const u=1-home(p);switch(p.id){
 case"crank":case"flywheel":case"clutch":case"pulley":a.q.setFromAxisAngle(ZA,-th*D);break;
 case"cam":a.p.set(0,CAMY,0);a.q.setFromAxisAngle(ZA,-th/2*D);break;
 /* on the bench the four pistons stand side by side at the same height */
 case"pistons":p.sub.forEach((g,i)=>g.position.y=mix(ROD,pinY(at(i,th)),u)-ROD);a.p.set(0,ROD,0);break;
 case"rods":p.sub.forEach((g,i)=>{const t=at(i,th);g.position.y=mix(ROD,pinY(t),u)-ROD;g.rotation.z=asin(THROW*sin(t*D)/ROD)*u});a.p.set(0,ROD,0);break;
 case"valveIn":case"valveEx":{const s=p.id==="valveIn"?-1:1;p.sub.forEach((g,i)=>g.position.y=-valveLift(s,th,i));a.p.set(0,ROOF-.004,-s*VO);break}
 case"springs":for(const g of p.sub){const l=p.k>.02?0:valveLift(-g.userData.s,th,g.userData.i),h=p.k>.02?.75:.76-l;g.coil.scale.y=h;g.cap.position.y=h}a.p.set(0,ROOF+1.52,0);break}
 return a};
const VIEWS={engine:fit=>({t:[0,2.9,.4],d:fit(7.6,8.2),az:.86,el:.2}),cut:fit=>({t:[0,3.1,-.1],d:fit(6.9,6.2),az:1.44,el:.1}),front:fit=>({t:[.6,3.4,4],d:fit(4.6,6.2),az:.3,el:.1}),back:fit=>({t:[.4,2.6,-3],d:fit(5,7.4),az:PI-.5,el:.16}),left:fit=>({t:[-1,2.9,.4],d:fit(7.8,8),az:-.95,el:.24}),
 bench:fit=>!st.tall?{t:[4.6,-1.5,0],d:fit(24.5,13.5),az:PI/2,el:.78}:{t:[11.4,-2.6,-7.4],d:fit(15.6,17.6),az:PI/2,el:1},exploded:fit=>({t:[.8,6.6,.6],d:fit(11,14),az:.86,el:.18}),
 air:fit=>({t:[-2,5.6,.8],d:fit(8,5.6),az:-.8,el:.3}),exh:fit=>({t:[1.6,2.7,-.6],d:fit(6.8,6),az:1.2,el:.16}),cool:fit=>({t:[0,2.6,2.6],d:fit(9.4,6.8),az:.98,el:.2}),oil:fit=>({t:[0,2.7,0],d:fit(6.8,6.4),az:1.1,el:.12}),elec:fit=>({t:[-2.4,2.6,.6],d:fit(8.8,8),az:-.5,el:.26})};
const X=finish({PLACE,VIEWS,pose,lift:3.4,pipe:[CX,-1.2,CZ],parent:{valveIn:"head",valveEx:"head",springs:"head"},
 each(th){timingAt(-th*D*.53);auxAt(-th*D*.82);parts.pump.turn.rotation.z=-th*D*.82/.77;parts.alternator.turn.rotation.z=-th*D*.82/.42;parts.intake.fly.rotation.y=mix(.2,1.35,st.flow);for(const a of arms)a.visible=st.cut>2;for(const k in EXTRA)EXTRA[k].visible=st.sys===k},
 gas(th,t,on){gas.visible=on;if(on)drawGas(th,t);else{for(const f of[...flames,...sparks])f.visible=false;flash.intensity=0}flow.visible=!!st.sys;for(const k in SYS)SYS[k].g.visible=st.sys===k;if(st.sys)drawFlow(t)}});
return Object.assign(X,{pinY,valveLift,at,CYL,system(k){st.sys=k||null;st.only=k?SYS[k].only:null;X.wake()}})};

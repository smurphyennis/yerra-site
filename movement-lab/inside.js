/* Movement lab: the bones and muscles inside the see-through athlete.
   MUSCLES lists each muscle as one or more strands: the bones it is fixed to, point by point, in that bone's own directions (x out from the
   middle, y up, z forward, metres for a player 1.80 m tall) and how thick it is. As the bones move the strands get longer or shorter, and
   a short muscle is drawn fatter, so what you see is worked out from the pose. MLINSIDE.length(rig,S,id,side) gives a muscle's length. */
((G)=>{"use strict";
const V=MLRIG.v;
const MUSCLES={
quads:[{r:.030,p:[["pelvis",.115,.05,.09],["thigh",.0,-.12,.066],["thigh",0,-.32,.058],["thigh",0,-.44,.056],["shin",0,-.065,.040]]},{r:.031,p:[["thigh",.055,-.06,.015],["thigh",.055,-.22,.034],["thigh",.034,-.38,.046],["thigh",.010,-.445,.054],["shin",.006,-.060,.041]]},{r:.028,p:[["thigh",-.018,-.13,.036],["thigh",-.038,-.30,.040],["thigh",-.030,-.39,.045],["thigh",-.008,-.445,.054],["shin",-.006,-.060,.041]]}],
hams:[{r:.028,p:[["pelvis",.082,-.055,.0],["thigh",.022,-.20,-.044],["thigh",.036,-.40,-.040],["shin",.038,-.05,-.024]]},{r:.029,p:[["pelvis",.066,-.055,-.004],["thigh",-.022,-.20,-.048],["thigh",-.034,-.40,-.042],["shin",-.030,-.07,-.016]]}],
glutes:[{r:.050,p:[["pelvis",.03,.065,-.042],["pelvis",.095,.005,-.062],["thigh",.050,-.055,-.042],["thigh",.040,-.14,-.012]]},{r:.040,p:[["pelvis",.07,.10,-.030],["pelvis",.128,.045,-.040],["thigh",.060,-.040,-.022],["thigh",.052,-.16,.002]]}],
abductors:[{r:.030,p:[["pelvis",.115,.115,.030],["pelvis",.150,.060,.040],["thigh",.058,-.030,.004]]}],
hipflex:[{r:.021,p:[["spine",.035,.03,.012],["pelvis",.072,.065,.075],["pelvis",.100,.0,.096],["thigh",-.012,-.075,.012]]},{r:.018,p:[["pelvis",.108,.095,.050],["pelvis",.110,.03,.090],["thigh",-.004,-.075,.016]]}],
adductors:[{r:.032,p:[["pelvis",.018,-.028,.066],["thigh",-.050,-.12,.004],["thigh",-.014,-.29,.002]]}],
calves:[{r:.030,p:[["thigh",-.026,-.425,-.030],["shin",-.030,-.10,-.046],["shin",-.014,-.23,-.042],["foot",0,-.020,-.052]]},{r:.027,p:[["thigh",.026,-.425,-.030],["shin",.032,-.10,-.042],["shin",.014,-.22,-.040],["foot",0,-.020,-.050]]},{r:.024,p:[["shin",.004,-.12,-.024],["shin",.002,-.27,-.036],["foot",0,-.020,-.048]]}],
shins:[{r:.019,p:[["shin",.026,-.06,.020],["shin",.020,-.20,.026],["shin",-.004,-.40,.030],["foot",-.016,-.026,.070]]}],
abs:[{r:.032,f:.55,p:[["chest",.036,.10,.108],["chest",.038,-.02,.106],["spine",.036,-.02,.104],["pelvis",.018,-.012,.098]]}],
obliques:[{r:.040,f:.5,p:[["chest",.128,.09,.040],["spine",.126,.05,.050],["pelvis",.098,.085,.088]]},{r:.036,f:.5,p:[["chest",.130,.06,-.005],["spine",.130,.02,.010],["pelvis",.125,.115,.040]]}],
back:[{r:.026,p:[["pelvis",.024,.05,-.040],["spine",.034,.0,-.052],["chest",.040,.10,-.074],["chest",.034,.30,-.060]]}],
pecs:[{r:.040,f:.6,p:[["chest",.018,.215,.104],["chest",.100,.225,.110],["ua1",-.004,-.075,.018]]},{r:.036,f:.6,p:[["chest",.020,.135,.112],["chest",.110,.175,.104],["ua1",-.004,-.085,.018]]}],
lats:[{r:.036,f:.6,p:[["pelvis",.030,.10,-.040],["chest",.108,.06,-.062],["chest",.146,.17,-.036],["ua1",-.012,-.065,-.004]]},{r:.034,f:.6,p:[["chest",.018,.02,-.068],["chest",.095,.13,-.086],["chest",.142,.20,-.044],["ua1",-.012,-.055,-.006]]}],
traps:[{r:.024,f:.7,p:[["neck",.018,.06,-.036],["chest",.070,.315,-.030],["chest",.165,.290,.010]]},{r:.026,f:.5,p:[["chest",.012,.26,-.078],["chest",.075,.27,-.070],["chest",.150,.280,-.020]]}],
delts:[{r:.024,p:[["chest",.145,.285,.066],["ua1",.016,-.006,.040],["ua1",.020,-.125,.008]]},{r:.026,p:[["chest",.200,.292,.040],["ua1",.040,-.030,.002],["ua1",.022,-.135,.002]]},{r:.024,p:[["chest",.160,.285,-.020],["ua1",.016,-.012,-.038],["ua1",.018,-.125,-.004]]}],
biceps:[{r:.024,p:[["chest",.172,.255,.076],["ua1",0,-.085,.030],["ua1",0,-.20,.030],["fa1",0,-.045,.016]]}],
triceps:[{r:.026,p:[["ua1",.0,-.02,-.026],["ua1",0,-.13,-.032],["ua1",0,-.235,-.026],["fa1",0,.014,-.026]]}],
forearms:[{r:.017,p:[["ua1",-.022,-.25,.002],["fa1",-.020,-.075,.012],["fa1",-.008,-.20,.012],["hand",-.012,-.01,.004]]},{r:.017,p:[["ua1",.024,-.245,.002],["fa1",.022,-.075,.004],["fa1",.012,-.20,.004],["hand",.010,-.01,.002]]}]};
const REST={};
const pts=(rig,S,st,s)=>{const q=s==="L"?1:-1,K=rig.H/1.8;return st.p.map(([b,x,y,z])=>{const B=S.B[["pelvis","spine","chest","neck"].includes(b)?b:b+s];return V.add(B.p,V.mv(B.R,[x*q*K,y*K,z*K]))})};
const run=p=>{let l=0;for(let i=1;i<p.length;i++)l+=V.len(V.sub(p[i],p[i-1]));return l};
// the length shown in the panel: the quadriceps by the two strands that cross only the knee, the deltoid by its front part, end to end
const length=(rig,S,id,s)=>{if(id==="delts"){const p=pts(rig,S,MUSCLES[id][0],s);return V.len(V.sub(p[2],p[0]))}const M=id==="quads"?MUSCLES[id].slice(1):MUSCLES[id];let l=0;for(const st of M)l+=run(pts(rig,S,st,s));return l/M.length};
const neutral=rig=>rig._n||(rig._n=rig.solve({py:rig.H*.53,saL:8,saR:8,eL:12,eR:12}));
/* ---- drawing ---- */
function make(rig){const X=THREE,group=new X.Group(),K=rig.H/1.8,N=neutral(rig),RI=15,SE=10,list=[];
 for(const id in MUSCLES)MUSCLES[id].forEach((st,n)=>{for(const s of"LR")list.push({id,s,st,L0:run(pts(rig,N,st,s))})});
 const nv=list.length*RI*(SE+1),pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),co=new Float32Array(nv*3),idx=[];
 list.forEach((m,k)=>{const o=k*RI*(SE+1);for(let i=0;i<RI-1;i++)for(let j=0;j<SE;j++){const a=o+i*(SE+1)+j,b=a+SE+1;idx.push(a,b,a+1,a+1,b,b+1)}});
 const g=new X.BufferGeometry();for(const[n,a]of[["position",pos],["normal",nor],["color",co]]){const b=new X.BufferAttribute(a,3);b.setUsage(X.DynamicDrawUsage);g.setAttribute(n,b)}g.setIndex(idx);
 const mm=new X.Mesh(g,new X.MeshStandardMaterial({vertexColors:true,roughness:.55,side:X.DoubleSide}));mm.frustumCulled=false;mm.castShadow=true;group.add(mm);
 const C=h=>{const c=new X.Color(h);return[c.r,c.g,c.b]},IDLE=C("#7d4a45"),PALE=C("#d9cdbd"),KIND={c:C("#ffb21a"),e:C("#b18cff"),i:C("#3fd98a"),pick:C("#ffffff")};
 // bones: simple shapes fixed to each bone
 const ivory=new X.MeshStandardMaterial({color:"#efe6d2",roughness:.7}),held=[];const hold=(b,mesh)=>{const h=new X.Group();h.matrixAutoUpdate=false;h.add(mesh);group.add(h);held.push([b,h]);return mesh};
 const lathe=(L,r,a,b)=>{const p=[];for(let i=0;i<=16;i++){const u=i/16,e=Math.max(Math.exp(-u*u*90)*a,Math.exp(-(1-u)*(1-u)*90)*b);p.push(new X.Vector2(i===0||i===16?.0005:r+e*(i===1||i===15?.92:1),-u*L))}return new X.LatheGeometry(p,12)};
 const M=(g,x=0,y=0,z=0,sx=1,sy=1,sz=1)=>{const m=new X.Mesh(g,ivory);m.position.set(x,y,z);m.scale.set(sx,sy,sz);return m},ball=new X.SphereGeometry(1,20,14);
 const top=rig.j.top[1]-rig.j.head[1];hold("head",M(ball,0,top*.62,-.006*K,.070*K,top*.37,.088*K));hold("head",M(ball,0,top*.34,.030*K,.050*K,top*.34,.056*K));hold("head",M(ball,0,top*.05,.046*K,.036*K,top*.11,.038*K));for(const q of[1,-1]){hold("head",M(ball,q*.045*K,top*.33,.048*K,.012*K,top*.045,.026*K));const j=hold("head",M(new X.CapsuleGeometry(.0075*K,.045*K,4,8),q*.042*K,top*.10,.018*K));j.rotation.x=.75}
 const dark=new X.MeshStandardMaterial({color:"#33414a",roughness:.9});for(const x of[-.028,.028]){const e=hold("head",M(ball,x*.82*K,top*.45,.068*K,.0155*K,.0145*K,.018*K));e.material=dark}
 const tor=(b,rx,rz,y,z,r,arc=Math.PI*2)=>{const c=[];for(let i=0;i<=28;i++){const a=arc*i/28-Math.PI/2+(Math.PI*2-arc)/2+Math.PI;c.push(new X.Vector3(Math.cos(a)*rx*K,(y-(1+Math.sin(a))*.028)*K,(z+Math.sin(a)*rz)*K))}const t=new X.Mesh(new X.TubeGeometry(new X.CatmullRomCurve3(c),40,r*K,6),ivory);hold(b,t)};
 [[.075,.055,.315],[.100,.072,.285],[.118,.084,.250],[.128,.092,.212],[.134,.097,.174],[.136,.098,.136],[.134,.094,.098],[.128,.086,.060]].forEach(([a,b,y],i)=>tor("chest",a,b,y,.012,.0052));
 hold("chest",M(new X.CapsuleGeometry(.012*K,.13*K,4,8),0,.20*K,.104*K,1.3,1,.6));
 for(const q of[1,-1]){const w=hold("pelvis",M(ball,q*.082*K,.055*K,.012*K,.024*K,.066*K,.072*K));w.rotation.set(-.15,0,q*-.35);const u=hold("pelvis",M(ball,q*.066*K,-.032*K,.026*K,.017*K,.036*K,.026*K));const pu=hold("pelvis",M(new X.CapsuleGeometry(.011*K,.07*K,4,8),q*.045*K,-.012*K,.066*K));pu.rotation.set(0,q*.55,Math.PI/2)}
 hold("pelvis",M(ball,0,.04*K,-.030*K,.042*K,.056*K,.020*K));
 for(const s of"LR"){const q=s==="L"?1:-1,L=rig.L;
  hold("thigh"+s,M(lathe(L["thigh"+s]*.985,.0125*K,.012*K,.022*K)));hold("thigh"+s,M(ball,0,0,0,.024*K,.024*K,.024*K));hold("thigh"+s,M(ball,q*.030*K,-.030*K,-.006*K,.020*K,.028*K,.020*K));hold("thigh"+s,M(ball,0,-L["thigh"+s]*.985,.046*K,.020*K,.024*K,.011*K));
  hold("shin"+s,M(lathe(L["shin"+s]*.97,.0105*K,.024*K,.010*K),0,-.012*K,.006*K));hold("shin"+s,M(lathe(L["shin"+s]*.90,.0055*K,.006*K,.008*K),q*.030*K,-.045*K,-.012*K));
  hold("foot"+s,M(ball,0,-.040*K,-.026*K,.022*K,.024*K,.040*K));hold("foot"+s,M(ball,0,-.022*K,.022*K,.024*K,.020*K,.034*K));for(let i=0;i<5;i++){const m=hold("foot"+s,M(new X.CapsuleGeometry(.0055*K,.066*K,4,6),q*(i-2)*.0135*K,-.040*K,.092*K));m.rotation.x=Math.PI/2+.22;const t=hold("toe"+s,M(new X.CapsuleGeometry(.0048*K,.028*K,4,6),q*(i-2)*.0145*K,-.004*K,.026*K));t.rotation.x=Math.PI/2}
  hold("ua1"+s,M(lathe(L["ua"+s]*.98,.0095*K,.012*K,.017*K)));hold("ua1"+s,M(ball,0,0,0,.022*K,.022*K,.022*K));
  hold("fa1"+s,M(lathe(L["fa"+s]*.98,.0062*K,.008*K,.005*K),-q*.010*K,0,-.006*K));hold("fa1"+s,M(lathe(L["fa"+s]*.96,.0062*K,.004*K,.010*K),q*.010*K,-.010*K,.006*K));
  hold("hand"+s,M(ball,0,-.012*K,0,.011*K,.016*K,.025*K));for(let i=0;i<4;i++){hold("hand"+s,M(new X.CapsuleGeometry(.0045*K,.052*K,4,6),0,-.066*K,(i-1.5)*.0165*K));hold("f1"+s,M(new X.CapsuleGeometry(.0042*K,.026*K,4,6),0,-.018*K,(i-1.5)*.0165*K));hold("f2"+s,M(new X.CapsuleGeometry(.0038*K,.030*K,4,6),0,-.020*K,(i-1.5)*.0155*K))}
  const cl=V.sub(rig.j["ua"+s],rig.j["clav"+s]);const c=hold("clav"+s,M(new X.CapsuleGeometry(.0072*K,V.len(cl)*.80,4,8),cl[0]*.5,cl[1]*.5+.022*K,cl[2]*.5+.026*K));c.rotation.z=Math.PI/2+q*.10;
  const sc=hold("chest",M(ball,q*.112*K,.215*K,-.066*K,.044*K,.066*K,.009*K));sc.rotation.set(-.12,q*.45,q*-.12)}
 const vert=[];for(let i=0;i<20;i++){const m=new X.Mesh(new X.CylinderGeometry(1,1,1,10),ivory);m.matrixAutoUpdate=true;group.add(m);vert.push(m)}
 let pick=null;const act={};
 function set(S,on={}){for(const[b,h]of held){const B=S.B[b],r=B.R,p=B.p;h.matrix.set(r[0],r[1],r[2],p[0],r[3],r[4],r[5],p[1],r[6],r[7],r[8],p[2],0,0,0,1);h.matrixWorldNeedsUpdate=true}
  {const back=(b,x,y,z)=>new X.Vector3(...V.add(S.B[b].p,V.mv(S.B[b].R,[x*K,y*K,z*K]))),c=new X.CatmullRomCurve3([back("pelvis",0,.075,-.026),back("spine",0,.02,-.020),back("chest",0,.03,-.040),back("chest",0,.20,-.062),back("neck",0,0,-.030),back("head",0,.02,-.020)]);vert.forEach((m,i)=>{const u=(i+.5)/vert.length,p=c.getPoint(u),t=c.getTangent(u),w=(.023-.011*u)*K;m.position.copy(p);m.quaternion.setFromUnitVectors(new X.Vector3(0,1,0),t);m.scale.set(w,c.getLength()/vert.length*.74,w*.9)})}
  list.forEach((m,k)=>{const P=pts(rig,S,m.st,m.s),L=run(P),fat=Math.min(1.42,Math.max(.80,Math.pow(m.L0/L,.9))),a=on[m.id+m.s],w=a?a.level:0,cc=a?KIND[a.kind]:IDLE,dim=pick&&pick!==m.id&&pick!==m.id+m.s?.35:1;
   const n=P.length,cum=[0];for(let i=1;i<n;i++)cum.push(cum[i-1]+V.len(V.sub(P[i],P[i-1])));const at=u=>{const d=u*L;let i=0;while(i<n-2&&cum[i+1]<d)i++;const h=cum[i+1]-cum[i]||1e-6,s=(d-cum[i])/h,tan=j=>j<=0?V.mul(V.sub(P[1],P[0]),1/(cum[1]||1)):j>=n-1?V.mul(V.sub(P[n-1],P[n-2]),1/((cum[n-1]-cum[n-2])||1)):V.mul(V.sub(P[j+1],P[j-1]),1/(cum[j+1]-cum[j-1]));const s2=s*s,s3=s2*s,T0=tan(i),T1=tan(i+1);let o=[0,0,0];o=V.add(o,P[i],2*s3-3*s2+1);o=V.add(o,T0,(s3-2*s2+s)*h);o=V.add(o,P[i+1],3*s2-2*s3);return V.add(o,T1,(s3-s2)*h)};
   const cs=[];for(let i=0;i<RI;i++)cs.push(at(i/(RI-1)));const out=V.sub(cs[7],["thigh","shin"].includes(m.st.p[1][0])||m.st.p[1][0]==="ua1"||m.st.p[1][0]==="fa1"?S.B[m.st.p[1][0]+m.s].p:V.mix(S.B.pelvis.p,S.B.chest.p,.7));let Nn=out;
   for(let i=0;i<RI;i++){const t=V.unit(V.sub(cs[Math.min(RI-1,i+1)],cs[Math.max(0,i-1)]));Nn=V.unit(V.add(Nn,t,-V.dot(Nn,t)));const Bn=V.cross(t,Nn),u=i/(RI-1),be=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,(u-.04)/.92))),.85),r=(i===0||i===RI-1?.002:.0045+m.st.r*fat*be*.86)*K,fl=m.st.f||.86,b2=Math.min(1,be*1.6);
    for(let j=0;j<=SE;j++){const A=j/SE*Math.PI*2,ca=Math.cos(A)*fl,sa=Math.sin(A),o=(k*RI*(SE+1)+i*(SE+1)+j)*3;for(let d=0;d<3;d++){pos[o+d]=cs[i][d]+(Nn[d]*ca+Bn[d]*sa)*r;nor[o+d]=Nn[d]*Math.cos(A)/fl+Bn[d]*sa;const base=IDLE[d]+(cc[d]-IDLE[d])*w;co[o+d]=(PALE[d]+(base-PALE[d])*b2)*dim}}}});
  for(const n of["position","normal","color"])g.attributes[n].needsUpdate=true}
 const where=(S,id,s)=>{const P=pts(rig,S,MUSCLES[id][0],s);return P.length>3?V.mix(P[1],P[2],.5):P[1]};
 return{group,set,where,set pick(v){pick=v}}}
G.MLINSIDE={MUSCLES,make,length}})(globalThis);

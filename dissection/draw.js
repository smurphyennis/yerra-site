/* The drawings of the virtual dissection. DISS.draw[view](s) gives the inside of an SVG with viewBox 0 -14 440 434, made from the
   numbers in s (0 = not done yet, 1 = done), so any moment of a cut can be drawn. data.js holds the words and says
   where the labels go; lab.js runs the page.
   The heart is seen from the front, so its left side is on the right of the picture. */
(()=>{"use strict";
const f1=n=>+n.toFixed(1),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,rnd=i=>{const x=Math.sin(i*127.1+31.7)*43758.5453;return x-Math.floor(x)};
/* a smooth line through points; shut joins the ends */
const sm=(p,shut)=>{const n=p.length,g=i=>shut?p[(i+n)%n]:p[cl(i,0,n-1)];let d=`M${p[0][0]} ${p[0][1]}`;for(let i=0;i<(shut?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2);d+=`C${f1(b[0]+(c[0]-a[0])/6)} ${f1(b[1]+(c[1]-a[1])/6)},${f1(c[0]-(e[0]-b[0])/6)} ${f1(c[1]-(e[1]-b[1])/6)},${c[0]} ${c[1]}`}return d+(shut?"Z":"")};
const P=(d,fill,o="")=>`<path d="${d}" fill="${fill}" ${o}/>`,LINE=(d,c,w,o="")=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${/linecap/.test(o)?"":'stroke-linecap="round"'} stroke-linejoin="round" ${o}/>`;
const C=(x,y,r,fill,o="")=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${fill}" ${o}/>`;
const E=(x,y,a,b,fill,o="")=>`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(a)}" ry="${f1(b)}" fill="${fill}" ${o}/>`;
const INK="#4a2320";
/* a tube with an outline and a paler middle */
const tube=(p,w,c,edge,hi)=>{const d=sm(p);return LINE(d,edge,w+4,'stroke-linecap="butt"')+LINE(d,c,w,'stroke-linecap="butt"')+(hi?LINE(d,hi,w*.28,'stroke-linecap="butt" opacity=".55"'):"")};
const mouth=(x,y,a,b,rot=0,c="#5b2a28")=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="#f1d9c6" stroke-width="4" transform="rotate(${rot} ${x} ${y})"/>`;
const TRAY=`<rect y="-14" width="440" height="434" fill="#cfdde2"/><rect x="8" y="-6" width="424" height="418" rx="22" fill="#e6eef1" stroke="#a9bfc7" stroke-width="3"/>`;

/* ================= the heart ================= */
const BODY=sm([[122,166],[100,196],[92,245],[106,292],[152,337],[216,374],[286,402],[330,388],[362,338],[379,280],[377,222],[366,178],[330,158],[250,158],[170,156]],true);
const SEAM=[[258,176],[262,222],[278,300],[302,400]],CR=[[249,172],[251,228],[266,308],[292,396]],CL=[[270,166],[274,216],[290,292],[310,392]];
const poly=p=>"M"+p.map(q=>q.join(" ")).join("L")+"Z";
const LEFTZONE=poly([...CL,[330,430],[440,430],[440,130],[270,130]]),RIGHTZONE=poly([...CR,[292,430],[40,430],[40,130],[249,130]]),MIDZONE=poly([...CL,[310,430],[292,430],...[...CR].reverse(),[249,130],[270,130]]);
const SVC=[[142,8],[141,70],[144,176]],IVC=[[122,226],[96,290],[80,372]],AO=[[250,214],[222,176],[201,122],[206,66],[254,36],[302,62],[316,112],[318,190]],PT=[[240,196],[246,152],[262,114],[312,92],[404,96]],PR=[[250,122],[190,112],[60,116]];
const AOB=[[[222,52],[212,6]],[[250,38],[250,4]],[[278,44],[288,6]]];
const VC={n:{v:["#d9b8ae","#8c5c54","#f0dcd4"],a:["#ecd2b6","#96654c","#fbeedd"]},c:{v:["#5f86c4","#2c4a80","#a9c3ea"],a:["#d9544c","#8a211d","#f3a39a"]}};
const backVessels=k=>{const v=VC[k].v,a=VC[k].a,pa=k==="c"?VC.c.v:a,pv=k==="c"?VC.c.a:v;
 return tube(PR,26,...pa)+mouth(60,116,6,12)+tube(IVC,30,...v)+mouth(80,372,14,6,12)+tube(SVC,32,...v)+mouth(142,10,15,6)+tube([[350,180],[428,166]],19,...pv)+mouth(428,166,5,9,-8)+tube([[350,206],[430,208]],19,...pv)+mouth(430,208,5,9)+AOB.map(b=>tube(b,13,...a)+mouth(b[1][0],b[1][1]+2,6,3)).join("")+tube(AO.slice(3),42,...a)};
const upAorta=k=>tube(AO.slice(0,5),42,...VC[k].a)+LINE(sm(AO.slice(2,7)),VC[k].a[0],40,'stroke-linecap="butt"')+LINE(sm(AO.slice(1,7)),VC[k].a[2],11,'opacity=".55"');
const trunk=k=>{const pa=k==="c"?VC.c.v:VC.n.a;return tube(PT,36,...pa)+mouth(404,96,6,16)};
const fatty=(p,w)=>LINE(sm(p),"#d9b877",w+3)+LINE(sm(p),"#f2dca6",w);
/* the outside: muscle, fat in the grooves, and the coronary vessels lying in it */
const OUTSIDE=(()=>{let s=P(BODY,"url(#dMus)",`stroke="${INK}" stroke-width="3"`);
 s+=`<g clip-path="url(#dBody)">`;for(let i=0;i<46;i++){const x=95+rnd(i)*280,y=235+rnd(i+70)*150,l=16+rnd(i+30)*26;s+=LINE(`M${f1(x)} ${f1(y)}q${f1(l*.5)} ${f1(l*.35)} ${f1(l)} ${f1(l*.95)}`,i%2?"#8e3c39":"#d78a7f",1.6,'opacity=".5"')}
 s+=fatty([[92,236],[150,244],[206,226],[240,196]],13)+fatty([[274,206],[320,222],[380,226]],12)+fatty(SEAM,13);
 const art="#a3262a",ve="#4b5d8f";
 s+=LINE(sm([[212,196],[196,222],[150,241],[104,240],[96,262]]),art,4.5)+LINE(sm([[150,242],[146,276],[160,312]]),art,3)+LINE(sm([[110,242],[120,290]]),art,2.5);
 s+=LINE(sm([[262,190],[264,222],[279,300],[300,388]]),art,5)+LINE(sm([[267,240],[300,266],[326,316]]),art,3)+LINE(sm([[279,300],[306,326],[318,362]]),art,2.6)+LINE(sm([[272,272],[244,298],[222,344]]),art,2.6)+LINE(sm([[264,204],[312,218],[366,226]]),art,3.6)+LINE(sm([[330,221],[346,262],[348,310]]),art,2.6);
 s+=LINE(sm([[270,212],[273,240],[287,300],[306,372]]),ve,3)+LINE(sm([[284,292],[322,290],[352,258]]),ve,2.4);
 s+=`</g>`;
 /* the ear flaps on top of the atria */
 s+=P(sm([[126,170],[106,194],[104,222],[130,232],[164,224],[196,204],[190,176],[158,166]],true),"#9c4844",`stroke="${INK}" stroke-width="2.5"`)+[0,1,2,3].map(i=>LINE(`M${122+i*17} ${180+i%2*4}q-8 18 -2 36`,"#6e2c2b",1.8,'opacity=".7"')).join("");
 s+=P(sm([[288,168],[284,192],[304,208],[340,206],[366,196],[358,170],[322,160]],true),"#9c4844",`stroke="${INK}" stroke-width="2.5"`)+[0,1,2].map(i=>LINE(`M${306+i*18} 172q-6 14 0 28`,"#6e2c2b",1.8,'opacity=".7"')).join("");
 return s})();
/* the inside. o: how open the valves are, sq: how squeezed the ventricles are, k: "n" natural or "c" blue and red */
const leaf=(h,t,b)=>P(`M${h[0]} ${h[1]}Q${b[0]} ${b[1]} ${t[0]} ${t[1]}Q${(b[0]*.75+t[0]*.25)-(h[0]<t[0]?5:-5)} ${b[1]+8} ${h[0]} ${h[1]+7}Z`,"#fff3df",'stroke="#8c6242" stroke-width="2" stroke-linejoin="round"');
const pt=(a,b,t)=>[f1(lerp(a[0],b[0],t)),f1(lerp(a[1],b[1],t))];
const cords=(tip,m)=>[-4,0,4].map(d=>LINE(`M${tip[0]+d*.4} ${tip[1]}L${m[0]+d} ${m[1]}`,"#fff3df",1.7)).join("");
function inside(o,sq,k){const R=k==="c"?"#5d7fb8":"#cf8a80",L=k==="c"?"#cf5a52":"#cf8a80",dk=k==="c"?["#46659c","#ab3f3a"]:["#b06a62","#b06a62"];
 const q=(x,y,cx,cy)=>pt([x,y],[cx,cy],sq*.13);let s=P(BODY,"#a94d48",`stroke="${INK}" stroke-width="3"`);
 s+=LINE(BODY,"#eccf95",4,'transform="translate(11 13) scale(.956 .955)" opacity=".8"');
 /* right side */
 s+=P(sm([[124,178],[162,170],[190,190],[190,226],[158,240],[120,238],[106,210]],true),R)+E(142,180,17,8,dk[0])+E(121,224,12,8,dk[0]);
 s+=P(sm([[120,254],[156,244],[190,238],[212,220],[221,162],[261,162],[253,226],[254,272],[266,326],[274,370],[216,350],[158,318],[121,284]].map(a=>q(...a,212,290)),true),R);
 for(let i=0;i<7;i++)s+=LINE(`M${136+i*17} ${300+i*9}q9 -11 17 1`,dk[0],3,'opacity=".8"');
 /* left side */
 s+=P(sm([[284,176],[318,170],[352,176],[358,204],[342,220],[290,220],[274,202]],true),L)+E(350,182,6,9,dk[1])+E(352,206,6,8,dk[1]);
 s+=P(sm([[280,228],[314,226],[346,230],[343,282],[329,334],[313,358],[299,340],[287,286]].map(a=>q(...a,312,282)),true),L);
 s+=[[300,330],[318,336]].map(a=>LINE(`M${a[0]} ${a[1]}q5 -8 9 0`,dk[1],3,'opacity=".8"')).join("");
 /* the ways through from atrium to ventricle, where the valves hang */
 s+=P("M121 232L192 222L191 250Q156 256 121 262Z",R)+P("M281 212H347V240H281Z",L);
 /* finger-like muscles, cords and flaps: they hang down when open and meet when shut */
 const m1=[[166,300],[214,306]],m2=[[302,316],[330,304]];
 s+=[[m1[0],158,330],[m1[1],226,340],[m2[0],298,346],[m2[1],340,322]].map(([a,x,y])=>P(`M${a[0]-6} ${a[1]+3}Q${a[0]} ${a[1]-6} ${a[0]+6} ${a[1]+3}L${x+9} ${y}L${x-9} ${y}Z`,"#b9605a",`stroke="${INK}" stroke-width="1.5"`)).join("");
 const T=[pt([153,268],[137,284],o),pt([161,268],[184,276],o)],M=[pt([310,254],[293,268],o),pt([317,254],[335,266],o)];
 s+=cords(T[0],m1[0])+cords(T[1],m1[1])+cords(M[0],m2[0])+cords(M[1],m2[1]);
 s+=leaf([120,246],T[0],pt([142,252],[128,264],o))+leaf([194,236],T[1],pt([176,248],[192,256],o))+leaf([280,225],M[0],pt([298,236],[285,248],o))+leaf([347,227],M[1],pt([330,238],[343,248],o));
 return s}
/* the pocket valve in a tube: two of its three pockets are seen */
const pockets=(x,y,w,o,rot,c="#fff3df")=>`<g transform="translate(${x} ${y}) rotate(${rot})">${[-1,1].map(d=>P(`M${d*w} 4Q${d*w*.9} 10 ${d*lerp(1,w*.72,o)} ${lerp(5,-10,o)}L${d*lerp(1,w*.72,o)} ${lerp(-5,-14,o)}Q${d*lerp(w*.55,w*.86,o)} ${lerp(6,-4,o)} ${d*w} -6Z`,c,'stroke="#8c6242" stroke-width="2" stroke-linejoin="round"')).join("")}</g>`;
/* a wall folded back like a door, on its hinge at x. q 0 shut, 1 open */
const door=(zone,hx,q)=>{if(q<=0)return`<g clip-path="url(#${zone})">${OUTSIDE}</g>`;const k=lerp(1,-.3,q),t=`translate(${f1(hx*(1-k))} 0) scale(${f1(k*1000)/1000} 1)`;
 return`<g transform="${t}"><g clip-path="url(#${zone})">${k>0?OUTSIDE:P(BODY,"#cf8a80",`stroke="${INK}" stroke-width="7"`)}</g></g>`};
const DEFS=`<defs><linearGradient id="dMus" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c26a60"/><stop offset=".55" stop-color="#b25450"/><stop offset="1" stop-color="#923f3d"/></linearGradient><clipPath id="dBody"><path d="${BODY}"/></clipPath><clipPath id="dL"><path d="${LEFTZONE}"/></clipPath><clipPath id="dR"><path d="${RIGHTZONE}"/></clipPath><clipPath id="dM"><path d="${MIDZONE}"/></clipPath></defs>`;
/* a rod pushed down a blood vessel. It shows through the wall as a dashed line */
const RODS={svc:[[142,-6],[142,90],[146,214]],pv:[[446,164],[396,172],[318,196]],pa:[[430,96],[312,92],[264,114],[244,180],[226,280]],ao:[[250,-6],[250,40],[206,68],[204,126],[246,206],[306,270]]};
function out(s){let g=DEFS+TRAY+E(238,404,130,8,"#b9cbd2")+backVessels("n")+upAorta("n")+trunk("n");
 const any=s.L>0||s.R>0;g+=any?inside(1,0,"n"):"";
 g+=any?`<g clip-path="url(#dM)">${OUTSIDE}</g>`+door("dL",374,s.L||0)+door("dR",96,s.R||0):OUTSIDE;
 if(any)g+=(s.L>0?LINE(sm(CL),"#7b2f2c",2.5):"")+(s.R>0?LINE(sm(CR),"#7b2f2c",2.5):"");
 if(s.rod&&RODS[s.rod]){const d=sm(RODS[s.rod]),q=s.rodq==null?1:s.rodq,len=1000;g+=`<g>${`<path d="${d}" pathLength="${len}" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-dasharray="${len*q} 3000"/><path d="${d}" pathLength="${len}" fill="none" stroke="#0b6f8f" stroke-width="6" stroke-linecap="round" stroke-dasharray="${len*q} 3000"/>`}</g>`;if(q>.98){const e=RODS[s.rod].at(-1);g+=C(e[0],e[1],9,"#ffc83d",'stroke="#16272e" stroke-width="3"')}}
 return g}
/* the aorta cut open and laid flat: three pockets, and the mouths of the coronary arteries. fill 0 to 1 */
function aorta(s){const q=s.fill||0;let g=TRAY+P("M34 28Q220 14 406 28L398 270Q220 284 42 270Z","#f3dfbd",'stroke="#96654c" stroke-width="4"');
 for(let i=0;i<9;i++)g+=LINE(`M52 ${48+i*13}Q220 ${40+i*13} 388 ${48+i*13}`,"#e2c79c",1.6);
 g+=P("M42 262Q220 278 398 262L392 392Q220 404 48 392Z","#b25450",`stroke="${INK}" stroke-width="4"`);for(let i=0;i<9;i++)g+=LINE(`M${66+i*38} 300q10 40 -2 82`,i%2?"#8e3c39":"#d78a7f",3,'opacity=".6"');
 [44,162,280].forEach((x,i)=>{const w=116,m=x+w/2;
  if(i<2)g+=E(m,166,12,9,"#4d1d1b",'stroke="#c99e72" stroke-width="4"');
  if(q>0)g+=P(`M${x+4} 192Q${m} ${lerp(268,204,q)} ${x+w-4} 192Q${x+w-6} 262 ${m} 272Q${x+6} 262 ${x+4} 192Z`,"#a3262a",`opacity="${f1(q*.95)}"`);
  const b=q*12;g+=P(`M${x+2} 186Q${m} ${214-b*.8} ${x+w-2} 186Q${x+w-2+b*.1} 268 ${m} ${276+b*.3}Q${x+2-b*.1} 268 ${x+2} 186Z`,"#fff6e6",`opacity="${q>0?.72:.9}" stroke="#8c6242" stroke-width="3" stroke-linejoin="round"`);
  g+=C(m,206-b*.5,4,"#e9cfa4",'stroke="#8c6242" stroke-width="1.5"')});
 return g}
/* blood moving through. t counts beats: in the first half of a beat the ventricles rest, in the second they squeeze */
const along=(p,u)=>{const L=[0];for(let i=1;i<p.length;i++)L[i]=L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);const d=cl(u)*L.at(-1);let i=1;while(i<p.length-1&&L[i]<d)i++;return pt(p[i-1],p[i],(d-L[i-1])/(L[i]-L[i-1]))};
const dense=p=>{const o=[],n=p.length;for(let i=0;i<n-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],e=p[Math.min(n-1,i+2)];for(let j=0;j<8;j++){const t=j/8,h=(k)=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-e[k])*t*t+(3*b[k]-a[k]-3*c[k]+e[k])*t*t*t);o.push([h(0),h(1)])}}o.push(p[n-1]);return o};
const FLOW=[{c:"#cfe0ff",e:"#1d3a72",a:[[142,-12],[142,90],[146,206]],b:[[146,206],[158,250],[200,300]],d:[[200,300],[236,230],[244,170],[266,112],[330,92],[420,96]]},
{c:"#cfe0ff",e:"#1d3a72",a:[[78,392],[98,290],[146,206]],b:[[146,206],[158,250],[214,316]],d:[[214,316],[240,230],[242,170],[240,124],[180,112],[48,116]]},
{c:"#ffe1dc",e:"#8a1712",a:[[446,164],[390,174],[318,196]],b:[[318,196],[314,240],[312,300]],d:[[312,300],[296,246],[246,206],[204,126],[208,66],[252,36],[250,-10]]},
{c:"#ffe1dc",e:"#8a1712",a:[[446,208],[390,207],[318,198]],b:[[318,198],[314,240],[314,316]],d:[[314,316],[296,246],[246,206],[204,126],[208,66],[254,36],[302,62],[317,150],[318,152]]}];
FLOW.forEach(f=>["a","b","d"].forEach(k=>f[k]=dense(f[k])));
function flow(s){const t=s.t||0,h=(t%1+1)%1,rest=h<.5,e=x=>x*x*(3-2*x),u=e(cl(rest?h*2.2:(h-.5)*2.2)),o=rest?e(cl(h*6)):1-e(cl((h-.5)*6)),sq=rest?1-e(cl(h*3)):e(cl((h-.5)*3));
 let g=DEFS+TRAY+backVessels("c")+upAorta("c")+pockets(204,136,19,1-o,-8)+inside(o,sq,"c")+trunk("c")+pockets(244,172,16,1-o,8);
 g+=P("M288 262Q262 236 228 204L190 156L230 152Q250 186 288 216Z","#d9544c",'opacity=".5"')+LINE("M288 262Q262 236 228 204L192 160","#fff",2.5,'stroke-dasharray="6 6"')+LINE("M286 214Q250 186 232 156","#fff",2.5,'stroke-dasharray="6 6"');
 if(s.dots!==0)FLOW.forEach((f,i)=>{const show=rest?[[f.b,u]]:[[f.a,u],[f.d,u]];show.forEach(([p,v])=>[0,.05,.1].forEach((q,j)=>{const z=along(p,rest?v*(1-q):Math.max(0,v-q));g+=C(z[0]+(j-1)*3+(i%2?4:-4),z[1],5.5,f.c,`stroke="${f.e}" stroke-width="2.5"`)}))});
 return g}

/* ================= the eye ================= */
const EDEF=`<defs><radialGradient id="eWh" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#fdfcf6"/><stop offset=".7" stop-color="#e9e4d4"/><stop offset="1" stop-color="#c9c0a8"/></radialGradient><linearGradient id="eTap" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2fd0b0"/><stop offset=".45" stop-color="#2a86d8"/><stop offset=".75" stop-color="#5be0a2"/><stop offset="1" stop-color="#2563b8"/></linearGradient><radialGradient id="eJel" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#ffffff" stop-opacity=".85"/><stop offset=".55" stop-color="#cfe9f2" stop-opacity=".55"/><stop offset="1" stop-color="#9fcbdb" stop-opacity=".7"/></radialGradient><radialGradient id="eLen" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".6" stop-color="#e2f1f4" stop-opacity=".6"/><stop offset="1" stop-color="#93b9c4" stop-opacity=".85"/></radialGradient></defs>`;
const FATS=[[176,104,34],[214,92,32],[254,100,34],[290,122,33],[316,156,30],[326,196,30],[318,236,32],[292,268,33],[254,292,34],[212,298,32],[174,288,33]];
const CORN="M118 146Q58 200 118 256";
/* the side view of the whole eye. trim: fat gone, cut: cornea pierced, open: the halves drawn apart */
function side(s){const tr=s.trim||0,cu=s.cut||0,op=s.open||0,dx=op*42;let g=EDEF+TRAY+E(224,330,130,10,"#b9cbd2");
 const nerve=LINE("M306 232Q350 246 388 250","#a58f63",27,'stroke-linecap="butt"')+LINE("M306 232Q350 246 388 250","#f1e6c4",22,'stroke-linecap="butt"')+E(388,250,6,12,"#e0cf9d",'stroke="#a58f63" stroke-width="2.5" transform="rotate(6 388 250)"');
 const ball=`<circle cx="212" cy="200" r="110" fill="url(#eWh)" stroke="#8d8364" stroke-width="3"/>`,veins=LINE("M300 150q-30 4 -44 -14M306 176q-34 8 -56 -4M302 250q-30 -8 -40 10M270 288q-8 -20 -26 -22M262 104q-6 18 -24 22","#c4584f",1.8,'opacity=".75"');
 const iris=P("M118 148Q100 200 118 254Q132 200 118 148Z","#5a3a22")+E(112,200,4,15,"#120c0a"),cor=P(CORN+"Q134 200 118 146Z",cu>=1?"#c4d6e0":"#b9d8ea",`opacity=".62"`)+LINE(CORN,"#6f97ab",4)+LINE("M96 176Q84 192 86 208","#fff",4,'opacity=".9"');
 const strap=(x,y,x2,y2,k)=>`<g opacity="${f1(1-cl(tr*1.8-k))}">${LINE(`M${x} ${y}Q${(x+x2)/2+8} ${(y+y2)/2-6} ${x2} ${y2}`,"#7d302e",22)}${LINE(`M${x} ${y}Q${(x+x2)/2+8} ${(y+y2)/2-6} ${x2} ${y2}`,"#b9574f",16)}</g>`;
 if(op>0){const cutE=(x)=>E(x,200,20,108,"#2b2230",'stroke="#e9e4d4" stroke-width="6"');
  g+=`<g transform="translate(${f1(dx)} 0)">${nerve}<g clip-path="url(#eR)">${ball}${veins}</g>${cutE(178)}${E(180,200,14,98,"#bfe0ea",'opacity=".75"')}</g><g transform="translate(${f1(-dx)} 0)"><g clip-path="url(#eLf)">${ball}</g>${E(178,200,20,108,"#cfc8b4",'stroke="#8d8364" stroke-width="3"')}${P("M178 92A110 110 0 0 0 178 308A20 108 0 0 1 178 92Z","#efeadb")}${iris}${cor}</g><defs><clipPath id="eR"><rect x="178" y="60" width="260" height="280"/></clipPath><clipPath id="eLf"><rect x="40" y="60" width="138" height="280"/></clipPath></defs>`}
 else{g+=strap(376,196,270,116,.1)+strap(384,300,268,288,.6)+nerve+ball+veins+iris+cor;
  g+=strap(338,140,214,100,.2)+strap(340,262,216,300,.7);
  FATS.forEach(([x,y,r],i)=>{const k=cl(tr*FATS.length*1.05-i);if(k<1)g+=`<g opacity="${f1(1-k)}" transform="translate(${f1(k*(x-212)*.4)} ${f1(k*(y-200)*.4)})">${C(x,y,r,"#f4dfa4",'stroke="#cda95c" stroke-width="2.5"')}${C(x-9,y-8,r*.42,"#fbf0cd")}${C(x+11,y+9,r*.25,"#e6c67d")}</g>`});
  if(cu>0){const q=cl(cu);g+=LINE(`M84 ${f1(200-q*17)}L84 ${f1(200+q*17)}`,"#33596b",3.5);[0,1,2,3].forEach(i=>{const k=cl(q*2.2-i*.35);if(k>0)g+=P(`M${70+i*7} ${f1(214+k*k*(92-i*6))}q-7 11 0 15q7 -4 0 -15z`,"#8fd0ea",'stroke="#4a94b5" stroke-width="1.5"')});g+=E(80,326,34*q,7*q,"#a9dcf0",'stroke="#4a94b5" stroke-width="1.5"')}}
 return g}
/* the two halves lying open, seen from inside. jel, len, ret: what has been lifted out */
const FX=112,BX=322,HY=128,HR=92,CARD=[218,326];
function halves(s){const j=s.jel||0,l=s.len||0,r=s.ret||0;let g=EDEF+TRAY;
 /* a printed card */
 const word=s.word||["eye","súil"][s.ga?1:0];g+=`<rect x="126" y="262" width="184" height="128" rx="6" fill="#fff" stroke="#8aa2ab" stroke-width="2.5"/>`;
 const txt=(m,o)=>`<text x="0" y="0" text-anchor="middle" dominant-baseline="central" font-size="30" font-weight="600" fill="#16272e" transform="translate(${CARD[0]} ${CARD[1]}) scale(${f1(m*100)/100})" opacity="${o}">${word}</text>`;
 g+=txt(1,1);
 /* front half: white, black lining, folds of the ciliary body, iris, pupil, lens */
 g+=C(FX,HY,HR,"url(#eWh)",'stroke="#8d8364" stroke-width="3"')+C(FX,HY,HR-9,"#221c26");for(let i=0;i<48;i++){const a=i/48*6.2832;g+=LINE(`M${f1(FX+Math.cos(a)*42)} ${f1(HY+Math.sin(a)*42)}L${f1(FX+Math.cos(a)*62)} ${f1(HY+Math.sin(a)*62)}`,"#5d5266",2.6)}
 g+=C(FX,HY,41,"#6b4629")+E(FX,HY,24,13,"#9cc6d8",'stroke="#2a1a10" stroke-width="2.5"');
 const at=l>0?pt([FX,HY],CARD,l):[FX,HY];
 /* back half: white, black layer, shiny layer, retina, blind spot */
 g+=C(BX,HY,HR,"url(#eWh)",'stroke="#8d8364" stroke-width="3"')+C(BX,HY,HR-9,"#1c1620")+P(`M${BX-78} ${HY+6}A78 78 0 0 1 ${BX+78} ${HY+6}Q${BX} ${HY+34} ${BX-78} ${HY+6}Z`,"url(#eTap)")+LINE(`M${BX-52} ${HY-20}Q${BX-20} ${HY-58} ${BX+30} ${HY-52}`,"#d9fff2",5,'opacity=".55"');
 const bs=[BX+22,HY+24],rr=lerp(81,17,r),rx=lerp(BX,bs[0],r),ry=lerp(HY,bs[1],r);
 g+=r>0?P(sm(Array.from({length:14},(_,i)=>{const a=i/14*6.2832,k=rr*(1+.16*r*(rnd(i+3)-.5)*2);return[f1(rx+Math.cos(a)*k),f1(ry+Math.sin(a)*k)]}),true),"#efd9c0",`opacity="${f1(lerp(.8,1,r))}" stroke="#b48d6a" stroke-width="2"`):C(BX,HY,81,"#efd9c0",'opacity=".8"');
 if(r<.6)g+=`<g opacity="${f1(1-r*1.6)}">${[[-60,-44],[-30,-66],[34,-62],[-70,24],[-24,56],[40,34]].map(([a,b])=>LINE(`M${bs[0]} ${bs[1]}Q${f1(bs[0]+(BX+a-bs[0])*.35)} ${f1(bs[1]+(HY+b-bs[1])*.75)} ${BX+a} ${HY+b}`,"#a93a35",2.6)).join("")}</g>`;
 if(r>.1)g+=[0,1,2].map(i=>LINE(`M${bs[0]-8+i*8} ${bs[1]-9}q4 9 -1 18`,"#c9a583",1.8)).join("");
 g+=C(bs[0],bs[1],8,"#fff4d8",'stroke="#a98247" stroke-width="2.5"');
 /* jelly: sits in the back half, then lies in the tray */
 {const p=pt([BX,HY],[374,322],j),w=lerp(80,48,j),h=lerp(80,40,j);g+=E(p[0],p[1],w,h,"url(#eJel)",'stroke="#7fb2c6" stroke-width="2.5"')+LINE(`M${f1(p[0]-w*.55)} ${f1(p[1]-h*.3)}Q${f1(p[0]-w*.3)} ${f1(p[1]-h*.7)} ${f1(p[0]+w*.1)} ${f1(p[1]-h*.72)}`,"#fff",6,'opacity=".9"')}
 /* lens: on the card it bends the light from the word beneath it. up: how high it is held */
 const up=s.up||0,R=lerp(33,46,l)+up*10;
 if(l>=1){const f=.42,d=up*.95+.07,m=Math.abs(f-d)<.05?(f>d?9:-9):f/(f-d),bl=cl(1-Math.abs(m)/6,.12,1);g+=`<clipPath id="eC"><circle cx="${CARD[0]}" cy="${CARD[1]}" r="${f1(R-2)}"/></clipPath>`+E(CARD[0]+6+up*20,CARD[1]+8+up*24,R,R*.98,"#16272e",`opacity="${f1(.28-.14*up)}"`)+C(CARD[0],CARD[1],R,"#fff")+`<g clip-path="url(#eC)">${txt(cl(m,-3,3),f1(bl))}</g>`}
 g+=C(at[0],at[1],R,"url(#eLen)",`stroke="#5f8b99" stroke-width="3" ${l>=1?'fill-opacity=".35"':""}`)+LINE(`M${f1(at[0]-R*.6)} ${f1(at[1]-R*.2)}Q${f1(at[0]-R*.5)} ${f1(at[1]-R*.62)} ${f1(at[0]-R*.05)} ${f1(at[1]-R*.72)}`,"#fff",4);
 return g}
/* the human eye cut down the middle, with light coming in. dim 0 to 1: dark; near 0 to 1: looking at something close */
const EX=262,EY=206,ER=128;
function section(s){const dim=s.dim||0,near=s.near||0,ph=lerp(11,27,dim),lw=lerp(15,24,near),lx=176;const arc=(r,a,b)=>{const A=a*Math.PI/180,B=b*Math.PI/180;return`M${f1(EX+r*Math.cos(A))} ${f1(EY+r*Math.sin(A))}A${r} ${r} 0 1 1 ${f1(EX+r*Math.cos(B))} ${f1(EY+r*Math.sin(B))}`};
 let g=EDEF+`<rect y="-14" width="440" height="434" fill="${dim>.5?"#33454d":"#e6eef1"}"/>`;
 const a0=-151,b0=151;
 /* optic nerve leaves a little to the nose side of the middle */
 g+=LINE("M372 262Q404 282 440 292","#a58f63",34,'stroke-linecap="butt"')+LINE("M368 260Q404 282 440 292","#f1e6c4",28,'stroke-linecap="butt"');
 g+=C(EX,EY,ER-4,"#d9eef5")+P("M150 146Q84 206 150 266Q164 206 150 146Z","#cfeaf6")+LINE(arc(ER,a0,b0),"#8d8364",14,'stroke-linecap="butt"')+LINE(arc(ER,a0,b0),"#f7f3e6",10,'stroke-linecap="butt"')+LINE(arc(ER-10,a0+2,b0-2),"#7b2f3a",8,'stroke-linecap="butt"')+LINE(arc(ER-17,-122,122),"#f0b04a",6,'stroke-linecap="butt"');
 g+=E(372,262,9,15,"#f1e6c4",'transform="rotate(30 372 262)"')+LINE("M150 144Q80 206 150 268","#4f8aa5",8)+LINE("M150 144Q80 206 150 268","#c9ecfa",4);
 /* iris */
 [-1,1].forEach(d=>{g+=P(`M156 ${EY+d*62}Q146 ${EY+d*46} 147 ${EY+d*ph}Q154 ${EY+d*(ph-2)} 158 ${EY+d*(ph+4)}Q160 ${EY+d*46} 168 ${EY+d*62}Z`,"#3f7f5a",'stroke="#1e4430" stroke-width="2"');
  const top=lerp(48,42,near),mb=lerp(18,24,near);g+=P(`M160 ${EY+d*66}Q184 ${EY+d*88} 204 ${EY+d*90}Q196 ${EY+d*(90-mb)} 176 ${EY+d*(76-mb*.6)}Q164 ${EY+d*58} 160 ${EY+d*66}Z`,"#b9574f",'stroke="#6b2422" stroke-width="2"');
  const by=EY+d*(76-mb*.6)+d*2;[-7,0,7].forEach(q=>{const x2=lx+4+q*.6,y2=EY+d*(top-4),mx=(178+q+x2)/2+near*6*(q<0?-1:1),my=(by+y2)/2;g+=LINE(`M${178+q} ${f1(by)}Q${f1(mx)} ${f1(my)} ${f1(x2)} ${f1(y2)}`,"#6e5a8c",1.8)})});
 const lt=lerp(46,40,near),lens=`M${lx+4} ${EY-lt}Q${lx+4-lw*1.35} ${EY} ${lx+4} ${EY+lt}Q${lx+4+lw*1.5} ${EY} ${lx+4} ${EY-lt}Z`;
 /* light from the top of the object goes to the bottom of the picture on the retina */
 const im=[363,240],oy=near?150:96,ox=near?44:4,ray=dim>.5?"#ffe58a":"#d98a00";
 const obj=`<g>${LINE(`M${near?44:30} 262V${near?166:180}`,"#0b6f8f",near?8:5)}${P(near?"M44 140L30 170H58Z":"M30 160L21 182H39Z","#0b6f8f")}</g>`;
 const from=near?[44,142]:[30,162];
 [-.8,0,.8].forEach(k=>{const y1=EY+k*ph*.95-4,x1=118+Math.abs(k)*3,y2=EY+k*ph*.8;g+=LINE(`M${from[0]} ${from[1]}L${f1(x1)} ${f1(y1)}L${lx+4} ${f1(y2)}L${im[0]} ${im[1]}`,ray,2.8)});
 g+=P(lens,"#e8f7fb",'fill-opacity=".55" stroke="#3f7488" stroke-width="3"')+obj;
 g+=LINE(`M${im[0]} 216V${im[1]-4}`,"#0b6f8f",4)+P(`M${im[0]} ${im[1]+6}l-6 -11h12z`,"#0b6f8f");
 return g}

/* ================= the tools: each one points at 0 0 ================= */
const TOOLS={scalpel:`<g transform="rotate(38)"><path d="M0 0Q-10 -22 -7 -36H7Q8 -16 0 0Z" fill="#eef4f6" stroke="#3b525b" stroke-width="2.5" stroke-linejoin="round"/><rect x="-6" y="-112" width="12" height="78" rx="4" fill="#7fa0ac" stroke="#3b525b" stroke-width="2.5"/><path d="M-2 -100v54M3 -100v54" stroke="#3b525b" stroke-width="1.5"/></g>`,
scissors:`<g transform="rotate(38)"><path d="M0 0L-9 -52L-1 -56L4 -8Z" fill="#eef4f6" stroke="#3b525b" stroke-width="2.5" stroke-linejoin="round"/><path d="M0 0L9 -52L1 -56L-4 -8Z" fill="#dbe6ea" stroke="#3b525b" stroke-width="2.5" stroke-linejoin="round"/><path d="M3 -54L-9 -80M-3 -54L9 -80" stroke="#3b525b" stroke-width="7"/><circle cx="0" cy="-52" r="4" fill="#3b525b"/><circle cx="-14" cy="-92" r="12" fill="none" stroke="#c8402f" stroke-width="7"/><circle cx="14" cy="-92" r="12" fill="none" stroke="#c8402f" stroke-width="7"/></g>`,
forceps:`<g transform="rotate(38)"><path d="M-3 0Q-14 -40 -3 -104M3 0Q14 -40 3 -104" fill="none" stroke="#3b525b" stroke-width="8" stroke-linecap="round"/><path d="M-3 0Q-14 -40 -3 -104M3 0Q14 -40 3 -104" fill="none" stroke="#dbe6ea" stroke-width="3.5" stroke-linecap="round"/></g>`,
probe:`<g transform="rotate(38)"><path d="M0 0V-108" stroke="#0a4a60" stroke-width="10" stroke-linecap="round"/><path d="M0 -1V-107" stroke="#5fc4e0" stroke-width="5" stroke-linecap="round"/></g>`};
const PATHS={cl:dense(CL),cr:dense(CR),ao:dense([[296,262],[262,214],[228,176],[204,128],[205,84]]),trim:dense([[158,110],[206,78],[262,84],[312,124],[338,184],[330,244],[284,296],[220,316],[166,300]]),cut:dense([[84,176],[82,200],[84,226]]),half:dense([[180,92],[160,140],[154,200],[160,260],[180,308]]),jel:dense([[BX,HY],[350,226],[374,322]]),len:dense([[FX,HY],[158,238],CARD]),ret:dense([[BX-66,HY-44],[BX-24,HY-10],[BX+22,HY+24]])};
globalThis.DISS={draw:{out,aorta,flow,side,halves,section},TOOLS,PATHS,sm,along,LINE,lerp,cl};
})();

/* Walk through time: the drawing kit. Paints the one picture sheet (atlas) that every wall and roof uses, and builds
   boxes, roofs, columns and people into one big mesh. Each corner of the mesh carries the scenes it belongs to, so the
   shader in app.js can raise and lower buildings as the slider moves. */
(()=>{"use strict";
const TS=256,N=8;
/* ---- picture sheet: colour in rgb; alpha says how much of the building's own colour to mix in ---- */
function atlas(){const S=TS*N,mk=()=>{const c=document.createElement("canvas");c.width=c.height=S;return c.getContext("2d",{willReadFrequently:true})},c=mk(),m=mk();
c.fillStyle="#fff";c.fillRect(0,0,S,S);m.fillStyle="#fff";m.fillRect(0,0,S,S);
let ox=0,oy=0,seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const R=(x,y,w,h,col,raw)=>{c.fillStyle=col;c.fillRect(ox+x,oy+y,w,h);m.fillStyle=raw?"#000":"#fff";m.fillRect(ox+x,oy+y,w,h)};
const arch=(x,y,w,h,col,raw,pt)=>{for(const[g,f]of[[c,col],[m,raw?"#000":"#fff"]]){g.fillStyle=f;g.beginPath();g.moveTo(ox+x,oy+y+h);g.lineTo(ox+x,oy+y+w/2);if(pt){g.quadraticCurveTo(ox+x,oy+y+w*.1,ox+x+w/2,oy+y-w*.3);g.quadraticCurveTo(ox+x+w,oy+y+w*.1,ox+x+w,oy+y+w/2)}else g.arc(ox+x+w/2,oy+y+w/2,w/2,Math.PI,0);g.lineTo(ox+x+w,oy+y+h);g.fill()}};
const T=(i,f)=>{ox=(i%N)*TS;oy=(i/N|0)*TS;c.save();c.beginPath();c.rect(ox,oy,TS,TS);c.clip();m.save();m.beginPath();m.rect(ox,oy,TS,TS);m.clip();f();c.restore();m.restore()};
const g=v=>`rgb(${v},${v},${v})`,speck=(n,a,b,s)=>{for(let i=0;i<n;i++)R(rnd()*256,rnd()*256,s+rnd()*s*2,s,g(a+rnd()*(b-a)|0))};
const brick=()=>{R(0,0,256,256,g(232));for(let y=0;y<256;y+=6)for(let x=(y/6%2)*7-7;x<256;x+=14)R(x,y,13,5,g(205+rnd()*50|0))};
const block=(h,w)=>{R(0,0,256,256,g(205));for(let y=0,k=0;y<256;y+=h,k++)for(let x=(k%2)*-w/2;x<256;x+=w)R(x+1,y+1,w-2,h-2,g(232+rnd()*23|0))};
const sash=(x,y,w,h,dark)=>{R(x-4,y-5,w+8,h+9,"#e9e4d8",1);R(x,y,w,h,dark||"#26323b",1);if(!dark){R(x+2,y+2,w-4,h*.42,"#5d7280",1);const f="#efeae0";R(x+w/2-1,y,2,h,f,1);R(x,y+h/2-1.5,w,3,f,1);R(x,y+h/4,w,1.5,f,1);R(x,y+h*.75,w,1.5,f,1)}};
T(0,()=>{R(0,0,256,256,g(250));speck(500,236,255,3)});
const geo=(shop,burnt)=>{brick();R(0,0,256,7,g(255));const rows=[[14,34],[62,46],[122,54]];for(const[y,h]of rows)for(let k=0;k<3;k++)sash(28+k*78,y,42,h,burnt&&"#14100e");
 if(shop){R(6,190,244,66,shop,1);R(6,186,244,8,"#f1e6c8",1);R(16,204,92,42,"#33424b",1);R(118,204,30,52,"#1d1a18",1);R(158,204,82,42,"#33424b",1);for(let x=30;x<104;x+=16)R(x,204,2,42,shop,1);for(let x=172;x<236;x+=16)R(x,204,2,42,shop,1)}
 else{R(0,188,256,68,g(214));R(0,184,256,5,g(255));sash(26,200,42,42,burnt&&"#14100e");sash(104,200,42,42,burnt&&"#14100e");arch(180,188,50,68,"#efeae0",1);R(190,212,30,44,"#234a3c",1);arch(189,193,32,17,"#5d7280",1)}
 if(burnt)for(let i=0;i<9;i++){c.fillStyle="rgba(15,10,8,.35)";const x=28+(i%3)*78,y=[2,50,110][i/3|0];c.fillRect(ox+x-3,oy+y,48,14)}};
T(1,()=>geo());T(2,()=>geo("#1f4d45"));T(3,()=>geo("#6d2222"));T(4,()=>geo("#22355c"));T(5,()=>geo(0,1));
T(6,()=>{brick();for(const y of[20,84])for(const x of[42,152])sash(x,y,58,46);R(0,150,256,5,g(255));sash(28,176,60,46);R(130,166,44,90,"#4a3021",1);sash(192,176,44,46)});
T(8,()=>block(32,64));
T(9,()=>{R(0,0,256,256,g(178));for(let i=0;i<330;i++){const w=14+rnd()*26,h=9+rnd()*13;R(rnd()*270-14,rnd()*270-14,w,h,g(196+rnd()*59|0))}});
T(10,()=>{R(0,0,256,256,g(215));for(let i=0;i<2600;i++){R(rnd()*256,rnd()*256,1.6,18+rnd()*28,g(165+rnd()*90|0))}R(0,0,256,14,g(190));for(let x=0;x<256;x+=16)R(x,12,9,3,g(140))});
T(11,()=>{R(0,0,256,256,g(170));for(let y=0,k=0;y<256;y+=16,k++)for(let x=(k%2)*-12;x<256;x+=24)R(x+1,y,22,14,g(205+rnd()*50|0))});
T(12,()=>{for(let x=0;x<256;x+=16){const v=205+rnd()*50|0;R(x,0,15,256,g(v));R(x+15,0,1,256,g(110));for(let k=0;k<4;k++)R(x+2+rnd()*10,rnd()*256,1,30,g(v-30))}});
T(13,()=>{R(0,0,256,256,g(190));for(let y=0,k=0;y<256;y+=8,k++)for(let x=0;x<256;x+=32)R(x+(k%2)*16,y,30,7,g(200+rnd()*55|0));for(let x=8;x<256;x+=32)R(x,0,4,256,g(150))});
/* a medieval timber front: door, shutter, beams */
T(14,()=>{R(0,0,256,256,g(245));speck(260,225,250,5);const w="#4d3826";R(0,0,256,10,w,1);R(0,118,256,12,w,1);for(const x of[0,82,164,244])R(x,0,12,256,w,1);R(26,150,42,106,"#33241a",1);R(100,160,56,44,"#231a14",1);R(96,204,64,8,w,1);R(188,34,44,46,"#231a14",1);R(28,34,42,46,"#231a14",1)});
T(15,()=>{block(26,60);arch(84,60,88,170,g(190));arch(94,72,68,158,"#2b3a4a",1,1);R(125,60,6,170,g(225));R(94,130,68,4,g(225))});
/* classical stone bays */
T(16,()=>{block(24,64);R(0,0,256,12,g(255));R(0,112,256,8,g(255));R(78,30,100,8,g(255));sash(98,40,60,66);R(74,128,108,8,g(255));sash(98,140,60,92)});
T(17,()=>{block(32,64);arch(64,60,128,196,g(180));arch(76,72,104,184,"#28333b",1);R(126,72,4,184,"#d8d2c4",1);R(76,150,104,4,"#d8d2c4",1)});
T(18,()=>{block(24,64);R(0,0,256,10,g(255));for(const y of[24,104,184]){sash(34,y,58,52);sash(164,y,58,52)}});
T(19,()=>{for(let i=0;i<8;i++)R(i*32,0,32,256,i%2?"#a5342b":"#efe4cb",1)});
T(20,()=>{R(0,0,256,256,g(150));for(let y=0,k=0;y<256;y+=16,k++)for(let x=(k%2)*-10;x<256;x+=21)R(x+1,y+1,19,14,g(195+rnd()*60|0))});
T(21,()=>{for(let y=0;y<256;y+=20){R(0,y,256,19,g(205+rnd()*50|0));R(0,y+18,256,3,g(120))}});
T(22,()=>{R(0,0,256,256,"#e9dfc4",1);R(0,120,256,70,"#214f7a",1);for(let x=10;x<250;x+=40)R(x,20,30,80,"#1b2024",1);R(0,190,256,10,"#b98d2f",1);R(0,232,256,24,"#1d1a18",1)});
T(23,()=>{R(0,0,256,256,g(225));speck(900,185,255,4);for(let i=0;i<40;i++)R(rnd()*256,rnd()*256,20,10,g(170+rnd()*60|0))});
const a=c.getImageData(0,0,S,S),b=m.getImageData(0,0,S,S).data;for(let i=0;i<b.length;i+=4)a.data[i+3]=b[i];return{size:S,data:new Uint8Array(a.data.buffer)}}

const TILE={plain:0,brick:1,shopA:2,shopB:3,shopC:4,burnt:5,old:6,ashlar:8,rubble:9,thatch:10,slate:11,planks:12,wattle:13,timber:14,lancet:15,classic:16,arched:17,hotel:18,sail:19,setts:20,hull:21,tram:22,debris:23};

/* ---- the mesh builder ---- */
class Build{
constructor(){this.p=[];this.u=[];this.c=[];this.m=[];this.b=[];this.at(0,0,0,0);this.era(0,0);this.ev=2;this.leg=0}
at(x,y,z,a=0){this.o=[x,y,z];this.ca=Math.cos(a);this.sa=Math.sin(a);this.base=y;this.dl=((Math.sin(x*12.9+z*78.2)*43758.5)%1+1)%1;return this}
era(s,e){this.s=s;this.e=e;return this}
/* position in the current frame: x along the front, y up, z towards the front */
v(q,u,w,col){const[x,y,z]=q,o=this.o;this.p.push(o[0]+x*this.ca+z*this.sa,o[1]+y,o[2]-x*this.sa+z*this.ca);this.u.push(u,w);this.c.push(col>>16&255,col>>8&255,col&255,255);this.m.push(this.s,this.e,this.dl*255|0,this.ev);this.b.push(this.base,this.leg)}
quad(a,b,c,d,t=0,col=0xffffff){const i=t%N,j=t/N|0,e=.006,x0=(i+e)/N,x1=(i+1-e)/N,y0=(j+e)/N,y1=(j+1-e)/N;
 this.v(a,x0,y1,col);this.v(b,x1,y1,col);this.v(c,x1,y0,col);this.v(a,x0,y1,col);this.v(c,x1,y0,col);this.v(d,x0,y0,col)}
tri(a,b,c,t=0,col=0xffffff){const i=t%N,j=t/N|0;this.v(a,(i+.02)/N,(j+.98)/N,col);this.v(b,(i+.98)/N,(j+.98)/N,col);this.v(c,(i+.5)/N,(j+.02)/N,col)}
/* t: one tile, or [front,back,left,right,top] */
box(x,y,z,w,h,d,t=0,col=0xffffff){const T=Array.isArray(t)?t:[t,t,t,t,0],a=x-w/2,b=x+w/2,f=z+d/2,k=z-d/2,q=y+h;
 this.quad([a,y,f],[b,y,f],[b,q,f],[a,q,f],T[0],col);this.quad([b,y,k],[a,y,k],[a,q,k],[b,q,k],T[1],col);this.quad([a,y,k],[a,y,f],[a,q,f],[a,q,k],T[2],col);this.quad([b,y,f],[b,y,k],[b,q,k],[b,q,f],T[3],col);this.quad([a,q,f],[b,q,f],[b,q,k],[a,q,k],T[4]||0,col)}
/* a long building: walls cut into bays so that the windows keep their size */
bays(x,y,z,w,h,d,bw,t,col,top=0){const a=x-w/2,f=z+d/2,k=z-d/2,q=y+h,n=Math.max(1,Math.round(w/bw)),m=Math.max(1,Math.round(d/bw));
 for(let i=0;i<n;i++){const l=a+w*i/n,r=a+w*(i+1)/n;this.quad([l,y,f],[r,y,f],[r,q,f],[l,q,f],t,col);this.quad([r,y,k],[l,y,k],[l,q,k],[r,q,k],t,col)}
 for(let i=0;i<m;i++){const l=k+d*i/m,r=k+d*(i+1)/m;this.quad([a,y,l],[a,y,r],[a,q,r],[a,q,l],t,col);this.quad([a+w,y,r],[a+w,y,l],[a+w,q,l],[a+w,q,r],t,col)}
 this.quad([a,q,f],[a+w,q,f],[a+w,q,k],[a,q,k],0,top||col)}
/* pitched roof; ridge along x, or along z when rz is set */
roof(x,y,z,w,h,d,t,col,end=0,ecol=0xffffff,rz=0,over=.3){if(rz){const a=x-w/2-over,b=x+w/2+over,f=z+d/2+over,k=z-d/2-over;this.quad([a,y,k],[a,y,f],[x,y+h,f],[x,y+h,k],t,col);this.quad([b,y,f],[b,y,k],[x,y+h,k],[x,y+h,f],t,col);
  this.tri([x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x,y+h,z+d/2],end,ecol);this.tri([x+w/2,y,z-d/2],[x-w/2,y,z-d/2],[x,y+h,z-d/2],end,ecol);return}
 const a=x-w/2-over,b=x+w/2+over,f=z+d/2+over,k=z-d/2-over,n=Math.max(1,Math.round(w/12));for(let i=0;i<n;i++){const l=a+(b-a)*i/n,r=a+(b-a)*(i+1)/n;this.quad([l,y,f],[r,y,f],[r,y+h,z],[l,y+h,z],t,col);this.quad([r,y,k],[l,y,k],[l,y+h,z],[r,y+h,z],t,col)}
 this.tri([x-w/2,y,z-d/2],[x-w/2,y,z+d/2],[x-w/2,y+h,z],end,ecol);this.tri([x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x+w/2,y+h,z],end,ecol)}
cyl(x,y,z,r,r2,h,n=8,t=0,col=0xffffff,cap=1){if(this.lo)n=Math.min(n,6);for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2,P=(q,s,yy)=>[x+Math.cos(q)*s,yy,z+Math.sin(q)*s];
  if(r2>.001)this.quad(P(a,r,y),P(b,r,y),P(b,r2,y+h),P(a,r2,y+h),t,col);else this.tri(P(a,r,y),P(b,r,y),[x,y+h,z],t,col);
  if(cap&&r2>.001)this.tri(P(a,r2,y+h),P(b,r2,y+h),[x,y+h,z],0,col)}}
ball(x,y,z,r,n=8,m=6,col=0xffffff,sy=1,half=0,t=0){if(this.lo){n=6;m=4}const S=half?m/2:0;for(let j=S;j<m;j++)for(let i=0;i<n;i++){const P=(a,b)=>{const q=-Math.PI/2+b/m*Math.PI,s=a/n*Math.PI*2;return[x+Math.cos(q)*Math.cos(s)*r,y+Math.sin(q)*r*sy,z+Math.cos(q)*Math.sin(s)*r]};if(j===m-1)this.tri(P(i,j),P(i+1,j),P(i,j+1),t,col);else this.quad(P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1),t,col)}}
/* a thin bar between two points */
bar(a,b,r,col,t=0){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=Math.hypot(...d)||1,u=Math.abs(d[1])/L>.9?[1,0,0]:[0,1,0],X=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],nn=p=>{const l=Math.hypot(...p);return p.map(c=>c/l*r)},s=nn(X(d,u)),w=nn(X(d,s)),P=(o,i,j)=>[o[0]+s[0]*i+w[0]*j,o[1]+s[1]*i+w[1]*j,o[2]+s[2]*i+w[2]*j],c=[[-1,-1],[1,-1],[1,1],[-1,1]];
 for(let k=0;k<4;k++){const m=c[k],n=c[(k+1)%4];this.quad(P(a,...m),P(a,...n),P(b,...n),P(b,...m),t,col)}}
/* ---- a person, 1.7 m tall, facing +z ---- */
man(o={}){this.lo=o.lo?1:0;const sk=o.skin||0xe3b493,h=o.h||1,Y=y=>y*h,tu=o.tunic||0x7a5a3a,lg=o.legs||0x4a3b2e,hair=o.hair||0x5b3a21,lo=o.skirt===undefined?.75:o.skirt,big=o.wide||1;
 const L=(x,s)=>{this.leg=s;this.cyl(x,Y(.06),0,.075*big,.09*big,Y(.8),6,0,lg);this.box(x,0,.05,.13,Y(.1),.27,0,o.shoes||0x2b2019);this.leg=0};
 if(lo>.15){L(-.11,1);L(.11,-1)}else{this.leg=0;this.box(-.11,0,.1,.12,.08,.25,0,o.shoes||0x2b2019);this.box(.11,0,.1,.12,.08,.25,0,o.shoes||0x2b2019)}
 this.cyl(0,Y(lo),0,(lo<.4?.36:.27)*big,.19*big,Y(1.02-lo),9,0,o.skirtCol||tu,0);           /* skirt of the tunic or dress */
 this.cyl(0,Y(1),0,.185*big,.225*big,Y(.4),9,0,tu);this.ball(0,Y(1.4),0,.225*big,9,4,tu,.35);       /* chest, shoulders */
 if(o.belt)this.cyl(0,Y(.98),0,.2*big,.2*big,Y(.06),9,0,o.belt);if(o.apron){const r=(lo<.4?.36:.27)*big+.035;this.quad([-.16,Y(lo+.1),r],[.16,Y(lo+.1),r],[.12,Y(1.03),.225*big],[-.12,Y(1.03),.225*big],0,o.apron)}
 const arm=(s,p)=>{const S=[s*.25*big,Y(1.37),0],E=p?p[0]:[s*.33,Y(1.1),.02],H=p?p[1]:[s*.31,Y(.86),.12];this.bar(S,E,.06*big,tu);this.bar(E,H,.05*big,o.sleeve||tu);this.ball(H[0],H[1],H[2],.06,6,4,sk);return H};
 const hr=arm(1,o.right),hl=arm(-1,o.left);
 this.cyl(0,Y(1.42),0,.065,.06,Y(.12),7,0,sk);const hy=Y(1.62);this.ball(0,hy,0,.115,10,8,sk,1.18);
 if(!o.lo){this.box(0,hy-.015,.118,.026,.045,.03,0,sk);for(const s of[-1,1]){this.box(s*.042,hy+.018,.103,.022,.02,.014,0,0x1c1512);this.box(s*.042,hy+.05,.1,.04,.01,.014,0,hair)}this.box(0,hy-.062,.103,.045,.01,.01,0,0x9c5a4a)}
 if(o.beard){this.ball(0,hy-.085,.055,.085,8,6,hair,1.05)}
 if(o.hood){this.ball(0,hy+.01,-.025,.145,9,8,o.hood,1.15);this.cyl(0,Y(1.36),0,.26,.12,Y(.16),9,0,o.hood,0)}
 else if(!o.bald){this.ball(0,hy+.035,-.02,.126,10,8,hair,1.12);if(o.long)this.ball(0,hy-.13,-.07,.12,8,6,hair,1.5)}
 else this.cyl(0,hy-.02,-.012,.122,.118,.06,10,0,hair,0);
 /* the face in front of hair or hood */if(o.hood||!o.bald){this.ball(0,hy-.012,.03,.103,10,8,sk,1.16)}
 const H=o.hat;if(H==="helmet"){this.ball(0,hy+.05,0,.14,10,6,0x8d949a,1.15,1);this.cyl(0,hy+.04,0,.143,.143,.03,10,0,0x6d747a,0);this.box(0,hy-.02,.135,.025,.09,.015,0,0x6d747a)}
 if(H==="kettle"){this.ball(0,hy+.06,0,.14,10,6,0x8d949a,1,1);this.cyl(0,hy+.05,0,.23,.14,.03,12,0,0x7a8187)}
 if(H==="tricorn"||H==="round"){this.cyl(0,hy+.07,0,H==="round"?.2:.24,H==="round"?.2:.22,.025,H==="round"?12:3,0,o.hatCol||0x231d1a);this.cyl(0,hy+.09,0,.125,.115,.13,10,0,o.hatCol||0x231d1a)}
 if(H==="cap"){this.cyl(0,hy+.07,0,.14,.17,.05,10,0,o.hatCol||0x5c5a3e);this.box(0,hy+.06,.14,.17,.015,.09,0,o.hatCol||0x3f3d2a)}
 if(H==="flat"){this.cyl(0,hy+.065,.02,.15,.13,.05,10,0,o.hatCol||0x4d4a45)}
 if(H==="bonnet"){this.ball(0,hy+.045,-.025,.142,10,8,o.hatCol||0xf2efe6,1.05)}if(H==="bonnet"){this.ball(0,hy-.012,.035,.103,10,8,sk,1.14)}
 if(H==="scarf"){this.ball(0,hy+.03,-.02,.134,9,8,o.hatCol||0xd8cba8,1.12);this.ball(0,hy-.012,.032,.103,10,8,sk,1.14);this.cyl(0,Y(1.4),0,.2,.11,.12,9,0,o.hatCol||0xd8cba8,0)}
 if(H!==undefined||o.hood||!o.bald)for(const s of[-1,1]){this.box(s*.04,hy+.012,.131,.022,.02,.01,0,0x1c1512)}if(!o.lo&&(!o.bald||o.hood)){this.box(0,hy-.02,.137,.024,.042,.022,0,sk);this.box(0,hy-.068,.121,.044,.009,.008,0,0x9c5a4a)}
 if(o.cloak){const c=o.cloak,b=Y(o.cloakTo||.45);for(let i=0;i<6;i++){const A=k=>Math.PI*(1.0+k/6),P=(k,r,y)=>[Math.cos(A(k))*r*big,y,Math.sin(A(k))*r*big];this.quad(P(i,.38,b),P(i+1,.38,b),P(i+1,.25,Y(1.42)),P(i,.25,Y(1.42)),0,c)}this.ball(.12,Y(1.38),.17,.035,6,4,0xc9a24a)}
 this.lo=0;return{right:hr,left:hl,Y}}
}
window.WTKit={atlas,TILE,Build};
})();

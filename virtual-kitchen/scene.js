/* The virtual kitchen: draws the room on a canvas, in one long picture 2060 wide and 760 high. The camera (cam: x, y, w, h)
   glides from station to station. KITCHEN.draw(ctx, width, height, state, view) draws one frame; view holds
   cam, now (seconds, for steam and bubbles), goggles, busy (the action going on: its fx and how far along it is) and calm (reduced motion). */
(()=>{"use strict";
const K=globalThis.KITCHEN,{cl,ramp}=K,TAU=Math.PI*2;
K.W=2060;K.H=760;
K.CAMS={all:[0,60,2060,700],fridge:[-20,110,420,470],sink:[300,250,380,400],prep:[655,385,390,275],hob:[1035,370,370,290],oven:[1375,150,320,330],table:[1680,385,380,275]};
const rnd=i=>{const x=Math.sin(i*127.1+31.7)*43758.5453;return x-Math.floor(x)},lerp=(a,b,t)=>a+(b-a)*t;
const mix=K.mix=(a,b,t)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),p=h(a),q=h(b);t=cl(t);return`rgb(${p.map((v,i)=>Math.round(lerp(v,q[i],t))).join()})`};
/* a colour that goes through several stops as t goes from 0 to 1 */
const through=(cs,t)=>{t=cl(t)*(cs.length-1);const i=Math.min(cs.length-2,Math.floor(t));return mix(cs[i],cs[i+1],t-i)};
let c;
const box=(x,y,w,h,f,r=0)=>{c.fillStyle=f;c.beginPath();r?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);c.fill()};
const el=(x,y,rx,ry,f,a=0,b=TAU)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),0,a,b);c.fill()};
const ring=(x,y,rx,ry,s,w=2)=>{c.strokeStyle=s;c.lineWidth=w;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.stroke()};
const line=(pts,s,w=2,close)=>{c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin="round";c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));close&&c.closePath();c.stroke()};
const path=(d,f,s,w=2)=>{const p=new Path2D(d);if(f&&f!=="none"){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin="round";c.stroke(p)}};
const at=(x,y,a,k,fn)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);fn();c.restore()};
const grad=(x0,y0,x1,y1,...st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach((q,i)=>g.addColorStop(i/(st.length-1),q));return g};
const glow=(x,y,r,f)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,f.replace(/[\d.]+\)$/,"0)"));c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
const shade=(x,y,rx,ry,a=.22)=>{c.save();c.translate(x,y);c.scale(1,ry/rx);glow(0,0,rx,`rgba(30,15,5,${a})`);c.restore()};
/* steam or smoke rising from a spot */
const steam=(x,y,k,t,col="214,224,230",wide=40)=>{if(k<.03)return;for(let i=0;i<9;i++){const u=(t*.16+i/9+rnd(i))%1,r=12+u*34;glow(x+(rnd(i+5)-.5)*wide*2+Math.sin(t*.9+i*2)*10*u,y-u*150,r,`rgba(${col},${(.6*k*Math.sin(u*Math.PI)).toFixed(3)})`)}};
/* ---------- the room ---------- */
const WOOD="#c98f56",TEAL="#1f5f63",TEAL2="#184d51";
const door=(x,y,w,h,f=TEAL)=>{box(x,y,w,h,f,6);box(x+9,y+9,w-18,h-18,"#0000001f",4);box(x+12,y+12,w-24,h-24,f,3)};
const jar=(x,y,w,h,f,lid="#b8793f")=>{box(x,y,w,h,"#ffffff66",6);box(x+3,y+h*.32,w-6,h*.68-3,f,4);box(x-1,y-7,w+2,9,lid,3);box(x+4,y+4,4,h-10,"#ffffff77",2)};
const plant=(x,y,k=1)=>{for(let i=0;i<15;i++){const a=-Math.PI/2+(i-7)*.2,l=(34+rnd(i)*22)*k;c.strokeStyle="#3d7a35";c.lineWidth=2*k;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5,y+Math.sin(a)*l*.8,x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke();at(x+Math.cos(a)*l,y+Math.sin(a)*l,a,k,()=>el(0,0,9,5.5,i%2?"#4f9a43":"#66b356"))}path(`M${x-18*k} ${y-4*k}h${36*k}l${-5*k} ${32*k}h${-26*k}z`,"#c8623a")};
function room(s,t){
 box(-600,-300,3260,790,grad(0,100,0,480,"#f6ecd9","#efe0c5"));
 /* tiles above the worktop */
 box(310,330,1060,142,"#fbf8f0");box(1670,330,990,142,"#fbf8f0");c.strokeStyle="#ddd2bd";c.lineWidth=1.5;c.beginPath();for(let r=0;r<4;r++){const y=330+r*36;for(const[a,b]of[[310,1370],[1670,2660]]){c.moveTo(a,y);c.lineTo(b,y);for(let x=a+(r%2?36:0);x<b;x+=72){c.moveTo(x,y);c.lineTo(x,y+36)}}}c.stroke();
 /* window over the sink: hills, sheep and a moving cloud */
 box(364,96,272,216,"#fffdf7",8);c.save();c.beginPath();c.rect(378,110,244,188);c.clip();box(378,110,244,188,grad(0,110,0,298,"#8ecbe8","#dff1f6"));const cx=378+(t*5)%360-60;for(const[a,b,r]of[[0,0,18],[22,-8,22],[46,2,17]])el(cx+a,150+b,r,r*.75,"#ffffffdd");
 path("M370 262Q430 190 500 236T630 212V300H370z","#7fae62");path("M370 276Q450 232 520 266T630 250V300H370z","#5f9a4c");for(const[x,y]of[[430,272],[452,279],[560,277]]){el(x,y,7,4.6,"#fff");el(x-7,y-1,2.4,2.4,"#333")}line([[378,284],[500,270],[622,282]],"#8b8f86",3);c.restore();box(496,110,8,188,"#fffdf7");box(378,200,244,7,"#fffdf7");box(354,306,292,14,"#fffdf7",4);plant(404,300,.62);
 /* shelf over the worktop with jars, and a rail of tools */
 box(690,238,320,12,WOOD,3);jar(704,180,38,58,"#f2e5c6");jar(752,190,34,48,"#e3b04b");jar(796,176,40,62,"#a8562e");jar(846,192,32,46,"#7c9c48");box(892,186,18,52,"#c8402e",3);box(914,178,20,60,"#2b6c8f",3);box(938,190,16,48,"#e0a52c",3);plant(984,212,.55);
 box(700,288,300,5,"#8d979a",2);[[724,"l"],[764,"w"],[806,"s"],[850,"l"],[892,"g"],[950,"b"]].forEach(([x,k])=>{line([[x,290],[x,k==="b"?318:326]],"#9aa4a7",4);if(k==="l")el(x,338,11,13,"#aab3b6");if(k==="s")box(x-10,322,20,28,"#aab3b6",4);if(k==="w")for(let i=-2;i<3;i++){c.strokeStyle="#aab3b6";c.lineWidth=1.8;c.beginPath();c.ellipse(x,340,Math.abs(i)*5+.5,18,0,0,TAU);c.stroke()}if(k==="g"){box(x-13,318,26,38,"#aab3b6",3);for(let i=0;i<9;i++)el(x-7+i%3*7,326+(i/3|0)*10,2,2,"#6f7a7d")}if(k==="b"){box(x-24,312,48,42,"#c93b2e",5)}});
 /* extractor hood */
 path("M1130 60h160v90l50 58v22h-260v-22l50-58z",grad(1080,0,1340,0,"#b8c1c4","#e6ebec","#aab4b7"));box(1080,208,260,20,"#8f9a9e",3);el(1210,229,40,4,"#fff6d8");glow(1210,240,190,"rgba(255,226,140,.4)");
 /* picture, clock */
 box(1716,120,120,92,"#fffdf7",4);box(1726,130,100,72,"#f3c64a");el(1776,168,26,26,"#d2452f");path("M1776 144q-2-12 8-16","none","#3d7a35",4);
 el(1930,166,48,48,"#1f5f63");el(1930,166,41,41,"#fffdf7");for(let i=0;i<12;i++){const a=i*TAU/12;line([[1930+34*Math.sin(a),166-34*Math.cos(a)],[1930+38*Math.sin(a),166-38*Math.cos(a)]],"#444",i%3?1.5:3)}const m=(s?s.t:0)/60*TAU;line([[1930,166],[1930+18*Math.sin(m/12+1.1*TAU/4),166-18*Math.cos(m/12+1.1*TAU/4)]],"#222",4);line([[1930,166],[1930+30*Math.sin(m),166-30*Math.cos(m)]],"#222",3);el(1930,166,3.5,3.5,"#c93b2e");
 /* worktop */
 box(-600,470,3260,172,grad(0,470,0,642,"#d9a56c","#c48a50"));c.strokeStyle="#00000012";c.lineWidth=2;c.beginPath();for(let i=0;i<9;i++){const y=478+i*19;c.moveTo(-600,y);for(let x=-600;x<2700;x+=60)c.lineTo(x,y+Math.sin(x*.011+i*2)*3)}c.stroke();box(-600,470,3260,8,"#0000001a");box(-600,640,3260,14,"#a56f3b");box(-600,654,3260,120,"#123b3e");
 for(let x=330;x<2500;x+=172){if(x>1360&&x<1660)continue;door(x,662,162,130);box(x+66,674,30,6,"#d8b36a",3)}
 fridge(s);sink(s,t);oven(s,t)}
function fridge(s){const open=s&&s.at==="fridge"&&!s.f.got&&!(s.f.salad&&s.f.chicken);
 box(30,86,282,700,"#c9d2d4",14);box(38,94,266,470,open?"#eef7fa":"#dfe6e7",10);box(38,572,266,240,"#dfe6e7",10);box(280,596,9,90,"#8d989b",4);
 if(!open){box(280,250,9,150,"#8d989b",4);box(66,150,58,70,"#fff6b8");line([[74,168],[114,168]],"#998",2);line([[74,182],[106,182]],"#998",2);el(95,150,5,5,"#c93b2e");box(150,176,76,56,"#fff");path("M154 226l20-28 16 18 10-12 22 22z","#6aa84f");el(208,190,6,6,"#ffc83d");el(188,176,5,5,"#2b6c8f");return}
 /* the inside: raw meat goes at the bottom */
 box(52,108,238,442,grad(0,108,0,550,"#ffffff","#d8ebf1"),6);glow(171,120,200,"rgba(255,255,255,.9)");for(const y of[210,312,414])box(52,y,238,6,"#a9c4cc");
 const d=s.dish;box(66,140,34,70,"#fff",5);box(66,140,34,22,"#2b7bba",5);box(112,168,60,42,"#f7d774",5);box(112,184,60,10,"#e0a52c");
 for(let i=0;i<4;i++)el(200+i*21,199,10,12,"#e2b184");
 el(98,296,34,18,"#f4b942");el(98,290,34,14,"#ffd66b");box(150,276,60,36,"#c8623a",6);box(230,262,40,50,"#ffffff",8);box(230,276,40,18,"#8a5fa8");
 if(d==="chicken"){if(!s.f.salad){lettuce(100,392,1);tomato(168,396);tomato(196,398)}if(!s.f.chicken){box(74,486,130,54,"#fff",6);chickenRaw(139,510,.8);}}else{lettuce(110,392,.9);if(d==="omelette"||1)parsley(200,404,.8)}
 box(52,522,238,22,"#b9d2da88",4)}
const lettuce=(x,y,k)=>at(x,y,0,k,()=>{for(let i=0;i<9;i++){const a=i*TAU/9;el(Math.cos(a)*18,Math.sin(a)*10,16,12,i%2?"#7cc152":"#93d066")}el(0,-3,15,11,"#c2e88f")});
const tomato=(x,y,r=13)=>{el(x,y,r,r*.9,"#d8362a");el(x-r*.35,y-r*.35,r*.25,r*.18,"#ff9d8f");path(`M${x-5} ${y-r*.8}l5 3 5-3-2 5h-6z`,"#3d7a35")};
const parsley=(x,y,k)=>at(x,y,0,k,()=>{for(let i=0;i<7;i++){const a=-1.57+(i-3)*.24;line([[0,20],[Math.cos(a)*30,Math.sin(a)*30]],"#5c9a45",2.5);for(let j=0;j<4;j++)el(Math.cos(a)*30+(rnd(i*4+j)-.5)*18,Math.sin(a)*30+(rnd(i*4+j+50)-.5)*16,6,5,j%2?"#3f8a35":"#56a548")}});
const chickenRaw=(x,y,k)=>at(x,y,0,k,()=>{path("M-58 6Q-60-20-26-24T34-18 62 2Q58 20 24 20T-34 22-58 6z","#f3b7a9","#dc9486",2);path("M-40-2Q-10-16 30-8","none","#fbd9d0",5);path("M-36 10Q0 2 40 8","none","#e59f91",2)});
function sink(s,t){box(388,500,220,112,"#aeb9bc",16);box(398,508,200,96,grad(0,508,0,604,"#6f7b7f","#97a3a7"),12);el(498,566,12,6,"#4b5558");
 path("M498 500V420q0-36 34-36t34 36","none","#c3cccf",13);path("M498 500V420q0-36 34-36t34 36","none","#eef2f3",4);box(484,488,28,14,"#a7b1b4",4);line([[452,500],[452,474],[432,466]],"#c3cccf",9);box(628,452,30,48,"#7fb8a6",7);box(638,436,10,18,"#5f978a",3);line([[643,438],[630,438]],"#5f978a",5);
 el(350,566,28,12,"#0000001a");box(326,540,48,22,"#f2c33d",6);box(326,552,48,10,"#3f8f5c",4);
 const f=s&&s.fxNow;if(f==="wash"||f==="rinse"||f==="splash"){box(561,418,9,140,"#bfe6f5cc",4);for(let i=0;i<14;i++){const u=(t*1.8+rnd(i))%1;el(566+(rnd(i+7)-.5)*110*u,560-Math.sin(u*3.1)*46*rnd(i+3),3,3,"#dff4fbcc")}if(f==="wash")for(let i=0;i<26;i++)el(530+rnd(i)*76,548+rnd(i+40)*34+Math.sin(t*3+i)*2,5+rnd(i+9)*7,4+rnd(i+9)*6,"#ffffffcc");if(f==="splash")chickenRaw(560,566,.62)}}
function oven(s,t){const o=s?s.oven:{T:20,set:0},hot=cl((o.T-20)/200),f=s?s.f:{};box(1392,86,268,700,TEAL2,8);box(1408,150,236,320,"#2b3235",10);box(1420,160,212,46,"#181d1f",6);
 c.fillStyle=o.set?"#ff9d3b":"#5c666a";c.font="700 26px Lexend,sans-serif";c.textAlign="center";c.fillText(o.set?Math.round(o.T)+" °C":"--",1526,192);el(1444,183,12,12,"#c3cccf");el(1608,183,12,12,"#c3cccf");line([[1444,183],[1444,174]],"#333",3);line([[1608,183],[1608,174]],"#333",3);
 box(1424,218,204,10,"#c3cccf",5);box(1424,238,204,220,"#0e1113",8);const lit=o.set||f.inOven;box(1436,250,180,196,lit?mix("#4a3420","#8a4a16",hot):"#1b2022",5);if(lit){glow(1526,270,140,`rgba(255,170,70,${.2+hot*.35})`)}
 const el2=mix("#5a4a42","#ff5a1f",o.set?hot:0);line([[1450,262],[1482,262],[1482,268],[1514,268],[1514,262],[1546,262],[1546,268],[1578,268],[1578,262],[1602,262]],el2,5);if(!(s&&s.oven.grill))line([[1450,438],[1602,438]],el2,5);
 for(let i=0;i<4;i++)line([[1440,300+i*38],[1612,300+i*38]],"#8d8378",1.5);
 if(f.inOven){if(s.dish==="scones"){box(1446,372,160,7,"#3a4144",3);for(let i=0;i<4;i++)scone(1468+i*38,371,f,.62,t)}else gratin(1526,346,f,.78,t)}
 box(1436,250,180,196,"#ffffff0d",5);path("M1446 440L1500 256H1530L1476 440z","#ffffff14");door(1404,480,244,300,TEAL);box(1404,98,244,40,TEAL,5)}
/* ---------- food ---------- */
const sconeCol=b=>through(["#f5e2b8","#eec57d","#d99a45","#b06a25","#5a3216","#241510"],b/2.6);
const scone=(x,y,f,k,t)=>{const h=(f.thick?22:10)*(1+1.3*(f.rise||0)),w=27,b=f.brown||0;at(x,y,0,k,()=>{box(-w,-h,2*w,h,mix("#f7e8c6","#e6bf83",b*.6),7);if((f.rise||0)>.3)for(let i=0;i<4;i++)line([[-w+6+rnd(i)*8,-h*.5+i*2],[w-10,-h*.5+i*2+rnd(i+3)*3]],"#d9b37a66",1.5);el(0,-h,w,9,sconeCol(b));if(f.glaze)el(-6,-h-2,12,3,"#ffffff55")})};
const mac=(x,y,a,k=1,col="#f4d58a")=>at(x,y,a,k,()=>{c.strokeStyle="#c9983f";c.lineWidth=9;c.lineCap="butt";c.beginPath();c.arc(0,0,9,.3,2.9);c.stroke();c.strokeStyle=col;c.lineWidth=6.5;c.beginPath();c.arc(0,0,9,.25,2.95);c.stroke()});
const gratin=(x,y,f,k)=>at(x,y,0,k,()=>{shade(0,26,110,30);path("M-92 -8L-80 34Q0 48 80 34L92 -8z","#2b6c8f");path("M-80 34Q0 48 80 34","none","#1f5270",3);el(0,-8,94,22,"#3f86ab");el(0,-8,84,17,f.lumps>.3?"#f1dd9f":"#f7dc88");c.save();c.beginPath();c.ellipse(0,-8,84,17,0,0,TAU);c.clip();for(let i=0;i<34;i++)mac(-78+rnd(i)*156,-20+rnd(i+60)*24,rnd(i+9)*6,.75);const b=f.brown||0;if(b>.08)for(let i=0;i<46;i++)el(-84+rnd(i+20)*168,-24+rnd(i+80)*32,6+rnd(i)*10,3+rnd(i+5)*4,through(["#f0bd5500","#e0922d","#a45a1c","#3c2010","#120b08"].map(q=>q.slice(0,7)),b/2.4));c.restore();ring(0,-8,89,19,"#2b6c8f",4)});
const strips=(n,put,f)=>{const p=f.core||5,raw=1-ramp(p,45,72),b=Math.max(f.A||0,f.B||0);for(let i=0;i<n;i++){const[x,y,a]=put(i);at(x,y,a,1,()=>{const base=raw>.02?mix("#f6eee0","#f0aa9b",raw):"#f6eee0",c1=mix("#f6eee0","#f0aa9b",raw);box(-17,-6,34,13,"#00000022",6);box(-17,-8,34,13,c1,6);const show=i%2?f.B||0:f.A||0,bb=f.pan?(f.B||0):Math.max(show,b*.7);if(bb>.08)box(-15,-8,30,9,through(["#f3d9a6","#dba04c","#a7642a","#4a2613","#1a0f0a"],bb/2.4),5);void base})}};
const saladBits=(n,put)=>{for(let i=0;i<n;i++){const[x,y]=put(i);i%4===3?(el(x,y,7,5,"#d8362a"),el(x,y,4,2.6,"#f07a64")):at(x,y,rnd(i)*3,1,()=>path("M-9 0Q-4-8 9-3 5 6-9 0z",i%2?"#7cc152":"#a5da74"))}};
const plate=(x,y,k=1)=>{shade(x,y+6,104*k,34*k);el(x,y+3,92*k,31*k,"#cdd6d8");el(x,y,92*k,31*k,"#fff");el(x,y+1,64*k,20*k,"#f1f4f4")};
const bowl=(x,y,r,h,fill,col="#e8e2d6")=>{shade(x,y+h*.2,r*1.2,r*.4);path(`M${x-r} ${y-h}Q${x-r*.8} ${y+8} ${x} ${y+8}T${x+r} ${y-h}z`,grad(x-r,0,x+r,0,col,"#fffdf8",col));el(x,y-h,r,r*.32,"#fffdf8");el(x,y-h+2,r*.9,r*.26,"#d8d0c2");if(fill){c.save();c.beginPath();c.ellipse(x,y-h+2,r*.9,r*.26,0,0,TAU);c.clip();fill(y-h+4);c.restore()}};
const board=(x,y,col,edge)=>{shade(x,y+20,100,30);path(`M${x-66} ${y-34}h132l14 62h-160z`,col);path(`M${x-80} ${y+28}h160v9h-160z`,edge);path(`M${x-58} ${y-28}h116l10 48h-136z`,"none","#ffffff55",2)};
const knife=(x,y,a)=>at(x,y,a,1,()=>{path("M0-5H58Q74-4 80 6H0z","#dfe6e8","#9aa6aa",1);box(-42,-6,44,11,"#2b2320",4);el(-32,0,2,2,"#bbb");el(-14,0,2,2,"#bbb")});
/* a pan on its ring. kind: pan (shallow), sauce, pot */
const SIZE={pan:[84,34,20],sauce:[60,25,48],pot:[72,30,64]},SPOT=n=>n===1?[[1210,566]]:[[1130,566],[1290,566]];
function drawPan(p,x,y,s,t,i){const[rx,ry,h]=SIZE[p.kind],top=y-h,hot=cl((p.T-60)/250);shade(x,y+8,rx*1.4,ry*1.4,.3);
 /* the handle: out over the front edge, or in along the worktop */
 const hx=p.out?x+rx*.3:x+(i?rx+58:-rx-58),hy=p.out?top+ry+62:top+4;if(p.kind!=="pot"||1)line([[p.out?x+rx*.22:x+(i?rx*.9:-rx*.9),p.out?top+ry*.9:top+3],[hx,hy]],"#22282a",13);line([[lerp(x,hx,.62),lerp(top+ry*.6,hy,.62)],[hx,hy]],"#444d50",5);
 path(`M${x-rx} ${top}L${x-rx*.9} ${y}A${rx*.9} ${ry*.9} 0 0 0 ${x+rx*.9} ${y}L${x+rx} ${top}z`,p.kind==="pan"?grad(x-rx,0,x+rx,0,"#23282a","#50585b","#1c2022"):grad(x-rx,0,x+rx,0,"#8d999d","#eef2f3","#7f8b8f"));
 el(x,top,rx,ry,p.kind==="pan"?"#3b4245":"#dfe6e8");const ix=rx-5,iy=ry-4;el(x,top+2,ix,iy,p.kind==="pan"?"#1c2022":"#a9b4b7");
 c.save();c.beginPath();c.ellipse(x,top+2,ix,iy,0,0,TAU);c.clip();inPan(p,x,top+2,ix,iy,s,t);c.restore();
 steam(x,top-6,p.wet?ramp(p.T,60,100):s.f.pan||s.f.poured&&!s.f.folded?ramp(p.T,90,170)*.7:0,t);steam(x,top-6,p.smoke*1.5,t,"110,110,115",50);
 if(p.fire)for(let j=0;j<22;j++){const u=(t*1.5+rnd(j))%1,fx=x+(rnd(j+4)-.5)*rx*1.7*(1-u*.6),sz=(1-u)*24+5;el(fx,top-u*130,sz*.55,sz,["#ffdf5a","#ff9d2e","#ef4a1c"][j%3]+"cc")}
 void hot}
function inPan(p,x,y,rx,ry,s,t){const f=s.f,B=n=>{for(let i=0;i<n;i++){const u=(t*(1.2+rnd(i))+rnd(i+3))%1;ring(x+(rnd(i+Math.floor(t*1.2+rnd(i)))*2-1)*rx*.85,y+(rnd(i+20+Math.floor(t))*2-1)*ry*.8,2+u*7,1+u*3.6,`rgba(255,255,255,${.75*(1-u)})`,1.6)}};
 if(p.kind==="pan"){if(p.fat){const br=p.fat==="butter"?through(["#f7d774","#f0c050","#a4662a","#3a2212"],(p.T-60)/170):"#e8c45a";c.globalAlpha=.55;el(x,y+2,rx*.9*ramp(p.T,20,60)+14,ry*.85*ramp(p.T,20,60)+5,br);c.globalAlpha=1;if(p.fat==="butter"){if(p.T<48)box(x-14,y-10,28,14,"#f9e08a",3);else if(p.T>95&&!f.poured)for(let i=0;i<40;i++)el(x+(rnd(i)*2-1)*rx*.8,y+(rnd(i+44)*2-1)*ry*.75,3+Math.sin(t*4+i)*1.4,2,"#fff8dccc")}}
  if(f.poured&&!f.folded){const top=cl(f.top),e=through(["#ffd23a","#fbd65f","#f6d87a","#e6b45a"],f.top/1.6);el(x,y+1,rx*.9,ry*.88,through(["#f7dc7c","#e0a63f","#9c5a22","#2e1a0e"],f.brown/3));el(x,y,rx*(.84-.03*Math.min(4,f.pulls)),ry*(.8-.03*Math.min(4,f.pulls)),e);for(let i=0;i<6+f.pulls*3;i++){c.strokeStyle="#fff2b388";c.lineWidth=4;c.beginPath();c.ellipse(x+(rnd(i)-.5)*rx*1.1,y+(rnd(i+9)-.5)*ry,12+rnd(i+2)*12,4,rnd(i)*3,0,3.4);c.stroke()}if(top<.95){c.globalAlpha=1-top;el(x-4,y,rx*.62,ry*.55,"#ffbf1f");el(x-20,y-6,20,5,"#fff9");c.globalAlpha=1}}
  if(f.pan){strips(12,i=>[x+(rnd(i*3+f.turns)*2-1)*rx*.66,y+(rnd(i*3+1+f.turns)*2-1)*ry*.6+4,rnd(i+f.turns*5)*3],f);if(p.T>110)B(12)}return}
 if(p.kind==="pot"){if(!f.water)return;el(x,y+3,rx,ry,"#bfe0ea");if(f.pasta)for(let i=0;i<26;i++)mac(x+(rnd(i)*2-1)*rx*.82+Math.sin(t*2+i)*(p.T>96?3:0),y+4+(rnd(i+30)*2-1)*ry*.7,rnd(i)*6+(p.T>96?t*.6:0),.7+.25*cl(f.soft));B(p.T>97?26:p.T>80?7:0);if(f.over)for(let i=0;i<50;i++)el(x+(rnd(i)*2-1)*rx,y+(rnd(i+7)*2-1)*ry-3,8,6,"#fffce9cc");return}
 if(!f.butter)return;if(!f.milk){const col=f.flour?through(["#f6e3a8","#f0d08a","#a8682c","#3a2212"],f.burn*1.2):"#f3cd58";el(x,y+4,rx*(p.T>35||f.flour?.86:.34),ry*(p.T>35||f.flour?.8:.36),col);if(f.flour)for(let i=0;i<20;i++)el(x+(rnd(i)*2-1)*rx*.7,y+4+(rnd(i+5)*2-1)*ry*.6,3,2,"#fff5cf");else if(p.T>95)B(9);return}
 el(x,y+3,rx,ry,f.cheesed?"#f6cb5a":mix("#fffaf0","#f8edcd",f.gel));if(f.lumps>.12)for(let i=0;i<f.lumps*28;i++){el(x+(rnd(i)*2-1)*rx*.8,y+4+(rnd(i+11)*2-1)*ry*.7,5+rnd(i)*4,3.5+rnd(i)*2,"#fffdf5");ring(x+(rnd(i)*2-1)*rx*.8,y+4+(rnd(i+11)*2-1)*ry*.7,5+rnd(i)*4,3.5+rnd(i)*2,"#d9bd7f",1.2)}
 if(f.burn>.35)for(let i=0;i<9;i++)el(x+(rnd(i+70)*2-1)*rx*.8,y+4+(rnd(i+71)*2-1)*ry*.7,4,2,"#6b3f1d");const sw=s.stir?t*3.4:.6;for(let j=1;j<4;j++){c.strokeStyle="#ffffff99";c.lineWidth=2.4;c.beginPath();c.ellipse(x,y+3,rx*j*.24,ry*j*.24,0,sw+j,sw+j+3.6);c.stroke()}if(p.T>92)B(7);
 const a=s.stir?t*3.4:-.6,wx=x+Math.cos(a)*rx*.5,wy=y+3+Math.sin(a)*ry*.5;line([[wx,wy],[wx+22,wy-90]],"#b98249",7);el(wx,wy,9,5,"#b98249")}
function hob(s,t){path("M1056 494h308l16 138h-340z","#15191b");path("M1056 494h308l2 14h-312z","#ffffff14");const sp=SPOT(s?s.pans.length:1);
 (s?s.pans:[]).forEach((p,i)=>{const[x,y]=sp[i],k=p.dial/9;ring(x,y+6,s.pans.length>1?76:92,s.pans.length>1?30:36,p.dial?`rgba(255,${120-k*70|0},40,${.35+k*.65})`:"#4a5357",4);if(p.dial)glowEl(x,y+6,96,38,`rgba(255,80,20,${k*.6})`)});
 (s?s.pans:[]).forEach((p,i)=>{if(p.on)drawPan(p,...sp[i],s,t,i)});
 if(s&&s.dish==="macaroni"&&s.f.dish&&!s.f.inOven&&!s.f.out)gratin(1210,560,s.f,.95);
 if(s&&s.dish==="macaroni"&&s.f.drained&&!s.f.dish){bowl(1290,590,58,40,y=>{for(let i=0;i<30;i++)mac(1242+rnd(i)*96,y-8+rnd(i+8)*18,rnd(i)*6,.8)},"#b9c4c8")}}
const glowEl=(x,y,rx,ry,f)=>{c.save();c.translate(x,y);c.scale(1,ry/rx);glow(0,0,rx,f);c.restore()};
function prep(s,t){if(!s)return;const f=s.f,fx=s.fxNow,j=fx==="chop"?Math.abs(Math.sin(t*14))*14:0;
 if(s.dish==="chicken")board(766,560,"#c93b2e","#9a2a20");if(s.dish==="omelette"||s.dish==="chicken"){board(944,560,"#3f9a52","#2c7540")}
 if(s.dish==="omelette"){if(f.got&&!f.poured)bowl(766,590,56,44,y=>{if(!f.eggs)return;if(f.whisk){el(766,y,54,16,"#f9cd45");for(let i=0;i<12*f.whisk;i++)ring(724+rnd(i)*84,y-9+rnd(i+4)*20,3+rnd(i)*3,2,"#fff3b5",1.4)}else{el(766,y,54,16,"#f6f0d8");for(const d of[-22,4,26])el(766+d,y+(d%3),12,6.5,"#f5a81c")}if(s.slips.includes("eggshell"))box(786,y-3,9,5,"#e2b184",2)});if(f.got&&!f.eggs)for(let i=0;i<3;i++)el(832+i*15,606-i%2*9,10,12,"#e2b184");if(fx==="whisk"){const a=t*13;at(766+Math.cos(a)*18,546+Math.sin(a)*6,.4,1,()=>{line([[0,0],[24,-80]],"#9aa4a7",6);for(let i=-1;i<2;i++){c.strokeStyle="#c6ced1";c.lineWidth=2;c.beginPath();c.ellipse(-3,8,3+Math.abs(i)*7,17,.25,0,TAU);c.stroke()}})}
  if(f.got&&!f.garnish)f.chopped?[...Array(34)].forEach((_,i)=>el(905+rnd(i)*78,540+rnd(i+30)*36,4,3,i%2?"#3f8a35":"#5fb050")):parsley(944,556,1)}
 if(s.dish==="chicken"){const X={red:766,green:944};if(f.chicken&&!f.strips&&fx!=="splash")box(686,494,0,0,"#000");if(f.chicken&&!f.strips)chickenRaw(766,552,.95);if(f.strips&&!f.pan&&!f.lifted)strips(9,i=>[X[f.strips]-42+(i%5)*21,540+(i/5|0)*22,1.2],f);
  if(f.salad&&!f.chopped){lettuce(928,556,1);tomato(972,560);tomato(986,574)}if(f.chopped&&!f.filled)saladBits(26,i=>[X[f.chopped]-54+rnd(i)*108,535+rnd(i+13)*42])}
 if(s.dish==="macaroni"){board(930,560,"#d9b27a","#a87c45");if(f.got&&!f.grated){path("M900 562l58-20 20 26-58 18z","#f3b23a");path("M920 586l58-18v14l-58 18z","#d8942a")}if(f.grated&&!f.dish)for(let i=0;i<44;i++)at(886+rnd(i)*84+ (rnd(i+4)-.5)*10,536+rnd(i+30)*40,rnd(i)*3,1,()=>box(-7,-1.5,14,3.4,"#f3b23a",1.5));if(f.got){box(700,478,52,92,"#2b7bba",6);box(706,496,40,40,"#fff",4);for(let i=0;i<3;i++)mac(716+i*10,518,i,.7);if((f.milk||0)<3){box(770,482,38,88,"#fff",6);box(770,482,38,24,"#3f9a52",6)}}}
 if(s.dish==="scones"&&f.got){box(690,478,58,86,"#f7efe0",6);box(696,498,46,30,"#c8402e",3);if(!f.mix){box(756,512,34,56,"#fff",5);box(756,512,34,16,"#2b7bba",5)}
  if(!f.cut)bowl(880,604,84,62,y=>{if(!f.flour){return}if(f.mix){el(880,y+4,62,20,"#f4e2b6");for(let i=0;i<8-f.mix*1.4;i++)el(836+rnd(i)*88,y-6+rnd(i+3)*18,9,4,"#ead29b")}else if(f.rub){for(let i=0;i<90;i++)el(808+rnd(i)*144,y-14+rnd(i+90)*34,5,3.4,i%3?"#f7e7bd":"#ecd397")}else{el(880,y+4,74,20,"#fffdf6");for(let i=0;i<6;i++)box(846+i*12,y-6+rnd(i)*10,11,8,"#f9df85",2)}},"#d8a7a0");
  else if(!f.inOven&&!f.out){path("M790 556h190l14 46h-218z","#3a4144");path("M776 602h218v7h-218z","#22282a");for(let i=0;i<4;i++)scone(816+i*46,592,f,.85);if(!f.glaze){el(1008,590,20,9,"#fff");el(1008,588,15,6,"#f5b52a")}}
  if(fx==="roll"){at(870,560+Math.sin(t*7)*16,0,1,()=>{box(-70,-12,140,24,"#d9a56c",11);box(-96,-6,28,12,"#a87443",6);box(68,-6,28,12,"#a87443",6)})}
  if(fx==="sieve")for(let i=0;i<50;i++){const u=(t*1.4+rnd(i))%1;el(836+rnd(i+6)*90,440+u*110,1.8,1.8,"#fffdf6")}}
 if(s.dish!=="scones"&&(f.got||f.chicken||f.salad)&&s.dish!=="macaroni"){const k=s.dish==="omelette"?"green":s.fxBoard;fx==="chop"?knife(({red:766,green:944})[k]||944,552-j,-.12):knife(832,622,-.08)}
 if(fx==="rub"||fx==="mix")for(const d of[-1,1])hand(880+d*30+Math.sin(t*6)*8,548+Math.cos(t*6+d)*5,d,.9);if(fx==="chop"&&s.dish==="macaroni")hand(930+Math.sin(t*9)*18,548,1,.8)}
const hand=(x,y,d,k)=>at(x,y,d*.2,k,()=>{c.scale(d,1);path("M-14-60Q-20-20-17 2 -17 20-8 24L-3 6-2 28Q2 32 5 27L6 8 9 25Q14 28 16 22L14 4 19 14Q25 14 23 6L16-18 14-60z","#eab48f","#b97f5c",2)});
function table(s,t){if(!s)return;const f=s.f,x=1870,y=566;box(1692,482,356,0,"#000");path("M1720 498h300l24 128h-348z","#f4f0e6");path("M1720 498h300l3 14h-306z","#c93b2e55");path("M1698 612h344l2 14h-348z","#c93b2e55");
 at(1752,570,0,1,()=>{line([[0,-28],[0,34]],"#a5b0b3",5);for(const d of[-6,0,6])line([[d,-46],[d,-28]],"#a5b0b3",3)});at(1986,570,0,1,()=>{box(-3,0,6,34,"#a5b0b3",2);box(-4,-46,8,48,"#c6ced1",4)});plate(x,y);
 if(s.dish==="omelette"&&f.plated){path(`M${x-62} ${y+6}Q${x-52} ${y-32} ${x} ${y-32}T${x+62} ${y+6}Q${x} ${y+20} ${x-62} ${y+6}z`,through(["#fbdc74","#eab650","#a8662a","#3a2010"],f.brown/3));path(`M${x-58} ${y+6}Q${x} ${y+16} ${x+58} ${y+6}`,"none","#fff0a8",6);if(f.top<.7)path(`M${x-30} ${y+10}q20 14 60 4`,"none","#ffc21f",8);if(f.garnish)for(let i=0;i<22;i++)el(x-46+rnd(i)*92,y-20+rnd(i+3)*24,3.6,2.6,"#3f8a35");steam(x,y-30,.5,t)}
 if(s.dish==="scones"&&f.out){for(let i=0;i<3;i++){const X=x-46+i*46,Y=y+8-(i===1?8:0);scone(X,Y,f,.82);if(f.jam){const h=(f.thick?22:10)*(1+1.3*f.rise)*.82;box(X-22,Y-h*.55,44,6,"#fff8dc",3);box(X-22,Y-h*.55+4,44,5,"#b3202c",3)}}if(!f.jam)steam(x,y-30,.5,t)}
 if(s.dish==="macaroni"&&(f.out||s.served)){gratin(x,y-6,f,.8);steam(x,y-30,.8,t)}
 if(s.dish==="chicken"){if(f.lifted&&!f.filled){strips(9,i=>[x-40+(i%5)*20,y-6+(i/5|0)*14,.9],f);steam(x,y-20,.5,t)}if(f.filled)for(const d of[-1,1])at(x+d*32,y-6,d*.24,1,()=>{box(-24,-42,48,60,"#f3dcae",16);for(let i=0;i<10;i++)el(-16+rnd(i+d)*32,-34+rnd(i+8)*44,3.4,2.4,"#c9924b88");saladBits(9,i=>[-18+i*4.6,-42-rnd(i)*7]);box(-26,-14,52,34,"#fff",5);box(-26,-6,52,8,"#1f5f63")})}}
/* ---------- germs, seen through the goggles ---------- */
const spots=s=>{const f=s.f,P=SPOT(s.pans.length)[0],X={red:766,green:944},on=s.at;return{fridge:[285,325,8,70],tap:[446,480,26,20],sinkside:[498,520,150,60],knife:[850,620,40,8],red:s.dish==="chicken"?[766,560,66,26]:0,green:s.dish==="omelette"||s.dish==="chicken"?[944,560,66,26]:0,dial:[1210,622,60,7],plate:[1870,568,84,24],
 chicken:!f.chicken?(on==="fridge"?[139,508,48,20]:0):f.filled?[1870,540,40,20]:f.lifted?[1870,562,50,14]:f.pan?[P[0],P[1]-18,56,20]:[X[f.strips]||766,550,48,20],salad:!f.salad?0:f.filled?[1870,528,50,16]:[f.chopped?X[f.chopped]:944,556,50,20],
 shell:f.got&&!f.eggs&&s.dish==="omelette"?[846,602,24,12]:0,egg:s.dish==="omelette"?(!f.eggs?0:f.plated?[1870,552,46,14]:f.poured?[P[0],P[1]-18,58,20]:[766,548,40,10]):f.cut&&!f.glaze?[1008,588,14,5]:0,parsley:f.got?(f.garnish?[1870,546,44,12]:[944,556,40,18]):0,scone:!f.rub?0:f.inOven?[1526,355,70,12]:f.out?[1870,552,60,16]:f.cut?[886,574,80,12]:[880,548,54,14],cheese:!f.got?0:f.inOven?[1526,342,60,12]:f.out?[1870,556,60,14]:f.dish?[1210,552,70,14]:[930,560,44,18]}};
const dots=(n)=>n<1?0:Math.round(Math.log10(n)*9);
const germDots=(n,x,y,rx,ry,t,z)=>{for(let i=0;i<dots(n);i++){const a=rnd(i+z)*TAU,r=Math.sqrt(rnd(i*2+z+5)),px=x+Math.cos(a)*r*rx+Math.sin(t*2+i)*1.2,py=y+Math.sin(a)*r*ry+Math.cos(t*1.7+i)*1.2;c.fillStyle="rgba(120,255,60,.28)";c.beginPath();c.arc(px,py,6.5,0,TAU);c.fill();c.fillStyle="#c8ff5a";c.beginPath();c.arc(px,py,2.7,0,TAU);c.fill()}};
K.draw=(ctx,w,h,s,v)=>{c=ctx;const[x,y,cw,ch]=v.cam,k=v.cover?Math.max(w/cw,h/ch):Math.min(w/cw,h/ch),t=v.calm?0:v.now;c.save();c.clearRect(0,0,w,h);c.translate(w/2,h/2);c.scale(k,k);c.translate(-(x+cw/2),-(y+ch/2));if(s){s.fxNow=v.busy;s.fxBoard=v.board}
 room(s,t);hob(s,t);prep(s,t);table(s,t);
 if(v.goggles&&s){c.save();c.globalCompositeOperation="multiply";box(-600,-300,3300,1400,"#6f63b8");c.restore();const P=spots(s);let z=0;for(const q in P){z+=17;if(P[q]&&s.g[q])germDots(s.g[q],...P[q],t,z)}}
 c.restore();
 /* your hands, always in view in the corner when the goggles are on */
 if(v.goggles&&s){const q=Math.min(1.45,h/340),X=70*q,Y=h-16*q;c.save();for(const d of[-1,1]){at(X+d*24*q,Y-34*q,d*.06+Math.PI,q*.92,()=>{c.scale(d,1);path("M-14-60Q-20-20-17 2 -17 20-8 24L-3 6-2 28Q2 32 5 27L6 8 9 25Q14 28 16 22L14 4 19 14Q25 14 23 6L16-18 14-60z","#8d78b5","#d9ccff",2)})}germDots(s.g.hands||0,X,Y-38*q,42*q,34*q,t,3);c.restore()}};
})();

/* Dig it up: the trench, seen from above, 800 by 600. DIGTRENCH(box, layer, o) draws the floor of the layer with the finds
   on it, a crust of dirt on each find, and the soil on top. The spade and trowel clear the soil, only the brush clears the
   crust. o.bag lists the finds already lifted. o.on(event, find) is called with "chip", "clean", "lift" or "soil". */
(()=>{"use strict";
const W=800,H=600,K=1.5,TAU=Math.PI*2;
const SOIL={rubble:["#7d6144",["#6a5138","#97785a","#a5513a","#5b4530"]],wet:["#4a4136",["#3b342b","#5d5244","#6b5a3f","#332d26"]],peat:["#332a22",["#261f19","#463a2f","#54432f","#1f1914"]],plough:["#76573a",["#64492f","#8b6a49","#5a4029","#9a7a57"]],yellow:["#a98447",["#97743c","#bd9a5c","#86652f","#6d5228"]],sand:["#b0966c",["#9f865d","#c4ad84","#8a734d","#5b4a33"]],sod:["#665a35",["#54602c","#75693f","#4b4427","#8a8272"]],packed:["#7a5a3e",["#6a4d34","#8f6c4d","#563e2a","#3d2f24"]],orange:["#ad6f3c",["#9b6132","#c08450","#8b552b","#d09a68"]]};
/* the ground under each layer: [colour, specks] */
const FLOOR={yard:"#8b7a66",quay:"#574a3a",wattle:"#6d5640",furrows:"#a98447",longhouse:"#b89a5e",hut:"#c1a87e",cabin:"#85705a",rath:"#94714f",cist:"#b87c48"};
const rnd=s=>()=>(s=s*16807%2147483647)/2147483647;
function ground(c,col,specks,r,n=1){c.fillStyle=col;c.fillRect(0,0,W,H);
 for(let i=0;i<26;i++){const x=r()*W,y=r()*H,a=60+r()*130,g=c.createRadialGradient(x,y,0,x,y,a);g.addColorStop(0,specks[i%2]+"66");g.addColorStop(1,specks[i%2]+"00");c.fillStyle=g;c.fillRect(x-a,y-a,2*a,2*a)}
 for(let i=0;i<2600*n;i++){c.fillStyle=specks[r()*specks.length|0];c.globalAlpha=.35+r()*.5;const s=1+r()*3.4;c.beginPath();c.ellipse(r()*W,r()*H,s*(1+r()),s,r()*3,0,TAU);c.fill()}c.globalAlpha=1}
const shade=(h,k)=>"#"+[1,3,5].map(i=>Math.min(255,Math.round(parseInt(h.slice(i,i+2),16)*k)).toString(16).padStart(2,"0")).join("");
const stone=(c,x,y,a,b,t,col="#948a7c")=>{c.save();c.translate(x,y);c.rotate(t);c.beginPath();c.ellipse(0,0,a,b,0,0,TAU);c.fillStyle="#0005";c.translate(2,4);c.fill();c.translate(-2,-4);c.fillStyle=col;c.fill();c.lineWidth=2;c.strokeStyle="#2a201855";c.stroke();c.beginPath();c.ellipse(-a*.2,-b*.25,a*.5,b*.4,0,0,TAU);c.fillStyle="#ffffff2e";c.fill();c.restore()};
const slab=(c,x,y,w,h,col,t=0)=>{c.save();c.translate(x,y);c.rotate(t);c.fillStyle="#0005";c.fillRect(-w/2+3,-h/2+5,w,h);c.fillStyle=col;c.fillRect(-w/2,-h/2,w,h);c.lineWidth=2;c.strokeStyle="#2a201877";c.strokeRect(-w/2,-h/2,w,h);c.restore()};
const spot=(c,x,y,a,col="#2b2018")=>{const g=c.createRadialGradient(x,y,a*.3,x,y,a);g.addColorStop(0,col);g.addColorStop(.75,col+"dd");g.addColorStop(1,col+"00");c.fillStyle=g;c.beginPath();c.arc(x,y,a,0,TAU);c.fill()};
const hearth=(c,x,y,a,r,ring=1)=>{spot(c,x,y,a*1.15,"#1d1713");for(let i=0;i<50;i++){c.fillStyle=["#5e5751","#8b8178","#a5452a","#0f0c0a"][r()*4|0];c.globalAlpha=.8;const t=r()*TAU,d=r()*a*.75;c.fillRect(x+d*Math.cos(t),y+d*Math.sin(t),5,3)}c.globalAlpha=1;if(ring)for(let i=0;i<13;i++){const t=i/13*TAU;stone(c,x+a*Math.cos(t),y+a*Math.sin(t),a*.24,a*.18,t+1.5)}};
const weave=(c,pts,r)=>{/* a wall of upright posts with sticks woven between them */
 for(const s of[-1,1]){c.beginPath();pts.forEach((p,i)=>{const q=pts[Math.min(i+1,pts.length-1)],o=pts[Math.max(i-1,0)],dx=q[0]-o[0],dy=q[1]-o[1],l=Math.hypot(dx,dy)||1,k=(i%2?1:-1)*s*5;c.lineTo(p[0]-dy/l*k,p[1]+dx/l*k)});c.lineWidth=5;c.strokeStyle=s>0?"#8a6540":"#5b4027";c.lineJoin="round";c.stroke()}
 pts.forEach(p=>{c.fillStyle="#2b1d11";c.beginPath();c.arc(p[0],p[1],6,0,TAU);c.fill()})};
const line=(a,b,n)=>Array.from({length:n+1},(_,i)=>[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);
const FL={
yard(c,r){for(let y=16;y<H;y+=34)for(let x=(y/34&1)*18;x<W;x+=40)stone(c,x+r()*8,y+r()*8,18,14,r()*3,["#8f8577","#a0968a","#7b7266"][r()*3|0]);for(let j=0;j<2;j++)for(let i=0;i<14;i++)slab(c,30+i*60-(j*28),26+j*28,56,24,["#9c4a34","#a85a41","#8b3f2b"][r()*3|0])},
quay(c,r){const g=c.createLinearGradient(0,0,0,110);g.addColorStop(0,"#2f4a4c");g.addColorStop(1,"#2f4a4c00");c.fillStyle=g;c.fillRect(0,0,W,110);for(let i=0;i<3;i++)slab(c,400,54+i*21,810,18,["#6b4c30","#5d4129","#735437"][i],.004*(i-1));for(let i=0;i<7;i++){c.fillStyle="#3a2716";c.beginPath();c.arc(70+i*112,108,17,0,TAU);c.fill();c.lineWidth=2;c.strokeStyle="#8c653d";for(const a of[4,9,13]){c.beginPath();c.arc(70+i*112,108,a,0,TAU);c.stroke()}}for(let i=0;i<40;i++){c.strokeStyle="#7a5b3a";c.lineWidth=3;c.globalAlpha=.6;const x=r()*W,y=180+r()*400,t=r()*3;c.beginPath();c.moveTo(x,y);c.lineTo(x+34*Math.cos(t),y+34*Math.sin(t));c.stroke()}c.globalAlpha=1},
wattle(c,r){c.fillStyle="#8a6d4d55";c.fillRect(70,60,660,480);weave(c,line([70,60],[730,60],24),r);weave(c,line([70,540],[730,540],24),r);weave(c,line([70,60],[70,540],18),r);weave(c,line([730,60],[730,230],7),r);weave(c,line([730,340],[730,540],8),r);c.setLineDash([12,9]);c.strokeStyle="#4a3420";c.lineWidth=4;for(const y of[225,370]){c.beginPath();c.moveTo(80,y);c.lineTo(720,y);c.stroke()}c.setLineDash([]);hearth(c,300,300,52,r)},
furrows(c,r){c.lineCap="round";for(let i=0;i<9;i++){c.beginPath();for(let x=-10;x<=W+10;x+=40)c.lineTo(x,40+i*68+Math.sin(x/160+i)*6);c.lineWidth=20;c.strokeStyle="#6d5236";c.stroke();c.lineWidth=7;c.strokeStyle="#58402a";c.stroke()}},
longhouse(c,r){c.lineWidth=22;c.strokeStyle="#3b2c1d";c.lineJoin="miter";c.strokeRect(80,70,640,460);c.lineWidth=8;c.strokeStyle="#1b140e";c.strokeRect(80,70,640,460);c.fillStyle="#b89a5e";c.fillRect(705,250,32,100);for(const x of[300,520]){c.fillStyle="#3b2c1d";c.fillRect(x-8,80,16,120);c.fillRect(x-8,400,16,120)}for(const p of[[80,70],[720,70],[80,530],[720,530],[300,70],[520,70],[300,530],[520,530]])spot(c,p[0],p[1],27);hearth(c,400,300,40,r,0);for(let i=0;i<9;i++)spot(c,r()*W,r()*H,22+r()*26,"#a5452a")},
hut(c,r){for(let i=0;i<22;i++){const t=i/22*TAU;if(i==5||i==6)continue;spot(c,400+305*Math.cos(t),300+245*Math.sin(t),17)}const g=c.createRadialGradient(400,300,60,400,300,280);g.addColorStop(0,"#6e573a88");g.addColorStop(1,"#6e573a00");c.fillStyle=g;c.fillRect(0,0,W,H);hearth(c,400,300,85,r,0)},
cabin(c,r){const w=(x1,y1,x2,y2,n)=>{for(let i=0;i<=n;i++)for(const k of[-13,13]){const v=x1==x2,x=x1+(x2-x1)*i/n,y=y1+(y2-y1)*i/n;stone(c,x+(v?k:0)+r()*5,y+(v?0:k)+r()*5,21,14,(v?1.5:0)+r()*.5,["#9a9184","#847b6e","#aaa195"][r()*3|0])}};w(70,70,730,70,17);w(70,530,330,530,7);w(470,530,730,530,7);w(70,70,70,530,12);w(730,70,730,530,12);slab(c,400,530,120,46,"#b5ac9e");spot(c,125,300,75,"#171210");for(let i=0;i<3;i++)stone(c,185,245+i*52,22,18,0)},
rath(c,r){const R=(a,b,f,t,n)=>Array.from({length:n+1},(_,i)=>{const q=f+(t-f)*i/n;return[400+a*Math.cos(q),300+b*Math.sin(q)]});c.fillStyle="#b08a6255";c.beginPath();c.ellipse(400,300,330,262,0,0,TAU);c.fill();weave(c,R(330,262,.25,TAU-.25,50),r);hearth(c,390,300,55,r);c.fillStyle="#120d09";c.beginPath();c.ellipse(400,478,62,34,0,0,TAU);c.fill();for(let i=0;i<14;i++){const t=i/14*TAU;stone(c,400+74*Math.cos(t),478+44*Math.sin(t),17,12,t+1.5)}},
cist(c,r){spot(c,400,300,215,"#7c5230");c.fillStyle="#4b3422";c.fillRect(285,205,230,190);for(let i=0;i<70;i++){c.fillStyle=["#d9d0c0","#a89c8a","#2b221b"][r()*3|0];c.fillRect(425+r()*80,310+r()*75,3+r()*7,3+r()*3)}slab(c,400,196,262,24,"#a59c8f",.01);slab(c,400,405,262,24,"#998f82",-.01);slab(c,276,300,24,196,"#8f8679",.02);slab(c,525,300,24,196,"#a59c8f",-.02)}};
const loadImg=u=>new Promise(ok=>{const i=new Image;i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=u});
const make=()=>{const c=document.createElement("canvas");c.width=W*K;c.height=H*K;const x=c.getContext("2d");x.scale(K,K);return[c,x]};
const TOOL={spade:88,trowel:52,brush:42};
window.DIGSOIL=SOIL;
window.DIGTRENCH=(box,layer,o)=>{
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,seed=[...layer.cover].reduce((a,x)=>a*31+x.charCodeAt(0)|0,7)&0xffffff;
const[baseC,base]=make(),[crustC,crust]=make(),[coverC,cover]=make(),[fxC,fx]=make(),[bgC,bg]=make();
coverC.className="cover";fxC.className="fx";coverC.tabIndex=0;coverC.setAttribute("role","application");coverC.setAttribute("aria-label",o.label);
box.append(baseC,crustC,coverC,fxC);
let tool="trowel",imgs={},live=true,cur=[400,300],last=null,bits=[],raf=0,hint=null;
const r=rnd(seed+1),S=SOIL[layer.cover];const fc=FLOOR[layer.floor];ground(bg,fc,[.88,1.1,.8,1.18].map(k=>shade(fc,k)),rnd(seed+9),.8);
FL[layer.floor](bg,r);if(layer.pit)spot(bg,layer.pit[0],layer.pit[1],layer.pit[2],"#2c2018");
/* the soil on top, with a faint stain above each find so that a careful digger gets a warning */
ground(cover,S[0],S[1],rnd(seed+3));{const q=rnd(seed+5);
if(layer.cover==="plough"||layer.cover==="sod")for(let i=0;i<(layer.cover==="sod"?900:0);i++){cover.strokeStyle=["#6f8a35","#58752a","#86a046"][q()*3|0];cover.lineWidth=2;const x=q()*W,y=q()*H;cover.beginPath();cover.moveTo(x,y);cover.lineTo(x+q()*10-5,y-8-q()*9);cover.stroke()}
if(layer.cover==="plough")for(let i=0;i<9;i++){cover.fillStyle=i%2?"#0000001c":"#ffffff10";cover.fillRect(0,i*68,W,34)}
for(let i=0;i<{rubble:34,sod:26,packed:14,sand:8,plough:16,wet:7,peat:0,yellow:9,orange:7}[layer.cover];i++){if(layer.cover==="rubble"&&i%2)slab(cover,q()*W,q()*H,34+q()*18,20,"#a5513a",q()*3);else stone(cover,q()*W,q()*H,9+q()*17,7+q()*9,q()*3)}
if(layer.pit){cover.save();cover.beginPath();cover.arc(layer.pit[0],layer.pit[1],layer.pit[2],0,TAU);cover.fillStyle="#17100bb0";cover.fill();cover.lineWidth=4;cover.strokeStyle="#0c0805";cover.setLineDash([14,8]);cover.stroke();cover.restore()}}
const F=layer.finds.map(f=>{const R=f.s*.5,pts=[];for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)if(i*i+j*j<=10)pts.push([f.x+i*R*.24,f.y+j*R*.24,0]);
 return{f,R,pts,done:o.bag.includes(f.id),clean:false}});
F.forEach(t=>{if(!t.done)spot(cover,t.f.x,t.f.y,t.R*.95,"#0f0a06")});
/* spot() is strong, so wash the stains back towards the soil colour */
F.forEach(t=>{if(t.done)return;const q=rnd(seed+t.f.x),a=t.R;for(let i=0;i<1700;i++){const u=q()*TAU,d=Math.sqrt(q())*a;cover.fillStyle=i%3?S[0]:S[1][q()*4|0];cover.globalAlpha=.5;const s=2+q()*3;cover.beginPath();cover.arc(t.f.x+d*Math.cos(u),t.f.y+d*Math.sin(u),s,0,TAU);cover.fill()}cover.globalAlpha=1});
const put=(c,im,f)=>{c.save();c.translate(f.x,f.y);c.rotate(f.r*Math.PI/180);c.drawImage(im,-f.s/2,-f.s/2,f.s,f.s);c.restore()};
const drawBase=()=>{base.drawImage(bgC,0,0,W,H);F.forEach((t,i)=>{const f=t.f;if(t.done){base.save();base.fillStyle="#1a120c55";base.beginPath();base.arc(f.x,f.y,t.R*.55,0,TAU);base.fill();base.fillStyle="#ffc83d";base.strokeStyle="#1b1503";base.lineWidth=3;base.beginPath();base.arc(f.x,f.y,21,0,TAU);base.fill();base.stroke();base.fillStyle="#1b1503";base.font="700 24px Lexend,sans-serif";base.textAlign="center";base.textBaseline="middle";base.fillText(i+1,f.x,f.y+1);base.restore()}
 else if(imgs[f.id]){spot(base,f.x+4,f.y+8,t.R*.95,"#1a120c");put(base,imgs[f.id],f)}})};
const drawCrust=t=>{const im=imgs[t.f.id];if(!im||t.done)return;const[c,x]=make();const q=rnd(seed+t.f.y);
 for(const[dx,dy]of[[0,0],[7,0],[-7,0],[0,7],[0,-7],[5,5],[-5,-5]])put(x,im,{...t.f,x:t.f.x+dx,y:t.f.y+dy});
 x.globalCompositeOperation="source-atop";const a=t.f.s;x.fillStyle=S[0];x.fillRect(t.f.x-a,t.f.y-a,2*a,2*a);for(let i=0;i<500;i++){x.fillStyle=S[1][q()*4|0];x.beginPath();x.arc(t.f.x+(q()-.5)*a*1.3,t.f.y+(q()-.5)*a*1.3,1.5+q()*4,0,TAU);x.fill()}
 x.fillStyle="#0000002e";x.fillRect(t.f.x-a,t.f.y-a,2*a,2*a);crust.save();crust.shadowColor="#000a";crust.shadowBlur=10;crust.shadowOffsetY=5;crust.drawImage(c,0,0,W,H);crust.restore()};
Promise.all(layer.finds.map(f=>loadImg(DIGART(f.art)).then(i=>{imgs[f.id]=i}))).then(()=>{if(!live)return;drawBase();F.forEach(drawCrust);if(o.ready)o.ready()});
drawBase();
/* an uneven round hole, used as the mark each tool leaves */
const stamps={};for(const k in TOOL){const a=TOOL[k],c=document.createElement("canvas");c.width=c.height=a*2*K;const x=c.getContext("2d");x.scale(K,K);const q=rnd(a);x.beginPath();for(let i=0;i<=26;i++){const t=i/26*TAU,d=a*(.8+q()*.2);x.lineTo(a+d*Math.cos(t),a+d*Math.sin(t))}x.fill();for(let i=0;i<40;i++){const t=q()*TAU,d=a*(.85+q()*.13);x.beginPath();x.arc(a+d*Math.cos(t),a+d*Math.sin(t),1+q()*4,0,TAU);x.fill()}stamps[k]=c}
const cut=(c,k,x,y)=>{const a=TOOL[k];c.globalCompositeOperation="destination-out";c.drawImage(stamps[k],x-a,y-a,a*2,a*2);c.globalCompositeOperation="source-over"};
const wipe=(c,x,y,a)=>{c.globalCompositeOperation="destination-out";c.beginPath();c.arc(x,y,a,0,TAU);c.fill();c.globalCompositeOperation="source-over"};
const cells=new Uint8Array(40*30);
function clean(t){t.clean=true;wipe(crust,t.f.x,t.f.y,t.R*1.25);wipe(cover,t.f.x,t.f.y,t.R*1.02);const b=document.createElement("button");b.type="button";b.className="hot";b.style.cssText=`left:${t.f.x/8}%;top:${t.f.y/6}%;width:${t.f.s/8*1.02}%;aspect-ratio:1`;b.setAttribute("aria-label",o.lift(t.f));t.b=b;
 b.onclick=()=>{t.done=true;b.remove();drawBase();coverC.focus({preventScroll:true});o.on("lift",t.f)};box.append(b);o.on("clean",t.f)}
function dig(x,y){const a=TOOL[tool];cur=[x,y];
 if(tool==="spade"){const t=F.find(t=>!t.done&&!t.clean&&!t.hit&&Math.hypot(t.f.x-x,t.f.y-y)<t.R*.6+a*.35);if(t){t.hit=true;cut(cover,"trowel",x,y);o.on("chip",t.f);return false}}
 cut(cover,tool,x,y);if(tool==="brush"){cut(crust,"brush",x,y);for(const t of F){if(t.done||t.clean||Math.hypot(t.f.x-x,t.f.y-y)>t.R+a)continue;let n=0;for(const p of t.pts){if(!p[2]&&Math.hypot(p[0]-x,p[1]-y)<a)p[2]=1;n+=p[2]}if(n>=t.pts.length*.82)clean(t)}}
 for(let i=Math.max(0,(x-a)/20|0);i<Math.min(40,(x+a)/20);i++)for(let j=Math.max(0,(y-a)/20|0);j<Math.min(30,(y+a)/20);j++)if(Math.hypot(i*20+10-x,j*20+10-y)<a*.85)cells[j*40+i]=1;
 if(!calm&&bits.length<90)for(let i=0;i<4;i++){const t=Math.random()*TAU,v=1.5+Math.random()*3.5;bits.push({x:x+a*.8*Math.cos(t),y:y+a*.8*Math.sin(t),vx:v*Math.cos(t),vy:v*Math.sin(t)-1.5,l:16+Math.random()*12,s:2+Math.random()*4,c:S[1][Math.random()*4|0]})}
 paint();return true}
function stroke(x,y){if(!last){last=[x,y];return dig(x,y)}const d=Math.hypot(x-last[0],y-last[1]),n=Math.max(1,Math.ceil(d/(TOOL[tool]*.35))),f=last;last=[x,y];for(let i=1;i<=n;i++)if(!dig(f[0]+(x-f[0])*i/n,f[1]+(y-f[1])*i/n))return false;return true}
function paint(){if(!raf)raf=requestAnimationFrame(frame)}
function frame(){raf=0;fx.clearRect(0,0,W,H);bits=bits.filter(b=>b.l-->0);for(const b of bits){b.x+=b.vx;b.y+=b.vy;b.vy+=.3;fx.fillStyle=b.c;fx.fillRect(b.x,b.y,b.s,b.s)}
 if(show){fx.lineWidth=5;fx.strokeStyle="#000a";fx.beginPath();fx.arc(cur[0],cur[1],TOOL[tool]*.92,0,TAU);fx.stroke();fx.lineWidth=2.5;fx.strokeStyle="#fff";fx.stroke()}
 if(bits.length&&live)paint()}
let show=false,down=false;
const at=e=>{const b=coverC.getBoundingClientRect();return[(e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*H]};
coverC.onpointerdown=e=>{if(e.button)return;down=true;show=true;last=null;try{coverC.setPointerCapture(e.pointerId)}catch(x){}const p=at(e);if(!stroke(p[0],p[1]))down=false};
coverC.onpointermove=e=>{const p=at(e);if(down){if(!stroke(p[0],p[1]))down=false}else if(e.pointerType==="mouse"){show=true;cur=p;paint()}};
coverC.onpointerup=coverC.onpointercancel=()=>{if(down){down=false;o.on("soil",cells.reduce((a,b)=>a+b,0)/1200)}last=null};
coverC.onpointerleave=()=>{if(!down){show=false;paint()}};
coverC.onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]," ":[0,0]}[e.key];if(!d)return;e.preventDefault();show=true;last=null;dig(Math.max(0,Math.min(W,cur[0]+d[0]*32)),Math.max(0,Math.min(H,cur[1]+d[1]*32)));o.on("soil",0)};
return{tool(k){tool=k;paint()},
 help(){const t=F.find(t=>!t.done&&!t.clean);if(t)clean(t);else{const b=F.find(t=>t.b&&!t.done);if(b)b.b.focus()}},
 finish(){let a=1;const go=()=>{a-=.08;coverC.style.opacity=Math.max(0,a);if(a>0&&live)requestAnimationFrame(go);else crustC.style.opacity=0};calm?(coverC.style.opacity=0):go();coverC.style.pointerEvents="none";show=false;paint()},
 stop(){live=false;cancelAnimationFrame(raf)}}};
})();

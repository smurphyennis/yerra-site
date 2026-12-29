/* Manage the team: the jerseys, and the pitch with a match played out on it. The result comes from engine.js; this only draws it.
   The players really do set up the way the managers chose: a high press pushes up, a zone holds its lines, man-to-man follows. */
window.MTP=(()=>{"use strict";
const W=MTW,still=matchMedia("(prefers-reduced-motion:reduce)");
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),lum=h=>{const[r,g,b]=rgb(h);return(r*.3+g*.59+b*.11)/255},far=(a,b)=>{const x=rgb(a),y=rgb(b);return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2])},inkOn=h=>lum(h)>.55?"#14181a":"#ffffff";
/* the colours the other team wears: its own, or a change strip if the two would look alike */
function strips(a,b){const x=W.counties[a].slice(1),y=W.counties[b].slice(1);if(far(x[0],y[0])<150){const alt=far(y[1],x[0])>150?[y[1],y[0],"trim"]:lum(x[0])>.6?["#20262b","#9aa6ad","trim"]:["#ffffff",y[0]==="#ffffff"?"#20262b":y[0],"trim"];return[x,alt]}return[x,y]}
const SH="M16 6L4 13l5 13 6-3v31h30V23l6 3 5-13L44 6q-14 9-28 0z";
let uid=0;
function jersey(c,no,cls=""){const[m,s,p]=Array.isArray(c)?c:W.counties[c].slice(1),id="jc"+(++uid),pat={trim:`<path d="M15 50h30v4H15zM4 13l5 13 3-1.500L7 11zM56 13l-5 13-3-1.500L53 11z" fill="${s}"/>`,hoop:`<rect y="24" width="60" height="13" fill="${s}"/>`,yoke:`<path d="M0 0h60v21H0z" fill="${s}"/>`,stripe:`<path d="M17 0h6v60h-6zM29 0h6v60h-6zM41 0h6v60h-6z" fill="${s}"/>`}[p],on=p==="hoop"?s:m;
 return`<svg class="${cls}" viewBox="0 0 60 58" aria-hidden="true"><clipPath id="${id}"><path d="${SH}"/></clipPath><path d="${SH}" fill="${m}"/><g clip-path="url(#${id})">${pat}</g><path d="M16 6q14 9 28 0" fill="none" stroke="${s}" stroke-width="3.500"/><path d="${SH}" fill="none" stroke="#0005" stroke-width="1.500"/>${no?`<text x="30" y="${p==="hoop"?37:40}" text-anchor="middle" font-size="18" font-weight="700" fill="${p==="stripe"?"#fff":inkOn(on)}"${p==="stripe"?' stroke="#16181a" stroke-width="4" paint-order="stroke"':""}>${no}</text>`:""}</svg>`}

/* ---------- the match ---------- */
const L=145,B=88,BASE=[[6,44],[24,18],[22,44],[24,70],[45,16],[43,44],[45,72],[72,32],[72,56],[99,16],[97,44],[99,72],[121,20],[125,44],[121,68]];
function run(cv,o){/* o: feed, half, colours, att/def for both, foot, onEvent, onDone */
 const g=cv.getContext("2d"),dpr=Math.min(2,devicePixelRatio||1),[ca,cb]=o.cols,flip=o.half===1;let w=0,h=0,k=1,bg=null;
 const size=()=>{w=cv.clientWidth;h=Math.round(w*(B+16)/(L+12));cv.style.height=h+"px";cv.width=w*dpr;cv.height=h*dpr;k=w/(L+12);bg=pitch()};
 const X=x=>((flip?L-x:x)+6)*k,Y=y=>((flip?B-y:y)+10)*k;
 function pitch(){const c=document.createElement("canvas");c.width=w*dpr;c.height=h*dpr;const p=c.getContext("2d");p.scale(dpr,dpr);p.fillStyle="#27313a";p.fillRect(0,0,w,h);
  /* the crowd, in both counties' colours */
  let q=7;const r=()=>(q=(q*16807)%2147483647)/2147483647,st=3.200*k;for(let y=st*.4;y<h;y+=st*.95)for(let x=0;x<w;x+=st*1.050){if(y>7*k&&y<h-4*k)continue;const us=x<w/2!==flip;p.fillStyle=r()<.55?(us?ca:cb)[r()<.6?0:1]:["#e9c9a8","#a56b48","#4a5a66","#dfe5e8"][Math.floor(r()*4)];p.beginPath();p.arc(x+r()*st*.5,y+r()*st*.3,st*.4,0,7);p.fill()}
  p.fillStyle="#2f7d3f";p.fillRect(2*k,7*k,w-4*k,h-11*k);p.fillStyle="#37893f";for(let i=0;i<8;i++)if(i%2)p.fillRect(X(flip?(i+1)*L/8:i*L/8),7*k,L/8*k,h-11*k);
  p.strokeStyle="#ffffffd9";p.lineWidth=Math.max(1.200,.45*k);const ln=(x,y,a,b)=>{p.beginPath();p.moveTo(X(x),Y(y));p.lineTo(X(a),Y(b));p.stroke()},bx=(x,y,a,b)=>p.strokeRect(Math.min(X(x),X(a)),Math.min(Y(y),Y(b)),Math.abs(X(a)-X(x)),Math.abs(Y(b)-Y(y)));
  bx(0,0,L,B);for(const d of[13,20,45,65]){ln(d,0,d,B);ln(L-d,0,L-d,B)}ln(72.500,39,72.500,49);bx(0,34.500,13,53.500);bx(L-13,34.500,L,53.500);bx(0,37,4.500,51);bx(L-4.500,37,L,51);
  if(o.foot){p.save();p.beginPath();p.rect(X(flip?L:0),Y(flip?B:0),L*k,B*k);p.clip();p.setLineDash([2*k,1.300*k]);for(const e of[0,L]){p.beginPath();p.arc(X(e),Y(44),40*k,0,7);p.stroke()}p.restore()}
  return c}
 const A=BASE.map(b=>({x:b[0],y:b[1],b})),Z=BASE.map(b=>({x:L-b[0],y:B-b[1],b:[L-b[0],B-b[1]]})),ball={x:72,y:44,z:0};
 /* each attack becomes a few passes and a shot */
 const n=o.feed.length,dur=Math.max(620,Math.min(1150,24000/n)),plans=o.feed.map((e,i)=>{const T=e.us?A:Z,s=v=>e.us?v:L-v,j=(a,b)=>a+(b-a)*(Math.sin(i*12.990+a)*.5+.5),st=e.us?o.att:o.oatt,sh=e.slot,y0=j(26,62),sx=e.r==="goal"?j(132,138):e.r==="two"?103:e.r==="turn"?j(92,112):j(110,126);
  const path=st==="long"?[j(1,7)|0,sh]:st==="run"?[7+(i%2),sh]:[4+(i%3),7+(i%2),9+(i%3),sh];const end=e.r==="goal"?[L+1,44+j(-2,2)]:e.r==="wide"?[L+3,44+(i%2?11:-11)]:e.r==="save"?[L-5,44]:e.r==="turn"?null:[L+3,44+j(-2,2)];
  return{e,T,path:path.filter((x,q2,a)=>x!==a[q2-1]),sx:s(sx),sy:y0,end:end&&[s(end[0]),end[1]],st}});
 let i=0,t0=0,last=0,raf=0,done=false,from=null,told=false,pop=null;
 function step(now){if(done)return;if(!cv.isConnected){done=true;return}if(!t0){t0=last=now}const dt=Math.min(50,now-last)/1000;last=now;const P=plans[i];if(!P)return finish();
  const u=Math.min(1,(now-t0)/dur),m=P.path.length,pt=.72,sh=P.T[P.path[m-1]];if(!from)from={x:ball.x,y:ball.y};
  /* the ball */
  if(u<pt){const v=u/pt*m,q=Math.min(m-1,Math.floor(v)),f=v-q,a=q?P.T[P.path[q-1]]:from,b=P.T[P.path[q]],e=Math.min(1,f*(P.st==="run"?2.400:1.400));ball.x=a.x+(b.x-a.x)*e;ball.y=a.y+(b.y-a.y)*e;ball.z=Math.sin(e*Math.PI)*(P.st==="long"&&q===m-1?7:2)}
  else{const e=(u-pt)/(1-pt),to=P.end||[sh.x,sh.y];if(!P.o)P.o=[ball.x,ball.y];ball.x=P.o[0]+(to[0]-P.o[0])*e;ball.y=P.o[1]+(to[1]-P.o[1])*e;ball.z=Math.sin(e*Math.PI*.8)*(["pt","two","wide"].includes(P.e.r)?6:1);if(e>.8&&!told){told=true;pop={t:now,e:P.e};o.onEvent(P.e)}}
  /* the players */
  const move=(p,x,y,s)=>{const a=1-Math.exp(-s*dt);p.x+=(x-p.x)*a;p.y+=(y-p.y)*a},atk=P.T,dfn=atk===A?Z:A,ds=atk===A?o.odef:o.def,dir=atk===A?1:-1;
  atk.forEach((p,j)=>{if(p===sh&&u>.15)return move(p,P.sx,P.sy,5);const f=j?.28:0;move(p,p.b[0]+(ball.x-p.b[0])*f+dir*(P.st==="run"&&j>6?9:4)*(j?1:0),p.b[1]+(ball.y-p.b[1])*.14,3)});
  dfn.forEach((p,j)=>{if(!j)return move(p,p.b[0],44+(ball.y-44)*.12,4);if(ds==="man"){const m2=atk[[0,14,13,12,11,10,9,8,7,6,5,4,3,2,1][j]];return move(p,m2.x+dir*2.500,m2.y+1.500,4.500)}const s=ds==="press"?.52:.16;move(p,p.b[0]+(ball.x-p.b[0])*s-dir*(ds==="press"?4:-3),p.b[1]+(ball.y-p.b[1])*(ds==="press"?.38:.16),3.500)});
  draw(now);if(u>=1){i++;t0=now;from=null;told=false;if(P.end){ball.x=P.e.us?L-6:6;ball.y=44}}raf=requestAnimationFrame(step)}
 function man(p,c,no){const r=Math.max(5,2.700*k),x=X(p.x),y=Y(p.y);g.fillStyle="#0004";g.beginPath();g.ellipse(x+r*.25,y+r*.75,r*.95,r*.4,0,0,7);g.fill();g.save();g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c[0];g.fill();g.clip();g.fillStyle=c[1];if(c[2]==="hoop")g.fillRect(x-r,y-r*.35,r*2,r*.7);else if(c[2]==="yoke")g.fillRect(x-r,y-r,r*2,r*.8);else if(c[2]==="stripe")for(const d of[-.7,0,.7])g.fillRect(x+d*r-r*.16,y-r,r*.32,r*2);else{g.fillRect(x-r,y+r*.62,r*2,r)}g.restore();g.lineWidth=Math.max(1,r*.16);g.strokeStyle=lum(c[0])>.55?"#14181a":"#fff";g.beginPath();g.arc(x,y,r,0,7);g.stroke()}
 function goal(x){const s=x?1:-1,px=X(x?L:0),d=(flip?-s:s)*2.200*k;g.strokeStyle="#fff";g.lineWidth=Math.max(2,.8*k);g.beginPath();for(const y of[40.750,47.250]){g.moveTo(px,Y(y));g.lineTo(px+d*1.500,Y(y)-4.500*k)}g.moveTo(px+d*.6,Y(40.750)-1.800*k);g.lineTo(px+d*.6,Y(47.250)-1.800*k);g.stroke()}
 function draw(now){g.setTransform(dpr,0,0,dpr,0,0);g.drawImage(bg,0,0,w,h);goal(0);goal(1);[...Z.map((p,j)=>[p,cb,j+1]),...A.map((p,j)=>[p,ca,j+1])].sort((a,b)=>Y(a[0].y)-Y(b[0].y)).forEach(x=>man(...x));
  const bx=X(ball.x),by=Y(ball.y),r=Math.max(2.600,1.250*k);g.fillStyle="#0005";g.beginPath();g.ellipse(bx,by+r*.5,r,r*.5,0,0,7);g.fill();g.fillStyle="#fffdf2";g.strokeStyle="#14181a";g.lineWidth=1;g.beginPath();g.arc(bx,by-ball.z*k,r*(1+ball.z*.04),0,7);g.fill();g.stroke();
  if(pop&&now-pop.t<900&&["goal","two","pt"].includes(pop.e.r)){const a=(now-pop.t)/900,c=pop.e.us?ca:cb,x=X(pop.e.us?L-10:10),y=Y(44)-(8+a*8)*k,s=pop.e.r==="goal"?1.500:1;g.globalAlpha=1-a*a;g.font=`700 ${Math.max(15,7*k*s)}px Lexend,sans-serif`;g.textAlign="center";g.lineWidth=5;g.lineJoin="round";g.strokeStyle="#10181c";g.fillStyle=lum(c[0])<.18?"#fff":c[0];const tx=pop.e.r==="goal"?o.goalText:pop.e.r==="two"?"+2":"+1",hw=g.measureText(tx).width/2+4,cx=Math.max(hw,Math.min(w-hw,x));g.strokeText(tx,cx,y);g.fillText(tx,cx,y);g.globalAlpha=1}}
 function finish(){if(done)return;done=true;cancelAnimationFrame(raf);o.onDone()}
 size();const ro=()=>{if(!cv.isConnected)return removeEventListener("resize",ro);if(cv.clientWidth!==w){size();draw(0)}};addEventListener("resize",ro);draw(0);
 if(still.matches)finish();else raf=requestAnimationFrame(step);return{finish}}
return{jersey,strips,run,still,inkOn}})();

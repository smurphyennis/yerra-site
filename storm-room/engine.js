/* The sums behind the Storm room. Nothing here touches the page, so it can be checked on its own.
   Positions are in the units of the map in map.js (one unit is about 1.36 km). Time t is in hours from midnight
   at the start of Friday, so -24 is Thursday 00:00 and 5 is Friday 05:00.
   The warning levels are Met Éireann's published ones: gusts of 90, 110 and 130 km/h, and 30, 50 and 80 mm of rain in 24 hours.
   Everything else (homes, crews, wall heights, numbers hurt) is made up for the game, but behaves the way the real thing does. */
(()=>{"use strict";
/* x, y: where the region is measured; e: how exposed it is; c: thousands of electricity customers */
const REG=[["nw",140,92,1,130],["w",92,176,1,260],["mw",112,248,.95,330],["sw",80,308,1,400],["se",200,284,.92,270],["mid",176,195,.82,170],["e",232,190,.9,850],["ne",212,138,.86,120]]
 .map(([id,x,y,e,c])=>({id,x,y,e,c}));
/* p: the storm's centre at midnight; v: its speed per hour; r: distance from the centre to the strongest wind; g: strongest gust;
   hpa: pressure at the centre; off: how far the track may slip to one side of the forecast; rain: mm in 24 hours, and how it changes if the track slips;
   wet: the hours when it rains; hw: hour of high tide at Galway; am: size of the tide (1 spring, .45 neap);
   surge: height in metres on each coast and the hour it peaks; river: extra river height per place */
const STORMS={
 wind:{p:[-150,190],v:[34,-33],r:185,g:183,hpa:942,off:[20,17],rain:{nw:[34,3],w:[36,2],mw:[24,-2],sw:[22,-3],se:[14,-3],mid:[20,1],e:[14,0],ne:[18,1]},wet:[-3,8],hw:11.2,am:.45,
  surge:{galway:[2.5,5],limerick:[2.7,5.5],cork:[.9,3],dublin:[.6,8]},river:{clonmel:.25,athlone:.2,cork:.1},ts:[-3,16]},
 rain:{p:[-30,452],v:[9,-3],r:150,g:124,hpa:978,off:[4,14],rain:{nw:[14,-4],w:[24,-5],mw:[42,-4],sw:[96,-6],se:[77,-7],mid:[33,-5],e:[44,-4],ne:[24,-3]},wet:[2,22],hw:8.4,am:.7,
  surge:{galway:[.2,8],limerick:[.2,9],cork:[.35,9],dublin:[.4,9]},river:{clonmel:2.5,athlone:.5,cork:1.35},ts:[0,24]},
 tide:{p:[-120,240],v:[52,-22],r:92,g:158,hpa:966,off:[8,20],rain:{nw:[22,3],w:[34,2],mw:[28,-1],sw:[24,-3],se:[18,-3],mid:[26,1],e:[24,1],ne:[24,2]},wet:[-2,9],hw:4.7,am:1,
  surge:{galway:[1.9,4.6],limerick:[1.75,5.6],cork:[.85,4.6],dublin:[.9,7]},river:{clonmel:.4,athlone:.3,cork:.1},ts:[-3,14]}};
/* tide: half the range at a spring tide; late: high tide compared with Galway; wall: height of the quay or river bank in metres;
   base: river height before the storm; lag: hours from the rain to the highest river; homes: homes at risk */
const PLACES={galway:{x:113,y:199,tide:2.25,late:0,wall:3.3,homes:700},limerick:{x:128,y:262,tide:2.7,late:1.2,wall:3.9,homes:900},cork:{x:124,y:322,tide:1.85,late:.3,wall:2.7,lag:9,homes:1200},
 dublin:{x:247,y:191,tide:1.7,late:6.9,wall:2.9,homes:900},clonmel:{x:181,y:282,base:1.3,lag:13,wall:3.1,homes:500},athlone:{x:160,y:187,base:2.6,lag:110,wall:3.6,homes:300}};
const CREWS=6,LIFT=.3,MAX=3,CUST=REG.reduce((a,r)=>a+r.c,0);
const wl=g=>g>130?3:g>=110?2:g>=90?1:0,rl=m=>m>80?3:m>=50?2:m>=30?1:0,band=(g,m)=>Math.max(wl(g),rl(m));
const centre=(s,k,t)=>[s.p[0]+s.off[0]*k+s.v[0]*t,s.p[1]+s.off[1]*k+s.v[1]*t];
/* the wind at a point: anticlockwise round the low and a little inwards, strongest on the side where it blows the way the storm moves */
function wind(s,k,t,x,y){const[cx,cy]=centre(s,k,t),dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy)||1,q=d/s.r,f=q<1?q*Math.exp((1-q*q)/2):1/(1+1.1*(q-1)+.55*(q-1)**2),
 ux=(dy-.3*dx)/d,uy=(-dx-.3*dy)/d,sp=Math.hypot(...s.v),a=(ux*s.v[0]+uy*s.v[1])/sp,g=s.g*f*(.86+.14*a)*(.55+.45*Math.exp(-Math.max(0,Math.hypot(cx-150,cy-170)-330)/260));return{g,ux,uy}}
const gust=(s,k,t,r)=>Math.round(wind(s,k,t,r.x,r.y).g*r.e);
const rain=(s,k,r)=>Math.round(s.rain[r.id][0]+s.rain[r.id][1]*k);
function outlook(s,k){return REG.map(r=>{const h=[];for(let t=0;t<24;t++)h.push(Math.max(gust(s,k,t,r),gust(s,k,t+.33,r),gust(s,k,t+.67,r)));let m=0,at=0;for(let t=-6;t<=24;t+=.5){const g=gust(s,k,t,r);if(g>m){m=g;at=t}}const mm=rain(s,k,r);
 return{id:r.id,g:m,at,mm,lv:band(m,mm),h,hl:h.map((g,t)=>Math.max(wl(g),t>=s.wet[0]&&t<=s.wet[1]?rl(mm):0))}})}
/* what schools should do: 0 open, 1 open at 10, 2 closed. A second answer is also fine where local judgement decides */
function school(o){const a=Math.max(...o.hl.slice(7,10)),b=Math.max(...o.hl.slice(10,16));return b===3?[2]:b===2?[2,0,1]:a===3?[2,1]:a===2?[1]:[0]}
/* water level at a place. The sea: the tide plus the surge. A river: a slow rise after the rain */
const pulse=(t,l)=>t<=0?0:(t/l*Math.exp(1-t/l))**2.2;
function level(s,k,n,t){const p=PLACES[n],sg=s.surge[n],rv=s.river[n]||0,start=Math.max(0,s.wet[0]);let v=p.tide?p.tide*s.am*Math.cos(2*Math.PI*(t-s.hw-p.late)/12.42):p.base,tide=v;
 if(sg)v+=sg[0]*(1+.02*k)*Math.exp(-(((t-sg[1])/2.6)**2));v+=rv*(1-.04*k)*pulse(t-start,p.lag||9);return{v,tide}}
function crest(s,k,n){let m=-9,at=0;for(let t=0;t<=36;t+=.1){const v=level(s,k,n,t).v;if(v>m){m=v;at=t}}return{m,at}}
const share=g=>Math.min(.9,Math.max(0,(g-85)/118)**1.55);
/* One whole game. plan: prep (list of ids), warn {region: 0 to 3}, first {region: 0 to 3}, school {region: 0 to 2}, crews {place: 0 to 3},
   calls [effects], jobs [effects] */
function result(id,k,plan){const s=STORMS[id],o=outlook(s,k),has=x=>plan.prep.includes(x);let hurt=0,out=0,trust=70,lost=0,flooded=0;const rows=[],fl={};
 let believe=1;o.forEach(r=>{const d=plan.warn[r.id]-r.lv;if(d>0){trust-=d>1?6:2;believe-=.03*d}else if(d<0)trust-=d<-1?8:4;else trust+=r.lv?2:1});
 if(has("shut")){trust-=10;lost+=520}
 o.forEach((r,i)=>{const R=REG[i],w=plan.warn[r.id],ok=school(r),sc=plan.school[r.id],danger=Math.max(0,(r.g-85)/90)**1.4*3+Math.max(0,(r.mm-45)/45)**1.2*2,
  home=[1,.72,.38,.1][w],care=1-(1-home)*Math.max(.6,Math.min(1,believe)),ppl=6+R.c/45;
  let h=danger*ppl*care*.5;if(!ok.includes(sc)&&sc<Math.min(...ok.filter(x=>x)))h+=danger*ppl*.16*(2-sc);
  if(ok[0]===0&&sc===2){lost+=Math.round(R.c*.4);trust-=2}if(ok[0]===0&&sc===1)trust-=1;if(!ok.includes(sc)&&sc<ok[0])trust-=4;
  hurt+=h;out+=R.c*share(r.g);const wet=Math.max(0,r.mm-50)*7*(has("drains")?.5:1);flooded+=wet;rows.push({id:r.id,g:r.g,mm:r.mm,lv:r.lv,warn:w,ok,sc})});
 if(has("boats"))hurt*=.93;let spare=CREWS;Object.keys(PLACES).forEach(n=>{const c=crest(s,k,n),cr=plan.crews[n]||0;spare-=cr;const over=c.m-PLACES[n].wall-cr*LIFT,h=over>0.001?Math.round(PLACES[n].homes*Math.min(1,.25+over/.9)):0;flooded+=h;hurt+=h/90;fl[n]={crest:c.m,at:c.at,need:Math.max(0,Math.ceil((c.m-PLACES[n].wall-.001)/LIFT)),crews:cr,homes:h}});
 let speed=.27+(has("esb")?.09:0)+.012*spare;[...plan.calls,...plan.jobs].forEach(e=>{hurt+=e.hurt||0;trust+=e.trust||0;speed+=e.speed||0});
 if(has("list"))hurt-=.07*hurt;const care=Math.exp(-speed*3)*out/90;hurt+=care*(has("list")?.5:1)*(has("hubs")?.7:1);if(has("hubs"))trust+=4;
 return{hurt:Math.max(0,Math.round(hurt)),out:Math.round(out),speed,after3:Math.round(out*Math.exp(-speed*3)),flooded:Math.round(flooded),trust:Math.max(5,Math.min(100,Math.round(trust))),lost,rows,fl,spare}}
window.STORM={REG,STORMS,PLACES,CREWS,LIFT,MAX,CUST,wl,rl,band,centre,wind,gust,rain,outlook,school,level,crest,result};
})();

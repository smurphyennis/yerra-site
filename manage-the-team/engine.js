/* Manage the team: the rules of the game, with no screen code, so it can be tested on its own (it runs in Node).
   The same game code gives the same opponents, messages, weather and luck, whatever the manager decides, so a class can
   play the same season and compare results.
   Training load is effort (RPE, out of 10) times minutes. Each player carries tiredness that fades by about a seventh a day,
   while the team's fitness builds and fades slowly over weeks. That is why cutting training before a final (a taper) works:
   the tiredness goes long before the fitness does. */
(function(root){"use strict";
const R=Math.round,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),sum=a=>a.reduce((x,y)=>x+y,0);
/* one random number from 0 to 1 for this game code and purpose */
function rnd(code,...k){let h=2166136261;for(const c of code+"|"+k.join("|")){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}h^=h>>>16;h=Math.imul(h,2246822507);h^=h>>>13;h=Math.imul(h,3266489909);h^=h>>>16;return(h>>>0)/4294967296}
const mix=(l,code,p)=>l.map((k,i)=>[rnd(code,p,i),k]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);

/* ---------- the season ---------- */
const WEEKS=16;
/* what is on the Sunday of each week, counting from 0. ch: challenge match, g: group match, sf: semi-final, f: final */
const FIX={3:"ch",5:"g",6:"g",8:"g",9:"g",12:"sf",15:"f"};
const phase=w=>w<5?0:w<13?1:2;
/* the four versions of the game. min: minutes in a half. two: two-point scores. n: attacks in a half */
const SPORTS={foot:{min:35,two:.15,goal:.06,n:22,conv:.55},lfoot:{min:30,two:.1,goal:.09,n:20,conv:.55,w:1},hurl:{min:35,two:0,goal:.05,n:31,conv:.6},cam:{min:30,two:0,goal:.08,n:23,conv:.56,w:1}};
const HURL=["Antrim","Carlow","Clare","Cork","Dublin","Galway","Kerry","Kildare","Kilkenny","Laois","Limerick","Offaly","Tipperary","Waterford","Westmeath","Wexford"];

/* ---------- training ----------
   how much each kind of session builds endurance, speed and power, strength, and skill */
const Q=["end","spd","str","skl"];
const TYPES={run:{end:1,spd:.1,str:0,skl:0},spd:{end:.1,spd:1,str:.25,skl:0},gym:{end:0,spd:.25,str:1,skl:0},game:{end:.5,spd:.25,str:.1,skl:.75},tac:{end:.1,spd:0,str:0,skl:1.1},rec:{end:0,spd:0,str:0,skl:0}};
const EFFORT=[3,5,8],TIME=[30,60,90];
const REC={k:"rec",e:2,t:30};
const loadOf=s=>s?s.e*s.t:0;
const weekLoad=p=>sum(p.map(loadOf));
const SUP=["meals","sleep","physio","mind","video","social"];
const MATCHLOAD=s=>9*2*SPORTS[s].min;
const fresh=p=>clamp(100-p.f*2.1,0,100);
const INJ={ham:[3,.34],ankle:[2,.24],groin:[2,.14],quad:[2,.14],knee:[5,.14]};
const EASYMAX=4;

/* ---------- tactics ----------
   +1 when the attack suits that defence, -1 when it doesn't. The same table read the other way round is the defence's side */
const ATT=["short","long","run"],DEF=["press","zone","man"];
const FIT={short:{press:-1,zone:1,man:0},long:{press:1,zone:0,man:-1},run:{press:0,zone:-1,man:1}};
/* what each style asks of the players, and the weather that spoils it */
const NEED={short:"skl",long:"str",run:"spd",press:"end",zone:"skl",man:"str"},BAD={short:"wet",long:"wind"};
const TALK=["fire","calm","job"];

/* ---------- the start ---------- */
function start(o){const code=String(o.code),sp=o.sport,w=SPORTS[sp].w,pool=(w||sp==="foot"?null:HURL);
 const all=(sp==="cam"||sp==="hurl"?HURL:o.counties).filter(c=>c!==o.county),opp=mix(all,code,"opp").slice(0,8);
 const st=(b,i)=>b+R(rnd(code,"str",i)*5-2.5);
 const mk=(c,b,i)=>({c,s:st(b,i),att:ATT[Math.floor(rnd(code,"att",i)*3)],def:DEF[Math.floor(rnd(code,"def",i)*3)],wx:["dry","wet","wind","dry"][Math.floor(rnd(code,"wx",i)*4)]});
 const S={v:1,code,sport:sp,county:o.county,w:0,q:{end:42,spd:44,str:44,skl:46},mor:60,pl:[],last:blankWeek(),sup:[],easy:[],plan:null,
  g:mix([61,64,67,70],code,"grp").map((b,i)=>mk(opp[i],b,i)),ch:mk(opp[4],58,4),sf:mk(opp[5],0,5),fi:mk(opp[6],0,6),third:mk(opp[7],0,7),
  loads:[],hist:[],games:[],others:[],mod:{},ev:null,evOut:null,evWho:null,deck:[],over:false,stat:{inj:0,lost:0,ot:0,ev:[0,0]},same:0};
 const fn=mix([...Array(24).keys()],code,"fn"),sn=mix([...Array(28).keys()],code,"sn");
 "gddddddmmffffffgddmff".split("").forEach((pos,i)=>S.pl.push({i,fn:fn[i],sn:sn[i],pos,r:R((i<15?66:60)+rnd(code,"r",i)*(i<15?14:9)),rb:.85+rnd(code,"rb",i)*.3,f:4+rnd(code,"f",i)*4,out:0,inj:null,back:0}));
 S.star=S.pl.slice(9,15).reduce((a,b)=>b.r>a.r?b:a).i;
 S.deck=mix(Object.keys(EV).filter(k=>!EV[k].wk),code,"deck");
 open(S);return S}
function blankWeek(){return[null,{k:"run",e:5,t:60},null,{k:"game",e:5,t:60},null,null,{k:"run",e:5,t:60}]}
/* a week begins: the plan starts as last week's, and there may be a message */
const EVW=[1,2,4,5,7,8,10,11,13,14];
function open(S){const m=FIX[S.w];S.plan=S.last.map(x=>x&&{...x});if(m)S.plan[6]=null;S.easy=S.easy.filter(i=>!S.pl[i].out);S.ev=null;S.evOut=null;S.mod={};
 const wk=Object.keys(EV).find(k=>EV[k].wk===S.w);
 if(wk)S.ev=wk;else if(EVW.includes(S.w)){const i=S.deck.findIndex(k=>!EV[k].ok||EV[k].ok(S));if(i>=0)S.ev=S.deck.splice(i,1)[0]}
 if(S.ev){const c=S.pl.filter(p=>!p.out&&(p.i<15)&&p.pos!=="g"),e=EV[S.ev];S.evWho=e.star&&!S.pl[S.star].out?S.star:c[Math.floor(rnd(S.code,"who",S.w)*c.length)].i}}

/* ---------- messages ----------
   go: makes the changes and gives back [the number of the outcome text, was it handled well: 1, 0 or 0.5] */
const who=S=>S.pl[S.evWho],mor=(S,n)=>{S.mor=clamp(S.mor+n,5,98)};
const hurt=(S,p,k,w)=>{if(!p.out){p.inj=k;p.out=w;S.stat.inj++;S.easy=S.easy.filter(i=>i!==p.i)}};
const EV={
 conc:{at:"safety",go:[S=>{hurt(S,who(S),"conc",2);mor(S,2);return[0,1]},S=>{hurt(S,who(S),"conc",5);mor(S,-6);return[1,0]},S=>{hurt(S,who(S),"conc",5);mor(S,-8);return[2,0]}]},
 tight:{at:"safety",go:[S=>{hurt(S,who(S),"ham",1);return[0,1]},S=>{hurt(S,who(S),"ham",5);mor(S,-3);return[1,0]},S=>{S.mod.half=S.evWho;return[2,.5]}]},
 powder:{at:"supplements",go:[S=>{mor(S,1);return[0,1]},S=>{mor(S,-7);return[1,0]},S=>[2,.5]]},
 frost:{at:"safety",go:[S=>{S.mod.gym=1;return[0,1]},S=>{S.mod.haz=2.4;return[1,0]},S=>{S.mod.skip=1;return[2,.5]}]},
 heat:{at:"nutrition",go:[S=>{mor(S,2);return[0,1]},S=>{S.pl.forEach(p=>p.f+=5);mor(S,-4);return[1,0]},S=>{S.pl.forEach(p=>p.f+=1.5);return[2,.5]}]},
 exams:{at:"principles",go:[S=>{mor(S,5);S.mod.gain=.93;return[0,1]},S=>{mor(S,-6);S.pl.forEach((p,i)=>{if(i%5===0)p.f+=5});return[1,0]},S=>{mor(S,-4);S.mod.gain=.85;return[2,0]}]},
 club:{at:"principles",star:1,go:[S=>{mor(S,2);return[0,1]},S=>{who(S).f+=11;return[1,0]},S=>{mor(S,-4);return[2,.5]}]},
 frees:{at:"psych",star:1,go:[S=>{mor(S,3);S.q.skl+=1;return[0,1]},S=>{mor(S,-6);return[1,0]},S=>{mor(S,-1);return[2,.5]}]},
 online:{at:"ethics",star:1,ok:S=>S.games.length>1,go:[S=>{mor(S,4);return[0,1]},S=>{mor(S,-5);return[1,0]},S=>{mor(S,-3);return[2,0]}]},
 bug:{at:"safety",go:[S=>{S.pl.filter(p=>!p.out&&p.i>=15).slice(0,2).forEach(p=>{p.out=1;p.inj="ill"});return[0,1]},S=>{S.pl.filter(p=>!p.out&&p.i%4===1).slice(0,5).forEach(p=>{p.out=1;p.inj="ill"});mor(S,-4);return[1,0]},S=>{S.mod.skip=1;return[2,.5]}]},
 bored:{at:"principles",go:[S=>{mor(S,6);S.same=0;return[0,1]},S=>{mor(S,-6);return[1,0]},S=>{mor(S,2);S.mod.gain=.9;return[2,.5]}]},
 sweat:{at:"nutrition",go:[S=>{S.mod.dd=-.012;return[0,1]},S=>{S.pl.forEach(p=>p.f+=1.5);return[1,0]},S=>{S.pl.forEach(p=>p.f+=1);return[2,0]}]},
 meal:{at:"nutrition",wk:5,go:[S=>{S.mod.food=1.5;return[0,1]},S=>{S.mod.food=-2.5;return[1,0]},S=>{S.mod.food=-3;return[2,0]}]},
 ref:{at:"ethics",wk:8,go:[S=>{mor(S,2);return[0,1]},S=>{mor(S,-2);S.mod.ar=12;return[1,0]},S=>{mor(S,-5);return[2,0]}]},
 goals:{at:"planning",wk:13,go:[S=>{mor(S,4);S.focus=1;return[0,1]},S=>{S.wound=1;return[1,.5]},S=>{mor(S,-2);return[2,0]}]},
 crowd:{at:"psych",wk:15,go:[S=>{mor(S,2);S.mod.ar=-5;return[0,1]},S=>{S.pl.forEach(p=>p.f+=1.5);S.mod.ar=10;return[1,0]},S=>{mor(S,-3);return[2,.5]}]}};
function choose(S,i){if(!S.ev||S.evOut||!EV[S.ev].go[i])return false;const[o,g]=EV[S.ev].go[i](S);S.evOut={i,o,g};S.stat.ev[0]+=g;S.stat.ev[1]++;return true}

/* ---------- a week of training ---------- */
const avail=S=>S.pl.filter(p=>!p.out);
const chronic=S=>{const l=[1000,1000,1000,...S.loads].slice(-3);return sum(l)/3};
const teamFresh=S=>{const a=avail(S).filter(p=>!p.u20).map(fresh).sort((x,y)=>y-x).slice(0,15);return a.length?sum(a)/a.length:0};
const has=(S,k)=>S.sup.includes(k);
/* what the plan turns into once the week's messages are counted */
function real(S){let p=S.plan.map(x=>x&&{...x});if(S.mod.gym||S.mod.skip){const i=p.findIndex((x,d)=>x&&d<6&&["run","spd","game","tac"].includes(x.k));if(i>=0)p[i]=S.mod.skip?null:{k:"gym",e:Math.min(5,p[i].e),t:p[i].t}}return p}
/* tiredness through the days. days: how many to count. Used for the week itself and for the forecast on the plan screen */
function tire(S,f,rb,plan,days,ease){const fuel=weekLoad(plan)>1500&&!has(S,"meals"),dd=.86-(has(S,"sleep")?.02:0)+(fuel?.01:0)+(S.mod.dd||0);
 for(let d=0;d<days;d++){const s=plan[d],l=loadOf(s)*(ease?.45:1);f*=dd;if(s&&s.k==="rec")f*=.94;const a=plan[d-1];f+=l/100*rb*(s&&a&&s.e===8&&a.e===8?1.15:1)}return f}
/* how fresh the best fifteen should be on the Sunday, before any match */
function forecast(S){const p=real(S),a=avail(S).filter(x=>!x.u20).map(x=>fresh({f:tire(S,x.f,x.rb,p,FIX[S.w]?6:7,S.easy.includes(x.i)||S.mod.half===x.i)})).sort((x,y)=>y-x).slice(0,15);return a.length?sum(a)/a.length:0}
function train(S){const plan=real(S),L=weekLoad(plan),m=FIX[S.w],ch=chronic(S),tot=L+(m?MATCHLOAD(S.sport):0),jump=tot/ch,H={w:S.w,plan,load:L,match:m?MATCHLOAD(S.sport):0,jump,ch,sup:[...S.sup],q0:{...S.q},mor0:S.mor,inj:[],tips:[],ev:S.ev,evg:S.evOut?S.evOut.g:null};
 S.last=S.plan.map(x=>x&&{...x});if(m)S.last[6]=S.hold||null;else S.hold=S.plan[6]&&{...S.plan[6]};
 /* players: tiredness day by day, then injuries */
 S.pl.forEach(p=>{const was=p.out;if(was){p.f*=.4;return}p.f=tire(S,p.f,p.rb,plan,m?6:7,S.easy.includes(p.i)||S.mod.half===p.i)});
 const F=teamFresh(S);H.fresh=F;
 S.pl.forEach(p=>{if(p.out)return;const l=L*(S.easy.includes(p.i)?.45:1),hz=.0075*Math.pow(l/1700,1.3)*(1+Math.max(0,60-fresh(p))/18)*(1+Math.max(0,jump-1.3)*2.2)*(has(S,"physio")?.6:1)*(S.mod.haz||1)*(p.back?2.4:1);
  if(rnd(S.code,"inj",S.w,p.i)<Math.min(.09,hz))injure(S,p,H,0)});
 /* fitness: each quality grows with the right work, more slowly the fitter the team is, and fades without it */
 const fuel=L>1500&&!has(S,"meals"),ad=clamp((F-12)/38,0,1)*(fuel?.82:1)*(S.mod.gain||1),hard=plan.some(s=>s&&s.e===8);
 H.fuel=fuel;H.gain={};
 Q.forEach(c=>{const u=sum(plan.map(s=>s?(c==="skl"?s.t/30*2.2*(s.e===8?.9:1):loadOf(s)/100)*TYPES[s.k][c]:0)),sat=1-Math.exp(-u/4.2);
  const g=9*sat*(1-S.q[c]/100)*ad-.045*(S.q[c]-32)*(1-sat)*(hard?.6:1);S.q[c]=clamp(S.q[c]+g,20,98);H.gain[c]=g});
 if(has(S,"video")&&!m)S.q.skl+=1;
 /* overtraining */
 H.ot=F<30;if(H.ot){S.stat.ot++;mor(S,-6);Q.forEach(c=>S.q[c]-=1.2);const a=avail(S),p=a[Math.floor(rnd(S.code,"ill",S.w)*a.length)];if(a.length>15&&rnd(S.code,"ill2",S.w)<.7){p.out=1;p.inj="ill";H.inj.push({i:p.i,k:"ill",w:1})}}
 /* spirits */
 const kinds=new Set(plan.filter(s=>s&&s.k!=="rec").map(s=>s.k)).size,n=plan.filter(s=>s).length;H.n=n;H.kinds=kinds;S.same=n>2&&kinds<=2?S.same+1:0;H.dull=S.same>=2;
 if(H.dull)mor(S,-4);H.norest=plan.filter(s=>s&&s.k!=="rec").length+(m?1:0)>=7;if(H.norest)mor(S,-4);if(has(S,"social"))mor(S,6);if(has(S,"mind"))mor(S,2);
 S.mor+=(60-S.mor)*.08;S.loads.push(tot);H.q={...S.q};H.mor=S.mor;S.now=H;
 callUp(S);if(!m)close(S);return H}
function injure(S,p,H,mt){let x=rnd(S.code,"kind",S.w,p.i,mt),k="ham";for(const j in INJ){if((x-=INJ[j][1])<0){k=j;break}}const w=INJ[k][0]+(rnd(S.code,"len",S.w,p.i)<.3?1:0)-(has(S,"physio")&&INJ[k][0]>1?1:0);hurt(S,p,k,w);H.inj.push({i:p.i,k,w,mt})}
/* with fewer than fifteen fit players, or no goalkeeper, someone comes up from the under-20s */
function callUp(S){const need=()=>{const a=avail(S);if(!a.some(p=>p.pos==="g"))return"g";return a.length<15?"m":null};let k;while((k=need())&&S.pl.length<34){const i=S.pl.length;S.pl.push({i,fn:i%24,sn:(i*5+3)%28,pos:k,r:55,rb:1,f:6,out:0,inj:null,back:0,u20:1});S.now.up=(S.now.up||0)+1}}

/* ---------- match day ---------- */
const worthOf=p=>p.r*.5+fresh(p)*.3;
/* the best fifteen: right positions first, then the best of the rest */
const SLOTS="gddddddmmffffff";
function best(S){const a=avail(S).sort((x,y)=>worthOf(y)-worthOf(x)),used=new Set(),xv=[...SLOTS].map(k=>{const p=a.find(p=>p.pos===k&&!used.has(p.i));if(p)used.add(p.i);return p?p.i:null});
 return xv.map(i=>{if(i!==null)return i;const p=a.find(p=>!used.has(p.i)&&p.pos!=="g")||a.find(p=>!used.has(p.i));used.add(p.i);return p.i})}
const cur=S=>{const k=FIX[S.w];return k==="g"?S.g[[5,6,8,9].indexOf(S.w)]:k==="ch"?S.ch:k==="sf"?S.sf:k==="f"?(S.path==="third"?S.third:S.fi):null};
const AR={ch:38,g:48,sf:66,f:80};
/* how keyed up the players are before the manager says a word. 55 is about right */
function arousal(S){const k=FIX[S.w];let a=AR[k]+(k==="f"&&S.path==="third"?-22:0)+(S.mod.ar||0)+(k==="f"&&S.wound?8:0);if(has(S,"mind"))a+=(55-a)*.5;return a}
function kick(S,t){const o=cur(S),k=FIX[S.w],a=arousal(S);
 S.m={k,o:{...o},xv:best(S),att:t.att,def:t.def,ar:a,us:[0,0,0],them:[0,0,0],feed:[],half:0,off:[],talks:[]};if(t.xv)S.m.xv=t.xv;S.m.start=[...S.m.xv];talk(S,t.talk);play(S);return S.m}
const talk=(S,t)=>{S.m.talks.push(t);if(t==="fire")S.m.ar+=15;if(t==="calm")S.m.ar-=15;S.m.job=t==="job"};
/* how strong the team is in this half, piece by piece. Every piece is measured against an average county team */
function power(S,M,h){const q=S.q,need=[NEED[M.att],NEED[M.def]],av=(q.end+q.spd+q.str+q.skl)/4,st=(q[need[0]]+q[need[1]])/2,pl=M.xv.map(i=>S.pl[i]),o=M.o;
 const drain=h?.32*(1-q.end/125)*100*(M.def==="press"?1.25:1):0,en=pl.map(p=>clamp(fresh(p)-(M.on&&M.on.includes(p.i)?0:drain),0,100)),wx=(BAD[M.att]===o.wx?-1.6:0)-(BAD[o.att]===o.wx?-1.6:0);
 const out=sum(pl.map((p,i)=>{const w=SLOTS[i];return w===p.pos?0:w==="g"||p.pos==="g"?-3:-.3}));
 const P={fit:(av-60)*.42+(st-60)*.2,men:(sum(pl.map(p=>p.r))/15-70)*.3+out,en:(sum(en)/15-(h?46:62))*.17,tac:(FIT[M.att][o.def]-FIT[o.att][M.def])*2.6+wx,mor:(S.mor-60)*.09,ner:1-Math.pow((M.ar-55)/10,2)*.75+(M.job?1:0)+(M.k==="f"&&S.focus?1:0),food:(S.mod.food||0)*(h?1.2:.6)};
 P.tot=60+sum(Object.values(P));return P}
function play(S){const M=S.m,h=M.half,sp=SPORTS[S.sport],P=power(S,M,h),d=P.tot-M.o.s,k=[S.w,h];M["p"+h]=P;
 for(let i=0;i<sp.n;i++){const us=rnd(S.code,"who",...k,i)<clamp(.5+d*.009,.2,.8),e=d*(us?1:-1),ok=rnd(S.code,"hit",...k,i)<clamp(sp.conv+e*.0035,.35,.75),z=rnd(S.code,"kind",...k,i);
  const g=sp.goal*clamp(1+e*.05,.4,2),r=ok?(z<g?"goal":z<g+sp.two?"two":"pt"):(z<.62?"wide":z<.72?"save":"turn"),t=Math.max(1,Math.min(sp.min,R((i+.3+rnd(S.code,"t",...k,i)*.6)/sp.n*sp.min))),T=us?M.us:M.them;
  if(r==="goal")T[0]++;else if(r==="two"){T[1]+=2;T[2]++}else if(r==="pt")T[1]++;
  M.feed.push({h,t,us,r,by:us?pick(S,M,k,i):Math.floor(rnd(S.code,"no",...k,i)*6)+10,sc:[M.us[0],M.us[1],M.them[0],M.them[1]]})}
 /* the other team changes something at half-time if it is losing */
 if(!h){const dd=pts(M.us)-pts(M.them);if(dd>=3&&rnd(S.code,"sw",S.w)<.75){const dfs=DEF.filter(x=>x!==M.o.def),was=M.o.def;M.o.def0=was;M.o.def=dfs.sort((a,b)=>FIT[M.att][a]-FIT[M.att][b])[0];M.sw=was!==M.o.def}}
 M.half=h+1}
const pick=(S,M,k,i)=>{const f=M.xv.slice(7);return f[Math.floor(rnd(S.code,"by",...k,i)*f.length)]};
const pts=t=>t[0]*3+t[1];
/* the players most in need of a rest at half-time, each with the best fresh player for that place */
function subsFor(S){const M=S.m,used=new Set(M.xv),q=S.q,drain=.32*(1-q.end/125)*100*(M.def==="press"?1.25:1),bench=avail(S).filter(p=>!used.has(p.i)&&p.pos!=="g").sort((a,b)=>worthOf(b)-worthOf(a)),out=[];
 const tired=M.xv.map(i=>S.pl[i]).filter(p=>p.pos!=="g").sort((a,b)=>worthOf(a)-worthOf(b));
 for(const p of tired){if(out.length>=5||!bench.length)break;let j=bench.findIndex(b=>b.pos===p.pos);if(j<0)j=0;const b=bench.splice(j,1)[0];out.push({off:p.i,on:b.i,e0:R(clamp(fresh(p)-drain,0,100)),e1:R(fresh(b))})}return out}
function second(S,t){const M=S.m;M.att=t.att;M.def=t.def;M.on=[];(t.subs||[]).slice(0,5).forEach(x=>{const i=M.xv.indexOf(x.off);if(i>=0){M.xv[i]=x.on;M.on.push(x.on);M.off.push(x.off)}});talk(S,t.talk);play(S);
 /* a knockout match can't end level: extra time, one more attack at a time */
 if(M.k!=="g"&&M.k!=="ch"){let i=0;while(pts(M.us)===pts(M.them)&&i<40){const us=rnd(S.code,"et",S.w,i)<clamp(.5+(M.p1.tot-M.o.s)*.012,.2,.8),T=us?M.us:M.them;T[1]++;M.et=1;M.feed.push({h:2,t:i+4,us,r:"pt",by:us?pick(S,M,["et"],i):13,sc:[M.us[0],M.us[1],M.them[0],M.them[1]]});i++}}
 M.d=pts(M.us)-pts(M.them);M.res=M.d>0?1:M.d<0?-1:0;after(S);return M}
function after(S){const M=S.m,H=S.now,ml=MATCHLOAD(S.sport)/100;
 M.start.forEach(i=>{const p=S.pl[i],s=M.off.includes(i)?.55:1;const hz=.011*s*(1+Math.max(0,62-fresh(p))/16)*(has(S,"physio")?.6:1)*(p.back?2.4:1);p.f+=ml*p.rb*s;if(rnd(S.code,"minj",S.w,i)<hz)injure(S,p,H,1)});M.on.forEach(i=>S.pl[i].f+=ml*.45);
 mor(S,M.k==="ch"?M.res*2:M.res*5+(M.res===0?1:0));H.mor=S.mor;
 S.games.push({w:S.w,k:M.k,c:M.o.c,us:[...M.us],them:[...M.them],res:M.res,path:S.path,p0:M.p0,p1:M.p1,s:M.o.s,ar:R(M.ar),fresh:H.fresh});
 if(M.k==="g")others(S);
 if(S.w===9){const t=table(S),pos=t.findIndex(x=>x.me);S.pos=pos+1;S.path=pos<2?"cup":"plate";S.sf.s+=pos<2?72:65}
 if(M.k==="sf"){const cup=S.path==="cup";if(M.res>0)S.fi.s+=cup?76:68;else{S.third.s+=cup?71:64;S.was=S.path;S.path="third"}}
 S.m=M;close(S)}
/* the rest of the group. We play A, B, C and D in turn, and these are the other matches */
const OTH={5:[[1,2]],6:[[0,3]],8:[[0,1],[2,3],[1,3]],9:[[0,2]]};
function others(S){(OTH[S.w]||[]).forEach(([a,b])=>{const x=(S.g[a].s-S.g[b].s)*.7+(rnd(S.code,"oth",a,b)-.5)*18,d=R(x);S.others.push({a,b,d})})}
function table(S){const t=[{me:1,c:S.county,p:0,w:0,d:0,l:0,df:0},...S.g.map(o=>({c:o.c,p:0,w:0,d:0,l:0,df:0}))],add=(x,y,d)=>{x.p++;y.p++;x.df+=d;y.df-=d;if(d>0){x.w++;y.l++}else if(d<0){y.w++;x.l++}else{x.d++;y.d++}};
 S.games.filter(g=>g.k==="g").forEach((g,i)=>add(t[0],t[i+1],pts(g.us)-pts(g.them)));S.others.forEach(o=>add(t[o.a+1],t[o.b+1],o.d));t.forEach(x=>x.pt=x.w*2+x.d);return t.sort((a,b)=>b.pt-a.pt||b.df-a.df||(b.me?1:0)-(a.me?1:0))}

/* the week ends: injured players get a week closer, and the report is filed */
function close(S){const H=S.now,nw=new Set(H.inj.map(x=>x.i));
 S.pl.forEach(p=>{if(p.back)p.back--;if(p.out&&!nw.has(p.i)){S.stat.lost++;p.out--;if(!p.out){p.back=p.inj==="ill"||p.inj==="conc"?0:4;p.f=Math.max(8,p.f);p.inj=null}}});
 H.after=teamFresh(S);H.form=(S.q.end+S.q.spd+S.q.str+S.q.skl)/4;S.focus=S.w<13?0:S.focus;S.hist.push(H);
 if(S.w===WEEKS-1)S.over=true;else{S.w++;open(S)}}
/* how the season went, out of 100: results 40, fitness 20, freshness for the last match 20, looking after players 20 */
function score(S){const f=S.games[S.games.length-1],h=S.hist[WEEKS-1],q0=45,g=S.games.filter(x=>x.k==="g"),cup=S.path==="cup"||S.was==="cup";
 const top=S.path==="cup"&&f.res>0?5:S.path==="cup"?4:S.path==="third"&&cup?3:S.path==="plate"&&f.res>0?2:S.path==="plate"?1:0;
 const res=[4,8,12,18,22,28][top]+sum(g.map(x=>x.res>0?3:x.res===0?1.5:0)),fit=clamp((h.form-46)/31*20,0,20),pk=clamp((h.fresh-42)/36*20*clamp((h.form-44)/28,0,1),0,20),care=clamp(20-S.stat.inj*1.1-S.stat.ot*3-(S.stat.ev[1]-S.stat.ev[0])*1.2,0,20);
 return{top,res:R(res),fit:R(fit),peak:R(pk),care:R(care),tot:R(res)+R(fit)+R(pk)+R(care)}}
const api={rnd,WEEKS,FIX,phase,SPORTS,Q,TYPES,EFFORT,TIME,REC,SUP,ATT,DEF,FIT,NEED,BAD,TALK,EV,EASYMAX,HURL,INJ,start,open,choose,forecast,real,train,best,SLOTS,cur,arousal,kick,subsFor,second,table,score,loadOf,weekLoad,chronic,fresh,teamFresh,avail,pts,MATCHLOAD,power};
if(typeof module!=="undefined")module.exports=api;else root.MTE=api;
})(typeof window==="undefined"?this:window);

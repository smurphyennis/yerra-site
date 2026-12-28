/* Survive the year: the rules of the game, with no screen code, so it can be tested on its own.
   All money is in whole euro. The same game code gives the same messages and the same luck, whatever the player
   decides, so a class can live the same year and compare results. Tax, USC and PRSI are the 2027 rates. */
(function(root){"use strict";
const R=Math.round,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
/* ---------- tax for 2027 (Budget 2027): change these each January ----------
   wage: national minimum wage an hour. cut: standard rate cut-off point. credits: personal and employee tax credits.
   prsi: the rate before and from October. rentMax: most Rent Tax Credit a single person can get, at 20% of the rent. */
const TAX={wage:14.94,cut:46500,low:.2,high:.4,credits:4250,usc:[[12012,.005],[30300,.02],[70044,.03],[Infinity,.08]],prsi:[.0435,.045],prsiFrom:9,rentMax:1150,dirt:.33};
/* hours a week and pay an hour. season: how busy each month is, as a share of the usual hours */
const JOBS={office:{h:35,p:TAX.wage},shop:{h:30,p:TAX.wage},cafe:{h:30,p:TAX.wage,season:[.75,.75,.9,.95,1.05,1.15,1.3,1.3,.95,.85,.85,1.2]}};
/* rent and travel a month. el: your share of the electricity. wb: what living there does to your wellbeing each month */
const HOMES={town:{rent:750,travel:25,el:1,wb:0},out:{rent:620,travel:95,el:1,wb:-1.5},flat:{rent:1000,travel:25,el:1.6,wb:2}};
const GOALS={trip:2000,course:3500,car:5000};
const FOOD=[{c:200,wb:-3.5},{c:280,wb:0},{c:400,wb:2.5}];
/* od: overdraft limit. cu: credit union loan, 12 payments. hc: high-cost loan, 1% a week on the amount borrowed for 25 weeks, paid over 6 months */
const K={start:300,phone:35,basics:85,ins:14,excess:100,elec:[82,78,70,56,46,40,38,40,48,58,72,86],od:400,odFee:10,odRate:.013,missFee:15,save:.02,cuAPR:.1042,cuMax:1500,hc:500,hcPay:104,hcN:6,carRun:260,carWorth:1100,funMax:400,ill:25,illPay:.7};
const cuPay=n=>{const i=Math.pow(1+K.cuAPR,1/12)-1;return R(n*i/(1-Math.pow(1+i,-12)))};
/* the APR of the high-cost loan, from the payments */
const hcAPR=(()=>{let a=0,b=1;for(let k=0;k<60;k++){const i=(a+b)/2;let v=0;for(let j=1;j<=K.hcN;j++)v+=K.hcPay/Math.pow(1+i,j);v>K.hc?a=i:b=i}return Math.pow(1+a,12)-1})();
/* one random number from 0 to 1 for this game code, month and purpose */
function rnd(code,m,k){let h=2166136261;for(const c of code+"|"+m+"|"+k){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}h^=h>>>16;h=Math.imul(h,2246822507);h^=h>>>13;h=Math.imul(h,3266489909);h^=h>>>16;return(h>>>0)/4294967296}

/* ---------- pay ---------- */
function slip(S,m){const j=JOBS[S.job],hrs=j.h*(j.season?j.season[m]:1)*S.payX,week=hrs*j.p,gross=R(week*52/12),yr=gross*12;
 const tax=Math.min(yr,TAX.cut)*TAX.low+Math.max(0,yr-TAX.cut)*TAX.high,paye=R(Math.max(0,tax-TAX.credits)/12);
 let usc=0,from=0;if(yr>13000)for(const [to,r] of TAX.usc){usc+=Math.max(0,Math.min(yr,to)-from)*r;from=to}usc=R(usc/12);
 const w=gross*12/52,rate=TAX.prsi[m>=TAX.prsiFrom?1:0],prsi=w<=352?0:R(Math.max(0,w*rate-(w<=424?12-(w-352)/6:0))*52/12);
 return{hrs:R(hrs*10)/10,rate:j.p,gross,grossTax:R(Math.min(yr,TAX.cut)*TAX.low/12+Math.max(0,yr-TAX.cut)*TAX.high/12),credits:R(TAX.credits/12),paye,usc,prsi,net:gross-paye-usc-prsi,up:m===TAX.prsiFrom}}

/* ---------- moving money ---------- */
const CATS=["home","bills","food","travel","fun","loans","other"];
const blank=()=>({pay:0,inn:0,borrowed:0,saved:0,flow:[],...Object.fromEntries(CATS.map(c=>[c,0]))});
/* money out of the account. If the account can't cover it, the rest comes from savings */
function out(S,cat,n,k,day){S.cash-=n;S.now[cat]+=n;S.now.flow.push([day||2,k,-n]);return n}
function inn(S,n,k,type){S.cash+=n;S.now[type||"inn"]+=n;S.now.flow.push([2,k,n])}
function move(S,n,day){n=clamp(R(n),-Math.floor(S.sav),1e6);S.cash-=n;S.sav+=n;S.now.saved+=n;if(n)S.now.flow.push([day||2,n>0?"saved":"fromsav",-n])}
const spend=(S,n,cat)=>{out(S,cat||"other",n,"ev:"+S.ev);if(S.cash<0&&S.sav>=1)move(S,-Math.min(S.sav,-S.cash))};
const lose=(S,n)=>{const x=Math.min(n,Math.max(0,Math.floor(S.cash+S.sav)));spend(S,x);S.lost+=x;return x};
const wb=(S,n)=>{S.wb=clamp(S.wb+n,0,100)},luck=S=>rnd(S.code,S.m,"luck");
const debt=S=>S.loans.reduce((a,l)=>a+l.pay*l.left,0)+S.arrears;
const cuOwed=S=>S.loans.filter(l=>l.k==="cu").reduce((a,l)=>a+l.amt,0);
const canCU=(S,n)=>!S.black&&cuOwed(S)+n<=K.cuMax,canHC=S=>!S.loans.some(l=>l.k==="hc");
function borrow(S,k,n){inn(S,n,"loan:"+k,"borrowed");S.loans.push(k==="cu"?{k,amt:n,pay:cuPay(n),left:12,from:S.m+1}:{k,amt:n,pay:K.hcPay,left:K.hcN,from:S.m+1});S.cost+=k==="cu"?cuPay(n)*12-n:K.hcPay*K.hcN-n}
const later=(S,months,cat,n,k)=>S.due.push({m:S.m+months,cat,n,k});
const rentBack=S=>Math.min(TAX.rentMax,R(HOMES[S.home].rent*12*.2),R(S.payeSoFar+(11-S.m)*S.slip.paye));

/* ---------- messages ----------
   ok: when it can come. Each choice: c the cost now (a number or a function), if: when it is offered, can: when it can be picked,
   go: makes the changes and gives back the number of the outcome text in data.js. */
const EV={
 movein:{ch:[{c:170,go:S=>{spend(S,170);wb(S,3);return 0}},{c:45,go:S=>{spend(S,45);wb(S,2);return 1}},{go:S=>{wb(S,-5);return 2}}]},
 laptop:{ch:[{c:140,go:S=>{spend(S,140);if(luck(S)<.6)return 0;spend(S,Math.min(290,Math.max(0,Math.floor(S.cash+S.sav+K.od))));return 1}},{c:290,go:S=>{spend(S,290);return 2}},{c:700,go:S=>{spend(S,700);wb(S,3);return 3}},{go:S=>{wb(S,-9);return 4}}]},
 runners:{ch:[{go:S=>{wb(S,-1);return 0}},{go:S=>{inn(S,90,"ev:runners");wb(S,2);return 1}},{c:75,go:S=>{spend(S,75);return 2}}]},
 burst:{ch:[{if:S=>S.ins,c:K.excess,go:S=>{spend(S,K.excess);S.saved4+=700;return 0}},{if:S=>S.ins,c:350,go:S=>{spend(S,350);S.ins=false;S.noIns=true;wb(S,-8);return 1}},{if:S=>!S.ins,c:800,go:S=>{spend(S,800);wb(S,-2);S.uninsured+=800;return 2}},{if:S=>!S.ins,c:350,go:S=>{spend(S,350);wb(S,-8);S.uninsured+=350;return 3}}]},
 breakin:{ch:[{if:S=>S.ins,c:K.excess,go:S=>{spend(S,K.excess);wb(S,-3);S.saved4+=500;return 0}},{if:S=>!S.ins,c:600,go:S=>{spend(S,600);wb(S,-4);S.uninsured+=600;return 1}},{c:220,go:S=>{spend(S,220);wb(S,-7);if(!S.ins)S.uninsured+=220;return 2}},{go:S=>{wb(S,-11);return 3}}]},
 trip:{ch:[{c:230,go:S=>{spend(S,230,"fun");wb(S,10);return 0}},{c:60,go:S=>{spend(S,60,"fun");wb(S,5);return 1}},{go:S=>{wb(S,-3);return 2}}]},
 trial:{ch:[{go:()=>0},{go:S=>{S.sub=true;wb(S,2);return 1}}]},
 supplier:{ch:[{go:S=>{S.elX*=.8;wb(S,-1);return 0}},{go:S=>{S.elX*=.92;return 1}},{go:S=>{S.elX*=1.2;return 2}}]},
 haul:{ch:[{c:85,go:S=>{spend(S,85,"fun");wb(S,2);S.haul=true;return 0}},{c:25,go:S=>{spend(S,25,"fun");wb(S,3);return 1}},{go:()=>2}]},
 bnpl:{ch:[{go:S=>{S.loans.push({k:"bnpl",amt:480,pay:120,left:4,from:S.m});wb(S,4);return 0}},{c:60,go:S=>{spend(S,60);wb(S,1);return 1}},{go:S=>{wb(S,-1);return 2}}]},
 hours:{ok:S=>S.m<10,ch:[{go:S=>{S.nextX*=.75;S.nextIn+=160;wb(S,-5);return 0}},{go:S=>{S.nextX*=.75;return 1}}]},
 overtime:{ch:[{go:S=>{inn(S,250,"ev:overtime");wb(S,-7);return 0}},{go:S=>{inn(S,125,"ev:overtime");wb(S,-2);return 1}},{go:S=>{wb(S,1);return 2}}]},
 dentist:{ok:S=>S.m<9,ch:[{c:120,go:S=>{spend(S,120);return 0}},{c:8,go:S=>{spend(S,8);wb(S,-6);later(S,2,"other",480,"tooth");return 1}}]},
 windfall:{ch:[{go:S=>{inn(S,200,"ev:windfall");move(S,200);wb(S,1);return 0}},{go:S=>{inn(S,200,"ev:windfall");move(S,100);spend(S,100,"fun");wb(S,4);return 1}},{go:S=>{inn(S,200,"ev:windfall");spend(S,200,"fun");wb(S,6);return 2}}]},
 usedcar:{ok:S=>S.m<9,ch:[{can:S=>canCU(S,1500),go:S=>{borrow(S,"cu",1500);spend(S,1500);S.car=true;wb(S,8);return 0}},{c:180,go:S=>{spend(S,180);wb(S,3);return 1}},{go:()=>2}]},
 lend:{ok:S=>S.m<10,ch:[{c:150,go:S=>{spend(S,150);if(luck(S)<.5)S.back={m:S.m+2,n:150};wb(S,2);return 0}},{c:40,go:S=>{spend(S,40);wb(S,2);return 1}},{go:S=>{wb(S,-2);return 2}}]},
 rentcredit:{ch:[{go:S=>{inn(S,rentBack(S),"ev:rentcredit");S.claimed=true;return 0}},{go:S=>{const n=rentBack(S);inn(S,R(n*.85),"ev:rentcredit");S.claimed=true;return 1}},{go:()=>2}]},
 christmas:{ch:[{c:420,go:S=>{spend(S,420,"fun");wb(S,8);return 0}},{c:150,go:S=>{spend(S,150,"fun");wb(S,8);return 1}},{can:canHC,go:S=>{borrow(S,"hc",K.hc);spend(S,420,"fun");wb(S,6);return 2}}]}};
/* the short texts. fake: a scam. good: the choices that count as handling it well */
const TX={
 parcel:{fake:1,good:[1,2],ch:[{go:S=>{lose(S,320);wb(S,-8);return 0}},{go:()=>1},{go:()=>2}]},
 bank:{fake:1,good:[1,2],ch:[{go:S=>{lose(S,400);wb(S,-9);return 0}},{go:()=>1},{go:()=>2}]},
 dad:{fake:1,good:[1,2],ch:[{c:250,go:S=>{lose(S,250);wb(S,-8);return 0}},{go:()=>1},{go:()=>2}]},
 mule:{fake:1,good:[1,2],ch:[{go:S=>{S.black=true;lose(S,150);wb(S,-20);return 0}},{go:()=>1},{go:()=>2}]},
 crypto:{fake:1,good:[1,2],ch:[{c:200,go:S=>{lose(S,200);wb(S,-6);return 0}},{go:()=>1},{go:()=>2}]},
 tickets:{fake:1,good:[1,2],ch:[{c:90,go:S=>{lose(S,90);wb(S,-6);return 0}},{c:95,go:S=>{spend(S,95,"fun");wb(S,6);return 1}},{go:()=>2}]},
 refund:{fake:1,good:[1,2],ch:[{go:S=>{lose(S,360);wb(S,-8);return 0}},{go:()=>1},{go:()=>2}]},
 bill:{good:[0],ch:[{go:S=>{inn(S,22,"ev:bill");return 0}},{go:S=>{out(S,"bills",15,"ev:bill");return 1}}]},
 cardcheck:{good:[0],ch:[{go:()=>0},{go:S=>{out(S,"other",65,"ev:cardcheck");S.lost+=65;return 1}},{go:S=>{wb(S,-2);return 2}}]}};
const all={...EV,...TX},TXM=[1,3,5,6,8,10];/* the months, from 0, that also bring a text */

/* ---------- the year ---------- */
function start(o){const code=String(o.code),mix=(l,p)=>l.map((k,i)=>[rnd(code,i,p),k]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 const tx=mix(Object.keys(TX),"texts"),six=tx.slice(0,6);if(!six.some(k=>!TX[k].fake)){const i=Math.floor(rnd(code,0,"real")*6);six[i]=rnd(code,1,"real")<.5?"bill":"cardcheck"}
 const S={v:1,code,job:o.job,home:o.home,goal:o.goal,who:o.who||0,m:0,cash:K.start,sav:0,intr:0,wb:65,ins:false,noIns:false,sub:false,car:false,black:false,claimed:false,haul:false,loans:[],due:[],back:null,arrears:0,misses:0,elX:1,payX:1,nextX:1,nextIn:0,payeSoFar:0,lost:0,cost:0,fees:0,intTotal:0,saved4:0,uninsured:0,texts:[],
  deck:mix(Object.keys(EV).filter(k=>!["movein","rentcredit","christmas"].includes(k)),"deck"),tx:six,todo:[],ev:null,evOut:null,slip:null,now:blank(),hist:[],over:null,last:{food:1,fun:120,save:0,ins:false}};
 return open(S)}
/* a month begins: pay comes in, then the messages */
function open(S){S.now=blank();S.now.open=S.cash;S.now.wb0=S.wb;S.now.sav0=S.sav;S.payX=S.nextX;S.nextX=1;S.slip=slip(S,S.m);S.payeSoFar+=S.slip.paye;
 S.cash+=S.slip.net;S.now.pay=S.slip.net;S.now.flow.push([1,"pay",S.slip.net]);
 if(S.nextIn){inn(S,S.nextIn,"extra");S.nextIn=0}
 if(S.back&&S.back.m===S.m){inn(S,S.back.n,"back");S.back=null}
 S.todo=[];if(S.m===0)S.todo.push("movein");else if(S.m===TAX.prsiFrom)S.todo.push("rentcredit");else if(S.m===11)S.todo.push("christmas");else{const i=S.deck.findIndex(k=>!EV[k].ok||EV[k].ok(S));if(i>=0)S.todo.push(S.deck.splice(i,1)[0])}
 const t=TXM.indexOf(S.m);if(t>=0)S.todo.push(S.tx[t]);S.ev=S.todo.shift()||null;S.evOut=null;return S}
const choices=S=>all[S.ev].ch.map((c,i)=>({i,cost:typeof c.c==="function"?c.c(S):c.c||0,show:!c.if||c.if(S),can:(!c.can||c.can(S))&&(c.c||0)<=Math.max(0,S.cash)+Math.max(0,S.sav)})).filter(x=>x.show);
function choose(S,i){const c=choices(S).find(x=>x.i===i);if(!c||!c.can||S.evOut)return false;const b=S.cash+S.sav,w=S.wb;S.evOut={i,out:all[S.ev].ch[i].go(S)};S.evOut.money=R(S.cash+S.sav-b);S.evOut.wb=R(S.wb-w);if(TX[S.ev])S.texts.push({k:S.ev,ok:TX[S.ev].good.includes(i),fake:!!TX[S.ev].fake});return true}
function next(S){S.ev=S.todo.shift()||null;S.evOut=null;return S.ev}

/* what the month will cost, for a plan D={food,fun,save,ins}. Electricity and food are only estimates */
function fixed(S,D){const h=HOMES[S.home],l=[["rent","home",h.rent,3],["phone","bills",K.phone,6]];if(D.ins)l.push(["ins","bills",K.ins,6]);if(S.sub)l.push(["sub","fun",15,7]);
 l.push(S.car?["car","travel",K.carRun,5]:["travel","travel",h.travel,5]);
 S.loans.filter(x=>x.left>0&&S.m>=x.from).forEach(x=>l.push(["pay:"+x.k,"loans",x.pay,12]));if(S.arrears)l.push(["arrears","loans",S.arrears,3]);S.due.filter(x=>x.m===S.m).forEach(x=>l.push([x.k,x.cat,x.n,10]));return l}
const elec=S=>R(K.elec[S.m]*HOMES[S.home].el*S.elX);
function plan(S,D){const f=fixed(S,D).reduce((a,x)=>a+x[2],0),e=elec(S),food=FOOD[D.food].c,save=clamp(D.save,-Math.floor(S.sav),1e6);return{fixed:f,elec:e,food,irreg:e+food+K.basics,fun:D.fun,save,left:R(S.cash-f-e-food-K.basics-D.fun-save)}}
const funWb=n=>-9+14*(1-Math.exp(-n/110));
/* live through the month */
function run(S,D){const p=plan(S,D),n=S.now;D={...D,ins:D.ins&&!S.noIns};n.plan={...p,start:S.cash};S.last={food:D.food,fun:D.fun,save:Math.max(0,D.save),ins:D.ins};S.ins=D.ins;
 if(p.save)move(S,p.save,4);fixed(S,D).forEach(([k,c,v,d])=>out(S,c,v,k,d));S.arrears=0;
 S.loans.forEach(x=>{if(x.left>0&&S.m>=x.from)x.left--});S.loans=S.loans.filter(x=>x.left>0);
 const fv=R(FOOD[D.food].c*(.93+.16*rnd(S.code,S.m,"food"))),ev=R(p.elec*(.88+.3*rnd(S.code,S.m,"elec"))),q=(t,i)=>Math.floor(t/4)+(i<t%4?1:0);n.elecA=ev;n.foodA=fv;n.funP=D.fun;
 for(let i=0;i<4;i++){out(S,"food",q(fv,i),"food",8+i*7);if(D.fun)out(S,"fun",q(D.fun,i),"fun",9+i*7)}
 out(S,"bills",ev,"elec",18);const bv=R(K.basics*(.8+.45*rnd(S.code,S.m,"basics")));n.basicsA=bv;out(S,"other",bv,"basics",20);
 let w=HOMES[S.home].wb+FOOD[D.food].wb+funWb(D.fun);
 if(S.cash<0){const c=K.odFee+R(-S.cash*K.odRate);out(S,"loans",c,"od",31);S.fees+=c;w-=5}
 n.missed=0;if(S.cash<-K.od){n.missed=-K.od-S.cash;S.cash=-K.od;S.arrears=n.missed+K.missFee;S.fees+=K.missFee;S.misses++;S.black=true;w-=10;n.flow.push([31,"missed",n.missed])}
 if(S.sav>=1){const g=S.sav*(Math.pow(1+K.save,1/12)-1)*(1-TAX.dirt);S.intr+=g;const whole=Math.floor(S.intr);if(whole){S.sav+=whole;S.intr-=whole;S.intTotal+=whole;n.interest=whole}}
 wb(S,w);n.ill=S.wb<K.ill;if(n.ill){S.nextX*=K.illPay;wb(S,12)}
 n.m=S.m;n.cash=S.cash;n.sav=S.sav;n.wb=S.wb;n.debt=debt(S);n.slip=S.slip;n.flow.sort((a,b)=>a[0]-b[0]);S.hist.push(n);
 if(S.misses>=2&&n.missed)S.over="home";else if(S.m===11)S.over="year";else{S.m++;open(S)}
 return true}
/* the whole year so far, column by column */
const year=S=>{const t={pay:0,inn:0,borrowed:0,saved:0};CATS.forEach(c=>t[c]=0);S.hist.forEach(h=>Object.keys(t).forEach(k=>t[k]+=h[k]));t.missed=S.hist.reduce((a,h)=>a+h.missed,0);return t};
const worth=S=>S.sav+S.cash-debt(S);
/* 0 had to move home, 1 finished owing more than you have, 2 got through, 3 reached the goal, 4 reached it debt-free and in good form */
const grade=S=>S.over==="home"?0:worth(S)<0?1:worth(S)<GOALS[S.goal]?2:debt(S)||S.black||S.wb<50?3:4;
const api={rnd,TAX,JOBS,HOMES,GOALS,FOOD,K,EV,TX,CATS,start,slip,choices,choose,next,plan,fixed,run,borrow,canCU,canHC,cuPay,hcAPR,debt,year,worth,grade,elec,rentBack};
if(typeof module!=="undefined")module.exports=api;else root.SYE=api;
})(typeof window==="undefined"?this:window);

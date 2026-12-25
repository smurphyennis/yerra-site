/* Run a company: the rules of the game, with no screen code, so it can be tested on its own.
   All money is in whole euro. The same game code gives the same surprises and the same luck,
   whatever the player decides, so a class can play the same year and compare results. */
(function(root){"use strict";
/* ref: the price customers expect. mat: materials for one unit. base: customers in an average month at that price.
   rate: units one worker can make in a month. own: units the owner can make alone. cap: units one machine can make. */
const COS={
 hoodies:{ref:35,mat:13,base:270,rate:260,own:90,cap:340,min:18,max:60,season:[.75,.7,.85,.85,.8,.75,.8,1.15,1.3,1.1,1.35,1.9]},
 bottles:{ref:22,mat:7,base:410,rate:400,own:140,cap:540,min:10,max:40,season:[.6,.65,.8,1,1.3,1.6,1.7,1.5,1.3,.8,.65,.8]},
 candles:{ref:18,mat:5,base:480,rate:460,own:160,cap:620,min:8,max:34,season:[.6,.95,.95,.7,.7,.6,.6,.7,.9,1.2,1.5,2.2]}};
const K={capital:10000,machine:6000,life:60,wage:2900,hire:500,notice:700,rent:1100,light:400,ins:160,research:250,loanStep:5000,loanMax:20000,loanRate:.09,repay:125,odLimit:3000,odRate:.012,credit:.3,tax:.125,adMax:3000};
const QUAL=[{mat:.75,val:.87,rep:36},{mat:1,val:1,rep:58},{mat:1.35,val:1.16,rep:78}];
const R=Math.round,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
/* one random number from 0 to 1 for this game code, month and purpose */
function rnd(code,m,k){let h=2166136261;for(const c of code+"|"+m+"|"+k){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}h^=h>>>16;h=Math.imul(h,2246822507);h^=h>>>13;h=Math.imul(h,3266489909);h^=h>>>16;return(h>>>0)/4294967296}

/* ---------- surprises ----------
   ok: when it can happen. Each choice's go(S,E) makes its changes and gives back the number of the outcome text in data.js. */
const spend=(S,n)=>{S.cash-=n;S.now.once+=n},rep=(S,n)=>{S.rep=clamp(S.rep+n,5,100)},temp=(S,f,months)=>S.temps.push({f,till:S.m+months}),luck=S=>rnd(S.code,S.m,"luck");
const EV={
 supplier:{ch:[S=>{S.matX*=1.15;return 0},S=>{rep(S,-7);return 1},S=>{spend(S,600);return 2}],cost:[0,0,600]},
 breakdown:{ch:[S=>{spend(S,900);return 0},S=>{spend(S,200);S.capX=.5;return 1}],cost:[900,200]},
 influencer:{ch:[S=>{spend(S,1000);if(luck(S)<.6){temp(S,1.45,1);return 0}temp(S,1.05,1);return 1},S=>{const n=Math.min(20,S.stock.n),v=S.stock.n?R(S.stock.val*n/S.stock.n):0;S.stock.n-=n;S.stock.val-=v;temp(S,1+.007*n,1);return n?2:3},()=>4],cost:[1000,0,0]},
 faulty:{ok:S=>S.m>0,ch:[S=>{spend(S,800);rep(S,6);return 0},S=>{rep(S,-9);return 1},S=>{rep(S,-16);return 2}],cost:[800,0,0]},
 payrise:{ok:S=>S.staff>0,ch:[S=>{S.wage+=200;S.outX*=1.08;return 0},S=>{spend(S,700);S.outX*=1.12;return 1},S=>{S.outX*=.88;rep(S,-3);return 2}],cost:[0,700,0]},
 order:{ch:[S=>{S.order={n:R(COS[S.co].base*.5/10)*10,f:.75};return 0},()=>1],cost:[0,0]},
 rival:{ch:[S=>{temp(S,.8,3);return 0},S=>{spend(S,600);temp(S,.93,3);return 1},S=>{spend(S,1200);rep(S,9);return 2}],cost:[0,600,1200]},
 rent:{ch:[S=>{S.rent+=200;return 0},S=>{spend(S,1000);S.rent-=150;return 1}],cost:[0,1000]},
 lateshop:{ok:S=>S.debt>=300,ch:[S=>{const o=R(S.debt*.5);S.debt-=o;S.now.bad+=o;return 0},S=>{const o=R(S.debt*.5);spend(S,100);if(luck(S)<.65)return 1;S.debt-=o;S.now.bad+=o;return 2},S=>{const o=R(S.debt*.5),l=R(o*.25);S.debt-=o;S.cash+=o-l;S.now.fromDebt+=o-l;S.now.bad+=l;return 3}],cost:[0,100,0]},
 green:{ch:[S=>{S.matAdd+=1;rep(S,9);return 0},S=>{if(luck(S)<.5){rep(S,-18);return 1}rep(S,4);return 2},()=>3],cost:[0,0,0]},
 databreach:{ch:[S=>{spend(S,300);rep(S,-3);return 0},S=>{if(luck(S)<.7){spend(S,1500);rep(S,-20);return 1}return 2}],cost:[300,0]},
 flood:{ok:S=>S.stock.n>=20,ch:[S=>{const v=R(S.stock.val*.6);S.stock.n-=R(S.stock.n*.6);S.stock.val-=v;S.now.lost+=v;if(S.ins){const c=Math.max(0,v-200);S.cash+=c;S.now.claim+=c;return 0}return 1},S=>{spend(S,450);const v=R(S.stock.val*.15);S.stock.n-=R(S.stock.n*.15);S.stock.val-=v;S.now.lost+=v;return 2}],cost:[0,450]},
 website:{ch:[S=>{spend(S,1000);S.demX*=1.13;return 0},()=>1],cost:[1000,0]}};
const EVM=[1,2,3,5,6,7,8,9,10];/* the months, from 0, that bring a surprise */
const blank=()=>({once:0,bad:0,fromDebt:0,claim:0,lost:0,research:0});

function start(o){const code=String(o.code),deck=Object.keys(EV).map((k,i)=>[rnd(code,i,"deck"),k]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 const S={v:1,code,lvl:o.lvl,co:o.co,name:o.name,ins:!!o.ins,m:0,cash:K.capital+o.loan-K.machine,loan:o.loan,repay:o.loan/K.loanStep*K.repay,machines:[0],staff:0,wage:K.wage,rent:K.rent,stock:{n:0,val:0},rep:50,debt:0,matX:1,matAdd:0,outX:1,capX:1,demX:1,temps:[],order:null,deck,ev:null,evOut:null,known:false,now:blank(),hist:[],over:null,setup:{loan:o.loan,machine:K.machine},last:{price:COS[o.co].ref,make:R(COS[o.co].own/10)*10,ads:0,qual:1}};
 return S}
/* pick this month's surprise, if there is one */
function draw(S){S.ev=null;S.evOut=null;if(!EVM.includes(S.m))return;const i=S.deck.findIndex(k=>!EV[k].ok||EV[k].ok(S));if(i>=0)S.ev=S.deck.splice(i,1)[0]}
const canChoose=(S,i)=>EV[S.ev].cost[i]<=S.cash+K.odLimit;
function choose(S,i){const debt=S.debt;S.evOut={i,out:EV[S.ev].ch[i](S),debt,ins:S.ins}}
function research(S){S.cash-=K.research;S.now.research+=K.research;S.known=true}

const unitCost=(S,q)=>(COS[S.co].mat*S.matX+S.matAdd)*QUAL[q].mat;
const labour=(S,staff)=>Math.floor(COS[S.co].own+staff*COS[S.co].rate*S.outX);
const machineCap=(S,buy)=>Math.floor((S.machines.length+(buy?1:0))*COS[S.co].cap*S.capX);
function expected(S,d){const c=COS[S.co],q=QUAL[d.qual],ref=c.ref*q.val;let x=c.base*c.season[S.m]*(.45+S.rep/100*1.1)*Math.exp(-(d.price-ref)/(c.ref*.42))*(1+.55*(1-Math.exp(-d.ads/900)))*S.demX;S.temps.forEach(t=>{if(S.m<t.till)x*=t.f});return x}
/* what a plan will cost, before the month begins */
function plan(S,d){const L=S.lvl==="l",mat=R(d.make*unitCost(S,d.qual)),dStaff=d.staff-S.staff,people=dStaff>0?dStaff*K.hire:-dStaff*K.notice,machine=d.machine?K.machine:0,borrow=d.borrow?K.loanStep:0,
 wages=d.staff*S.wage,running=S.rent+K.light+(S.ins?K.ins:0),loan=S.loan+borrow,interest=R(loan*K.loanRate/12)+(S.cash<0?R(-S.cash*K.odRate):0),dep=L?R(K.machine*(S.machines.length+(d.machine?1:0))/K.life):0,repay=Math.min(loan,S.repay+(d.borrow?K.repay:0)),
 cap=Math.min(labour(S,d.staff),machineCap(S,d.machine)),upfront=mat+d.ads+people+machine,room=S.cash+borrow+K.odLimit;
 const fixed=wages+running+d.ads+people+interest+dep+S.now.once+S.now.research,unit=unitCost(S,d.qual),contrib=d.price-unit;
 return{mat,people,machine,borrow,wages,running,interest,dep,repay,cap,upfront,later:wages+running+interest+repay,room,tooMany:d.make>cap,tooDear:upfront>Math.max(0,room),fixed,unit,contrib,even:contrib>0?Math.ceil(fixed/contrib):null}}

function run(S,d){const p=plan(S,d);if(p.tooMany||p.tooDear)return null;const L=S.lvl==="l",N=S.now,open=S.hist.length?S.hist[S.hist.length-1].cash:K.capital,first=!S.hist.length,openStock=S.hist.length?S.hist[S.hist.length-1].stockVal:0;
 if(d.borrow){S.loan+=K.loanStep;S.repay+=K.repay}if(d.machine)S.machines.push(S.m);
 S.stock.n+=d.make;S.stock.val+=p.mat;S.staff=d.staff;
 const dem=R(expected(S,d)*(.92+.16*rnd(S.code,S.m,"noise"))),avail0=S.stock.n;
 let sales=0,ordered=0,ordSales=0,ordShort=false;
 if(S.order){ordered=Math.min(S.order.n,S.stock.n);ordSales=R(ordered*d.price*S.order.f);ordShort=ordered<S.order.n}
 const sold=Math.min(dem,S.stock.n-ordered);sales=sold*d.price+ordSales;const out=sold+ordered,cogs=S.stock.n?R(S.stock.val*out/S.stock.n):0;
 S.stock.n-=out;S.stock.val=S.stock.n?S.stock.val-cogs:0;
 const onCredit=L?R(sold*d.price*K.credit)+ordSales:0,collected=S.debt;
 S.cash+=(sales-onCredit)+collected+p.borrow-p.upfront-p.later;S.loan-=p.repay;S.debt=onCredit;
 const before=S.rep,lost=dem-sold,q=QUAL[d.qual],fair=clamp((d.price/(COS[S.co].ref*q.val)-1)*60,-12,30);
 let r=S.rep+.22*(q.rep-fair-S.rep);if(dem&&lost/dem>.08)r-=6*Math.min(1,lost/dem*2);if(ordShort)r-=9;S.rep=clamp(r,5,100);
 const wages=p.wages+p.people,other=N.once+N.research,purchases=p.mat,cos=openStock+purchases-S.stock.val,gross=sales-cos,
 h={m:S.m,d:{...d},dem,sold,ordered,ordShort,lost,avail:avail0,stockN:S.stock.n,stockVal:S.stock.val,repBefore:before,rep:S.rep,ev:S.ev,evOut:S.evOut,staff:S.staff,
  sales,openStock,purchases,cos,gross,claim:N.claim,wages,running:p.running,ads:d.ads,other,bad:N.bad,interest:p.interest,dep:p.dep,
  open,cashSales:sales-onCredit,fromDebt:collected+N.fromDebt,loanIn:p.borrow+(first?S.setup.loan:0),machine:p.machine+(first?S.setup.machine:0),repay:p.repay,
  cash:S.cash,debt:S.debt,loan:S.loan,assets:S.machines.length*K.machine};
 h.expenses=wages+h.running+h.ads+other+h.bad+h.interest+h.dep;h.net=gross+h.claim-h.expenses;h.unitContrib=p.contrib;
 S.hist.push(h);S.last={price:d.price,make:d.make,ads:d.ads,qual:d.qual};S.now=blank();S.order=null;S.capX=1;S.known=false;S.ev=null;S.evOut=null;S.m++;
 if(S.cash<-K.odLimit)S.over="closed";else if(S.m===12)S.over="year";
 return h}
const F=["sales","purchases","gross","claim","wages","running","ads","other","bad","interest","dep","expenses","net","cashSales","fromDebt","loanIn","machine","repay","lost","sold","ordered","dem"];
/* the year so far: totals of every month, with tax added once the year is over */
function year(S){const t={};F.forEach(k=>t[k]=S.hist.reduce((a,h)=>a+h[k],0));const z=S.hist[S.hist.length-1];t.openStock=0;t.closeStock=z?z.stockVal:0;t.cos=t.purchases-t.closeStock;t.tax=S.over&&S.lvl==="l"&&t.net>0?R(t.net*K.tax):0;t.after=t.net-t.tax;t.open=K.capital;t.cash=z?z.cash:K.capital;return t}
/* the balance sheet after the first n months (0 is the day the company opens, before it buys anything) */
function balance(S,n){const h=S.hist[n-1];if(!h)return{assets:0,dep:0,stock:0,debt:0,bank:K.capital,over:0,loan:0,tax:0,capital:K.capital,profit:0,net:K.capital};
 const dep=S.hist.slice(0,n).reduce((a,x)=>a+x.dep,0),profit=S.hist.slice(0,n).reduce((a,x)=>a+x.net,0),tax=n===S.hist.length?year(S).tax:0,b={assets:h.assets,dep,stock:h.stockVal,debt:h.debt,bank:Math.max(0,h.cash),over:Math.max(0,-h.cash),loan:h.loan,tax,capital:K.capital,profit:profit-tax};
 b.net=b.assets-b.dep+b.stock+b.debt+b.bank-b.over-b.tax-b.loan;return b}
const grade=S=>{if(S.over==="closed")return 0;const n=year(S).net;return n<0?1:n<6000?2:n<16000?3:n<27000?4:5};
root.YCOE={COS,K,QUAL,EV,start,draw,canChoose,choose,research,plan,run,year,balance,expected,labour,machineCap,unitCost,grade,rnd};
if(typeof module!=="undefined")module.exports=root.YCOE;
})(typeof window!=="undefined"?window:globalThis);

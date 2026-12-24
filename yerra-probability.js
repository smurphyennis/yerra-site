/* Probability lab for yerra.ie: coins, dice, cards, a spinner and a bag of
   counters, each with a results table, a bar chart, a relative frequency graph
   and a picture of the sample space. English, or Irish where <html lang="ga">.

   It is the whole of /probability-lab/ (which has an element with id
   "prob-here"), and on the maths pages it adds a tab to the topics in WHERE.
   #coins, #dice, #cards, #spinner or #bag on /probability-lab/ opens that one.

   Each experiment gives a list of outcomes with exact probabilities, and a
   roll() that makes one trial from the same model, so table and graphs always
   agree with the experiment. An "event" is any set of ticked outcomes. */
(function(){
"use strict";
if(window.__yerraProb)return;window.__yerraProb=1;

/* topic id on each page -> [experiment, settings] to open with */
const WHERE={
comhaireamh:["dice",{n:2}],dochuilacht:["coins",{n:1}],
probability:["dice",{n:2}],conditional:["cards",{by:"hearts",draws:2}],expected:["spinner",{preset:"prize"}],bernoulli:["coins",{n:5}]};
const MAX=20000;

/* ---------- words ---------- */
const T={
en:{title:"Probability lab",coins:"Coins",dice:"Dice",cards:"Cards",spinner:"Spinner",bag:"Bag of counters",choose:"Experiment",
 go:{coins:"Toss",dice:"Roll",cards:"Pick",spinner:"Spin",bag:"Pick"},more:n=>`${n} more`,reset:"Start again",trials:"Trials",last:"Latest result",recent:"Last results, newest first",none:"Nothing yet. Press the yellow button.",full:"That is the most this lab can hold. Press Start again for a new set.",
 ncoins:"Number of coins",ndice:"Number of dice",pheads:"Chance of heads on each coin",fair:"fair",biased:"biased",count:"What to record",total:"Total",diff:"Difference",high:"Highest number",
 by:"What to record",suit:"Suit",colour:"Colour",value:"Value",hearts:"Hearts or not",picture:"Picture card or not",ace:"Ace or not",draws:"How many to pick",one:"One",two:"Two",put:"After the first pick",back:"Put it back (with replacement)",keep:"Keep it out (without replacement)",
 inbag:"In the bag",red:"Red",blue:"Blue",green:"Green",yellow:"Yellow",less:"One fewer:",plus:"One more:",
 preset:"Spinner",ps:{four:"1 to 4, equal",eight:"1 to 8, equal",colours:"Colours, unequal",prize:"Prize game (€ won or lost)",own:"My own"},label:"Label",size:"Size",add:"Add a section",del:"Remove section",sector:"Section",
 heads:"Heads",tails:"Tails",nheads:"Number of heads",result:"Outcome",
 tally:"Tally",freq:"Frequency",rel:"Relative frequency",prob:"Probability",exp:"Expected",table:"Results table",tick:"Tick one or more outcomes to make an event.",hide:"Hide the probabilities",show:"Show the probabilities",copy:"Copy table",copied:"Copied",nocopy:"Couldn't copy",sum:"All trials",
 event:"Your event",noevent:"Tick an outcome in the table, or press a bar, to choose an event.",or:" or ",not:"not",byexp:"In your experiment",bythe:"Probability",pnot:"P(not this event)",
 bars:"Frequency of each outcome",barkey:["What happened","In your event","Expected"],line:"Relative frequency of your event as you go",linekey:["Relative frequency","Probability"],trial:"trials",waiting:"The graph starts after your first trial.",
 mean:"Mean of your results",ev:"Expected value",fairgame:"The expected value is 0, so this is a fair game.",lose:"The expected value is below 0, so in the long run the player loses.",win:"The expected value is above 0, so in the long run the player wins.",
 space:"Sample space",tree:"Tree diagram",treeT:"Multiply along the branches. Add the ends that are in your event.",first:"1st",
 sp:{coin:(n,c)=>`${n} equally likely outcomes. H is heads and T is tails.`,coinb:"The coin is biased, so these outcomes are not equally likely.",coinbig:(n,t)=>`${n} coins give 2 × 2 × 2 … = ${t} outcomes. The table shows how many of them give each number of heads.`,die:"6 equally likely outcomes.",two:"36 equally likely outcomes. The first die is down the side and the second is across the top.",three:"6 × 6 × 6 = 216 equally likely outcomes. The table shows how many of them give each result.",cards:"52 equally likely cards.",bag:n=>`${n} counters, each equally likely to be picked.`,spin:"The size of each section gives its probability."},
 gold:"The outcomes in your event are in orange.",
 try:"Try this",tries:{coins:["Toss one coin 10 times, then 1,000 more. Watch the relative frequency graph settle.","Choose 2 coins. Why does 1 head come up more often than 2 heads? Look at the sample space.","Make the coin biased. How many tosses do you need before you can tell from the results?"],
  dice:["Roll 2 dice and guess the most common total first. Check it with 1,000 rolls.","Tick 10, 11 and 12. What is the probability of 10 or more?","Two players race: one wins on a difference of 0, 1 or 2, the other on 3, 4 or 5. Is that fair?"],
  cards:["Pick a card 52 times. Did you get exactly 13 hearts? Should you expect to?","Pick two cards without replacement. Why does the second fraction change?","Record Ace or not and pick two. Is it easier to get two aces if the first goes back?"],
  spinner:["Pick Prize game and spin 1,000 times. Is the mean close to the expected value?","Choose My own and make the prize game fair.","Make a spinner where red is three times as likely as blue."],
  bag:["Hide the probabilities and pick 50 times. Can you guess what share of the bag is red?","Pick two without replacement. Tick both outcomes with one red and one blue. What is P(one of each)?","Add counters until P(red) is ½."]},
 foot:"This lab uses random numbers made by the browser, so your results will be different each time."},
ga:{title:"Saotharlann dóchúlachta",coins:"Boinn",dice:"Díslí",cards:"Cártaí",spinner:"Rothlóir",bag:"Mála licíní",choose:"Turgnamh",
 go:{coins:"Caith",dice:"Caith",cards:"Pioc",spinner:"Cas",bag:"Pioc"},more:n=>`${n} eile`,reset:"Tosaigh arís",trials:"Trialacha",last:"An toradh is déanaí",recent:"Na torthaí deireanacha, an ceann is nua ar dtús",none:"Faic fós. Brúigh an cnaipe buí.",full:"Sin an méid is mó is féidir a choinneáil anseo. Brúigh Tosaigh arís.",
 ncoins:"Líon na mbonn",ndice:"Líon na ndíslí",pheads:"Seans go bhfaighfear ceann ar gach bonn",fair:"cothrom",biased:"claonta",count:"Cad atá le taifeadadh",total:"Suim",diff:"Difríocht",high:"An uimhir is airde",
 by:"Cad atá le taifeadadh",suit:"Dath na gcártaí (♠ ♥ ♦ ♣)",colour:"Dearg nó dubh",value:"Luach",hearts:"Hart nó nach ea",picture:"Cárta pictiúir nó nach ea",ace:"Aon nó nach ea",draws:"Cé mhéad le piocadh",one:"Ceann amháin",two:"Dhá cheann",put:"Tar éis an chéad phiocadh",back:"Cuir ar ais é (le hathchur)",keep:"Fág amuigh é (gan athchur)",
 inbag:"Sa mhála",red:"Dearg",blue:"Gorm",green:"Glas",yellow:"Buí",less:"Ceann níos lú:",plus:"Ceann níos mó:",
 preset:"Rothlóir",ps:{four:"1 go 4, cothrom",eight:"1 go 8, cothrom",colours:"Dathanna, neamhchothrom",prize:"Cluiche duaise (€ buaite nó caillte)",own:"Mo cheann féin"},label:"Lipéad",size:"Méid",add:"Cuir cuid leis",del:"Bain cuid",sector:"Cuid",
 heads:"Ceann",tails:"Eireaball",nheads:"Líon na gceann",result:"Toradh",
 tally:"Scór",freq:"Minicíocht",rel:"Minicíocht choibhneasta",prob:"Dóchúlacht",exp:"Líon measta",table:"Tábla torthaí",tick:"Cuir tic le toradh amháin nó níos mó chun teagmhas a dhéanamh.",hide:"Folaigh na dóchúlachtaí",show:"Taispeáin na dóchúlachtaí",copy:"Cóipeáil an tábla",copied:"Cóipeáilte",nocopy:"Níorbh fhéidir cóipeáil",sum:"Gach triail",
 event:"Do theagmhas",noevent:"Cuir tic le toradh sa tábla, nó brúigh barra, chun teagmhas a roghnú.",or:" nó ",not:"ní",byexp:"I do thurgnamh",bythe:"Dóchúlacht",pnot:"P(gan an teagmhas seo)",
 bars:"Minicíocht gach toraidh",barkey:["Cad a tharla","I do theagmhas","Líon measta"],line:"Minicíocht choibhneasta do theagmhais de réir mar a théann tú ar aghaidh",linekey:["Minicíocht choibhneasta","Dóchúlacht"],trial:"trialacha",waiting:"Tosaíonn an graf tar éis do chéad triail.",
 mean:"Meán do thorthaí",ev:"Luach ionchais",fairgame:"Is é 0 an luach ionchais, mar sin is cluiche cothrom é seo.",lose:"Tá an luach ionchais faoi bhun 0, mar sin cailleann an t-imreoir san fhadtréimhse.",win:"Tá an luach ionchais os cionn 0, mar sin buann an t-imreoir san fhadtréimhse.",
 space:"Spás samplach",tree:"Léaráid chrainn",treeT:"Iolraigh feadh na ngéag. Suimigh na torthaí atá i do theagmhas.",first:"1ú",
 sp:{coin:(n,c)=>`Líon na dtorthaí: ${n}, gach ceann chomh dóchúil céanna. C = ceann, E = eireaball.`,coinb:"Tá an bonn claonta, mar sin níl na torthaí seo chomh dóchúil céanna.",coinbig:(n,t)=>`2 × 2 × 2 … = ${t} toradh. Taispeánann an tábla cé mhéad acu a thugann gach líon ceann.`,die:"6 thoradh, gach ceann chomh dóchúil céanna.",two:"36 toradh, gach ceann chomh dóchúil céanna. Tá an chéad dísle síos an taobh agus an dara dísle trasna an bharr.",three:"6 × 6 × 6 = 216 toradh, gach ceann chomh dóchúil céanna. Taispeánann an tábla cé mhéad acu a thugann gach toradh.",cards:"52 cárta, gach ceann chomh dóchúil céanna.",bag:n=>`Líon na licíní: ${n}, gach ceann chomh dóchúil céanna.`,spin:"Tugann méid gach coda a dóchúlacht."},
 gold:"Tá na torthaí atá i do theagmhas san oráiste.",
 try:"Bain triail as seo",tries:{coins:["Caith bonn amháin 10 n-uaire, ansin 1,000 uair eile. Féach ar an ngraf minicíochta coibhneasta ag socrú.","Roghnaigh 2 bhonn. Cén fáth a dtagann 1 cheann aníos níos minice ná 2 cheann? Féach ar an spás samplach.","Déan an bonn claonta. Cé mhéad caitheamh a theastaíonn sula mbíonn sé soiléir sna torthaí?"],
  dice:["Caith 2 dhísle, ach tomhais an tsuim is coitianta ar dtús. Seiceáil é le 1,000 caitheamh.","Cuir tic le 10, 11 agus 12. Cad í an dóchúlacht go bhfaighfear 10 nó níos mó?","Rás idir beirt: buann duine amháin le difríocht 0, 1 nó 2, agus an duine eile le 3, 4 nó 5. An bhfuil sé sin cothrom?"],
  cards:["Pioc cárta 52 uair. An bhfuair tú 13 hart go díreach? Ar cheart a bheith ag súil leis sin?","Pioc dhá chárta gan athchur. Cén fáth a n-athraíonn an dara codán?","Taifead Aon nó nach ea agus pioc dhá chárta. An bhfuil sé níos fusa dhá aon a fháil má théann an chéad cheann ar ais?"],
  spinner:["Roghnaigh Cluiche duaise agus cas 1,000 uair. An bhfuil an meán gar don luach ionchais?","Roghnaigh Mo cheann féin agus déan cluiche cothrom den chluiche duaise.","Déan rothlóir ina bhfuil dearg trí huaire chomh dóchúil le gorm."],
  bag:["Folaigh na dóchúlachtaí agus pioc 50 uair. An féidir leat a thomhas cén chuid den mhála atá dearg?","Pioc dhá cheann gan athchur. Cuir tic leis an dá thoradh a bhfuil dearg amháin agus gorm amháin iontu. Cad é P(ceann de gach dath)?","Cuir licíní leis go dtí gurb é ½ P(dearg)."]},
 foot:"Úsáideann an tsaotharlann seo uimhreacha randamacha ón mbrabhsálaí, mar sin beidh torthaí difriúla agat gach uair."}
};
const isGa=()=>/^ga/i.test(document.documentElement.lang||"");
let L=T.en;

/* ---------- numbers ---------- */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const gcd=(a,b)=>b?gcd(b,a%b):a,R=n=>Math.floor(Math.random()*n),sum=a=>a.reduce((x,y)=>x+y,0);
const big=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,",");
const dec=(x,d=3)=>{const s=x.toFixed(d);return(/^-0\.?0*$/.test(s)?s.slice(1):s).replace("-","−")};
const about=x=>Math.abs(x*1000-Math.round(x*1000))<1e-9?"=":"≈";
const nCr=(n,r)=>{let v=1;for(let i=1;i<=r;i++)v=v*(n-r+i)/i;return Math.round(v)};
/* a probability is {n,d} when it is an exact fraction, or {x} when it is not */
const val=p=>p.d?p.n/p.d:p.x,frac=(n,d)=>({n,d}),
 simple=p=>{const g=gcd(p.n,p.d)||1;return`${p.n/g}${p.d/g===1?"":"/"+p.d/g}`},
 ptext=p=>!p.d?dec(p.x):p.n===0?"0":p.n===p.d?"1":`${p.n}/${p.d}${gcd(p.n,p.d)>1?" = "+simple(p):""}`;
const add=ps=>!ps.length?frac(0,1):ps.every(p=>p.d)?(()=>{const d=ps.reduce((a,p)=>a/gcd(a,p.d)*p.d,1);return frac(sum(ps.map(p=>p.n*d/p.d)),d)})():{x:sum(ps.map(val))};
const pickBy=w=>{let r=Math.random()*sum(w);for(let i=0;i<w.length;i++)if((r-=w[i])<0)return i;return w.length-1};

/* ---------- state ---------- */
const S={x:"coins",hide:false,coins:{n:1,p:50},dice:{n:2,by:"total"},cards:{by:"suit",draws:1,back:0},bag:{c:[5,3,2,0],draws:1,back:0},
 spinner:{preset:"four",own:[["1",1],["2",1],["3",1]]}};
let M,log=[],cnt=[],ev=new Set,seen=null,host,root,busy=0;
const $=s=>root.querySelector(s);

/* ---------- experiments ---------- */
const SUITS=["♠","♥","♦","♣"],RANKS=["A","2","3","4","5","6","7","8","9","10","J","Q","K"],BAG=["red","blue","green","yellow"];
const suitName=()=>L===T.ga?["Spéireata","Hairt","Muileata","Triufanna"]:["Spades","Hearts","Diamonds","Clubs"];
const HT=()=>L===T.ga?["C","E"]:["H","T"];
const abbr=c=>L===T.ga?["D","Go","Gl","B"][c]:["R","B","G","Y"][c];
/* one or two picks from groups of sizes g[i].n, as ordered outcomes */
function picks(g,draws,back,rollOne){const N=sum(g.map(x=>x.n));
 if(draws===1)return{o:g.map(x=>({t:x.t,s:x.s,p:frac(x.n,N)})),roll:()=>{const a=rollOne();return[a.g,[a]]}};
 const o=[];g.forEach((a,i)=>g.forEach((b,j)=>{const m=back?b.n:b.n-(i===j),D=back?N:N-1;o.push({t:a.t+", "+b.t,s:a.s+" "+b.s,p:frac(a.n*m,N*D)})}));
 return{o,tree:{lv:2,b:path=>g.map((x,j)=>{const m=path.length&&!back?x.n-(path[0]===j):x.n;return{s:x.s,t:x.t,p:frac(m,path.length&&!back?N-1:N)}}),leaf:p=>p[0]*g.length+p[1]},
  roll:()=>{const a=rollOne();let b;do b=rollOne();while(!back&&b.id===a.id);return[a.g*g.length+b.g,[a,b]]}}}
const PRE={four:()=>[1,2,3,4].map(i=>[""+i,1]),eight:()=>[1,2,3,4,5,6,7,8].map(i=>[""+i,1]),colours:()=>[[L.red,3],[L.blue,2],[L.green,2],[L.yellow,1]],prize:()=>[["−2",1],["0",1],["−2",1],["1",1],["−2",1],["3",1]]};
const numb=s=>{const t=String(s).trim().replace(/[−–]/g,"-").replace(/€/g,"");return/^-?\d+(\.\d+)?$/.test(t)?+t:null};
const X={
coins(c){const n=c.n,q=c.p/100,fair=c.p===50,D=2**n,[H,Tl]=HT();
 const P=k=>fair?frac(nCr(n,k),D):{x:nCr(n,k)*q**k*(1-q)**(n-k)},one=n===1;
 return{o:one?[{t:L.heads,s:H,p:P(1)},{t:L.tails,s:Tl,p:P(0)}]:Array.from({length:n+1},(_,k)=>({t:""+k,s:""+k,p:P(k),v:k})),head:one?L.result:L.nheads,ev0:[one?0:Math.round(n/2)],
  tree:n<4&&n>1?{lv:n,b:()=>[{s:H,t:L.heads,p:fair?frac(1,2):{x:q}},{s:Tl,t:L.tails,p:fair?frac(1,2):{x:1-q}}],leaf:p=>p.filter(i=>!i).length}:null,
  roll:()=>{const a=Array.from({length:n},()=>Math.random()<q?0:1),h=a.filter(i=>!i).length;return[one?a[0]:h,a]}}},
dice(c){const n=c.n,by=c.n===1?"one":c.n===3&&c.by==="diff"?"total":c.by,f=a=>by==="diff"?Math.abs(a[0]-a[1]):by==="high"?Math.max(...a):sum(a),w={};
 const go=(a)=>a.length===n?(w[f(a)]=(w[f(a)]||0)+1):[1,2,3,4,5,6].forEach(i=>go([...a,i]));go([]);
 const ks=Object.keys(w).map(Number).sort((a,b)=>a-b);
 return{f,by,o:ks.map(k=>({t:""+k,s:""+k,p:frac(w[k],6**n),v:k})),head:by==="diff"?L.diff:by==="high"?L.high:n===1?L.result:L.total,ev0:[n===1?5:by==="total"?ks.indexOf(n===2?7:10):by==="high"?5:0],
  roll:()=>{const a=Array.from({length:n},()=>1+R(6));return[ks.indexOf(f(a)),a]}}},
cards(c){const two=c.draws===2,by=two&&/suit|value/.test(c.by)?"hearts":c.by,sn=suitName(),yn=(t,s,n)=>[{t,s,n},{t:L.not+" "+t.toLowerCase(),s:"✗",n:52-n}];
 const ga=L===T.ga,g={suit:()=>sn.map((t,i)=>({t:t+" "+SUITS[i],s:SUITS[i],n:13})),colour:()=>[{t:L.red,s:abbr(0),n:26},{t:ga?"Dubh":"Black",s:ga?"Du":"B",n:26}],value:()=>RANKS.map(t=>({t,s:t,n:4})),
  hearts:()=>[{t:ga?"Hart":"Heart",s:"♥",n:13},{t:ga?"Ní hart":"Not a heart",s:"✗",n:39}],picture:()=>[{t:ga?"Cárta pictiúir":"Picture card",s:"✓",n:12},{t:ga?"Ní cárta pictiúir":"Not a picture",s:"✗",n:40}],ace:()=>[{t:ga?"Aon":"Ace",s:"A",n:4},{t:ga?"Ní aon":"Not an ace",s:"✗",n:48}]}[by]();
 const of=id=>{const s=id/13|0,r=id%13;return by==="suit"?s:by==="value"?r:by==="colour"?(s===1||s===2?0:1):by==="hearts"?(s===1?0:1):by==="picture"?(r>9?0:1):r?1:0};
 return{...picks(g,c.draws,c.back,()=>{const id=R(52);return{id,g:of(id)}}),of,by,head:L.result,ev0:[by==="suit"?1:0]}},
bag(c){const id=[];const g=[];c.c.forEach((n,i)=>{if(!n)return;for(let k=0;k<n;k++)id.push([g.length,i]);g.push({t:L[BAG[i]],s:abbr(i),n,c:i})});
 return{...picks(g,c.draws,c.back,()=>{const i=R(id.length);return{id:i,g:id[i][0],c:id[i][1]}}),id,head:L.result,ev0:[0]}},
spinner(c){const sec=c.preset==="own"?c.own:PRE[c.preset](),lab=s=>s[0].trim()||"?",N=sum(sec.map(s=>s[1])),names=[...new Set(sec.map(lab))],nums=names.map(numb),isN=nums.every(v=>v!==null);
 if(isN)names.sort((a,b)=>numb(a)-numb(b));
 return{sec,N,isN,money:c.preset==="prize"||c.preset==="own"&&isN&&nums.some(v=>v<0),o:names.map(t=>({t,s:t.length>7?t.slice(0,6)+"…":t,p:frac(sum(sec.filter(s=>lab(s)===t).map(s=>s[1])),N),v:isN?numb(t):undefined})),head:L.result,ev0:[isN&&names.length>3?names.length-1:0],
  roll:()=>{const i=pickBy(sec.map(s=>s[1]));return[names.indexOf(lab(sec[i])),{i,at:.12+.76*Math.random()}]}}}
};

/* ---------- pictures ---------- */
const COLS=["#c62f2f","#1d5fb4","#2b7f3f","#f2b51d","#7a4fc0","#c2571a","#0e6a78","#b83280"];
const PIPS={1:[[1,1]],2:[[0,0],[2,2]],3:[[0,0],[1,1],[2,2]],4:[[0,0],[0,2],[2,0],[2,2]],5:[[0,0],[0,2],[1,1],[2,0],[2,2]],6:[[0,0],[0,1],[0,2],[2,0],[2,1],[2,2]]};
const die=(n,i=0)=>`<svg class="die mv" style="--i:${i}" viewBox="0 0 64 64" role="img" aria-label="${n}"><rect x="2" y="2" width="60" height="60" rx="13" fill="#fff" stroke="#10343d" stroke-width="3"/>${PIPS[n].map(([x,y])=>`<circle cx="${16+x*16}" cy="${16+y*16}" r="5.6" fill="#10343d"/>`).join("")}</svg>`;
const coin=(t,i=0)=>`<span class="coin mv${t?" tl":""}" style="--i:${i}" role="img" aria-label="${t?L.tails:L.heads}">${HT()[t]}</span>`;
const card=(id,i=0)=>{const s=id/13|0,r=RANKS[id%13];return`<span class="pc mv${s===1||s===2?" rd":""}" style="--i:${i}" role="img" aria-label="${r} ${SUITS[s]}"><b>${r}</b><i>${SUITS[s]}\uFE0E</i></span>`};
const counter=(c,i=0)=>`<span class="ct mv" style="--i:${i};background:${COLS[c]};color:${c===3?"#221a1f":"#fff"}" role="img" aria-label="${L[BAG[c]]}">${abbr(c)}</span>`;
let turn=0;
function wheel(){const {sec,N}=M;let a=0;const xy=(r,t)=>[100+r*Math.sin(t),100-r*Math.cos(t)].map(v=>v.toFixed(2)).join(" ");const names=[...new Set(sec.map(s=>s[0]))];
 const colour=(s,i)=>{const b=["red","blue","green","yellow"].findIndex(k=>L[k].toLowerCase()===s[0].trim().toLowerCase());return b>=0?b:M.money&&names.length<sec.length?names.indexOf(s[0])%8:i%8};
 const g=sec.map((s,i)=>{const t0=a/N*2*Math.PI,t1=(a+=s[1])/N*2*Math.PI,m=(t0+t1)/2,c=colour(s,i),d=sec.length===1?`<circle cx="100" cy="100" r="92" fill="${COLS[c]}"/>`:`<path d="M100 100L${xy(92,t0)}A92 92 0 ${t1-t0>Math.PI?1:0} 1 ${xy(92,t1)}Z" fill="${COLS[c]}" stroke="#fff" stroke-width="2"/>`,[x,y]=xy(sec.length===1?0:62,m).split(" ");
  return d+`<text x="${x}" y="${y}" fill="${c===3?"#221a1f":"#fff"}" text-anchor="middle" dominant-baseline="central" font-size="${s[0].length>5?12:s[0].length>2?15:21}" font-weight="700" transform="rotate(${m*180/Math.PI} ${x} ${y})">${esc(s[0].slice(0,9)||"?")}</text>`}).join("");
 return`<svg class="wh" viewBox="0 -14 200 216" role="img" aria-label="${L.spinner}: ${esc(sec.map(s=>s[0]).join(", "))}"><g class="wg" style="transform:rotate(${turn}deg)">${g}</g><circle cx="100" cy="100" r="9" fill="#10343d" stroke="#fff" stroke-width="2"/><path d="M100 22L89 -10H111Z" fill="#10343d" stroke="#fff" stroke-width="2"/></svg>`}
function picture(res){const x=S.x;if(x==="spinner"){if(!$(".wh"))$(".stage").innerHTML=wheel();return}
 let h="";if(!res){h=x==="coins"?Array.from({length:S.coins.n},()=>`<span class="coin q">?</span>`).join(""):x==="dice"?Array.from({length:S.dice.n},()=>`<svg class="die q" viewBox="0 0 64 64"><rect x="2" y="2" width="60" height="60" rx="13"/><text x="32" y="33" text-anchor="middle" dominant-baseline="central">?</text></svg>`).join(""):x==="cards"?Array.from({length:S.cards.draws},()=>`<span class="pc bk"></span>`).join(""):Array.from({length:S.bag.draws},()=>`<span class="ct q">?</span>`).join("")}
 else h=x==="coins"?res.map(coin).join(""):x==="dice"?res.map(die).join(""):x==="cards"?res.map((r,i)=>card(r.id,i)).join(""):res.map((r,i)=>counter(r.c,i)).join("");
 $(".stage").innerHTML=h}

/* ---------- running trials ---------- */
const calm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
function run(k){if(busy)return;k=Math.min(k,MAX-log.length);if(k<=0){$(".now").textContent=L.full;return}
 let r;for(let i=0;i<k;i++){r=M.roll();log.push(r[0]);cnt[r[0]]++}seen=r;
 if(S.x==="spinner"){let a=0;for(let i=0;i<r[1].i;i++)a+=M.sec[i][1];const at=360*(a+M.sec[r[1].i][1]*r[1].at)/M.N,to=(360-at)%360;turn=(Math.floor(turn/360)+(calm()?0:k===1?3:1))*360+to;if(turn<0)turn+=360;
  const g=$(".wg");g.style.transform=`rotate(${turn}deg)`;if(k===1&&!calm()){busy=1;setTimeout(()=>{busy=0;if(root&&$(".now"))show()},950);return}}
 else{picture(r[1]);if(k===1&&!calm())$(".stage").classList.add("go"),setTimeout(()=>{const s=root&&$(".stage");if(s)s.classList.remove("go")},500)}
 show()}
function clear(){log=[];cnt=M.o.map(()=>0);seen=null}

/* ---------- results ---------- */
const evP=()=>add([...ev].map(i=>M.o[i].p)),evN=()=>sum([...ev].map(i=>cnt[i])),evT=()=>[...ev].sort((a,b)=>a-b).map(i=>M.o[i].t).join(L.or);
const marks=n=>{let h="";for(let i=5;i<=n;i+=5)h+='<svg class="tl5" viewBox="0 0 26 20"><path d="M4 2V18M10 2V18M16 2V18M22 2V18M1 15L25 5"/></svg>';const r=n%5;if(r)h+=`<svg class="tl5" viewBox="0 0 26 20"><path d="${Array.from({length:r},(_,i)=>`M${4+6*i} 2V18`).join("")}"/></svg>`;return h?`<span role="img" aria-label="${n}">${h}</span>`:""};
function table(){const N=log.length,t=N<=60,h=S.hide;
 $(".tb").innerHTML=`<table><thead><tr><th scope="col">${esc(M.head)}</th>${t?`<th scope="col" class="ty">${L.tally}</th>`:""}<th scope="col">${L.freq}</th><th scope="col">${L.rel}</th>${h?"":`<th scope="col">${L.prob}</th><th scope="col" class="xp">${L.exp}</th>`}</tr></thead><tbody>${M.o.map((o,i)=>`<tr class="${ev.has(i)?"on":""}"><th scope="row"><label><input type="checkbox" data-e="${i}" ${ev.has(i)?"checked":""}><span>${esc(o.t)}</span></label></th>${t?`<td class="ty">${marks(cnt[i])}</td>`:""}<td>${big(cnt[i])}</td><td>${N?dec(cnt[i]/N):"–"}</td>${h?"":`<td>${o.p.d?`${o.p.n}/${o.p.d}`:""} <small>${dec(val(o.p))}</small></td><td class="xp">${N?big(Math.floor(val(o.p)*N+.05))+dec(val(o.p)*N,1).slice(-2):"–"}</td>`}</tr>`).join("")}</tbody><tfoot><tr><th scope="row">${L.sum}</th>${t?'<td class="ty"></td>':""}<td>${big(N)}</td><td>${N?"1":"–"}</td>${h?"":`<td>1</td><td class="xp">${big(N)}</td>`}</tr></tfoot></table>`}
function eventBox(){const N=log.length,k=evN(),p=evP();
 $(".evb").innerHTML=ev.size?`<h3>${L.event}: ${esc(evT())}</h3><dl><div><dt>${L.byexp}</dt><dd>${N?`${big(k)}/${big(N)} ${about(k/N)} <b>${dec(k/N)}</b>`:"–"}</dd></div>${S.hide?"":`<div><dt>${L.bythe}</dt><dd>${p.d?ptext(p)+(p.n%p.d?` ${about(val(p))} `:""):""}${p.d&&!(p.n%p.d)?"":`<b>${dec(val(p))}</b>`}</dd></div><div><dt>${L.pnot}</dt><dd>1 − ${p.d?simple(p):dec(p.x)} = <b>${p.d?simple(frac(p.d-p.n,p.d)):dec(1-p.x)}</b></dd></div>`}</dl>`:`<p>${L.noevent}</p>`;
 const isN=M.o.every(o=>typeof o.v==="number"),b=$(".mn");b.hidden=!isN;if(isN){const e=sum(M.o.map(o=>o.v*val(o.p))),m=N?sum(M.o.map((o,i)=>o.v*cnt[i]))/N:null,u=M.money?v=>(v<-.0005?"−":"")+"€"+dec(Math.abs(v),2):v=>dec(v,2);
  b.innerHTML=`<span>${L.mean}: <b>${m===null?"–":u(m)}</b></span>${S.hide?"":`<span>${L.ev}: <b>${u(e)}</b></span>${M.money?`<span class="fg">${Math.abs(e)<1e-9?L.fairgame:e<0?L.lose:L.win}</span>`:""}`}`}}
const nice=m=>{if(m<=5)return 1;const p=10**Math.floor(Math.log10(m/4)),q=m/4/p;return Math.max(1,(q<=1?1:q<=2?2:q<=5?5:10)*p)};
const width=q=>Math.max(260,Math.floor($(q).clientWidth||320));
function bars(){const W=width(".bc"),H=W>480?330:270,l=46,b=34,tp=16,n=M.o.length,N=log.length,e=M.o.map(o=>val(o.p)*N),mx=Math.max(4,...cnt,...(S.hide?[0]:e)),st=nice(mx),top=Math.ceil(mx/st)*st,y=v=>tp+(H-b-tp)*(1-v/top),cw=(W-l-6)/n,bw=Math.min(64,Math.max(4,cw-Math.max(2,cw*.22)));
 let h="";for(let v=0;v<=top;v+=st)h+=`<line x1="${l}" x2="${W}" y1="${y(v)}" y2="${y(v)}" class="gd"/><text x="${l-7}" y="${y(v)+5}" text-anchor="end">${big(v)}</text>`;
 const lab=M.o.map(o=>o.s),fs=Math.min(14,Math.max(10,cw/Math.max(...lab.map(s=>s.length))*1.65));
 M.o.forEach((o,i)=>{const x=l+cw*i+(cw-bw)/2,t=y(cnt[i]),z=H-b-t,r=Math.min(4,z,bw/2);
  h+=`<g class="br" data-b="${i}"><rect x="${l+cw*i}" y="${tp}" width="${cw}" height="${H-tp}" fill="transparent"/>${z>0?`<path class="${ev.has(i)?"c2":"c1"}" d="M${x} ${H-b}V${t+r}Q${x} ${t} ${x+r} ${t}H${x+bw-r}Q${x+bw} ${t} ${x+bw} ${t+r}V${H-b}Z"/>`:""}${N&&!S.hide?`<line class="ex" x1="${Math.max(l,x-4)}" x2="${x+bw+4}" y1="${y(e[i])}" y2="${y(e[i])}"/>`:""}<text x="${l+cw*(i+.5)}" y="${H-b+20}" text-anchor="middle" style="font-size:${fs}px" class="${ev.has(i)?"sel":""}">${esc(o.s)}</text></g>`});
 $(".bc").innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${L.bars}">${h}<line x1="${l}" x2="${W}" y1="${H-b}" y2="${H-b}" class="ax"/></svg>`}
let run_=[];
function line(){const box=$(".lc"),N=log.length;if(!N||!ev.size){box.innerHTML=`<p class="wait">${ev.size?L.waiting:L.noevent}</p>`;run_=[];return}
 const W=width(".lc"),H=250,l=46,b=36,tp=12,p=val(evP());run_=new Float32Array(N);let k=0;for(let i=0;i<N;i++){if(ev.has(log[i]))k++;run_[i]=k/(i+1)}
 let mx=S.hide?0:p*1.5;for(let i=Math.min(9,N-1);i<N;i++)if(run_[i]>mx)mx=run_[i];const top=[.05,.1,.2,.4,.6,.8,1].find(v=>v>=mx)||1,st=top<=.05?.01:top<=.1?.02:top<=.2?.05:top<=.4?.1:.2,y=v=>tp+(H-b-tp)*(1-v/top),x=i=>N<2?l:l+(W-l-14)*(i-1)/(N-1);
 let h="";for(let v=0;v<=top+1e-9;v+=st)h+=`<line x1="${l}" x2="${W}" y1="${y(v)}" y2="${y(v)}" class="gd"/><text x="${l-7}" y="${y(v)+5}" text-anchor="end">${+v.toFixed(2)}</text>`;
 const s=nice(N)*(W<420?2:1);for(let i=s;i<=N;i+=s)h+=`<text x="${x(i)}" y="${H-b+19}" text-anchor="${x(i)>W-24?"end":"middle"}">${big(i)}</text>`;if(N>1&&s>1)h+=`<text x="${l}" y="${H-b+19}" text-anchor="middle">1</text>`;
 const stp=Math.max(1,Math.floor(N/900));let d="";for(let i=0;i<N;i+=stp)d+=`${d?"L":"M"}${x(i+1).toFixed(1)} ${y(run_[i]).toFixed(1)}`;d+=`L${x(N).toFixed(1)} ${y(run_[N-1]).toFixed(1)}`;
 box.innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${L.line}: ${dec(run_[N-1])}"><clipPath id="cp"><rect x="${l}" y="${tp-3}" width="${W-l}" height="${H-b-tp+5}"/></clipPath>${h}<line x1="${l}" x2="${W}" y1="${H-b}" y2="${H-b}" class="ax"/>${S.hide?"":`<line class="pl" x1="${l}" x2="${W}" y1="${y(p)}" y2="${y(p)}"/>`}<path clip-path="url(#cp)" class="ln" d="${d}"/><circle class="dt" cx="${x(N)}" cy="${y(run_[N-1])}" r="4.5"/><g class="cr" visibility="hidden"><line y1="${tp}" y2="${H-b}" class="ax"/><circle class="dt" r="5"/></g></svg><span class="axl">${L.trials}</span>`;
 box._x={l,W,N,x,y}}
function tip(text,cx,cy){const t=$(".tip");if(!text){t.hidden=true;return}t.textContent=text;t.hidden=false;const r=$(".lab").getBoundingClientRect(),w=t.offsetWidth;t.style.left=Math.max(4,Math.min(r.width-w-4,cx-r.left-w/2))+"px";t.style.top=Math.max(2,cy-r.top-t.offsetHeight-16)+"px"}

/* ---------- sample space ---------- */
function tree(){const t=M.tree,k=t.b([]).length,n=k**t.lv,row=n>9?30:38,H=n*row+16,W=Math.max(300,Math.min(660,width(".sp"))),end=W<460?104:150,sw=(W-end-20)/t.lv;let h="",li=0;const small=W<460;
 const pt=p=>p.d?`${p.n}/${p.d}`:dec(p.x,2);
 const go=(path,x,hot)=>{if(path.length===t.lv){const y=8+row*(li+++.5),i=t.leaf(path);let p=path.map((c,q)=>t.b(path.slice(0,q))[c].p);p=p.every(q=>q.d)?frac(p.reduce((a,q)=>a*q.n,1),p.reduce((a,q)=>a*q.d,1)):{x:p.reduce((a,q)=>a*val(q),1)};
   return{y,on:ev.has(i),h:`<text x="${x+22}" y="${y+5}" class="${ev.has(i)?"sel":""}">${S.hide?"":p.d&&!small?`${pt(p)} ${about(val(p))} ${dec(val(p))}`:p.d&&n>4?pt(p):dec(val(p))}</text>`}}
  const br=t.b(path),kids=br.map((b,i)=>go([...path,i])),y=(kids[0].y+kids[k-1].y)/2;return{y,on:kids.some(q=>q.on),kids,br,h:""}};
 const lay=(path)=>{if(path.length===t.lv)return go(path,10+sw*t.lv);const br=t.b(path),kids=br.map((b,i)=>lay([...path,i])),y=(kids[0].y+kids[k-1].y)/2,x=10+sw*path.length;let o="";
  kids.forEach((q,i)=>{const x2=x+sw,dead=br[i].p.d&&!br[i].p.n,f=.5;o+=`<path d="M${x+(path.length?13:0)} ${y}L${x2-13} ${q.y}" class="tb1${q.on?" hot":""}"/>${S.hide?"":`<text x="${x+sw*f}" y="${y+(q.y-y)*f+5}" text-anchor="middle" class="pt" style="font-size:${small||n>9?12:14}px">${pt(br[i].p)}</text>`}${q.h}<circle cx="${x2}" cy="${q.y}" r="13" class="nd${q.on?" hot":""}"/><text x="${x2}" y="${q.y+5}" text-anchor="middle" class="nt${q.on?" hot":""}">${esc(br[i].s)}</text>`});
  return{y,on:kids.some(q=>q.on),h:o}};
 return`<h3>${L.tree}</h3><p>${L.treeT}</p><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${L.tree}">${lay([]).h}</svg>`}
function space(){const x=S.x,o=S[x];let h="",say="";const cell=(on,t)=>`<span class="ch${on?" on":""}">${t}</span>`;
 if(x==="coins"){const f=o.p===50;say=o.n<5?(f?L.sp.coin(2**o.n):L.sp.coinb):L.sp.coinbig(o.n,big(2**o.n));if(o.n<5){const[H,Q]=HT();h=`<div class="chs">${Array.from({length:2**o.n},(_,i)=>{const s=[...i.toString(2).padStart(o.n,"0")];const k=s.filter(c=>c==="0").length;return cell(ev.has(o.n===1?i:k),s.map(c=>c==="0"?H:Q).join(""))}).join("")}</div>`}}
 else if(x==="dice"){if(o.n===1){say=L.sp.die;h=`<div class="chs">${[1,2,3,4,5,6].map((d,i)=>`<span class="ds${ev.has(i)?" on":""}">${die(d)}</span>`).join("")}</div>`}
  else if(o.n===2){say=L.sp.two;const a=seen&&seen[1];h=`<table class="gr"><tbody><tr><td></td>${[1,2,3,4,5,6].map(j=>`<th scope="col">${j}</th>`).join("")}</tr>${[1,2,3,4,5,6].map(i=>`<tr><th scope="row">${i}</th>${[1,2,3,4,5,6].map(j=>{const v=M.f([i,j]);return`<td class="${ev.has(M.o.findIndex(q=>q.v===v))?"on":""}${a&&a[0]===i&&a[1]===j?" now2":""}">${v}</td>`}).join("")}</tr>`).join("")}</tbody></table>`}
  else say=L.sp.three}
 else if(x==="cards"){if(o.draws===1){say=L.sp.cards;h=`<table class="gr cd"><tbody>${SUITS.map((s,i)=>`<tr>${RANKS.map((r,j)=>{const id=i*13+j;return`<td class="${ev.has(M.of(id))?"on":""}${seen&&seen[1][0].id===id?" now2":""}">${r}<i>${s}\uFE0E</i></td>`}).join("")}</tr>`).join("")}</tbody></table>`}}
 else if(x==="bag"){if(o.draws===1){say=L.sp.bag(M.id.length);h=`<div class="chs">${M.id.map(q=>`<span class="ds${ev.has(q[0])?" on":""}">${counter(q[1])}</span>`).join("")}</div>`}}
 else{say=L.sp.spin;h=`<div class="chs">${M.o.map((q,i)=>cell(ev.has(i),`${esc(q.t)}: ${S.hide?"?":q.p.n+"/"+q.p.d}`)).join("")}</div>`}
 $(".sp").innerHTML=(say||h?`<h3>${L.space}</h3><p>${say}${ev.size&&h?" "+L.gold:""}</p>${h}`:"")+(M.tree?tree():"")}

function show(){const N=log.length;$(".n b").textContent=big(N);
 $(".now").innerHTML=N?`${L.last}: <b>${esc(M.o[log[N-1]].t)}</b>`:L.none;
 $(".rec").innerHTML=N>1?`<span class="vh">${L.recent}: </span>${log.slice(-14).reverse().map(i=>`<span>${esc(M.o[i].s)}</span>`).join("")}`:"";
 root.querySelectorAll(".run button[data-k]").forEach(b=>b.disabled=N>=MAX);if(N>=MAX)$(".now").innerHTML+=`<br>${L.full}`;
 table();results()}
function results(){eventBox();bars();line();space();$(".hd").textContent=S.hide?L.show:L.hide;$(".k3").hidden=$(".k4").hidden=S.hide}
function setEv(i,on){on?ev.add(i):ev.delete(i);const c=$(`[data-e="${i}"]`);if(c){c.checked=on;c.closest("tr").className=on?"on":""}results()}

/* ---------- settings ---------- */
const sel=(k,t,os,v)=>`<label class="f"><span>${t}</span><select data-k="${k}">${os.map(([a,b])=>`<option value="${a}"${String(a)===String(v)?" selected":""}>${b}</option>`).join("")}</select></label>`;
const stepper=(k,i,t,v,lo,hi)=>`<span class="st"><button type="button" data-st="${k}|${i}|-1" aria-label="${L.less} ${esc(t)}"${v<=lo?" disabled":""}>−</button><b>${v}</b><button type="button" data-st="${k}|${i}|1" aria-label="${L.plus} ${esc(t)}"${v>=hi?" disabled":""}>+</button></span>`;
function settings(){const x=S.x,o=S[x],two=()=>sel("draws",L.draws,[[1,L.one],[2,L.two]],o.draws)+(o.draws===2?sel("back",L.put,[[0,L.keep],[1,L.back]],o.back):"");let h="";
 if(x==="coins")h=sel("n",L.ncoins,[1,2,3,4,5,6,8,10,20].map(n=>[n,n]),o.n)+`<label class="f"><span>${L.pheads}: <output>${dec(o.p/100,2)} (${o.p===50?L.fair:L.biased})</output></span><input type="range" min="5" max="95" step="5" value="${o.p}" data-k="p"></label>`;
 if(x==="dice")h=sel("n",L.ndice,[1,2,3].map(n=>[n,n]),o.n)+(o.n>1?sel("by",L.count,[["total",L.total],...(o.n===2?[["diff",L.diff]]:[]),["high",L.high]],M.by):"");
 if(x==="cards")h=sel("by",L.by,["suit","value","colour","hearts","picture","ace"].filter(k=>o.draws===1||!/suit|value/.test(k)).map(k=>[k,L[k]]),M.by)+two();
 if(x==="bag")h=`<fieldset><legend>${L.inbag}</legend>${BAG.map((c,i)=>`<div class="rw"><span class="sw" style="background:${COLS[i]}"></span><span>${L[c]}</span>${stepper("bag",i,L[c],o.c[i],sum(o.c)<=2?o.c[i]:0,12)}</div>`).join("")}</fieldset>`+two();
 if(x==="spinner"){h=sel("preset",L.preset,Object.entries(L.ps),o.preset);if(o.preset==="own")h+=`<fieldset><legend>${L.label} · ${L.size}</legend>${o.own.map((s,i)=>`<div class="rw"><input data-l="${i}" value="${esc(s[0])}" maxlength="9" aria-label="${L.sector} ${i+1}: ${L.label}">${stepper("own",i,`${L.sector} ${i+1}`,s[1],1,9)}<button type="button" class="x" data-x="${i}" aria-label="${L.del} ${i+1}"${o.own.length<2?" disabled":""}>×</button></div>`).join("")}${o.own.length<8?`<button type="button" class="ad">${L.add}</button>`:""}</fieldset>`}
 $(".set").innerHTML=h}
function fresh(keepSettings){M=X[S.x](S[S.x]);ev=new Set(M.ev0.filter(i=>i>=0&&i<M.o.length));clear();if(!keepSettings)settings();turn=0;$(".stage").innerHTML="";picture();show()}
/* re-draw the settings without losing the keyboard's place */
function again(q){fresh();const e=q&&$(q);if(e&&!e.disabled)e.focus({preventScroll:true})}

/* ---------- build ---------- */
const CSS=`:host{display:block;color-scheme:inherit;container-type:inline-size;text-align:left}
.lab{--bg:light-dark(#fff,#0f2026);--card:light-dark(#f1f6f7,#152b32);--ink:light-dark(#122127,#e6eff1);--soft:light-dark(#4d6067,#a9bdc2);--line:light-dark(#d3dfe2,#2b444c);--c1:light-dark(#007ca3,#1f9fb0);--c2:light-dark(#d35400,#e07b35);--on:light-dark(#fdeadb,#4a2c17);
position:relative;color:var(--ink);background:var(--bg);font:16px/1.5 Lexend,system-ui,sans-serif;border:1px solid var(--line);border-radius:18px;padding:clamp(12px,2.4cqw,24px)}
*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}h2,h3,p,dl,dd,fieldset{margin:0}h2{font-size:24px;line-height:1.2;margin-bottom:12px}h3{font-size:18px;line-height:1.35}
button,select,input{font:inherit;color:inherit}button{min-height:46px;border:2px solid var(--line);border-radius:12px;background:var(--bg);padding:6px 14px;font-weight:600;cursor:pointer}button:hover:enabled{border-color:var(--c1)}button:disabled{opacity:.45;cursor:default}
:focus-visible{outline:3px solid #ffc83d;outline-offset:2px}
.xs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}.xs [aria-pressed=true]{background:#10343d;border-color:#10343d;color:#fff}
.top{display:grid;gap:18px;grid-template-columns:minmax(0,1fr)}.pn{background:var(--card);border-radius:14px;padding:16px}
.set{display:grid;gap:12px}.f{display:grid;gap:4px;font-weight:600}.f output{font-weight:400}select{min-height:46px;width:100%;border:2px solid var(--line);border-radius:10px;background:var(--bg);padding:4px 10px;font-weight:400;text-overflow:ellipsis}input[type=range]{width:100%;min-height:36px;margin:0;accent-color:var(--c1)}
fieldset{border:0;padding:0;display:grid;gap:8px}legend{font-weight:600;padding:0;margin-bottom:6px}.rw{display:flex;align-items:center;gap:10px}.rw>span:nth-child(2){flex:1}.rw>input{flex:1;min-height:46px;border:2px solid var(--line);border-radius:10px;background:var(--bg);padding:4px 10px}.sw{width:22px;height:22px;border-radius:50%;flex:none}.st{display:flex;align-items:center;gap:4px}.st b{min-width:26px;text-align:center}.st button,.x{width:46px;padding:0;font-size:20px;flex:none}
.stage{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:center;min-height:132px;padding:14px 0}
.coin,.ct{display:grid;place-items:center;border-radius:50%;font-weight:700}.coin{width:74px;height:74px;font-size:30px;background:#ffc83d;color:#3b2a00;border:5px double #a87900}.coin.tl{background:#dfe6e9;color:#26363c;border-color:#7b8c93}.ct{width:56px;height:56px;font-size:20px}.ds .ct{width:38px;height:38px;font-size:15px}.die{width:74px;height:74px}.ds .die{width:48px;height:48px;display:block}
.coin.q,.ct.q{background:none;border:3px dashed var(--soft);color:var(--soft)}.die.q rect{fill:none;stroke:var(--soft);stroke-width:3;stroke-dasharray:7 6}.die.q text{font-size:28px;font-weight:700;fill:var(--soft)}
.pc{display:flex;flex-direction:column;align-items:center;justify-content:center;width:82px;height:114px;border-radius:10px;background:#fff;border:2px solid #10343d;color:#15191b;line-height:1.05}.pc b{font-size:34px}.pc i{font-size:38px;font-style:normal}.pc.rd{color:#c01f1f}.pc.bk{background:repeating-linear-gradient(45deg,#0e6a78 0 7px,#10343d 7px 14px);border:5px solid #fff;outline:2px solid #10343d}
.wh{width:min(250px,100%);height:auto}.wh text{font-family:Lexend,system-ui,sans-serif}.wg{transform-origin:100px 100px;transition:transform .9s cubic-bezier(.15,.7,.2,1)}
.many .coin{width:46px;height:46px;font-size:19px;border-width:4px}
.go .mv{animation:pop .42s calc(var(--i)*50ms) backwards cubic-bezier(.2,.8,.3,1.2)}@keyframes pop{from{transform:translateY(-34px) rotate(-150deg) scale(.6);opacity:0}}
@media(prefers-reduced-motion:reduce){.go .mv{animation:none}.wg{transition:none}}
.now{min-height:26px;text-align:center}.rec{display:flex;gap:5px;overflow:hidden;height:28px;margin-top:6px;justify-content:center;flex-wrap:wrap;font-size:14px}.rec span:not(.vh){border:1px solid var(--line);border-radius:7px;padding:2px 7px;height:26px;white-space:nowrap}
.run{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}.run .one{grid-column:1/-1;background:#ffc83d;border-color:#ffc83d;color:#221a1f;font-size:19px;min-height:54px}.run button{padding:6px 2px;font-size:15px}.run .one{font-size:19px}.nr{display:flex;justify-content:space-between;align-items:center;margin-top:10px}
.evb dl{display:grid;gap:4px 22px;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));margin-top:6px}dt{color:var(--soft);font-size:15px}dd{font-size:17px}.evb{border-left:5px solid var(--c2);padding-left:14px;margin-bottom:14px}
.mn{display:flex;flex-wrap:wrap;gap:4px 24px;margin:0 0 14px}.fg{flex-basis:100%}
:where(svg:not(.wh)) text{font:14px Lexend,system-ui,sans-serif;fill:var(--soft)}.bc svg,.lc svg,.sp svg{display:block;max-width:100%}.gd{stroke:var(--line);stroke-width:1}.ax{stroke:var(--soft);stroke-width:1.5}.c1{fill:var(--c1)}.c2{fill:var(--c2)}.ex{stroke:var(--ink);stroke-width:3}.br{cursor:pointer}.br:hover path{opacity:.82}svg .sel{fill:var(--ink);font-weight:700}
.ln{fill:none;stroke:var(--c2);stroke-width:2;stroke-linejoin:round}.pl{stroke:var(--ink);stroke-width:2;stroke-dasharray:7 5}.dt{fill:var(--c2);stroke:var(--bg);stroke-width:2}
.key{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:14px;color:var(--soft);margin:4px 0 8px}.key i{display:inline-block;width:14px;height:14px;border-radius:4px;margin-right:6px;vertical-align:-2px}.key .l{height:3px;width:20px;border-radius:0;vertical-align:4px;background:var(--ink)}.key .dsh{background:repeating-linear-gradient(90deg,var(--ink) 0 6px,#0000 6px 10px)}.key .o{background:var(--c2)}
.lc,.bc{min-height:120px;touch-action:pan-y}.wait{color:var(--soft);padding:30px 0}.axl{display:block;text-align:right;font-size:14px;color:var(--soft);margin-top:-4px}
.two{display:grid;gap:26px;margin-top:22px;grid-template-columns:minmax(0,1fr)}.tb{overflow-x:auto}.tb table{border-collapse:collapse;width:100%;font-size:15px;font-variant-numeric:tabular-nums}.tb :is(th,td){padding:7px 8px;border-bottom:1px solid var(--line);text-align:right;vertical-align:middle}.tb thead th{color:var(--soft);font-weight:600;font-size:14px;line-height:1.25;vertical-align:bottom}.tb :is(th:first-child,.ty){text-align:left}.tb tbody th{font-weight:600;padding:0 8px 0 0}.tb label{display:flex;gap:8px;align-items:center;min-height:44px;cursor:pointer;padding-left:6px}.tb input{width:20px;height:20px;flex:none;margin:0;accent-color:light-dark(#d35400,#e07b35)}.tb tr.on{background:var(--on)}.tb small{font-size:14px;color:var(--soft);margin-left:4px}.tl5{width:24px;height:18px;margin-right:4px;vertical-align:middle}.tl5 path{fill:none;stroke:var(--ink);stroke-width:2;stroke-linecap:round}
.bt{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.sp{overflow-x:auto;margin-top:26px}.sp h3:not(:first-child){margin-top:20px}.sp p{margin:4px 0 12px;max-width:70ch}
.chs{display:flex;flex-wrap:wrap;gap:8px}.ch{border:2px solid var(--line);border-radius:9px;padding:5px 11px;font-weight:600}.ch.on,.gr td.on{background:light-dark(#b84900,#e07b35);color:light-dark(#fff,#1b0f05);border-color:light-dark(#b84900,#e07b35)}.ds{padding:4px;border-radius:14px;border:3px solid #0000}.ds.on{border-color:var(--c2)}
.gr{border-collapse:separate;border-spacing:3px}.gr :is(td,th){width:46px;height:38px;text-align:center;border-radius:7px;font-weight:600}.gr td{background:var(--card)}.gr tr:first-child td:first-child:empty{background:none}.gr th{color:var(--soft)}.gr .now2{outline:3px solid var(--ink);outline-offset:-1px}.cd td{width:42px;height:42px;font-size:14px;line-height:1.1}.cd i{display:block;font-style:normal}
.tb1{stroke:var(--line);stroke-width:2;fill:none}.tb1.hot{stroke:var(--c2);stroke-width:3}.nd{fill:var(--card);stroke:var(--soft);stroke-width:1.5}.nd.hot{fill:light-dark(#b84900,#e07b35);stroke:none}svg .nt{fill:var(--ink);font-weight:700}svg .nt.hot{fill:light-dark(#fff,#1b0f05)}svg .pt{fill:var(--ink);paint-order:stroke;stroke:var(--bg);stroke-width:5px;stroke-linejoin:round}
.ty3{margin-top:24px}.ty3 ul{margin:6px 0 0;padding-left:22px;max-width:75ch}.ty3 li{margin-bottom:6px}.foot{color:var(--soft);font-size:14px;margin-top:16px}
.tip{position:absolute;z-index:3;background:var(--ink);color:var(--bg);border-radius:8px;padding:5px 10px;font-size:14px;pointer-events:none;max-width:260px}.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@container(min-width:760px){.top{grid-template-columns:minmax(270px,5fr) minmax(0,9fr)}.two{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
@container(max-width:560px){.tb .ty{display:none}.tb :is(th,td){padding:6px 5px}.tb thead th{font-size:13px}.tb td small{display:block;margin:0}.gr{border-spacing:2px;width:100%}.gr :is(td,th){width:auto}.cd td{font-size:13px;height:40px}.xs button{padding:6px 11px}}
@container(max-width:400px){.tb .xp{display:none}}
@media print{.run,.bt,.xs{display:none}}`;
function build(el,x,o){if(host)host.remove();L=isGa()?T.ga:T.en;host=document.createElement("div");host.className="yerra-prob";root=host.attachShadow({mode:"open"});busy=0;
 if(x){S.x=x;Object.assign(S[x],o)}
 root.innerHTML=`<style>${CSS}</style><section class="lab" aria-label="${L.title}">
<h2>${L.title}</h2><div class="xs" role="group" aria-label="${L.choose}">${["coins","dice","cards","spinner","bag"].map(k=>`<button type="button" data-g="${k}">${L[k]}</button>`).join("")}</div>
<div class="top"><div class="pn"><div class="set"></div><div class="stage"></div><p class="now" role="status"></p><div class="rec"></div>
<div class="run"><button type="button" class="one" data-k="1"></button>${[10,100,1000].map(n=>`<button type="button" data-k="${n}">${L.more(big(n))}</button>`).join("")}</div><div class="nr"><span class="n">${L.trials}: <b>0</b></span><button type="button" class="rs">${L.reset}</button></div></div>
<div><div class="evb"></div><div class="mn"></div><h3>${L.bars}</h3><div class="key"><span><i class="c" style="background:var(--c1)"></i>${L.barkey[0]}</span><span><i class="o"></i>${L.barkey[1]}</span><span class="k3"><i class="l"></i>${L.barkey[2]}</span></div><div class="bc"></div></div></div>
<div class="two"><div><h3>${L.table}</h3><p>${L.tick}</p><div class="tb"></div><div class="bt"><button type="button" class="hd"></button><button type="button" class="cy">${L.copy}</button></div></div>
<div><h3>${L.line}</h3><div class="key"><span><i class="l" style="background:var(--c2)"></i>${L.linekey[0]}</span><span class="k4"><i class="l dsh"></i>${L.linekey[1]}</span></div><div class="lc"></div></div></div>
<div class="sp"></div><div class="ty3"></div><p class="foot">${L.foot}</p><div class="tip" hidden></div></section>`;
 el.append(host);wire();open()}
function open(){root.querySelectorAll("[data-g]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.g===S.x));$(".one").textContent=L.go[S.x];$(".ty3").innerHTML=`<h3>${L.try}</h3><ul>${L.tries[S.x].map(t=>`<li>${t}</li>`).join("")}</ul>`;fresh();many()}
const many=()=>$(".stage").classList.toggle("many",S.x==="coins"&&S.coins.n>6);
function wire(){const lab=$(".lab");
 lab.addEventListener("click",e=>{const b=e.target.closest("button"),g=e.target.closest(".br");tip();if(g){const i=+g.dataset.b;setEv(i,!ev.has(i));return}if(!b)return;const d=b.dataset;
  if(d.g){if(busy)return;S.x=d.g;open()}else if(b.classList.contains("rs")){if(busy)return;clear();$(".stage").innerHTML="";turn=0;picture();show()}
  else if(d.k)run(+d.k);
  else if(b.classList.contains("hd")){S.hide=!S.hide;table();results()}
  else if(b.classList.contains("cy"))copy(b);
  else if(busy)return;
  else if(d.st){const[k,i,s]=d.st.split("|");if(k==="bag")S.bag.c[i]+=+s;else S.spinner.own[i][1]+=+s;again(`[data-st="${d.st}"]`)}
  else if(d.x){S.spinner.own.splice(+d.x,1);again(".ad")}
  else if(b.classList.contains("ad")){S.spinner.own.push([String(S.spinner.own.length+1),1]);again(`[data-l="${S.spinner.own.length-1}"]`)}});
 lab.addEventListener("change",e=>{const d=e.target.dataset;if(d.e){setEv(+d.e,e.target.checked);return}if(!d.k||e.target.type==="range")return;const o=S[S.x],v=e.target.value;
  if(d.k==="preset"&&v==="own"&&o.preset!=="own")o.own=PRE[o.preset]();o[d.k]=/^\d+$/.test(v)?+v:v;if(S.x==="cards"&&d.k==="draws"&&o.draws===2&&/suit|value/.test(o.by))o.by="hearts";again(`[data-k="${d.k}"]`);many()});
 lab.addEventListener("input",e=>{const t=e.target,d=t.dataset;if(d.k==="p"){S.coins.p=+t.value;t.parentNode.querySelector("output").textContent=`${dec(t.value/100,2)} (${S.coins.p===50?L.fair:L.biased})`;fresh(true)}else if(d.l){S.spinner.own[d.l][0]=t.value;fresh(true)}});
 const bc=$(".bc"),lc=$(".lc");
 bc.addEventListener("pointermove",e=>{const g=e.target.closest(".br");if(!g||!log.length){tip();return}const i=+g.dataset.b;tip(`${M.o[i].t}: ${big(cnt[i])}${S.hide?"":`. ${L.exp}: ${dec(val(M.o[i].p)*log.length,1)}`}`,e.clientX,e.clientY)});
 lc.addEventListener("pointermove",e=>{const q=lc._x,g=lc.querySelector(".cr");if(!q||!g)return;const r=lc.getBoundingClientRect(),i=Math.max(1,Math.min(q.N,Math.round(1+(e.clientX-r.left-q.l)/(q.W-q.l-14)*(q.N-1)))),x=q.x(i),y=q.y(run_[i-1]);g.setAttribute("visibility","visible");g.firstChild.setAttribute("x1",x);g.firstChild.setAttribute("x2",x);g.lastChild.setAttribute("cx",x);g.lastChild.setAttribute("cy",Math.max(8,y));tip(`${L.trials}: ${big(i)}. ${dec(run_[i-1])}`,r.left+x,r.top+Math.max(8,y))});
 const off=()=>{tip();const g=lc.querySelector(".cr");if(g)g.setAttribute("visibility","hidden")};[bc,lc].forEach(b=>b.addEventListener("pointerleave",off));
 let w=0;new ResizeObserver(()=>{if(!host||!host.isConnected||lab!==$(".lab"))return;const n=lab.clientWidth;if(n&&Math.abs(n-w)>2){const f=w;w=n;if(f)results()}}).observe(lab)}
function copy(b){const N=log.length,rows=[[M.head,L.freq,L.rel,...(S.hide?[]:[L.prob,L.exp])],...M.o.map((o,i)=>[o.t,cnt[i],N?(cnt[i]/N).toFixed(4):"",...(S.hide?[]:[val(o.p).toFixed(4),(val(o.p)*N).toFixed(1)])])];
 const done=t=>{b.textContent=t;setTimeout(()=>b.textContent=L.copy,2200)};if(navigator.clipboard)navigator.clipboard.writeText(rows.map(r=>r.join("\t")).join("\n")).then(()=>done(L.copied),()=>done(L.nocopy));else done(L.nocopy)}

/* ---------- its own page ---------- */
const page=document.getElementById("prob-here");
if(page){const go=()=>{const h=location.hash.slice(1);return X[h]?h:null};build(page,go()||"coins");addEventListener("hashchange",()=>{const h=go();if(h&&h!==S.x&&!busy){S.x=h;open()}});return}

/* ---------- a tab on the maths topics ----------
   Junior Cycle topics have .tabs with [data-tab] and #pane; Leaving Cert and
   LCA topics have .tabs.tt with [data-t] and #body. Both rebuild the page when
   the topic changes, so the tab is put back each time. */
const app=document.getElementById("app");if(!app)return;
const css=document.createElement("style");css.textContent=".yp-on>:not(.yerra-prob){display:none!important}";document.head.append(css);
function tab(){const id=decodeURIComponent(location.hash.slice(1)),w=WHERE[id];if(!w)return;const bar=app.querySelector(".tabs.tt,.tabs[role=tablist]"),pane=document.getElementById("pane")||document.getElementById("body");if(!bar||!pane||bar.querySelector(".yp-tab"))return;
 const jc=bar.getAttribute("role")==="tablist",at=jc?"aria-selected":"aria-pressed",b=document.createElement("button");b.type="button";b.className="yp-tab";b.textContent=(isGa()?T.ga:T.en).title;if(jc)b.setAttribute("role","tab");b.setAttribute(at,"false");bar.append(b);
 let was=null;const others=()=>[...bar.querySelectorAll("button")].filter(x=>x!==b);
 b.onclick=e=>{e.stopPropagation();if(b.getAttribute(at)==="true")return;was=others().find(x=>x.getAttribute(at)==="true");others().forEach(x=>x.setAttribute(at,"false"));b.setAttribute(at,"true");pane.classList.add("yp-on");build(pane,w[0],w[1]);
  if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:"Opened: Probability lab",title:"Probability lab",event:true})};
 bar.addEventListener("click",e=>{const x=e.target.closest("button");if(!x||x===b||b.getAttribute(at)!=="true")return;b.setAttribute(at,"false");pane.classList.remove("yp-on");if(host){host.remove();host=null}},true)}
new MutationObserver(tab).observe(app,{childList:true,subtree:true});addEventListener("hashchange",()=>setTimeout(tab));tab();
})();

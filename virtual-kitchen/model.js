/* The virtual kitchen: how it behaves. No drawing and no page here, so it can be run on its own to check it.
   dishes.js (loaded next) holds the four dishes, scene.js draws the kitchen, zoom.js the microscope, app.js the page.

   Every text is an [English, Irish] pair. Time is in kitchen minutes. s is the state of one cooking session:
   s.g    germs on each thing (KITCHEN.THINGS lists them)      s.path  how the germs got there, first thing to last
   s.pans what is on the hob, with its heat setting (0 to 9) and temperature
   s.f    the food, which each dish fills in for itself        s.slips the slips made, for the report at the end */
(()=>{"use strict";
const K=globalThis.KITCHEN={DISHES:[]};
const cl=K.cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
/* 0 below a, 1 above b, smooth in between */
K.ramp=(x,a,b)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)};
K.STATIONS=[["fridge",["Fridge and press","Cuisneoir agus cófra"]],["sink",["Sink","Doirteal"]],["prep",["Worktop","Cuntar oibre"]],["hob",["Hob","Iarta"]],["oven",["Oven","Oigheann"]],["table",["Table","Bord"]]];
/* everything germs can sit on */
K.THINGS={hands:["your hands","do lámha"],fridge:["the fridge handle","hanla an chuisneora"],tap:["the tap","an sconna"],knife:["the knife","an scian"],red:["the red board","an clár dearg"],green:["the green board","an clár glas"],
dial:["the hob controls","rialtáin an iarta"],plate:["the plate","an pláta"],chicken:["the raw chicken","an sicín amh"],salad:["the salad","an sailéad"],shell:["the eggshells","na blaoscanna uibhe"],egg:["the raw egg","an ubh amh"],parsley:["the parsley","an pheirsil"],scone:["the scones","na scónaí"],cheese:["the cheese","an cháis"],sinkside:["the sink area","an áit thart ar an doirteal"]};
/* touching passes about one germ in twenty each way. The path is kept for whichever side brought more */
K.touch=(s,a,b,f=.05)=>{const ga=s.g[a]||0,gb=s.g[b]||0,move=(from,to,n,had)=>{if(n<1)return;if(n>had)s.path[to]=(p=>p.includes(to)?p.slice(0,p.indexOf(to)+1):[...p,to])(s.path[from]||[from]);s.g[to]=(s.g[to]||0)+n};
 const ab=ga*f,ba=gb*f;move(a,b,ab,gb);move(b,a,ba,ga)};
K.clean=(s,x,k)=>{s.g[x]=(s.g[x]||0)*k;if(s.g[x]<10){s.g[x]=0;delete s.path[x]}};
K.slip=(s,id)=>{if(!s.slips.includes(id))s.slips.push(id)};
K.pan=(kind,o={})=>({kind,dial:0,T:20,out:true,smoke:0,...o});
/* heat dies off with time: a million germs are gone after two minutes at 70 °C, and much faster above that */
K.kill=(s,x,T,dt)=>{if(T>55&&s.g[x]){s.g[x]*=10**(-3*10**((T-70)/7.5)*dt);if(s.g[x]<1){s.g[x]=0;delete s.path[x]}}};
/* ways to clean up, the same for every dish */
const wet=s=>K.touch(s,"hands","tap");
K.COMMON=[
{id:"ready",at:"sink",t:["Apron on, sleeves up, hair tied back","Cuir ort naprún, fill suas do mhuinchillí agus ceangail siar do chuid gruaige"],m:.4,if:s=>!s.apron,do:s=>{s.apron=1},say:["Ready to cook. Now wash your hands before you touch any food.","Réidh le cócaráil. Anois nigh do lámha sula leagann tú lámh ar aon bhia."]},
{id:"wash",at:"sink",t:["Wash hands with soap for 20 seconds","Nigh do lámha le gallúnach ar feadh 20 soicind"],m:.5,do:s=>{wet(s);K.clean(s,"hands",.001);s.washed=1;s.fx="wash"},say:["Clean hands. Soap lifts the grease that germs cling to, and the water carries them away.","Lámha glana. Tógann gallúnach an ghréis a gcloíonn frídíní léi, agus tugann an t-uisce chun siúil iad."]},
{id:"rinse",at:"sink",t:["Give hands a quick rinse","Tabhair sruthlú tapa do do lámha"],m:.15,do:s=>{wet(s);K.clean(s,"hands",.35);s.fx="rinse"},say:["Quick, but a rinse with no soap leaves a lot of germs behind. Put on the germ goggles and look.","Tapa, ach fágann sruthlú gan ghallúnach a lán frídíní. Cuir ort na gloiní frídíní agus féach."]},
{id:"washboard",at:"sink",t:["Wash the boards and knife in hot soapy water","Nigh na cláir agus an scian in uisce te gallúnaí"],m:.8,if:s=>s.usedBoard,do:s=>{wet(s);["knife","red","green"].forEach(x=>K.clean(s,x,.001));s.fx="wash"},say:["Boards and knife are clean again.","Tá na cláir agus an scian glan arís."]},
{id:"handle",at:"hob",t:["Turn the pan handle in over the worktop","Cas cos an phanna isteach os cionn an chuntair"],m:.05,if:s=>s.pans.some(p=>p.on&&p.out),do:s=>s.pans.forEach(p=>{p.out=false}),say:["Safer. Nobody can knock the pan off the hob now.","Níos sábháilte. Ní féidir le haon duine an pan a leagan den iarta anois."]}];
K.start=id=>{const d=K.DISHES.find(x=>x.id===id),s={dish:id,t:0,at:"fridge",g:{hands:4000},path:{hands:["hands"]},pans:[],oven:{set:0,T:20,grill:0},f:{},slips:[],did:{},stir:false};d.start(s);return s};
K.dish=s=>K.DISHES.find(x=>x.id===s.dish);
K.acts=(s,at=s.at)=>[...K.dish(s).acts,...K.COMMON].filter(a=>a.at===at&&(!a.if||a.if(s)));
/* does an action. The page waits a.m kitchen minutes first, while everything else keeps cooking */
K.act=(s,a)=>{if(!a.stir)s.stir=false;if(!s.apron&&a.at!=="sink"&&!s.did.food){s.did.food=1}
 if(a.at!=="sink"&&!s.washed)K.slip(s,"unwashed");(a.touch||[]).forEach(([x,y])=>K.touch(s,x,y));a.do(s);s.did[a.id]=(s.did[a.id]||0)+1;return typeof a.say==="function"?a.say(s):a.say};
K.dial=(s,p,v)=>{if(!p.dialTouched){p.dialTouched=1}K.touch(s,"hands","dial",.02);p.dial=v};
/* one short step of time, dt kitchen minutes */
K.step=(s,dt)=>{s.t+=dt;
 for(const p of s.pans){if(!p.on)continue;if(p.fire){p.T=Math.max(p.T,320);continue}
  const to=20+p.dial*35*(p.load||1),tau=p.tau||1.3;p.T+=(to-p.T)*(1-Math.exp(-dt/tau));if(p.wet)p.T=Math.min(p.T,p.wet);
  p.smoke=p.fat?K.ramp(p.T,225,275):0;if(p.smoke>.5)K.slip(s,"smoke");
  if(p.fat&&!p.wet&&p.T>300){p.fire=1;s.fire=p;K.slip(s,"fire")}
  if(p.out&&p.T>60)p.outFor=(p.outFor||0)+dt;if(p.outFor>2)K.slip(s,"handle")}
 const o=s.oven;o.T+=((o.set||20)-o.T)*(1-Math.exp(-dt/(o.set?3.6:9)));
 K.dish(s).sim(s,dt)};
/* four ways to deal with burning oil: only the lid and the blanket work */
K.FIRE=[{id:"lid",ok:1,t:["Turn off the heat and slide on a lid","Múch an teas agus sleamhnaigh clúdach air"],say:["Well done. With no oxygen the fire goes out. Leave the lid on until the pan is cold.","Maith thú. Gan ocsaigin múchtar an tine. Fág an clúdach air go dtí go mbeidh an pan fuar."]},
{id:"blanket",ok:1,t:["Turn off the heat and lay a fire blanket over it","Múch an teas agus leag blaincéad dóiteáin air"],say:["Well done. The blanket keeps the air out, so the fire dies. Leave it in place until the pan is cold.","Maith thú. Coinníonn an blaincéad an t-aer amach, mar sin éagann an tine. Fág ann é go dtí go mbeidh an pan fuar."]},
{id:"water",t:["Throw water on it","Caith uisce air"],say:["Never use water on burning oil. It sinks, boils in an instant and throws burning oil all over the room. Choose again.","Ná húsáid uisce riamh ar ola atá trí thine. Téann sé síos, fiuchann sé láithreach agus caitheann sé ola dhóite ar fud an tseomra. Roghnaigh arís."]},
{id:"carry",t:["Carry the pan outside","Iompair an pan amach"],say:["Don't move it. The flames blow back at you and burning oil can spill on your hands. Choose again.","Ná bog é. Séidtear na lasracha ar ais chugat agus d'fhéadfadh ola dhóite doirteadh ar do lámha. Roghnaigh arís."]}];
K.fire=(s,id)=>{const o=K.FIRE.find(x=>x.id===id);if(o.ok){s.fire.fire=0;s.fire.dial=0;s.fire.T=190;s.fire=null}else K.slip(s,"fire-"+id);return o};
/* what the slips mean, for the report */
K.SLIPS={
unwashed:["You started before washing your hands. Phones, bags and door handles leave germs on them.","Thosaigh tú sular nigh tú do lámha. Fágann fóin, málaí agus hanlaí dorais frídíní orthu."],
cross:["Germs from raw food got onto food that was ready to eat. That is cross-contamination. Wash your hands, boards and knife every time you finish with raw food.","Chuaigh frídíní ó bhia amh ar bhia a bhí réidh le hithe. Tras-éilliú é sin. Nigh do lámha, na cláir agus an scian gach uair a bhíonn tú críochnaithe le bia amh."],
smoke:["The fat got hot enough to smoke. Turn the heat down as soon as you see that.","D'éirigh an tsaill te go leor le deatach a chur amach. Ísligh an teas chomh luath agus a fheiceann tú é sin."],
fire:["The pan went on fire. Oil catches fire at about 310 °C, so never leave a hot pan on a high heat.","Chuaigh an pan trí thine. Téann ola trí thine ag thart ar 310 °C, mar sin ná fág pan te ar theas ard riamh."],
"fire-water":["You threw water on burning oil. In a real kitchen that could injure everyone in the room.","Chaith tú uisce ar ola dhóite. I gcistin cheart d'fhéadfadh sé sin gach duine sa seomra a ghortú."],
"fire-carry":["You tried to move a burning pan. Leave it where it is and cover it.","Rinne tú iarracht pan trí thine a bhogadh. Fág san áit a bhfuil sé é agus clúdaigh é."],
handle:["A hot pan's handle stuck out over the edge, where someone could knock it.","Bhí cos panna te ag gobadh amach thar an gciumhais, áit a bhféadfadh duine é a leagan."],
splash:["You rinsed raw chicken. The spray can carry germs up to 80 cm from the sink. Cooking kills them, so never wash it.","Shruthlaigh tú sicín amh. D'fhéadfadh an steall frídíní a scaipeadh suas le 80 cm ón doirteal. Maraíonn an chócaireacht iad, mar sin ná nigh é riamh."],
rawboard:["The cooked chicken went back on the board it was cut up on raw.","Chuaigh an sicín cócaráilte ar ais ar an gclár ar gearradh amh é."],
towel:["You took a hot tray out with a damp tea towel. Water carries heat quickly, so it can scald you. Use dry oven gloves.","Thóg tú tráidire te amach le héadach soithí tais. Iompraíonn uisce teas go tapa, mar sin d'fhéadfadh sé tú a scalladh. Úsáid miotóga oighinn tirime."],
eggshell:["A bit of shell fell in. Crack each egg into a cup first, so that one bad egg or bit of shell doesn't spoil the rest.","Thit píosa blaoisce isteach. Bris gach ubh i gcupán ar dtús, ionas nach millfidh drochubh ná píosa blaoisce an chuid eile."],
boilover:["The pasta water boiled over. Starch makes a strong foam, so turn the heat down once it boils.","Chuaigh uisce an phasta thar maoil. Déanann stáirse cúr láidir, mar sin ísligh an teas nuair a fhiuchann sé."],
coldpasta:["The pasta went in before the water boiled, so it sat and stuck together.","Chuaigh an pasta isteach sular fhiuch an t-uisce, mar sin d'fhan sé ann agus ghreamaigh sé dá chéile."],
stringy:["The cheese went in while the sauce was too hot, so its protein tightened and squeezed out the fat.","Chuaigh an cháis isteach agus an t-anlann róthe, mar sin theann a próitéin agus fáisceadh an tsaill aisti."],
hobon:["A ring was still on when you served up.","Bhí fáinne den iarta fós ar siúl nuair a riar tú an bia."],
ovenon:["The oven was still on when you served up.","Bhí an t-oigheann fós ar siúl nuair a riar tú an bia."]};
/* the report. Three marks out of 5: safe, cooked well, on time */
K.finish=s=>{const d=K.dish(s);if(s.pans.some(p=>p.on&&p.dial>0))K.slip(s,"hobon");if(s.oven.set>0)K.slip(s,"ovenon");
 const eat=d.eat.map(x=>[x,s.g[x]||0]).sort((a,b)=>b[1]-a[1]),n=eat.reduce((a,x)=>a+x[1],0),food=d.judge(s),bad=food.some(x=>x.raw),
 safe=cl(5-(n>=500?4:n>=10?1:0)-(bad?3:0)-s.slips.filter(x=>["unwashed","smoke","handle","splash","rawboard","towel","hobon","ovenon","fire"].includes(x)).length*.5-s.slips.filter(x=>x.startsWith("fire-")).length*2,0,5),
 good=cl(food.reduce((a,x)=>a+x.mark,0)/food.length*5-(s.slips.filter(x=>["eggshell","boilover","coldpasta","stringy"].includes(x)).length*.5),0,5),
 time=cl(5-Math.max(0,s.t-d.time)/d.time*8,0,5),r=x=>Math.max(0,Math.round(x));
 let trail=n>=10?s.path[eat[0][0]]||null:null;const back=!bad&&eat[0][0]==="chicken"&&s.slips.includes("rawboard");if(trail&&back)trail=["chicken",s.f.strips,"chicken"];if(n>=500&&!bad&&!back)K.slip(s,"cross");
 return{germs:Math.round(n),trail,back,food,slips:s.slips,safe:r(safe),good:r(good),time:r(time),total:r(safe)+r(good)+r(time),raw:bad}}})();

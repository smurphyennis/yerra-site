/* The pop-out language toolkit: Verbs, Dictionary, Say it and Accents, for French, German,
   Spanish and Irish. Each language page loads this file once:
     <script src="../yerra-language.js" data-lang="fr" data-level="jc"></script>
   data-lang: fr, de, es or ga. data-level="jc" shows the Junior Cycle tenses
   first, with the rest behind "More tenses". /language-toolkit/ shows the same
   thing as a page, with data-full naming the element to fill.
   The button sits in #yerra-tools, shared with yerra-calc.js and yerra-graph.js.
   Verb forms are worked out by rule, plus the tables of irregular verbs below.
   The dictionary's words are in yerra-words.js, loaded when the tab is first used.
   To add a verb, add it to that language's LIST. If it is irregular and not in
   its table, add it there too, then check its forms in a dictionary. */
(function(){
"use strict";
/* ---------- helpers ---------- */
function plain(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ß/g,"ss").replace(/œ/g,"oe").replace(/[’]/g,"'").trim();}
function rows(s){return s.trim().split(/\s*\n\s*/);}
/* A verb list line is "verb = meaning; verb = meaning". */
function list(s){return s.trim().split(/\s*[;\n]\s*/).filter(Boolean).map(function(x){var i=x.indexOf("=");return[x.slice(0,i).trim(),x.slice(i+1).trim()];});}
/* Longest key that the verb ends with, so "revenir" finds "venir". */
function family(table,v){var best="";for(var k in table)if(k.length>best.length&&v.endsWith(k))best=k;return best;}
function table(s){var t={};rows(s).forEach(function(r){var p=r.split("|");t[p[0]]=p.slice(1);});return t;}

/* ---------- French ---------- */
var FR=(function(){
var LIST=list(`être = to be; avoir = to have; aller = to go; faire = to do, to make; pouvoir = to be able to, can; vouloir = to want; devoir = to have to, must; savoir = to know (a fact, how to); venir = to come; dire = to say, to tell
voir = to see; prendre = to take; mettre = to put, to put on; lire = to read; écrire = to write; boire = to drink; croire = to believe; connaître = to know (a person, a place); recevoir = to receive, to get; sortir = to go out
partir = to leave; dormir = to sleep; courir = to run; ouvrir = to open; offrir = to offer, to give; découvrir = to discover; tenir = to hold; devenir = to become; revenir = to come back; suivre = to follow
vivre = to live; rire = to laugh; sourire = to smile; naître = to be born; mourir = to die; apprendre = to learn; comprendre = to understand; permettre = to allow; promettre = to promise; conduire = to drive
construire = to build; produire = to produce; détruire = to destroy; traduire = to translate; servir = to serve; sentir = to feel, to smell; mentir = to lie; plaire = to please; craindre = to fear; peindre = to paint
éteindre = to switch off; battre = to beat; valoir = to be worth; falloir = to be necessary; pleuvoir = to rain; obtenir = to get, to obtain; accueillir = to welcome; souffrir = to suffer; disparaître = to disappear; reconnaître = to recognise
se souvenir = to remember; se sentir = to feel; s'asseoir = to sit down; s'endormir = to fall asleep; se plaindre = to complain
parler = to speak, to talk; aimer = to like, to love; adorer = to love, to adore; détester = to hate; manger = to eat; habiter = to live (in a place); jouer = to play; regarder = to watch, to look at; écouter = to listen to; travailler = to work
étudier = to study; acheter = to buy; donner = to give; trouver = to find; penser = to think; demander = to ask; aider = to help; chercher = to look for; commencer = to start; arriver = to arrive
rester = to stay; entrer = to go in; rentrer = to go home; monter = to go up; tomber = to fall; passer = to spend (time), to pass; retourner = to go back; visiter = to visit (a place); voyager = to travel; nager = to swim
danser = to dance; chanter = to sing; marcher = to walk; porter = to wear, to carry; préférer = to prefer; espérer = to hope; répéter = to repeat; appeler = to call; jeter = to throw; payer = to pay
essayer = to try; envoyer = to send; nettoyer = to clean; oublier = to forget; utiliser = to use; gagner = to win, to earn; dépenser = to spend (money); rencontrer = to meet; inviter = to invite; téléphoner = to phone
fermer = to close; laver = to wash; ranger = to tidy; partager = to share; changer = to change; expliquer = to explain; montrer = to show; organiser = to organise; protéger = to protect; continuer = to continue
améliorer = to improve; discuter = to discuss; préparer = to prepare; quitter = to leave (a place); emmener = to take (a person somewhere); se lever = to get up; se laver = to wash yourself; s'habiller = to get dressed; se coucher = to go to bed; s'appeler = to be called
s'amuser = to have fun; se reposer = to rest; se dépêcher = to hurry; se réveiller = to wake up; se brosser = to brush (your teeth, your hair); se promener = to go for a walk; s'entendre = to get on; s'inquiéter = to worry; s'intéresser = to be interested; se disputer = to argue
finir = to finish; choisir = to choose; réussir = to succeed, to pass (an exam); grandir = to grow up; remplir = to fill; réfléchir = to think, to reflect; obéir = to obey; grossir = to put on weight; punir = to punish
attendre = to wait for; vendre = to sell; perdre = to lose; répondre = to answer; entendre = to hear; descendre = to go down; rendre = to give back`);
/* infinitive ending | present | past participle | future stem | subjunctive (six forms, or left out when it follows the rule) */
var IRR=table(`être|suis es est sommes êtes sont|été|ser|sois sois soit soyons soyez soient
avoir|ai as a avons avez ont|eu|aur|aie aies ait ayons ayez aient
aller|vais vas va allons allez vont|allé|ir|aille ailles aille allions alliez aillent
faire|fais fais fait faisons faites font|fait|fer|fasse fasses fasse fassions fassiez fassent
pouvoir|peux peux peut pouvons pouvez peuvent|pu|pourr|puisse puisses puisse puissions puissiez puissent
vouloir|veux veux veut voulons voulez veulent|voulu|voudr|veuille veuilles veuille voulions vouliez veuillent
devoir|dois dois doit devons devez doivent|dû|devr
savoir|sais sais sait savons savez savent|su|saur|sache saches sache sachions sachiez sachent
valoir|vaux vaux vaut valons valez valent|valu|vaudr|vaille vailles vaille valions valiez vaillent
voir|vois vois voit voyons voyez voient|vu|verr
prévoir|prévois prévois prévoit prévoyons prévoyez prévoient|prévu|prévoir
asseoir|assieds assieds assied asseyons asseyez asseyent|assis|assiér
cevoir|çois çois çoit cevons cevez çoivent|çu|cevr
falloir|faux faux faut fallons fallez faillent|fallu|faudr|faille failles faille faillions failliez faillent
pleuvoir|pleus pleus pleut pleuvons pleuvez pleuvent|plu|pleuvr
mouvoir|meus meus meut mouvons mouvez meuvent|mu|mouvr
venir|viens viens vient venons venez viennent|venu|viendr
tenir|tiens tiens tient tenons tenez tiennent|tenu|tiendr
partir|pars pars part partons partez partent|parti|partir
sortir|sors sors sort sortons sortez sortent|sorti|sortir
sentir|sens sens sent sentons sentez sentent|senti|sentir
mentir|mens mens ment mentons mentez mentent|menti|mentir
servir|sers sers sert servons servez servent|servi|servir
dormir|dors dors dort dormons dormez dorment|dormi|dormir
courir|cours cours court courons courez courent|couru|courr
mourir|meurs meurs meurt mourons mourez meurent|mort|mourr
quérir|quiers quiers quiert quérons quérez quièrent|quis|querr
ouvrir|ouvre ouvres ouvre ouvrons ouvrez ouvrent|ouvert|ouvrir
offrir|offre offres offre offrons offrez offrent|offert|offrir
souffrir|souffre souffres souffre souffrons souffrez souffrent|souffert|souffrir
cueillir|cueille cueilles cueille cueillons cueillez cueillent|cueilli|cueiller
assaillir|assaille assailles assaille assaillons assaillez assaillent|assailli|assaillir
bouillir|bous bous bout bouillons bouillez bouillent|bouilli|bouillir
fuir|fuis fuis fuit fuyons fuyez fuient|fui|fuir
vêtir|vêts vêts vêt vêtons vêtez vêtent|vêtu|vêtir
haïr|hais hais hait haïssons haïssez haïssent|haï|haïr
prendre|prends prends prend prenons prenez prennent|pris|prendr
mettre|mets mets met mettons mettez mettent|mis|mettr
battre|bats bats bat battons battez battent|battu|battr
dire|dis dis dit disons dites disent|dit|dir
interdire|interdis interdis interdit interdisons interdisez interdisent|interdit|interdir
contredire|contredis contredis contredit contredisons contredisez contredisent|contredit|contredir
prédire|prédis prédis prédit prédisons prédisez prédisent|prédit|prédir
dédire|dédis dédis dédit dédisons dédisez dédisent|dédit|dédir
médire|médis médis médit médisons médisez médisent|médit|médir
maudire|maudis maudis maudit maudissons maudissez maudissent|maudit|maudir
lire|lis lis lit lisons lisez lisent|lu|lir
crire|cris cris crit crivons crivez crivent|crit|crir
rire|ris ris rit rions riez rient|ri|rir
suffire|suffis suffis suffit suffisons suffisez suffisent|suffi|suffir
confire|confis confis confit confisons confisez confisent|confit|confir
boire|bois bois boit buvons buvez boivent|bu|boir
croire|crois crois croit croyons croyez croient|cru|croir
uire|uis uis uit uisons uisez uisent|uit|uir
nuire|nuis nuis nuit nuisons nuisez nuisent|nui|nuir
luire|luis luis luit luisons luisez luisent|lui|luir
plaire|plais plais plaît plaisons plaisez plaisent|plu|plair
taire|tais tais tait taisons taisez taisent|tu|tair
traire|trais trais trait trayons trayez traient|trait|trair
aître|ais ais aît aissons aissez aissent|u|aîtr
connaître|connais connais connaît connaissons connaissez connaissent|connu|connaîtr
naître|nais nais naît naissons naissez naissent|né|naîtr
croître|croîs croîs croît croissons croissez croissent|crû|croîtr
accroître|accrois accrois accroît accroissons accroissez accroissent|accru|accroîtr
suivre|suis suis suit suivons suivez suivent|suivi|suivr
vivre|vis vis vit vivons vivez vivent|vécu|vivr
conclure|conclus conclus conclut concluons concluez concluent|conclu|conclur
exclure|exclus exclus exclut excluons excluez excluent|exclu|exclur
inclure|inclus inclus inclut incluons incluez incluent|inclus|inclur
soudre|sous sous sout solvons solvez solvent|sous|soudr
résoudre|résous résous résout résolvons résolvez résolvent|résolu|résoudr
coudre|couds couds coud cousons cousez cousent|cousu|coudr
moudre|mouds mouds moud moulons moulez moulent|moulu|moudr
vaincre|vaincs vaincs vainc vainquons vainquez vainquent|vaincu|vaincr
aindre|ains ains aint aignons aignez aignent|aint|aindr
eindre|eins eins eint eignons eignez eignent|eint|eindr
oindre|oins oins oint oignons oignez oignent|oint|oindr`);
/* These look like a family above but follow the finir pattern. */
var LIKEFINIR=/^(répartir|impartir|assortir|asservir|investir|travestir)$/;
var ETRE="aller arriver venir revenir devenir parvenir survenir intervenir provenir advenir entrer rentrer sortir ressortir partir repartir monter remonter descendre redescendre retourner rester tomber retomber naître renaître mourir décéder".split(" ");
var BOTH="monter remonter descendre redescendre sortir rentrer retourner".split(" ");
var HARDH=/^(haïr|hurler|hausser|heurter|haleter|harceler|hanter|hacher|hocher|hasarder|huer|hisser|handicaper|hâter|hérisser|heurter|houspiller|humer|hennir|haranguer|harponner|hululer)$/;
var KEEP_E=/^(r?acheter|.*geler|peler|modeler|remodeler|haleter|celer|receler|déceler|marteler|démanteler|ciseler|écarteler|harceler|crocheter|fureter|corseter)$/;
var NOAGREE=/^(parler|téléphoner|sourire|rire|plaire|mentir|nuire|succéder|ressembler|suffire|demander)$/;
var END={imp:"ais ais ait ions iez aient".split(" "),fut:"ai as a ons ez ont".split(" "),sub:"e es e ions iez ent".split(" ")};
function parts(v){
 var k=LIKEFINIR.test(v)?"":family(IRR,v),r,pres,pp,fut,sub,imp;
 if(k==="partir"&&v!=="partir"&&!/^(re|dé)partir$/.test(v))k="";
 if(k==="aller"&&v!=="aller")k="";
 if(k){
  var pre=v.slice(0,-k.length);r=IRR[k];var add=function(x){return pre+x;};
  pres=r[0].split(" ").map(add);pp=pre+r[1];fut=pre+r[2];
  if(k==="mouvoir"&&v==="mouvoir")pp="mû";
  imp=v==="être"?"ét":pres[3].slice(0,-3);
  if(r[3])sub=r[3].split(" ").map(add);
  else{var st=pres[5].slice(0,-3);if(k==="mourir")st=pre+"meur";sub=END.sub.map(function(e,i){return(i===3||i===4?imp:st)+e;});}
 }else if(v.endsWith("er")){
  var s=v.slice(0,-2),w=s,f,last=s.slice(-1),m;
  if(v==="envoyer"||v==="renvoyer"){w=s.slice(0,-1)+"i";f=s.replace(/voy$/,"verr");}
  else if(/[aou]y$/.test(s)){w=s.slice(0,-1)+"i";}
  else if(!KEEP_E.test(v)&&/([^aeiouy]|qu)e[lt]$/.test(s)){w=s+last;}
  else if((m=s.match(/^(.*)e([bcdfgklmnprstvz]|vr)$/))){w=m[1]+"è"+m[2];}
  else if((m=s.match(/^(.*)é([bcdfgjklmnpqrstvxz]|[bcdfgptv][rl]|ch|gn|gu|qu)$/))){w=m[1]+"è"+m[2];f=s+"er";}
  f=f||w+"er";
  var soft=last==="g"?s+"e":last==="c"?s.slice(0,-1)+"ç":s;
  pres=[w+"e",w+"es",w+"e",soft+"ons",s+"ez",w+"ent"];pp=s+"é";fut=f;
  imp=soft;sub=[w+"e",w+"es",w+"e",s+"ions",s+"iez",w+"ent"];
 }else if(v.endsWith("ir")){
  var t=v.slice(0,-1);pres=["s","s","t","ssons","ssez","ssent"].map(function(e){return t+e;});pp=t;fut=v;imp=t+"ss";
  sub=END.sub.map(function(e){return t+"ss"+e;});
 }else if(v.endsWith("re")){
  var u=v.slice(0,-2);pres=["s","s",/[dt]$/.test(u)?"":"t","ons","ez","ent"].map(function(e){return u+e;});pp=u+"u";fut=u+"r";imp=u;
  sub=END.sub.map(function(e){return u+e;});
 }else return null;
 var im=END.imp.map(function(e,i){var x=imp;if(i===3||i===4)x=imp.replace(/ge$/,/ger$/.test(v)?"g":"ge").replace(/ç$/,/cer$/.test(v)?"c":"ç");return x+e;});
 return{pres:pres,pp:pp,imp:im,fut:END.fut.map(function(e){return fut+e;}),con:END.imp.map(function(e){return fut+e;}),sub:sub,irr:!!k};
}
var P=["je","tu","il/elle/on","nous","vous","ils/elles"],R=["me","te","se","nous","vous","se"];
var AV=parts("avoir"),ET=parts("être"),AL=parts("aller");
function vowel(w){return /^[aeiouyàâéèêëîïôœùû]/i.test(w)||/^h/.test(w);}
function conj(inf){
 var refl=/^(se |s')/.test(inf),v=inf.replace(/^(se |s')/,"");
 if(!/^[a-zàâçéèêëîïôœùûü]{2,}$/.test(v))return null;
 var p=parts(v);if(!p)return null;
 var hard=HARDH.test(v),only=v==="falloir"||v==="pleuvoir";
 function el(a,b,h){return vowel(b)&&!h?a.slice(0,-1)+"'"+b:a+" "+b;}
 function line(i,form,h,pre){
  var x=form;if(refl)x=/e$/.test(R[i])?el(R[i],x,h):R[i]+" "+x;
  var pr=only?"il":P[i],s=pr==="je"?el("je",x,h):pr+" "+x;
  if(pre)s=(/^[ie]/.test(s)?"qu'":"que ")+s;
  return s;
 }
 function simple(f,pre){return f.map(function(x,i){return only&&i!==2?null:line(i,x,hard,pre);});}
 var et=refl||ETRE.indexOf(v)>=0,agree=et&&!(refl&&NOAGREE.test(v));
 function past(aux){return aux.map(function(a,i){
  if(only&&i!==2)return null;
  if(!agree)return line(i,a,false)+" "+p.pp;
  if(i===2)return line(2,a,false).replace("il/elle/on","il")+" "+p.pp+", "+line(2,a,false).replace("il/elle/on","elle")+" "+p.pp+"e";
  if(i===5)return line(5,a,false).replace("ils/elles","ils")+" "+plural(p.pp)+", "+line(5,a,false).replace("ils/elles","elles")+" "+p.pp+"es";
  return line(i,a,false)+" "+p.pp+(i===3?"(e)s":i===4?"(e)(s)":"(e)");
 });}
 function plural(x){return /s$/.test(x)?x:x+"s";}
 var near=AL.pres.map(function(a,i){if(only&&i!==2)return null;var x=refl?el(R[i].replace(/^(nous|vous)$/,"$1 "),v,hard).replace(/ +/g," ").replace(/^(nou|vou)s? ?'?/,"$1s "):v;return (only?"il":P[i])+" "+a+" "+x;});
 var note="";
 if(BOTH.indexOf(v)>=0&&!refl)note="With an object it uses avoir: j'ai "+p.pp+" …";
 if(v==="passer"&&!refl)note="Use avoir for spending time (j'ai passé) and être for passing by (je suis passé(e)).";
 if(refl&&(v==="brosser"||v==="laver"))note="When les dents, les cheveux or les mains comes after it, the past participle doesn't change: elle s'est "+p.pp+" les "+(v==="laver"?"mains":"dents")+".";
 return{forms:{pres:simple(p.pres),pc:past(et?ET.pres:AV.pres),imp:simple(p.imp),near:near,fut:simple(p.fut),con:simple(p.con),sub:simple(p.sub,true),pqp:past(et?ET.imp:AV.imp)},
  facts:[["Past participle",p.pp],["Past tense uses",et?"être":"avoir"]],note:note,raw:p};
}
return{code:"fr",name:"French",own:"Français",say:"fr-FR",list:LIST,conj:conj,
 tenses:[["pres","Présent","Present","I do, I am doing",1],["pc","Passé composé","Past","I did, I have done",1],["imp","Imparfait","Imperfect","I was doing, I used to do",1],["near","Futur proche","Near future","I am going to do",1],["fut","Futur simple","Future","I will do",1],["con","Conditionnel","Conditional","I would do",0],["sub","Subjonctif","Subjunctive","after il faut que, bien que",0],["pqp","Plus-que-parfait","Pluperfect","I had done",0]],
 keys:"é è ê ë à â ç ù û ü î ï ô œ æ « »",sample:"Bonjour, je m'appelle Marie et j'habite à Cork."};
})();

/* ---------- German ---------- */
var DE=(function(){
/* "|" marks a prefix that splits off, "*" a verb that uses sein in the Perfekt. */
var LIST=list(`sein* = to be; haben = to have; werden* = to become; können = to be able to, can; müssen = to have to, must; wollen = to want to; dürfen = to be allowed to, may; sollen = to be supposed to, should; mögen = to like; wissen = to know (a fact)
gehen* = to go; kommen* = to come; fahren* = to travel, to drive; fliegen* = to fly; laufen* = to run, to walk; schwimmen* = to swim; bleiben* = to stay; essen = to eat; trinken = to drink; lesen = to read
schreiben = to write; sprechen = to speak; sehen = to see; nehmen = to take; geben = to give; finden = to find; helfen = to help; schlafen = to sleep; tragen = to wear, to carry; treffen = to meet
waschen = to wash; vergessen = to forget; verstehen = to understand; bekommen = to get, to receive; beginnen = to begin; gewinnen = to win; verlieren = to lose; singen = to sing; sitzen = to sit; stehen = to stand
liegen = to lie, to be situated; werfen = to throw; halten = to hold, to stop; lassen = to let, to leave; heißen = to be called; tun = to do; denken = to think; bringen = to bring; kennen = to know (a person, a place); rufen = to call
sterben* = to die; steigen* = to climb; fallen* = to fall; springen* = to jump; schließen = to close; gefallen = to please; empfehlen = to recommend; versprechen = to promise; entscheiden = to decide; reiten* = to ride (a horse)
brechen = to break; ziehen = to pull; bitten = to ask for, to request; bieten = to offer; genießen = to enjoy; schneiden = to cut; schlagen = to hit; wachsen* = to grow; verschwinden* = to disappear; nennen = to name
auf|stehen* = to get up; an|rufen = to phone; fern|sehen = to watch TV; ein|laden = to invite; an|kommen* = to arrive; aus|gehen* = to go out; ab|fahren* = to depart; mit|nehmen = to take along; an|fangen = to begin; ein|schlafen* = to fall asleep
aus|geben = to spend (money); teil|nehmen = to take part; zurück|kommen* = to come back; statt|finden = to take place; mit|kommen* = to come along; um|ziehen* = to move house; an|ziehen = to put on (clothes); vor|schlagen = to suggest; aus|sehen = to look (appearance); weg|gehen* = to go away
auf|räumen = to tidy up; ein|kaufen = to shop; zu|hören = to listen; ab|holen = to collect; auf|wachen* = to wake up; mit|machen = to join in; kennen|lernen = to get to know; vor|bereiten = to prepare; auf|hören = to stop; aus|machen = to switch off
machen = to do, to make; spielen = to play; wohnen = to live (in a place); lernen = to learn; arbeiten = to work; kaufen = to buy; hören = to hear, to listen; sagen = to say; fragen = to ask; antworten = to answer
kochen = to cook; tanzen = to dance; reisen* = to travel; besuchen = to visit; lieben = to love; brauchen = to need; suchen = to look for; glauben = to believe; warten = to wait; zeigen = to show
öffnen = to open; bezahlen = to pay; verdienen = to earn; verkaufen = to sell; erzählen = to tell; studieren = to study (at college); telefonieren = to talk on the phone; fotografieren = to take photos; reden = to talk; lachen = to laugh
feiern = to celebrate; wandern* = to hike; sammeln = to collect; benutzen = to use; bestellen = to order; erklären = to explain; wiederholen = to repeat; übersetzen = to translate; frühstücken = to have breakfast; putzen = to clean
leben = to live, to be alive; schicken = to send; stellen = to put (standing); legen = to lay, to put; holen = to fetch; schützen = to protect; ändern = to change; hoffen = to hope; schmecken = to taste; passieren* = to happen
sich freuen = to be happy, to look forward; sich waschen = to wash yourself; sich treffen = to meet up; sich interessieren = to be interested; sich an|ziehen = to get dressed; sich duschen = to have a shower; sich setzen = to sit down; sich fühlen = to feel; sich erinnern = to remember; sich entspannen = to relax; sich streiten = to argue; sich verstehen = to get on`);
/* infinitive | er/sie/es present, or - when regular | Präteritum | past participle; * = sein */
var IRR=table(`gehen|-|ging|gegangen*
kommen|-|kam|gekommen*
fahren|fährt|fuhr|gefahren*
fliegen|-|flog|geflogen*
laufen|läuft|lief|gelaufen*
schwimmen|-|schwamm|geschwommen*
bleiben|-|blieb|geblieben*
essen|isst|aß|gegessen
fressen|frisst|fraß|gefressen
trinken|-|trank|getrunken
lesen|liest|las|gelesen
schreiben|-|schrieb|geschrieben
sprechen|spricht|sprach|gesprochen
sehen|sieht|sah|gesehen
nehmen|nimmt|nahm|genommen
geben|gibt|gab|gegeben
finden|-|fand|gefunden
helfen|hilft|half|geholfen
schlafen|schläft|schlief|geschlafen
tragen|trägt|trug|getragen
treffen|trifft|traf|getroffen
waschen|wäscht|wusch|gewaschen
vergessen|vergisst|vergaß|vergessen
stehen|-|stand|gestanden
beginnen|-|begann|begonnen
gewinnen|-|gewann|gewonnen
verlieren|-|verlor|verloren
frieren|-|fror|gefroren
singen|-|sang|gesungen
klingen|-|klang|geklungen
sinken|-|sank|gesunken*
springen|-|sprang|gesprungen*
zwingen|-|zwang|gezwungen
gelingen|-|gelang|gelungen*
sitzen|-|saß|gesessen
liegen|-|lag|gelegen
werfen|wirft|warf|geworfen
werben|wirbt|warb|geworben
halten|hält|hielt|gehalten
lassen|lässt|ließ|gelassen
heißen|-|hieß|geheißen
tun|tut|tat|getan
denken|-|dachte|gedacht
bringen|-|brachte|gebracht
kennen|-|kannte|gekannt
nennen|-|nannte|genannt
brennen|-|brannte|gebrannt
rennen|-|rannte|gerannt*
rufen|-|rief|gerufen
sterben|stirbt|starb|gestorben*
steigen|-|stieg|gestiegen*
schweigen|-|schwieg|geschwiegen
fallen|fällt|fiel|gefallen*
schließen|-|schloss|geschlossen
genießen|-|genoss|genossen
gießen|-|goss|gegossen
schießen|-|schoss|geschossen
fließen|-|floss|geflossen*
befehlen|befiehlt|befahl|befohlen
empfehlen|empfiehlt|empfahl|empfohlen
stehlen|stiehlt|stahl|gestohlen
scheiden|-|schied|geschieden
leiden|-|litt|gelitten
schneiden|-|schnitt|geschnitten
reiten|-|ritt|geritten*
streiten|-|stritt|gestritten
greifen|-|griff|gegriffen
pfeifen|-|pfiff|gepfiffen
brechen|bricht|brach|gebrochen
stechen|sticht|stach|gestochen
ziehen|-|zog|gezogen
bitten|-|bat|gebeten
bieten|-|bot|geboten
schlagen|schlägt|schlug|geschlagen
wachsen|wächst|wuchs|gewachsen*
schwinden|-|schwand|geschwunden*
binden|-|band|gebunden
fangen|fängt|fing|gefangen
hängen|-|hing|gehangen
laden|lädt|lud|geladen
raten|rät|riet|geraten
braten|brät|briet|gebraten
treten|tritt|trat|getreten*
gelten|gilt|galt|gegolten
messen|misst|maß|gemessen
backen|bäckt|backte|gebacken
graben|gräbt|grub|gegraben
stoßen|stößt|stieß|gestoßen
leihen|-|lieh|geliehen
scheinen|-|schien|geschienen
schreien|-|schrie|geschrien
beißen|-|biss|gebissen
reißen|-|riss|gerissen
weisen|-|wies|gewiesen
treiben|-|trieb|getrieben
reiben|-|rieb|gerieben
blasen|bläst|blies|geblasen
preisen|-|pries|gepriesen
gleiten|-|glitt|geglitten*
schreiten|-|schritt|geschritten*
schleifen|-|schliff|geschliffen
kneifen|-|kniff|gekniffen
weichen|-|wich|gewichen*
dringen|-|drang|gedrungen*
saufen|säuft|soff|gesoffen
schmeißen|-|schmiss|geschmissen
schleichen|-|schlich|geschlichen*
hauen|-|haute|gehauen
meiden|-|mied|gemieden
gleichen|-|glich|geglichen
streichen|-|strich|gestrichen
biegen|-|bog|gebogen
wiegen|-|wog|gewogen
lügen|-|log|gelogen
betrügen|-|betrog|betrogen
riechen|-|roch|gerochen
kriechen|-|kroch|gekrochen*
schieben|-|schob|geschoben
heben|-|hob|gehoben
schmelzen|schmilzt|schmolz|geschmolzen*
bergen|birgt|barg|geborgen
erschrecken|erschrickt|erschrak|erschrocken*
geschehen|geschieht|geschah|geschehen*
wenden|-|wandte|gewandt
senden|-|sandte|gesandt
trügen|-|trog|getrogen
verzeihen|-|verzieh|verziehen
spinnen|-|spann|gesponnen
winden|-|wand|gewunden
ringen|-|rang|gerungen
schwingen|-|schwang|geschwungen
schwören|-|schwor|geschworen
fechten|ficht|focht|gefochten
flechten|flicht|flocht|geflochten
verderben|verdirbt|verdarb|verdorben
gebären|-|gebar|geboren`);
/* Wholly irregular: present | Präteritum | past participle | Konjunktiv II */
var FULL=table(`sein|bin bist ist sind seid sind|war warst war waren wart waren|gewesen*|wäre wärst wäre wären wärt wären
haben|habe hast hat haben habt haben|hatte hattest hatte hatten hattet hatten|gehabt|hätte hättest hätte hätten hättet hätten
werden|werde wirst wird werden werdet werden|wurde wurdest wurde wurden wurdet wurden|geworden*|würde würdest würde würden würdet würden
können|kann kannst kann können könnt können|konnte konntest konnte konnten konntet konnten|gekonnt|könnte könntest könnte könnten könntet könnten
müssen|muss musst muss müssen müsst müssen|musste musstest musste mussten musstet mussten|gemusst|müsste müsstest müsste müssten müsstet müssten
wollen|will willst will wollen wollt wollen|wollte wolltest wollte wollten wolltet wollten|gewollt|wollte wolltest wollte wollten wolltet wollten
dürfen|darf darfst darf dürfen dürft dürfen|durfte durftest durfte durften durftet durften|gedurft|dürfte dürftest dürfte dürften dürftet dürften
sollen|soll sollst soll sollen sollt sollen|sollte solltest sollte sollten solltet sollten|gesollt|sollte solltest sollte sollten solltet sollten
mögen|mag magst mag mögen mögt mögen|mochte mochtest mochte mochten mochtet mochten|gemocht|möchte möchtest möchte möchten möchtet möchten
wissen|weiß weißt weiß wissen wisst wissen|wusste wusstest wusste wussten wusstet wussten|gewusst|wüsste wüsstest wüsste wüssten wüsstet wüssten`);
var SEP="dahin dabei daran dagegen daneben dazu durch aneinander auseinander durcheinander miteinander aufeinander zusammen zurück spazieren kennen vorbei herein heraus hinein hinaus herunter hinunter herum weiter fern fest fort statt teil nieder heim weg bei auf aus ein mit nach vor her hin los ab an zu um frei hoch".split(" ");
var INSEP=/^(be|ge|er|ver|zer|ent|emp|miss|über|unter|hinter|wieder|wider|voll)(?=[a-zäöüß]{4,})/;
var WHOLE=/^(antworten|arbeiten|angeln|ändern|beten|beißen|bellen|betteln|beichten|enden|erben|ernten|gehen|geben|gärtnern|einigen|ärgern|achten|ahnen|atmen|essen|zucken|zünden|zupfen|zumuten|zögern|hinken|herrschen|wegen|mitteln|losen|festigen|feiern|unterrichten|hintern|umarmen|umgeben|gelten|gießen|geigen|geizen|ächzen|erden|eignen|einen|bessern|beugen|beben|beizen|betten|gellen|gerben|entern|erzen|bersten|gebären|gelingen|genießen|geschehen|gewinnen|beginnen)$/;
var known={};LIST.forEach(function(x){known[x[0].replace(/^sich /,"").replace(/[|*]/g,"")]=x[0].replace(/^sich /,"");});
var P=["ich","du","er/sie/es","wir","ihr","sie/Sie"],R=["mich","dich","sich","uns","euch","sich"];
function stemOf(v){return /(?:el|er)n$/.test(v)||v==="tun"?v.slice(0,-1):v.replace(/en$/,"");}
function needsE(s){return /[dt]$/.test(s)||/[^aeiouäöülrhmn][mn]$/.test(s)||/ch[mn]$/.test(s);}
function base(b,pre){ /* b = verb without its separable prefix */
 if(FULL[b]){var f=FULL[b];return{pres:f[0].split(" "),pret:f[1].split(" "),pp:f[2].replace("*",""),s:/\*/.test(f[2]),k2:f[3].split(" "),irr:1};}
 var ins=WHOLE.test(b)&&!/^(unterrichten|umarmen|umgeben)$/.test(b)?null:b.match(INSEP),core=b,r=IRR[b],ip="";
 if(!r&&ins){core=b.slice(ins[0].length);r=IRR[core];ip=ins[0];}
 if(b==="umgeben"){core="geben";r=IRR.geben;ip="um";}
 /* Look-alikes that are regular. */
 if(r&&ip&&/^(beantragen|beauftragen|verabreden|veranstalten|bewirken|verleiden|bereiten)$/.test(b)){r=null;}
 var s=stemOf(b),e=needsE(s)?"e":"",sib=/[sßzx]$/.test(s),er,du,ich=s+"e",pret,pp;
 if(/eln$/.test(b))ich=s.slice(0,-2)+"le";
 er=s+e+"t";du=sib?s+"t":s+e+"st";
 if(r&&r[0]!=="-"){
  er=ip+r[0];var cs=stemOf(core);
  du=core==="tun"?"tust":/t$/.test(cs)?er+"st":/[sßzx]t$/.test(er)?er:er.slice(0,-1)+"st";
  if(core==="tun"){ich="tue";}
 }
 var wir=b,ihr=core==="tun"?ip+"tut":s+e+"t";
 if(core==="tun"){ich=ip+"tue";du=ip+"tust";}
 if(r){
  var q=ip+r[1];
  if(/te$/.test(q))pret=["","st","","n","t","n"].map(function(x){return q+x;});
  else{var qe=/[dt]$/.test(q)?"e":"",qs=/[sßz]$/.test(q);pret=[q,qs?q+"est":q+qe+"st",q,q+(/ie$/.test(q)?"n":"en"),q+qe+"t",q+(/ie$/.test(q)?"n":"en")];}
  pp=r[2].replace("*","");
  if(ip)pp=ip+pp.replace(/^ge/,"");
  if(ip&&core==="essen")pp=ip+"gessen";
 }else{
  pret=["te","test","te","ten","tet","ten"].map(function(x){return s+e+x;});
  pp=(ins||/ieren$/.test(b)&&!/^(schm|z|g|st)ieren$/.test(b)||/^(unterrichten|umarmen)$/.test(b)?"":"ge")+s+e+"t";
 }
 return{pres:[ich,du,er,wir,ihr,wir],pret:pret,pp:pp,s:!!r&&/\*/.test(r[2])&&!ip,irr:!!r};
}
function conj(inf){
 var refl=/^sich /.test(inf),v=inf.replace(/^sich /,"").replace(/ /g,"");
 var bare=v.replace(/[|*]/g,"");
 if(!/^[a-zäöüß]{2,}n$/.test(bare)||!/(en|eln|ern|tun|sein)$/.test(bare))return null;
 var mark=known[bare]||v,star=/\*/.test(mark),pre="",b=mark.replace("*","");
 if(b.indexOf("|")>0){pre=b.split("|")[0];b=b.split("|")[1];}
 else if(!known[bare]&&!WHOLE.test(bare)&&!IRR[bare]&&!FULL[bare]){
  for(var i=0;i<SEP.length;i++){var rest=bare.slice(SEP[i].length);if(bare.indexOf(SEP[i])===0&&/^[a-zäöüß]{3,}n$/.test(rest)&&/[aeiouäöü]/.test(rest.replace(/e?n$/,""))){pre=SEP[i];b=rest;break;}}
 }
 var f=base(b,pre),sein=known[bare]?star:f.s,full=pre+b;if(refl)sein=false;
 var pp=pre+f.pp,only=null;
 function simple(a){return a.map(function(x,i){return P[i]+" "+x+(refl?" "+R[i]:"")+(pre?" "+pre:"");});}
 function comp(a,end){return a.map(function(x,i){return P[i]+" "+x+(refl?" "+R[i]:"")+" "+end;});}
 var A=FULL[sein?"sein":"haben"],W=FULL.werden;
 var own=f.k2&&!pre,note="";
 if(/^(können|müssen|wollen|dürfen|sollen|mögen)$/.test(full))note="For the past, Germans usually use the Präteritum of this verb (ich "+f.pret[0]+").";
 if(full==="mögen")note="Ich möchte (I would like) is this verb's Konjunktiv II.";
 return{forms:{pres:simple(f.pres),perf:comp(A[0].split(" "),pp),pret:simple(f.pret),fut:comp(W[0].split(" "),full),k2:own?simple(f.k2):comp(W[3].split(" "),full),plu:comp(A[1].split(" "),pp)},
  facts:[["Past participle",pp],["Perfekt uses",sein?"sein":"haben"]].concat(pre?[["Splits",pre+" | "+b]]:[]),note:note,raw:f,pre:pre};
}
return{code:"de",name:"German",own:"Deutsch",say:"de-DE",list:LIST.map(function(x){return[x[0].replace(/[|*]/g,""),x[1]];}),conj:conj,
 tenses:[["pres","Präsens","Present","I do, I am doing",1],["perf","Perfekt","Past (speaking)","I did, I have done",1],["pret","Präteritum","Past (writing)","I did",1],["fut","Futur","Future","I will do",1],["k2","Konjunktiv II","Conditional","I would do",0],["plu","Plusquamperfekt","Pluperfect","I had done",0]],
 keys:"ä ö ü ß",sample:"Hallo, ich heiße Lukas und ich wohne in Galway."};
})();

/* ---------- Spanish ---------- */
var ES=(function(){
/* "/ie" and so on: how the stem vowel changes. */
var LIST=list(`ser = to be (what something is); estar = to be (where or how); tener = to have; haber = to have (helper verb), there is; ir = to go; hacer = to do, to make; poder/ue = to be able to, can; querer = to want, to love; decir = to say, to tell; venir = to come
poner = to put; salir = to go out, to leave; saber = to know (a fact, how to); ver = to see, to watch; dar = to give; traer = to bring; oír = to hear; conocer = to know (a person, a place); conducir = to drive; traducir = to translate
caer = to fall; leer = to read; creer = to believe; construir = to build; reír = to laugh; seguir/i = to follow, to continue; pedir/i = to ask for, to order; servir/i = to serve; repetir/i = to repeat; vestirse/i = to get dressed
dormir/ue = to sleep; morir/ue = to die; preferir/ie = to prefer; sentirse/ie = to feel; mentir/ie = to lie; divertirse/ie = to have fun; pensar/ie = to think; empezar/ie = to start; comenzar/ie = to begin; cerrar/ie = to close
entender/ie = to understand; perder/ie = to lose; despertarse/ie = to wake up; sentarse/ie = to sit down; nevar/ie = to snow; jugar/ue = to play (a game); volver/ue = to come back; encontrar/ue = to find; costar/ue = to cost; contar/ue = to count, to tell
recordar/ue = to remember; mostrar/ue = to show; almorzar/ue = to have lunch; acostarse/ue = to go to bed; llover/ue = to rain; devolver/ue = to give back; soñar/ue = to dream; probar/ue = to try, to taste
hablar = to speak; estudiar = to study; trabajar = to work; escuchar = to listen to; mirar = to look at; comprar = to buy; cantar = to sing; bailar = to dance; nadar = to swim; viajar = to travel
visitar = to visit; cocinar = to cook; cenar = to have dinner; desayunar = to have breakfast; llegar = to arrive; llevar = to wear, to carry; tomar = to take, to have (food); ayudar = to help; buscar = to look for; tocar = to touch, to play (music)
pagar = to pay; practicar = to practise; sacar = to take out, to get (marks); explicar = to explain; jugar/ue = to play; esperar = to wait, to hope; gustar = to please (me gusta = I like); encantar = to delight (me encanta = I love); necesitar = to need; usar = to use
terminar = to finish; preguntar = to ask; contestar = to answer; ganar = to win, to earn; gastar = to spend (money); limpiar = to clean; llamar = to call; llamarse = to be called; levantarse = to get up; ducharse = to have a shower
lavarse = to wash yourself; quedarse = to stay; relajarse = to relax; caminar = to walk; descansar = to rest; dejar = to leave, to let; entrar = to go in; pasar = to spend (time), to pass; mandar = to send; cambiar = to change
enviar = to send; continuar = to continue; mejorar = to improve; olvidar = to forget; comer = to eat; beber = to drink; aprender = to learn; correr = to run; vender = to sell; comprender = to understand
deber = to have to, must; prometer = to promise; responder = to reply; coger = to take, to catch; romper = to break; proteger = to protect; parecer = to seem; ofrecer = to offer; vivir = to live; escribir = to write
abrir = to open; subir = to go up; recibir = to receive; decidir = to decide; compartir = to share; descubrir = to discover; permitir = to allow; asistir = to attend; discutir = to argue; elegir/i = to choose`).filter(function(x,i,a){return !a.slice(0,i).some(function(y){return y[0]===x[0];});});
/* present (six, or yo only) | preterite (six, or stem-) | future stem | subjunctive (six, or stem) | past participle | imperfect; - = follows the rule */
var IRR=table(`ser|soy eres es somos sois son|fui fuiste fue fuimos fuisteis fueron|-|se|-|era eras era éramos erais eran
estar|estoy estás está estamos estáis están|estuv-|-|esté estés esté estemos estéis estén|-|-
tener|tengo tienes tiene tenemos tenéis tienen|tuv-|tendr|teng|-|-
haber|he has ha hemos habéis han|hub-|habr|hay|-|-
ir|voy vas va vamos vais van|fui fuiste fue fuimos fuisteis fueron|-|vay|-|iba ibas iba íbamos ibais iban
hacer|hago|hice hiciste hizo hicimos hicisteis hicieron|har|hag|hecho|-
poder|-|pud-|podr|-|-|-
querer|quiero quieres quiere queremos queréis quieren|quis-|querr|quiera quieras quiera queramos queráis quieran|-|-
decir|digo dices dice decimos decís dicen|dij-|dir|dig|dicho|-
venir|vengo vienes viene venimos venís vienen|vin-|vendr|veng|-|-
poner|pongo|pus-|pondr|pong|puesto|-
salir|salgo|-|saldr|salg|-|-
saber|sé|sup-|sabr|sep|-|-
ver|veo ves ve vemos veis ven|vi viste vio vimos visteis vieron|-|ve|visto|veía veías veía veíamos veíais veían
dar|doy das da damos dais dan|di diste dio dimos disteis dieron|-|dé des dé demos deis den|-|-
traer|traigo|traj-|-|traig|traído|-
oír|oigo oyes oye oímos oís oyen|oí oíste oyó oímos oísteis oyeron|oir|oig|oído|-
caer|caigo|caí caíste cayó caímos caísteis cayeron|-|caig|caído|-
caber|quepo|cup-|cabr|quep|-|-
valer|valgo|-|valdr|valg|-|-
andar|-|anduv-|-|-|-|-
reír|río ríes ríe reímos reís ríen|reí reíste rio reímos reísteis rieron|reir|ría rías ría riamos riais rían|reído|-
ducir|duzco|duj-|-|duzc|-|-`);
var PP={escribir:"escrito",describir:"descrito",abrir:"abierto",cubrir:"cubierto",descubrir:"descubierto",romper:"roto",morir:"muerto",volver:"vuelto",devolver:"devuelto",resolver:"resuelto",freír:"frito",imprimir:"impreso"};
var known={};LIST.forEach(function(x){var p=x[0].split("/");known[p[0].replace(/se$/,"")]=p[1]||"";});
var P=["yo","tú","él/ella/usted","nosotros","vosotros","ellos/ustedes"],R=["me","te","se","nos","os","se"];
function change(s,c){if(!c)return s;var from=c==="ie"||c==="i"?"e":s.slice(-1)==="g"&&/ug$/.test(s)?"u":"o",i=s.lastIndexOf(from);
 if(i<0)return s;return s.slice(0,i)+c+s.slice(i+1);}
function parts(v){
 var c=known[v]||"",irr=v,r=IRR[v],pre="";
 if(!r){irr=family(IRR,v);
  if(/^(ser|ir|dar|ver|haber|oír|estar|andar|poder|caber|valer|querer)$/.test(irr)&&!/^(prever|equivaler)$/.test(v)||irr==="salir"&&v!=="sobresalir")irr="";
  if(irr){pre=v.slice(0,-irr.length);r=IRR[irr];}}
 r=r||["-","-","-","-","-","-"];
 var t=plain(v).slice(-2),s=v.slice(0,-2),d=change(s,c),A=t==="ar",E=t==="er",i;
 var pe=A?["o","as","a","amos","áis","an"]:E?["o","es","e","emos","éis","en"]:["o","es","e","imos","ís","en"];
 var a=/[^aeou]iar$|[^gq]uar$/.test(v)&&/^(en|re-?en|con?fi|ampl|esqu|espi|cri|gui|des?vi|var|contin|act|efect|evac|grad|sit|insin|punt|acent|habit|vaci|resfri|fotograf|confi|desafi|chirr|contrari|enfri)/.test(v)&&!/^(enunciar|envidiar|ensuciar|encabuar|variegar|enjuiciar)$/.test(v);
 if(a)d=s.slice(0,-1)+(s.slice(-1)==="i"?"í":"ú");
 if(v==="reunir")d="reún";if(v==="prohibir")d="prohíb";
 var pres=pe.map(function(e,i){return(i===3||i===4?s:d)+e;});
 if(/uir$/.test(v)&&!/[gq]uir$/.test(v)){[0,1,2,5].forEach(function(i){pres[i]=s+"y"+pe[i];});}
 if(/[gq]uir$/.test(v))pres[0]=pres[0].replace(/guo$/,"go").replace(/quo$/,"co");
 if(/g[ei]r$/.test(v))pres[0]=pres[0].replace(/go$/,"jo");
 if(/[aeiou]c[ei]r$/.test(v)&&!/^(mecer|cocer|remecer|escocer)$/.test(v))pres[0]=pres[0].replace(/co$/,"zco");
 else if(/c[ei]r$/.test(v))pres[0]=pres[0].replace(/co$/,"zo");
 var x=r[0].split(" ");
 if(x.length===6)pres=x.map(function(y){return pre+y;});else if(r[0]!=="-")pres[0]=pre+r[0];
 /* preterite */
 var q=A?["é","aste","ó","amos","asteis","aron"]:["í","iste","ió","imos","isteis","ieron"],pret=q.map(function(e){return s+e;});
 if(A)pret[0]=s.replace(/c$/,"qu").replace(/g$/,"gu").replace(/z$/,"c").replace(/gu$/,/guar$/.test(v)?"gü":"gu")+"é";
 var weak=c&&t==="ir"?(c==="ue"?"u":"i"):"";
 if(weak){var ws=change(s,weak==="u"?"":"i");if(weak==="u"){i=s.lastIndexOf("o");ws=s.slice(0,i)+"u"+s.slice(i+1);}pret[2]=ws+"ió";pret[5]=ws+"ieron";}
 if(/[aeo]er$|[aeo]ír$/.test(v)){pret=["í","íste","yó","ímos","ísteis","yeron"].map(function(e){return s+e;});}
 else if(/uir$/.test(v)&&!/[gq]uir$/.test(v)){pret[2]=s+"yó";pret[5]=s+"yeron";}
 if(/(ñ|ll)[ei]r$/.test(v)){pret[2]=pret[2].replace("ió","ó");pret[5]=pret[5].replace("ieron","eron");}
 if(r[1].slice(-1)==="-"&&r[1].length>1){var ps=pre+r[1].slice(0,-1);pret=["e","iste","o","imos","isteis",/j$/.test(ps)?"eron":"ieron"].map(function(e){return ps+e;});}
 else if(r[1]!=="-")pret=r[1].split(" ").map(function(y){return pre+y;});
 if(pre&&irr==="ver"){pret[0]=pre+"ví";pret[2]=pre+"vió";pres[1]=pre+"vés";pres[2]=pre+"vé";pres[5]=pre+"vén";}
 /* future, conditional */
 var fs=r[2]!=="-"?pre+r[2]:plain(v).length===v.length&&/í/.test(v)?v.replace("í","i"):v;
 if(irr==="decir"&&pre&&!/^(re|des)$/.test(pre))fs=pre+"decir";
 var fut=["é","ás","á","emos","éis","án"].map(function(e){return fs+e;}),con=["ía","ías","ía","íamos","íais","ían"].map(function(e){return fs+e;});
 /* subjunctive */
 var se=A?["e","es","e","emos","éis","en"]:["a","as","a","amos","áis","an"],sub;
 x=r[3].split(" ");
 if(x.length===6)sub=x.map(function(y){return pre+y;});
 else{var ss=r[3]!=="-"?pre+r[3]:pres[0].replace(/o$/,""),ns=ss;
  function orth(z){return A?z.replace(/c$/,"qu").replace(/g$/,"gu").replace(/z$/,"c").replace(/gu$/,/guar$/.test(v)?"gü":"gu"):z;}
  if((c||a||/^(reunir|prohibir)$/.test(v))&&r[3]==="-"){ns=s;if(weak){ns=ws;}
   if(!A){ns=ns.replace(/gu$/,/guir$/.test(v)?"g":"gu").replace(/g$/,/g[ei]r$/.test(v)?"j":"g");if(/c[ei]r$/.test(v))ns=ns.replace(/c$/,"z");}}
  sub=se.map(function(e,i){return orth(i===3||i===4?ns:ss)+e;});}
 /* past participle, imperfect */
 var pp=PP[v]||(r[4]!=="-"?pre+r[4]:A?s+"ado":/[aeo]er$|[aeo]ír$/.test(v)?s+"ído":s+"ido");
 if(!PP[v]&&/(scribir|volver|abrir|cubrir)$/.test(v))pp=v.replace(/scribir$/,"scrito").replace(/volver$/,"vuelto").replace(/abrir$/,"abierto").replace(/cubrir$/,"cubierto");
 var imp=r[5]!=="-"?r[5].split(" ").map(function(y){return pre+y;}):(A?["aba","abas","aba","ábamos","abais","aban"]:["ía","ías","ía","íamos","íais","ían"]).map(function(e){return s+e;});
 return{pres:pres,pret:pret,imp:imp,fut:fut,con:con,sub:sub,pp:pp};
}
function conj(inf){
 var refl=/[aeií]rse$/.test(inf),v=inf.replace(/([aeií]r)se$/,"$1");
 if(!/^[a-zñáéíóúü]*[aeií]r$/.test(v))return null;
 var p=parts(v),only=v==="llover"||v==="nevar",H=parts("haber"),I=parts("ir");
 function line(a,pre){return a.map(function(x,i){if(only&&i!==2)return null;return(pre||"")+(only?"":P[i]+" ")+(refl?R[i]+" ":"")+x;});}
 var note="";
 if(v==="gustar"||v==="encantar")note="Say me "+(v==="gustar"?"gusta":"encanta")+" for one thing and me "+(v==="gustar"?"gustan":"encantan")+" for more than one.";
 if(v==="haber")note="For \"there is\" and \"there are\", say hay.";
 var R2=refl?["me","te","se","nos","os","se"]:null;
 return{forms:{pres:line(p.pres),pret:line(p.pret),perf:line(H.pres.map(function(h){return h+" "+p.pp;})),imp:line(p.imp),
   near:I.pres.map(function(x,i){return only&&i!==2?null:(only?"":P[i]+" ")+x+" a "+(refl?v+R2[i]:v);}),fut:line(p.fut),con:line(p.con),sub:line(p.sub,"que ")},
  facts:[["Past participle",p.pp]],note:note,raw:p};
}
return{code:"es",name:"Spanish",own:"Español",say:"es-ES",list:LIST.map(function(x){return[x[0].split("/")[0],x[1]];}),conj:conj,
 tenses:[["pres","Presente","Present","I do, I am doing",1],["pret","Pretérito indefinido","Past","I did",1],["perf","Pretérito perfecto","Perfect","I have done",1],["imp","Imperfecto","Imperfect","I was doing, I used to do",1],["near","Futuro próximo","Near future","I am going to do",1],["fut","Futuro simple","Future","I will do",0],["con","Condicional","Conditional","I would do",0],["sub","Subjuntivo","Subjunctive","after quiero que, cuando",0]],
 keys:"á é í ó ú ü ñ ¿ ¡",sample:"Hola, me llamo Lucía y vivo en Limerick."};
})();

/* ---------- Irish ---------- */
var GA=(function(){
/* verb / verbal noun = meaning */
var LIST=list(`bí / bheith = to be; abair / rá = to say; beir / breith = to catch, to give birth; clois / cloisteáil = to hear; déan / déanamh = to do, to make; faigh / fáil = to get; feic / feiceáil = to see; ith / ithe = to eat; tabhair / tabhairt = to give; tar / teacht = to come; téigh / dul = to go
bris / briseadh = to break; bain / baint = to take, to cut; bog / bogadh = to move; caill / cailleadh = to lose; caith / caitheamh = to spend, to throw, to wear; can / canadh = to sing; cas / casadh = to turn, to meet; ceap / ceapadh = to think; creid / creidiúint = to believe; cuir / cur = to put
díol / díol = to sell; dóigh / dó = to burn; dún / dúnadh = to close; fan / fanacht = to wait, to stay; fág / fágáil = to leave; fás / fás = to grow; féach / féachaint = to watch, to look; fill / filleadh = to return; foghlaim / foghlaim = to learn; geall / gealladh = to promise
gearr / gearradh = to cut; glac / glacadh = to accept, to take; glan / glanadh = to clean; glaoigh / glaoch = to call; goid / goid = to steal; iarr / iarraidh = to ask for; íoc / íoc = to pay; lean / leanúint = to follow; léigh / léamh = to read; léim / léim = to jump
lig / ligean = to let; líon / líonadh = to fill; luigh / luí = to lie down; maraigh / marú = to kill; mol / moladh = to praise, to recommend; múin / múineadh = to teach; nigh / ní = to wash; ól / ól = to drink; oscail / oscailt = to open; pós / pósadh = to marry
rith / rith = to run; scríobh / scríobh = to write; seas / seasamh = to stand; siúil / siúl = to walk; stad / stad = to stop; stop / stopadh = to stop; suigh / suí = to sit; tit / titim = to fall; tóg / tógáil = to take, to build; tosaigh / tosú = to start
tuig / tuiscint = to understand; troid / troid = to fight; úsáid / úsáid = to use; buail / bualadh = to hit, to meet; buaigh / buachan = to win; sroich / sroicheadh = to reach; teip / teip = to fail; croch / crochadh = to hang; las / lasadh = to light
ceannaigh / ceannach = to buy; éirigh / éirí = to get up, to become; imigh / imeacht = to leave, to go; imir / imirt = to play (sport); inis / insint = to tell; codail / codladh = to sleep; freagair / freagairt = to answer; ceangail / ceangal = to tie; labhair / labhairt = to speak; bailigh / bailiú = to collect
críochnaigh / críochnú = to finish; cabhraigh / cabhrú = to help; scrúdaigh / scrúdú = to examine; brostaigh / brostú = to hurry; athraigh / athrú = to change; smaoinigh / smaoineamh = to think; mothaigh / mothú = to feel; dúisigh / dúiseacht = to wake up; fiafraigh / fiafraí = to ask; mínigh / míniú = to explain
cuidigh / cuidiú = to help; éist / éisteacht = to listen; taispeáin / taispeáint = to show; tarraing / tarraingt = to pull, to draw; bagair / bagairt = to threaten; ullmhaigh / ullmhú = to prepare; gortaigh / gortú = to injure; cuardaigh / cuardach = to search; ordaigh / ordú = to order; aontaigh / aontú = to agree
sábháil / sábháil = to save; cóirigh / cóiriú = to tidy (a bed), to arrange; triomaigh / triomú = to dry; réitigh / réiteach = to solve, to get ready; aithin / aithint = to recognise; eitil / eitilt = to fly; tuirling / tuirlingt = to land, to get off; freastail / freastal = to attend; deisigh / deisiú = to fix; laghdaigh / laghdú = to reduce
ardaigh / ardú = to raise; cosain / cosaint = to protect, to cost; tiomáin / tiomáint = to drive; marcáil / marcáil = to mark; pacáil / pacáil = to pack; péinteáil / péinteáil = to paint; beannaigh / beannú = to greet, to bless; fostaigh / fostú = to hire; cruthaigh / cruthú = to create, to prove; roghnaigh / roghnú = to choose
buaigh / buachan = to win`).filter(function(x,i,a){return !a.slice(0,i).some(function(y){return y[0]===x[0];});});
var vn={};LIST.forEach(function(x){var p=x[0].split(" / ");vn[p[0]]=p[1];});
/* Forms in order. pres: base mé muid saor; past/fut: base muid saor; cond/pc: base mé tú muid siad saor */
function A(s){return s.split(" ");}
function ends(st,list){return A(list).map(function(e){return e==="0"?st:st+e;});}
var B1={pres:"ann aim aimid tar",past:"0 amar adh",fut:"faidh faimid far",cond:"fadh fainn fá faimis faidís faí",pc:"adh ainn tá aimis aidís taí"};
var S1={pres:"eann im imid tear",past:"0 eamar eadh",fut:"fidh fimid fear",cond:"feadh finn feá fimis fidís fí",pc:"eadh inn teá imis idís tí"};
var B2={pres:"aíonn aím aímid aítear",past:"0 aíomar aíodh",fut:"óidh óimid ófar",cond:"ódh óinn ófá óimis óidís ófaí",pc:"aíodh aínn aíteá aímis aídís aítí"};
var S2={pres:"íonn ím ímid ítear",past:"0 íomar íodh",fut:"eoidh eoimid eofar",cond:"eodh eoinn eofá eoimis eoidís eofaí",pc:"íodh ínn íteá ímis ídís ítí"};
function build(st,E,full,tst){ /* tst: stem used before endings that start with t */
 var o={};for(var k in E)o[k]=A(E[k]).map(function(e){return e==="0"?full:(/^t/.test(e)?(tst||st):st)+e;});return o;}
var VOW="aeiouáéíóú";
function syl(v){return(v.match(/[aeiouáéíóú]+/g)||[]).length;}
function regular(v){
 var o,m;
 if(/igh$/.test(v)&&syl(v)===1){
  var h=v.slice(0,-3);
  if(/[^aeiouáéíóú]u$/.test(h)||/[^aeiouáéíóú]$/.test(h)||h===""){ /* suigh, nigh */
   var c=h+"í",s=h+"i";
   o={pres:[c+"onn",c+"m",c+"mid",s+"tear"],past:[v,c+"omar",c+"odh"],fut:[c+"fidh",c+"fimid",c+"fear"],cond:[c+"feadh",c+"finn",c+"feá",c+"fimis",c+"fidís",c+"fí"],pc:[c+"odh",c+"nn",s+"teá",c+"mis",c+"dís",s+"tí"],imp:[v,c+"gí"]};
  }else if(/é$/.test(h)){ /* léigh */
   o={pres:[h+"ann",h+"im",h+"imid",h+"itear"],past:[v,h+"amar",h+"adh"],fut:ends(h+"i","fidh fimid fear"),cond:ends(h+"i","feadh finn feá fimis fidís fí"),pc:[h+"adh",h+"inn",h+"iteá",h+"imis",h+"idís",h+"ití"],imp:[v,h+"igí"]};
  }else{ /* dóigh, báigh, buaigh, glaoigh */
   o={pres:[h+"nn",h+"im",h+"imid",h+"itear"],past:[v,h+"mar",h+"dh"],fut:ends(h,"faidh faimid far"),cond:ends(h,"fadh fainn fá faimis faidís faí"),pc:[h+"dh",h+"inn",h+"iteá",h+"imis",h+"idís",h+"ití"],imp:[v,h+"igí"]};
  }
  return o;
 }
 if(/igh$/.test(v)){
  if(/aigh$/.test(v)){m=v.slice(0,-4);o=build(m,B2,v);o.imp=[v,m+"aígí"];}
  else{m=v.slice(0,-3);o=build(m,S2,v);o.imp=[v,m+"ígí"];}
  return o;
 }
 if(/(ái|ói|úi)[ln]$/.test(v)&&syl(v)>1&&!/^(tiomáin|tionóil)$/.test(v)||v==="siúil"){
  m=v.replace(/i([ln])$/,"$1");o=build(m,B1,v);
  if(/l$/.test(v)&&v!=="siúil"){o.pres[3]=v+"tear";o.pc[2]=v+"teá";o.pc[5]=v+"tí";}
  o.imp=[v,m+"aigí"];return o;
 }
 if(syl(v)>1&&/^(foghlaim|tarraing|fulaing|tuirling|aithris|aistrigh)$/.test(v)){o=build(v,S2,v);o.imp=[v,v+"ígí"];return o;}
 if(v==="freastail"){o=build("freastal",B2,v);o.imp=[v,"freastalaígí"];return o;}
 if(syl(v)>1&&(m=v.match(/^(.*?)(a?i)(l|ll|n|nn|r|s)$/))&&!/[áéíóú]$/.test(m[1])&&!/^tiomáin$/.test(v)){
  var st=m[1]+m[3].charAt(0),br=m[2]==="ai";o=build(st,br?B2:S2,v);o.imp=[v,st+(br?"aígí":"ígí")];return o;
 }
 var sl=/i[^aeiouáéíóú]+$/.test(v),E=sl?S1:B1,t=v.replace(/th$/,"").replace(/t$/,"");
 o=build(v,E,v,t);o.imp=[v,v+(sl?"igí":"aigí")];return o;
}
function irregular(v){
 var o,d;
 if(v==="bí"){return{pres:A("tá táim táimid táthar"),past:A("bhí bhíomar bhíothas"),fut:A("beidh beimid beifear"),cond:A("beadh beinn beifeá beimis beidís beifí"),pc:A("bíodh bínn bíteá bímis bídís bítí"),hab:A("bíonn bím bímid bítear"),imp:["bí","bígí"],
   dep:{pres:A("bhfuil bhfuilim bhfuilimid bhfuiltear"),past:A("raibh rabhamar rabhthas")}};}
 if(v==="abair"){o=build("deir",S1,"dúirt");o.pres=A("deir deirim deirimid deirtear");o.past=A("dúirt dúramar dúradh");o.fut=ends("déar",B1.fut);o.cond=ends("déar",B1.cond);o.imp=["abair","abraigí"];return o;}
 if(v==="beir"){o=regular("beir");o.past=A("rug rugamar rugadh");o.fut=ends("béar",B1.fut);o.cond=ends("béar",B1.cond);return o;}
 if(v==="clois"){o=regular(v);o.past=A("chuala chualamar chualathas");return o;}
 if(v==="déan"){o=regular(v);o.past=A("rinne rinneamar rinneadh");o.dep={past:A("dearna dearnamar dearnadh")};return o;}
 if(v==="faigh"){return{pres:A("faigheann faighim faighimid faightear"),past:A("fuair fuaireamar fuarthas"),fut:A("gheobhaidh gheobhaimid gheofar"),cond:A("gheobhadh gheobhainn gheofá gheobhaimis gheobhaidís gheofaí"),pc:A("faigheadh faighinn faighteá faighimis faighidís faightí"),imp:["faigh","faighigí"],
   dep:{fut:A("faighidh faighimid faighfear"),cond:A("faigheadh faighinn faighfeá faighimis faighidís faighfí")}};}
 if(v==="feic"){o=regular(v);o.past=A("chonaic chonaiceamar chonacthas");o.dep={past:A("faca facamar facthas")};return o;}
 if(v==="ith"){o=regular(v);o.fut=ends("íos",B1.fut);o.cond=ends("íos",B1.cond);return o;}
 if(v==="tabhair"){o=regular("tug");o.past=A("thug thugamar tugadh");o.fut=ends("tabhar",B1.fut);o.cond=ends("tabhar",B1.cond);o.imp=["tabhair","tugaigí"];return o;}
 if(v==="tar"){o=regular("tag");o.past=A("tháinig thángamar thángthas");o.fut=ends("tioc",B1.fut);o.cond=ends("tioc",B1.cond);o.imp=["tar","tagaigí"];return o;}
 if(v==="téigh"){o=regular("téigh");o.past=A("chuaigh chuamar chuathas");o.fut=A("rachaidh rachaimid rachfar");o.cond=A("rachadh rachainn rachfá rachaimis rachaidís rachfaí");o.dep={past:A("deachaigh deachamar deachthas")};return o;}
 return null;
}
function len(w){return /^(s[cfmptv]|[^bcdfgmpst])/.test(w)||/^.h/.test(w)?w:w.charAt(0)+"h"+w.slice(1);}
var EC={b:"m",c:"g",d:"n",f:"bh",g:"n",p:"b",t:"d"};
function ecl(w){return(EC[w.charAt(0)]&&!/^bhf/.test(w)?EC[w.charAt(0)]:"")+w;}
function dq(w){return /^[aeiouáéíóú]/.test(w)||/^f/.test(w)?"d'"+len(w):len(w);}
/* spread to seven rows: mé tú sé/sí muid sibh siad, saorbhriathar */
function seven(f,t){
 var b=f[0];
 if(t==="past")return[b+" mé",b+" tú",b+" sé/sí",f[1],b+" sibh",b+" siad",f[2]];
 if(t==="fut")return[b+" mé",b+" tú",b+" sé/sí",f[1],b+" sibh",b+" siad",f[2]];
 if(t==="pres"||t==="hab")return[f[1],b+" tú",b+" sé/sí",f[2],b+" sibh",b+" siad",f[3]];
 return[f[1],f[2],b+" sé/sí",f[3],b+" sibh",f[4],f[5]];
}
function conj(v,mode){
 mode=mode||"yes";
 if(!/^[a-záéíóú]{2,}$/.test(v)||!syl(v))return null;
 var irr=irregular(v),o=irr||regular(v),dep=o.dep||{},forms={};
 ["pres","past","fut","cond","pc","hab"].forEach(function(t){
  if(!o[t])return;
  var src=mode!=="yes"&&dep[t]?dep[t]:o[t],say=v==="abair",odd=irr&&/^(rug|chuala|rinne|chonaic|fuair|thug|tháinig|chuaigh|dúirt|bhí)/.test(o.past[0]);
  forms[t]=seven(src,t).map(function(w,i){
   var auto=i===6;
   if(mode==="yes"){
    if(t==="past")return odd?w:auto?w:dq(w);
    if(t==="cond"||t==="pc")return say?w:/^gh/.test(w)?w:dq(w);
    return w;
   }
   if(v==="bí"&&t==="pres"){return mode==="no"?w.replace(/^bhfuil/,"níl"):"an "+w+"?";}
   if(mode==="no"){
    if(t==="past"){
     if(dep.past)return"ní "+(v==="bí"?w:len(w));
     if(v==="faigh")return"ní "+ecl(w);
     if(say)return"ní "+w;
     return"níor "+(auto&&!(odd&&/^(ch|th)/.test(w))?w:len(w));
    }
    if(v==="faigh"&&dep[t])return"ní "+ecl(w);
    return"ní "+(say?w:len(w));
   }
   if(t==="past"){
    if(dep.past)return"an "+(v==="bí"?w:ecl(w))+"?";
    if(v==="faigh"||say)return"an "+ecl(w)+"?";
    return"ar "+(auto&&!(odd&&/^(ch|th)/.test(w))?w:len(w))+"?";
   }
   return"an "+ecl(w)+"?";
  });
 });
 var i=o.imp;
 forms.ord=mode==="no"?i.map(function(w){return"ná "+(/^[aeiouáéíóú]/.test(w)?"h":"")+w;}):i.slice();
 forms.ord=["",forms.ord[0]+" (tú)","","",forms.ord[1]+" (sibh)","",""].map(function(x){return x||null;});
 var note=v==="bí"?"Tá is for now. Bíonn (An Gnáthláithreach) is for things that happen regularly.":"";
 return{forms:forms,facts:vn[v]?[["Verbal noun",v==="bí"?vn[v]:"ag "+vn[v]]]:[],note:note,raw:o};
}
return{code:"ga",name:"Irish",own:"Gaeilge",say:"ga-IE",list:LIST.map(function(x){return[x[0].split(" / ")[0],x[1]];}),conj:conj,modes:true,
 tenses:[["past","An Aimsir Chaite","Past","I did",1],["pres","An Aimsir Láithreach","Present","I do",1],["fut","An Aimsir Fháistineach","Future","I will do",1],["cond","An Modh Coinníollach","Conditional","I would do",1],["ord","An Modh Ordaitheach","Orders","Do! Don't!",1],["hab","An Gnáthláithreach","Regular present","I am (regularly)",1],["pc","An Aimsir Ghnáthchaite","Past habitual","I used to do",0]],
 keys:"á é í ó ú",sample:"Dia duit, is mise Seán agus tá mé i mo chónaí i gCiarraí."};
})();
var LANGS={fr:FR,de:DE,es:ES,ga:GA};
/* ---------- the pop-out ---------- */
var me=document.currentScript,opt=me?me.dataset:{},root=me?me.src.replace(/yerra-language\.js.*$/,""):"/";
var lang=LANGS[opt.lang]?opt.lang:"fr",junior=opt.level==="jc",full=opt.full?document.getElementById(opt.full):null;
var hashLang=full&&location.hash.slice(1);if(LANGS[hashLang])lang=hashLang;
var GAUI={"Language toolkit":"Uirlisí teanga","Verbs":"Briathra","Dictionary":"Foclóir","Type a word, in either language":"Scríobh focal, i nGaeilge nó i mBéarla","Pick a topic, or type a word.":"Roghnaigh topaic, nó scríobh focal.","All topics":"Gach topaic","Topics":"Topaicí",
"Double-click a word on the page to look it up here.":"Cliceáil faoi dhó ar fhocal ar an leathanach chun é a lorg anseo.","Not in our word list. Try one of these dictionaries:":"Níl an focal ar ár liosta. Bain triail as ceann de na foclóirí seo:","More in a full dictionary:":"Tuilleadh i bhfoclóir iomlán:",
"See its tenses":"Féach ar na haimsirí","The word list didn't load. Check your connection and try again.":"Níor lódáil an liosta focal. Seiceáil do cheangal agus bain triail eile as.","masculine":"firinscneach","feminine":"baininscneach","plural":"iolra","Loading…":"Ag lódáil…","Say it":"Abair é","Accents":"Síntí fada","Close":"Dún","Open in its own window":"Oscail i bhfuinneog eile","Language":"Teanga",
"Type a verb, in either language":"Scríobh briathar, i nGaeilge nó i mBéarla","All verbs":"Gach briathar","Statement":"Ráiteas","Negative":"Diúltach","Question":"Ceist","More tenses":"Tuilleadh aimsirí","Fewer tenses":"Níos lú aimsirí","Tense":"Aimsir",
"Hear it":"Éist leis","Slowly":"Go mall","Stop":"Stop","Record yourself":"Taifead do ghuth féin","Stop recording":"Stop an taifeadadh","Play my recording":"Seinn mo thaifeadadh","Type or paste a sentence":"Scríobh nó greamaigh abairt","Clear":"Glan",
"Capital letters":"Ceannlitreacha","Verbal noun":"Ainm briathartha",
"No verb like that in the list.":"Níl briathar mar sin ar an liosta.",
"Not in our checked list. These forms follow the usual pattern, so look the verb up in a dictionary too.":"Níl an briathar seo ar an liosta atá seiceáilte againn. Leanann na foirmeacha seo an gnáthphatrún, mar sin féach san fhoclóir freisin.",
"Orders are not asked as questions. Pick Statement or Negative.":"Ní chuirtear ordú mar cheist. Roghnaigh Ráiteas nó Diúltach.",
"Your recording stays on this device and is gone when you leave the page.":"Fanann do thaifeadadh ar an ngléas seo agus imíonn sé nuair a fhágann tú an leathanach.",
"Recording. Read your sentence aloud.":"Ag taifeadadh. Léigh d'abairt os ard.","Recorded. Play it back and compare.":"Taifeadta. Seinn é agus cuir i gcomparáid é.",
"The microphone is blocked. Allow it in your browser's settings, then try again.":"Tá an micreafón bactha. Ceadaigh é i socruithe an bhrabhsálaí agus bain triail eile as.",
"No microphone was found on this device.":"Níor aimsíodh micreafón ar an ngléas seo.","This browser can't record sound.":"Ní féidir leis an mbrabhsálaí seo fuaim a thaifeadadh.",
"Tap a letter to copy it, then paste it into your answer. If you're already typing in a box on the page, it goes straight in.":"Brúigh litir chun í a chóipeáil, agus greamaigh i do fhreagra í. Má tá tú ag scríobh i mbosca ar an leathanach cheana, téann sí isteach díreach."};
function T(s){return /^ga/i.test(document.documentElement.lang)&&GAUI[s]||s;}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function svg(d,s){return'<svg viewBox="0 0 24 24" width="'+(s||20)+'" height="'+(s||20)+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+"</svg>";}
var IC={talk:svg('<path d="M4 5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M20 9a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2v2.5l-3.5-2.5H12"/>',22),ear:svg('<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',18),x:svg('<path d="M6 6l12 12M18 6L6 18"/>'),out:svg('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>')};
var CSS=`:host{all:initial;color-scheme:inherit}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}[hidden]{display:none!important}
.p{--bg:light-dark(#fff,#10191d);--ink:light-dark(#14242a,#eaf1f2);--soft:light-dark(#50636a,#a9babf);--line:light-dark(#d5dfe2,#2d3d43);--card:light-dark(#f1f6f7,#19262b);--on:light-dark(#0b4a59,#ffc83d);--onink:light-dark(#fff,#14242a);--bad:light-dark(#a32222,#ff9d94);
position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:950;width:min(430px,calc(100vw - 32px));height:min(660px,calc(100vh - 32px));height:min(660px,calc(100dvh - 32px));display:flex;flex-direction:column;background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:18px;box-shadow:0 18px 50px #0006;font:16px/1.45 Lexend,system-ui,sans-serif;overflow:hidden}
.p.full{position:static;width:100%;height:auto;min-height:560px;box-shadow:none}
.p:not(.full) header{cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}
header{display:flex;align-items:center;gap:4px;background:#14343d;color:#fff;padding:6px 6px 6px 16px}
h2{margin:0;flex:1;font:600 17px/1.2 Lexend,system-ui,sans-serif}
header select{font:600 15px Lexend,system-ui,sans-serif;color:#fff;background:#24505c;border:1px solid #4c7683;border-radius:10px;min-height:40px;padding:0 8px;color-scheme:dark}
.ib{display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:10px;background:none;color:inherit;cursor:pointer}
header .ib:hover{background:#ffffff22}
button,input,textarea,select{font-family:inherit}button{cursor:pointer;touch-action:manipulation}
:focus-visible{outline:3px solid #d99a00;outline-offset:2px}
.tabs{display:flex;border-bottom:1px solid var(--line);padding:0 8px}
.tabs button{flex:1 1 auto;padding:0 4px;min-height:48px;border:0;border-bottom:3px solid transparent;background:none;color:var(--soft);font-size:16px;font-weight:600}
.tabs [aria-selected=true]{color:var(--ink);border-color:var(--on)}
.b{flex:1;overflow:auto;padding:14px 16px 18px;overscroll-behavior:contain}
input,textarea{width:100%;font-size:17px;color:var(--ink);background:var(--bg);border:2px solid var(--line);border-radius:12px;padding:10px 12px}
input:focus,textarea:focus{border-color:var(--on);outline:0}textarea{min-height:110px;resize:vertical;line-height:1.5;display:block}
::placeholder{color:var(--soft);opacity:1}
.vl{list-style:none;margin:10px 0 0;padding:0}.vl button{width:100%;display:flex;gap:10px;align-items:baseline;text-align:left;min-height:44px;padding:9px 8px;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font-size:16px}
.vl button:hover,.row button:hover{background:var(--card)}.vl b{font-weight:600;flex:0 0 auto}.vl span{color:var(--soft);font-size:15px}
.v{display:flex;flex-wrap:wrap;gap:2px 10px;align-items:baseline;margin:14px 0 2px}.v h3{margin:0;font:600 24px/1.2 Lexend,system-ui,sans-serif;overflow-wrap:anywhere}.v span{color:var(--soft)}
.f{margin:0;color:var(--soft);font-size:15px}.f b{color:var(--ink);font-weight:600}
.n{margin:10px 0 0;padding:9px 12px;border-radius:10px;background:var(--card);font-size:15px}.warn{border:1.5px solid #d99a00}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0}
.chips button,.act{min-height:44px;padding:0 14px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);font-size:15px;font-weight:500}
.chips [aria-pressed=true]{background:var(--on);border-color:var(--on);color:var(--onink)}
.chips .more{border-style:dashed;color:var(--soft)}
.tn{margin:14px 0 4px;font-size:15px;color:var(--soft)}.tn b{color:var(--ink);font-weight:600}
.row{display:flex;align-items:center;min-height:46px;border-bottom:1px solid var(--line);font-size:18px}.row span{flex:1;padding:6px 0;overflow-wrap:anywhere}.row small{color:var(--soft);font-size:14px}
.row .ib{color:var(--on)}
.act{display:inline-flex;align-items:center;gap:8px;font-weight:600}.act.on{background:var(--on);border-color:var(--on);color:var(--onink)}.act:disabled{opacity:.45;cursor:default}
.bar{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0}
hr{border:0;border-top:1px solid var(--line);margin:18px 0 6px}
.k{display:grid;grid-template-columns:repeat(auto-fill,minmax(58px,1fr));gap:8px;margin:14px 0}.k button{min-height:58px;font-size:26px;border:1.5px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink)}
.k.s{grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:6px;margin:8px 0 0}.k.s button{min-height:44px;font-size:19px}
.k button:active{background:var(--on);color:var(--onink)}
.st{min-height:24px;margin:10px 0 0;font-size:15px;color:var(--ink)}.st.bad{color:var(--bad)}
a{color:var(--on)}
.w{display:flex;align-items:center;gap:6px;border-bottom:1px solid var(--line);min-height:54px;padding:7px 0}.w>div{flex:1;min-width:0;overflow-wrap:anywhere}.w b{display:block;font-size:18px;font-weight:600;line-height:1.35}.w span{display:block;font-size:16px}.w small{display:block;color:var(--soft);font-size:15px}.w .ib{color:var(--on);flex:none}.w .tl{display:inline-block;min-height:44px;padding:0;border:0;background:none;color:var(--on);font-size:15px;font-weight:600;text-decoration:underline}
.x{margin:16px 0 0;font-size:15px}.x a{display:block;padding:10px 0;font-size:16px}
label.c{display:flex;align-items:center;gap:10px;min-height:44px}label.c input{width:22px;height:22px;accent-color:var(--on)}
@media(max-width:700px){.p:not(.full) header{cursor:auto}.p:not(.full){right:0;left:0;bottom:0;width:100%;height:min(600px,86vh);height:min(600px,86dvh);border-radius:18px 18px 0 0;border-width:1px 0 0;padding-bottom:env(safe-area-inset-bottom)}}
@media print{.p:not(.full){display:none}}`;
var host,sh,box,btn,tab="verbs",state={};
function fresh(){state={q:"",verb:"",mode:"yes",tense:"",more:!junior,text:"",dq:"",topic:-1};}
fresh();
function L(){return LANGS[lang];}
function $(q){return sh.querySelector(q);}

/* speech: the voices already on the device */
var synth=window.speechSynthesis||null;
function voice(){if(!synth)return null;var c=L().say.slice(0,2),v=synth.getVoices().filter(function(x){return x.lang.slice(0,2).toLowerCase()===c;});
 return v.filter(function(x){return x.lang.replace("_","-")===L().say;})[0]||v[0]||null;}
/* Some phones list no voices at all but still speak, so only a list without this language counts as "no". */
function canSay(){return!!synth&&(!!voice()||(!synth.getVoices().length&&lang!=="ga"));}
function speech(t){return t.replace(/(\S*?)\/\S+/g,"$1").replace(/\([^)]*\)/g,"").trim();}
var kept=[];
function say(t,slow){if(!synth)return;synth.cancel();
 /* Chrome stops long passages part way, so send one sentence at a time. */
 kept=(t.match(/[^.!?…\n]+[.!?…]*/g)||[]).map(function(x){return x.trim();}).filter(Boolean).map(function(x){
  var u=new SpeechSynthesisUtterance(x);u.lang=L().say;var v=voice();if(v)u.voice=v;u.rate=slow?.6:.95;synth.speak(u);return u;});}
function noVoice(){return lang==="ga"?'<p class="n">'+(T("Verbs")==="Verbs"?'This device has no Irish voice. You can hear Irish read aloud on <a href="https://abair.ie" target="_blank" rel="noopener">abair.ie</a>, from Trinity College Dublin, and still record yourself here.':'Níl guth Gaeilge ar an ngléas seo. Is féidir éisteacht le Gaeilge ar <a href="https://abair.ie" target="_blank" rel="noopener">abair.ie</a>, ó Choláiste na Tríonóide, agus tú féin a thaifeadadh anseo.')+"</p>"
 :'<p class="n">This device has no '+L().name+" voice, so it can't read aloud. You can add one in your device's text-to-speech settings. You can still record yourself.</p>";}

/* recording: kept in memory only */
var rec=null,stream=null,clip="",timer=0,player=null,asked=0;
function endRec(drop){asked++;clearTimeout(timer);if(rec){if(drop)rec.ondataavailable=rec.onstop=null;if(rec.state!=="inactive")rec.stop();rec=null;}
 if(stream){stream.getTracks().forEach(function(t){t.stop();});stream=null;}}
function dropClip(){if(player){player.pause();player=null;}if(clip){URL.revokeObjectURL(clip);clip="";}}
function status(t,bad){var s=$(".st");if(s){s.textContent=t;s.className="st"+(bad?" bad":"");}}
function recButtons(){var r=$("[data-a=rec]"),p=$("[data-a=mine]");if(!r)return;r.textContent=T(rec?"Stop recording":"Record yourself");r.classList.toggle("on",!!rec);p.disabled=!clip||!!rec;}
function record(){
 if(rec){rec.stop();return;}
 if(!navigator.mediaDevices||!window.MediaRecorder){status(T("This browser can't record sound."),1);return;}
 if(synth)synth.cancel();if(player)player.pause();
 var id=++asked;
 navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){
  if(id!==asked){s.getTracks().forEach(function(t){t.stop();});return;}
  dropClip();stream=s;var bits=[],r=rec=new MediaRecorder(s);
  r.ondataavailable=function(e){if(e.data.size)bits.push(e.data);};
  r.onstop=function(){clip=URL.createObjectURL(new Blob(bits,{type:r.mimeType}));endRec();recButtons();status(T("Recorded. Play it back and compare."));};
  r.start();timer=setTimeout(function(){if(rec===r)r.stop();},60000);
  recButtons();status(T("Recording. Read your sentence aloud."));
 }).catch(function(e){if(id===asked)status(T(e.name==="NotFoundError"?"No microphone was found on this device.":"The microphone is blocked. Allow it in your browser's settings, then try again."),1);});
}
function quiet(){if(synth)synth.cancel();endRec(true);dropClip();}

/* finding a verb: by its name, its English meaning, or any of its forms ("suis" finds être) */
var index={};
function forms(){
 if(index[lang])return index[lang];var m=index[lang]={},l=L();
 function put(w,v){w=plain(w);if(w.length<2)return;var a=m[w]=m[w]||[];if(a.indexOf(v)<0)a.push(v);}
 function walk(x,v){if(typeof x==="string")x.split(/[ ,?]+/).forEach(function(w){put(w,v);});else if(x&&typeof x==="object")for(var k in x)walk(x[k],v);}
 l.list.forEach(function(e){(l.modes?["yes","no","ask"]:[""]).forEach(function(md){var c=l.conj(e[0],md);if(!c)return;walk(c.raw,e[0]);
  if(l.modes)for(var t in c.forms)c.forms[t].forEach(function(f){if(f)walk(f.replace(/^(ní|níor|ná|an|ar) /,"").replace(/ (mé|tú|sé\/sí|sibh|siad)(?=\?|$)/,"").replace(/ \(.*/,""),e[0]);});});});
 return m;}
function find(q){
 var p=plain(q),l=L(),out=[];if(!p)return l.list;
 var f=forms(),by=f[p]||[];
 /* "je suis", "ich rufe an", "an bhfaca tú": look for any word of it. */
 if(!by.length&&/ /.test(p))p.replace(/^(je|tu|il|elle|on|nous|vous|ils|elles|ich|du|er|sie|es|wir|ihr|yo|el|ella|an|ar|ni|nior|na) /,"").split(" ").forEach(function(w){by=by.concat(f[w]||[]);});
 var eng=p.replace(/^to /,"");
 l.list.forEach(function(e){var i=plain(e[0]),bare=i.replace(/^(se |s'|sich )/,"").replace(/([aei]r)se$/,"$1"),en=" "+plain(e[1]).replace(/[(),']/g," ")+" ",s=0;
  if(i===p||bare===p)s=5;else if(by.indexOf(e[0])>=0)s=4;else if(i.indexOf(p)===0||bare.indexOf(p)===0)s=3;
  else if(en.indexOf(" to "+eng+" ")>=0)s=3.5;else if(eng.length>1&&en.indexOf(" "+eng)>=0)s=2;
  if(s)out.push([s,e]);});
 return out.sort(function(a,b){return b[0]-a[0];}).map(function(x){return x[1];});}
function known(v){return L().list.filter(function(e){return e[0]===v;})[0];}

function vlist(){
 var r=find(state.q),h=r.map(function(e){return'<li><button type="button" data-v="'+esc(e[0])+'"><b lang="'+lang+'">'+esc(e[0])+"</b><span>"+esc(e[1])+"</span></button></li>";}).join("");
 var q=state.q.trim().toLowerCase().replace(/’/g,"'");
 if(q&&!r.some(function(e){return plain(e[0])===plain(q);})&&!(forms()[plain(q)]||[]).length&&q.length>3&&L().conj(q))h+='<li><button type="button" data-v="'+esc(q)+'"><b lang="'+lang+'">'+esc(q)+"</b><span>"+(T("Verbs")==="Verbs"?"use the usual pattern":"bain úsáid as an ngnáthphatrún")+"</span></button></li>";
 return h?'<ul class="vl">'+h+"</ul>":'<p class="n">'+T("No verb like that in the list.")+"</p>";}
function card(){
 var l=L(),c=l.conj(state.verb,state.mode),k=known(state.verb);if(!c)return"";
 var ts=l.tenses.filter(function(t){return c.forms[t[0]]&&(state.more||t[4]);});
 if(!ts.some(function(t){return t[0]===state.tense;}))state.tense=ts[0][0];
 var t=ts.filter(function(x){return x[0]===state.tense;})[0],sp=canSay();
 var h='<div class="v"><h3 lang="'+lang+'">'+esc(state.verb)+"</h3>"+(k?"<span>"+esc(k[1])+"</span>":"")+"</div>";
 h+='<p class="f">'+c.facts.map(function(f){return T(f[0])+': <b lang="'+lang+'">'+esc(f[1])+"</b>";}).join(" &nbsp; ")+"</p>";
 if(!k)h+='<p class="n warn">'+T("Not in our checked list. These forms follow the usual pattern, so look the verb up in a dictionary too.")+"</p>";
 if(c.note)h+='<p class="n">'+esc(c.note)+"</p>";
 if(l.modes)h+='<div class="chips" role="group">'+[["yes","Statement"],["no","Negative"],["ask","Question"]].map(function(m){return'<button type="button" data-m="'+m[0]+'" aria-pressed="'+(state.mode===m[0])+'">'+T(m[1])+"</button>";}).join("")+"</div><hr>";
 h+='<div class="chips" role="group" aria-label="'+T("Tense")+'">'+ts.map(function(x){return'<button type="button" lang="'+lang+'" data-t="'+x[0]+'" aria-pressed="'+(x===t)+'">'+x[1]+"</button>";}).join("")+(junior&&l.tenses.some(function(x){return!x[4]&&c.forms[x[0]];})?'<button type="button" class="more" data-a="more">'+T(state.more?"Fewer tenses":"More tenses")+"</button>":"")+"</div>";
 h+='<p class="tn"><b>'+t[2]+"</b>: "+t[3]+"</p>";
 if(t[0]==="ord"&&state.mode==="ask")return h+'<p class="n">'+T("Orders are not asked as questions. Pick Statement or Negative.")+"</p>";
 return h+c.forms[t[0]].map(function(f,i){if(!f)return"";
  return'<div class="row"><span lang="'+lang+'">'+esc(f)+(l.modes&&i===6?" <small>(saorbhriathar)</small>":"")+"</span>"+(sp?'<button type="button" class="ib" data-s="'+esc(speech(f))+'" aria-label="'+T("Hear it")+": "+esc(speech(f))+'">'+IC.ear+"</button>":"")+"</div>";}).join("");}
function keys(small,up){return'<div class="k'+(small?" s":"")+'">'+L().keys.split(" ").map(function(k){var c=up&&k!=="ß"?k.toUpperCase():k;return'<button type="button" lang="'+lang+'" data-k="'+c+'">'+c+"</button>";}).join("")+"</div>";}

/* the dictionary */
var WI={fr:1,de:2,es:3,ga:4},topics=null,loading=false,failed=false;
var OUT={fr:[["WordReference","https://www.wordreference.com/fren/","French to English"],["WordReference","https://www.wordreference.com/enfr/","English to French"]],
 de:[["WordReference","https://www.wordreference.com/deen/","German to English"],["WordReference","https://www.wordreference.com/ende/","English to German"]],
 es:[["WordReference","https://www.wordreference.com/es/en/translation.asp?spen=","Spanish to English"],["WordReference","https://www.wordreference.com/es/translation.asp?tranword=","English to Spanish"]],
 ga:[["teanglann.ie","https://www.teanglann.ie/en/fgb/","Gaeilge → English"],["focloir.ie","https://www.focloir.ie/en/dictionary/ei/","English → Gaeilge"]]};
function loadWords(){
 if(topics||loading)return;loading=true;failed=false;
 var s=document.createElement("script");s.src=root+"yerra-words.js";
 s.onload=function(){loading=false;topics=[];window.YERRA_WORDS.split("\n").forEach(function(l){
   if(l.charAt(0)==="#"){var t=l.slice(2).split("|");topics.push({en:t[0],ga:t[1],rows:[]});}else if(l)topics[topics.length-1].rows.push(l.split("|"));});
  if(tab==="dict"&&!box.hidden)dictResults();};
 s.onerror=function(){loading=false;failed=true;s.remove();if(tab==="dict"&&!box.hidden)dictResults();};
 document.head.appendChild(s);}
/* One word as shown: the word itself, then its gender and plural. */
function entry(row){
 var t=row[WI[lang]],m,o={w:t,en:row[0],info:""};
 if(lang==="de"&&(m=t.match(/^((?:der|die|das) [^,]+), (?!der |die |das )(.+)$/))){o.w=m[1];o.info=T("plural")+": <b2>"+m[2];}
 if(lang==="ga"&&(m=t.match(/^(.+?) ([mf])(?:, (.+))?$/))){o.w=m[1];o.info=T(m[2]==="m"?"masculine":"feminine")+(m[3]?", "+T("plural")+": <b2>"+m[3]:"");}
 return o;}
function bare(t){return plain(t).replace(/\([^)]*\)/g,"").replace(/^(le |la |les |l'|un |une |der |die |das |el |los |las |an |na )/,"").replace(/ [mf]$/,"").replace(/[?¿!¡.]/g,"").trim();}
/* Other shapes the word may have on a page: plurals, and Irish words with a changed first letter. */
function shapes(p){
 var o=[];
 if(lang==="ga"){var h=p.replace(/^([bcdfgmpst])h/,"$1"),e=p.replace(/^(?:m(?=b)|g(?=c)|n(?=[dg])|bh(?=f)|b(?=p)|d(?=t))/,""),v=p.replace(/^(?:t-?(?=[aeious])|h(?=[aeiou])|n-(?=[aeiou])|d')/,"");[h,e,v].forEach(function(x){if(x!==p)o.push(x);});}
 else{if(/^(l|d|j|m|t|s|n|c|qu)'/.test(p))o.push(p.replace(/^[a-z]+'/,""));
  if(/[sx]$/.test(p))o.push(p.slice(0,-1));if(/es$/.test(p))o.push(p.slice(0,-2));if(/ces$/.test(p))o.push(p.slice(0,-3)+"z");}
 return o;}
function score(list,p){var s=0;list.forEach(function(x){if(x===p)s=Math.max(s,5);else if(x.indexOf(p)===0)s=Math.max(s,p.length>1?3:1);else if(p.length>2&&(" "+x).indexOf(" "+p)>=0)s=Math.max(s,2);});return s;}
function lookup(q){
 var p=bare(q).replace(/^to /,"");if(!p)return[];
 function run(p,exact){var out=[];
  topics.forEach(function(t){t.rows.forEach(function(r){
   var s=Math.max(score(r[0].split(", ").map(bare),p),score(r[WI[lang]].split(", ").map(bare),p));
   if(s&&(!exact||s===5))out.push([s,r]);});});
  var by=forms()[p]||[];
  L().list.forEach(function(e){var i=bare(e[0]).replace(/^(se |s'|sich )/,"").replace(/([aei]r)se$/,"$1"),en=e[1].split(", ").map(function(x){return bare(x.replace(/^to /,""));}),
   s=Math.max(score([i],p),score(en,p),by.indexOf(e[0])>=0?4:0);if(s&&(!exact||s>3))out.push([s,null,e]);});
  return out;}
 var out=run(p);
 if(!out.some(function(x){return x[0]>3;}))shapes(p).forEach(function(x){if(x.length>1)out=out.concat(run(x,true));});
 var seen=[];
 return out.sort(function(a,b){return b[0]-a[0];}).filter(function(x){var k=x[1]||x[2];if(seen.indexOf(k)>=0)return false;seen.push(k);return true;}).slice(0,40);}
function wrow(r,verb){
 var o=verb?{w:verb[0],en:verb[1],info:""}:entry(r),sp=canSay(),say=o.w.replace(/\([^)]*\)/g,"").replace(/ \?/,"?").replace(/\.\.\./g,"");
 return'<div class="w"><div><b lang="'+lang+'">'+esc(o.w)+"</b><span>"+esc(o.en)+"</span>"+(o.info?"<small>"+esc(o.info).replace(/&lt;b2&gt;(.*)$/,'<i lang="'+lang+'" style="font-style:normal;color:var(--ink)">$1</i>')+"</small>":"")+
  (verb?'<button type="button" class="tl" data-tv="'+esc(verb[0])+'">'+T("See its tenses")+"</button>":"")+"</div>"+(sp?'<button type="button" class="ib" data-s="'+esc(say)+'" aria-label="'+T("Hear it")+": "+esc(say)+'">'+IC.ear+"</button>":"")+"</div>";}
function dictResults(){
 var b=$(".res"),q=state.dq.trim(),ga=T("Verbs")!=="Verbs",h="";if(!b)return;
 if(!topics){b.innerHTML='<p class="n">'+T(failed?"The word list didn't load. Check your connection and try again.":"Loading…")+"</p>";if(!failed)loadWords();return;}
 if(q){
  var r=lookup(q);h=r.map(function(x){return wrow(x[1],x[2]);}).join("");
  h+='<div class="x">'+T(r.length?"More in a full dictionary:":"Not in our word list. Try one of these dictionaries:")+OUT[lang].map(function(o){return'<a href="'+esc(o[1]+encodeURIComponent(q.toLowerCase().replace(/^to /,"")))+'" target="_blank" rel="noopener">'+esc(q)+" · "+o[0]+" ("+o[2]+")</a>";}).join("")+"</div>";
 }else if(state.topic>=0){
  h='<div class="chips"><button type="button" class="more" data-tp="-1">← '+T("All topics")+'</button></div><p class="tn"><b>'+esc(ga?topics[state.topic].ga:topics[state.topic].en)+"</b></p>"+topics[state.topic].rows.map(function(x){return wrow(x);}).join("");
 }else{
  h='<p class="f" style="margin-top:12px">'+T("Pick a topic, or type a word.")+(!full&&matchMedia("(hover:hover)").matches?" "+T("Double-click a word on the page to look it up here."):"")+'</p><div class="chips" role="group" aria-label="'+T("Topics")+'">'+topics.map(function(t,i){return'<button type="button" data-tp="'+i+'">'+esc(ga?t.ga:t.en)+"</button>";}).join("")+"</div>";}
 b.innerHTML=h;}
/* A word the student has selected on the page. */
function chosen(){var s=String(getSelection()||"").replace(/[.,;:!?"“”«»()¿¡…]/g," ").replace(/\s+/g," ").trim();return s&&s.length<=40&&s.split(" ").length<=4?s:"";}
var pressed="";

function draw(){
 var h="";
 if(tab==="verbs")h='<input type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+T("Type a verb, in either language")+'" aria-label="'+T("Type a verb, in either language")+'"><div class="res"></div>';
 if(tab==="dict")h='<input type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+T("Type a word, in either language")+'" aria-label="'+T("Type a word, in either language")+'"><div class="res"></div>';
 if(tab==="say"){var ok=canSay();
  h='<textarea lang="'+lang+'" aria-label="'+T("Type or paste a sentence")+'" placeholder="'+esc(L().sample)+'"></textarea>'+keys(true)+
  (ok?'<div class="bar"><button type="button" class="act on" data-a="hear">'+IC.ear+T("Hear it")+'</button><button type="button" class="act" data-a="slow">'+T("Slowly")+'</button><button type="button" class="act" data-a="hush">'+T("Stop")+"</button></div>":noVoice())+
  '<hr><div class="bar"><button type="button" class="act" data-a="rec"></button><button type="button" class="act" data-a="mine">'+T("Play my recording")+'</button></div><p class="st" role="status"></p><p class="f">'+T("Your recording stays on this device and is gone when you leave the page.")+"</p>";}
 if(tab==="acc")h='<p class="f">'+T("Tap a letter to copy it, then paste it into your answer. If you're already typing in a box on the page, it goes straight in.")+"</p>"+keys(false,state.up)+'<label class="c"><input type="checkbox"'+(state.up?" checked":"")+">"+T("Capital letters")+'</label><p class="st" role="status"></p>';
 $(".b").innerHTML=h;$(".b").scrollTop=0;
 sh.querySelectorAll("[role=tab]").forEach(function(b){var on=b.dataset.tab===tab;b.setAttribute("aria-selected",on);b.tabIndex=on?0:-1;});
 $(".b").setAttribute("aria-labelledby","t-"+tab);
 if(tab==="verbs"){$("input").value=state.verb||state.q;results();}
 if(tab==="dict"){$("input").value=state.dq;dictResults();}
 if(tab==="say"){$("textarea").value=state.text;recButtons();}
}
function results(){$(".res").innerHTML=state.verb?card():vlist();}
function shell(){
 host=document.createElement("div");host.id="yerra-language";sh=host.attachShadow({mode:"open"});
 sh.innerHTML="<style>"+CSS+'</style><section class="p'+(full?" full":"")+'" '+(full?"":'role="dialog" ')+'aria-labelledby="h"><header><h2 id="h"></h2><select></select>'+(full?"":'<a class="ib" target="_blank" rel="noopener">'+IC.out+'</a><button type="button" class="ib" data-a="close">'+IC.x+"</button>")+'</header><div class="tabs" role="tablist"></div><div class="b" role="tabpanel"></div></section>';
 (full||document.body).appendChild(host);box=$(".p");if(!full)movable(box,$("header"));
 $("select").innerHTML=Object.keys(LANGS).map(function(k){return'<option value="'+k+'" lang="'+k+'">'+LANGS[k].own+"</option>";}).join("");
 sh.addEventListener("click",click);sh.addEventListener("input",input);sh.addEventListener("change",change);
 /* Keep the page's own keyboard shortcuts from firing while someone types here. */
 ["keydown","keyup","keypress"].forEach(function(n){host.addEventListener(n,function(e){e.stopPropagation();});});
 sh.addEventListener("keydown",key);
 sh.addEventListener("focusin",function(e){if(e.target.type==="search"&&(tab==="dict"?state.dq:state.verb))e.target.select();});
 sh.addEventListener("pointerdown",function(e){if(e.target.closest("[data-k]"))e.preventDefault();});
 sh.addEventListener("mousedown",function(e){if(e.target.closest("[data-k]"))e.preventDefault();});
 if(synth&&synth.addEventListener)synth.addEventListener("voiceschanged",function(){if(box.hidden)return;if(tab==="verbs"&&state.verb&&!sh.activeElement)results();else if(tab==="dict"&&!sh.activeElement)dictResults();else if(tab==="say"&&!rec&&!!$("[data-a=hear]")!==canSay()){var had=sh.activeElement===$("textarea");draw();if(had)$("textarea").focus();}});
}
/* Move a pop-up by its title bar (the same function is in yerra-tools.js, yerra-toolkit.js and yerra-language.js).
   Part of the bar always stays on screen. A pop-up that was fully on screen stays so when its contents grow.
   fixed() is true while it can't move, such as full screen; on phones it is always a sheet at the bottom. */
function movable(p,bar,fixed){var pos=null,g=null,s=p.style,stuck=function(){return innerWidth<=700||fixed&&fixed()};
 function place(){if(p.hidden)return;if(!pos||stuck()){s.left=s.top=s.right=s.bottom="";return}
  var w=p.offsetWidth,h=p.offsetHeight;if(!g){if(pos.fx)pos.x=Math.max(0,Math.min(innerWidth-w,pos.x));if(pos.fy)pos.y=Math.max(0,Math.min(innerHeight-h,pos.y))}
  pos.x=Math.max(140-w,Math.min(innerWidth-140,pos.x));pos.y=Math.max(0,Math.min(innerHeight-52,pos.y));s.left=pos.x+"px";s.top=pos.y+"px";s.right=s.bottom="auto"}
 bar.addEventListener("pointerdown",function(e){if(e.button||stuck()||e.target.closest("button,a,select,input"))return;var r=p.getBoundingClientRect();g={x:e.clientX-r.left,y:e.clientY-r.top};bar.setPointerCapture(e.pointerId);bar.style.cursor="grabbing"});
 /* without this, the browser can start dragging a link that the moving pop-up has just uncovered */
 bar.addEventListener("mousedown",function(e){if(!e.target.closest("button,a,select,input"))e.preventDefault()});
 bar.addEventListener("pointermove",function(e){if(g){pos={x:e.clientX-g.x,y:e.clientY-g.y};place()}});
 ["pointerup","pointercancel"].forEach(function(k){bar.addEventListener(k,function(){if(!g)return;g=null;bar.style.cursor="";if(pos){pos.fx=pos.x>=0&&pos.x+p.offsetWidth<=innerWidth;pos.fy=pos.y+p.offsetHeight<=innerHeight}})});
 addEventListener("resize",place);new ResizeObserver(place).observe(p)}
function labels(){
 $("h2").textContent=T("Language toolkit");$("select").value=lang;$("select").setAttribute("aria-label",T("Language"));
 var a=$("a.ib");if(a){a.href=root+"language-toolkit/"+(location.protocol==="file:"?"index.html":"")+"#"+lang;a.setAttribute("aria-label",T("Open in its own window"));a.title=T("Open in its own window");$("[data-a=close]").setAttribute("aria-label",T("Close"));}
 $(".tabs").innerHTML=[["verbs","Verbs"],["dict","Dictionary"],["say","Say it"],["acc","Accents"]].map(function(t){return'<button type="button" role="tab" id="t-'+t[0]+'" data-tab="'+t[0]+'">'+T(t[1])+"</button>";}).join("");}
function pick(v){state.verb=v;state.q="";$("input").value=v;results();$(".b").scrollTop=0;}
function put(field,c){var a=field.selectionStart,b=field.selectionEnd;field.setRangeText(c,a,b,"end");field.dispatchEvent(new Event("input",{bubbles:true}));}
function letter(c){
 if(tab==="say"){var x=$("textarea");put(x,c);x.focus();return;}
 var f=document.activeElement;
 if(f&&f!==host&&!f.readOnly&&!f.disabled&&(f.tagName==="TEXTAREA"||(f.tagName==="INPUT"&&/^(text|search)$/.test(f.type)))){put(f,c);status(T("Verbs")==="Verbs"?c+" added to your answer.":c+" curtha le do fhreagra.");return;}
 var ok=function(){status(T("Verbs")==="Verbs"?c+" copied. Paste it into your answer.":c+" cóipeáilte. Greamaigh i do fhreagra é.");},no=function(){status(T("Verbs")==="Verbs"?"This browser blocked copying. Press and hold the letter on your keyboard instead.":"Chuir an brabhsálaí cosc ar chóipeáil.",1);};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(c).then(ok,no);else no();}
function click(e){
 var b=e.target.closest("button");if(!b)return;var d=b.dataset;
 if(d.tab){go(d.tab);return;}
 if(d.v){pick(d.v);return;}
 if(d.tv){quiet();tab="verbs";state.verb=d.tv;state.q="";draw();$("#t-verbs").focus();return;}
 if(d.tp){state.topic=+d.tp;state.dq="";draw();($("[data-tp]")||$("input")).focus();return;}
 if(d.k){letter(d.k);return;}
 if(d.s){say(d.s);return;}
 if(d.m||d.t||d.a==="more"){if(d.m)state.mode=d.m;else if(d.t)state.tense=d.t;else state.more=!state.more;results();
  var f=d.m?"[data-m="+d.m+"]":d.t?"[data-t="+d.t+"]":"[data-a=more]";if($(f))$(f).focus();return;}
 if(d.a==="close")close();
 if(d.a==="hear"||d.a==="slow"){if(player)player.pause();if(!state.text.trim()){state.text=L().sample;$("textarea").value=state.text;}say(state.text,d.a==="slow");}
 if(d.a==="hush"){if(synth)synth.cancel();if(player)player.pause();}
 if(d.a==="rec")record();
 if(d.a==="mine"&&clip){if(synth)synth.cancel();if(player)player.pause();player=new Audio(clip);player.play();}
}
function go(t){if(t===tab)return;quiet();tab=t;draw();}
function input(e){if(tab==="verbs"){state.q=e.target.value;state.verb="";results();}else if(tab==="dict"){state.dq=e.target.value;dictResults();}else if(tab==="say")state.text=e.target.value;}
function change(e){
 if(e.target.tagName==="SELECT"){quiet();lang=e.target.value;var m=state.more;fresh();state.more=m;if(full)history.replaceState(null,"","#"+lang);labels();draw();}
 else if(e.target.type==="checkbox"){state.up=e.target.checked;draw();$("[type=checkbox]").focus();}}
function key(e){
 if(e.key==="Escape"&&!full){close();return;}
 if(e.key==="Enter"&&tab==="verbs"&&e.target.tagName==="INPUT"){var f=$(".vl [data-v]");if(f){e.preventDefault();pick(f.dataset.v);}}
 if(e.target.getAttribute("role")==="tab"&&/^Arrow(Left|Right)$/.test(e.key)){var o=["verbs","dict","say","acc"],i=(o.indexOf(tab)+(e.key==="ArrowRight"?1:3))%4;go(o[i]);$("#t-"+o[i]).focus();}}
var counted=false;
function open(){
 var sel=chosen()||pressed;pressed="";if(sel){tab="dict";state.dq=sel;}
 if(!host)shell();box.hidden=false;labels();draw();
 btn.setAttribute("aria-expanded","true");
 if(matchMedia("(min-width:701px)").matches&&(tab==="verbs"||tab==="dict"))$("input").focus();else $("#t-"+tab).focus();
 dispatchEvent(new CustomEvent("yerra-tool-open",{detail:"language"}));
 if(!counted&&window.goatcounter&&window.goatcounter.count){counted=true;window.goatcounter.count({path:"Language toolkit: "+L().name,title:"Language toolkit: "+L().name,event:true});}}
function close(){quiet();box.hidden=true;btn.setAttribute("aria-expanded","false");btn.focus();}
function dock(){
 var d=document.getElementById("yerra-tools");
 if(!d){d=document.createElement("div");d.id="yerra-tools";d.style.cssText="position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:flex-end;gap:10px;z-index:900";document.body.appendChild(d);}
 var s=document.createElement("style");s.textContent="@media print{#yerra-tools{display:none!important}}#yerra-lang-btn{order:2;display:inline-flex;align-items:center;justify-content:center;gap:9px;min-width:48px;min-height:48px;padding:0 18px 0 14px;border:2px solid #ffc83d;border-radius:999px;background:#14343d;color:#fff;font:600 16px/1.2 Lexend,system-ui,sans-serif;box-shadow:0 4px 14px #0005;cursor:pointer}#yerra-lang-btn:hover{background:#24505c}#yerra-lang-btn:focus-visible{outline:3px solid #ffc83d;outline-offset:3px}#yerra-lang-btn svg{color:#ffc83d}@media(max-width:700px){#yerra-lang-btn{padding:0}#yerra-lang-btn span{display:none}}";
 document.head.appendChild(s);
 btn=document.createElement("button");btn.id="yerra-lang-btn";btn.type="button";btn.setAttribute("aria-expanded","false");
 function name(){btn.innerHTML=IC.talk+"<span>"+T("Language toolkit")+"</span>";btn.setAttribute("aria-label",T("Language toolkit"));}
 name();new MutationObserver(function(){name();if(host&&!box.hidden){labels();draw();}}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
 btn.addEventListener("pointerdown",function(){pressed=chosen();});
 document.addEventListener("dblclick",function(e){if(!host||box.hidden||tab!=="dict"||e.target===host)return;var s=chosen();if(s){state.dq=s;draw();}});
 btn.onclick=function(){if(host&&!box.hidden)close();else open();};d.appendChild(btn);
 addEventListener("yerra-tool-open",function(e){if(e.detail!=="language"&&host&&!box.hidden&&matchMedia("(max-width:700px)").matches){quiet();box.hidden=true;btn.setAttribute("aria-expanded","false");}});
}
addEventListener("pagehide",quiet);
if(full){shell();labels();draw();addEventListener("hashchange",function(){var h=location.hash.slice(1);if(LANGS[h]&&h!==lang){quiet();lang=h;fresh();labels();draw();}});}
else dock();
})();

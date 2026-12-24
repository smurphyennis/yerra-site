/* The CBA hub (cba-hub/) and the AAC hub (aac-hub/): every subject's assessments
   on one page, in English and Irish (?ga).
   The wording comes from yerra-cba.js and yerra-aac.js, so change it there and
   both the subject pages and the hubs follow. This file only holds which page
   each subject links to, the year each CBA falls in, and the hubs' own headings.
   Ticks are read from the same saved lists as the subject pages.
   Each year: check CGROUPS' wording and the "next" text. The 2027 AAC list hides
   itself once the briefs in yerra-aac.js pass their "until" dates. */
(function(){
var box=document.getElementById("hub"),CBA=window.YERRA_CBA,AAC=window.YERRA_AAC;
if(!box||!(CBA||AAC))return;
var g=document.documentElement.lang==="ga"?1:0;
function T(v){return Array.isArray(v)?v[g]:v}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}
function read(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}}
var KEY="yerra-hub",state=read(KEY),me=CBA?"cba":"aac",st=state[me]||(state[me]={});
st.mine=st.mine||{};
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function ul(a){return"<ul>"+a.map(function(x){return"<li>"+x+"</li>"}).join("")+"</ul>"}
var X={
 mine:["My subject","M'ábhar"],only:["Only my subjects","M'ábhair amháin"],
 none:["No subjects to show. Tick “My subject” on the ones you do, or turn off “Only my subjects”.","Níl aon ábhar le taispeáint. Cuir tic le “M'ábhar” ar na cinn a dhéanann tú, nó múch “M'ábhair amháin”."],
 more:["What it is and what you hand in","Cad é féin agus cad a chuireann tú isteach"],
 go:["Steps, tips and tick-list","Céimeanna, leideanna agus ticliosta"],
 en:["","As Béarla"],ticked:["{a} of {b} ticked","{a} as {b} ticeáilte"]
};
function ticked(a,b){return T(X.ticked).replace("{a}",a).replace("{b}",b)}
function seg(name,label,opts,cur){
 return'<fieldset class="seg"><legend>'+label+"</legend>"+opts.map(function(o){return'<label><input type="radio" name="'+name+'" value="'+o[0]+'"'+(o[0]===cur?" checked":"")+"><span>"+T(o[1])+"</span></label>"}).join("")+"</fieldset>"}
function mineBox(id,name){return'<label class="my"><input type="checkbox" data-mine="'+id+'"'+(st.mine[id]?" checked":"")+' aria-label="'+esc(T(X.mine)+": "+name)+'"><span>'+T(X.mine)+"</span></label>"}
function onlyBox(){return'<label class="only"><input type="checkbox" data-only'+(st.only?" checked":"")+"><span>"+T(X.only)+"</span></label>"}
function grid(cards){return cards.length?'<div class="cards">'+cards.join("")+"</div>":'<p class="empty">'+T(X.none)+"</p>"}
function hero(h,p){return'<header class="hh"><div class="hw"><h1>'+h+"</h1><p>"+p+"</p></div></header>"}

/* ---------- CBA hub ---------- */
/* Coding opens at its home page, as #cba there is a topic.
   id, subject in yerra-cba.js, colour, name, years of each CBA, links [text, folder].
   "for" keeps a card for one group; "newTo" is the page for students who started in 2026. */
var CSUB=[
 ["english","english","#6a4fb3",["English","Béarla"],["2","23"],["junior-cycle-english-2nd-3rd-year"],{newTo:["junior-cycle-english"]}],
 ["irish","irish","#127a63",["Irish","Gaeilge"],["2","3"],["junior-cycle-irish","junior-cycle-irish-t2"],{names:["T1","T2"]}],
 ["maths","maths","#1d4f91",["Maths","Matamaitic"],["2","3"],["junior-cycle-maths"],{ga:["matamaitic"]}],
 ["science","science","#0e6a78",["Science","Eolaíocht"],["2","3"],["junior-cycle-science"],{ga:["eolaiocht"]}],
 ["history","history","#a8641a",["History","Stair"],["2","3"],["junior-cycle-history"],{ga:["stair"]}],
 ["geography","geography","#2f7d32",["Geography","Tíreolaíocht"],["2","3"],["junior-cycle-geography"],{ga:["tireolaiocht"]}],
 ["business","business","#c2412d",["Business Studies","Staidéar Gnó"],["2","3"],["junior-cycle-business"],{ga:["staidear-gno"]}],
 ["french","mflold","#2a6fd6",["French","Fraincis"],["2","23"],["junior-cycle-french-2nd-3rd-year"],{only:"old"}],
 ["french","mfl","#2a6fd6",["French","Fraincis"],["2","3"],["junior-cycle-french"],{only:"new"}],
 ["german","mflold","#3d4650",["German","Gearmáinis"],["2","23"],["junior-cycle-german-2nd-3rd-year"],{only:"old"}],
 ["german","mfl","#3d4650",["German","Gearmáinis"],["2","3"],["junior-cycle-german"],{only:"new"}],
 ["art","art","#a82f68",["Art","Ealaín"],["2","3"],["junior-cycle-art"],{}],
 ["music","music","#7b2fa0",["Music","Ceol"],["2","3"],["junior-cycle-music"],{}],
 ["homeec","homeec","#b4501c",["Home Economics","Eacnamaíocht Bhaile"],["2","3"],["junior-cycle-home-economics"],{}],
 ["religion","religion","#9a2f55",["Religious Education","Oideachas Reiligiúnach"],["2","3"],["junior-cycle-religion"],{}],
 ["engineering","engineering","#4f5d75",["Engineering","Innealtóireacht"],["23","3"],["junior-cycle-engineering"],{}],
 ["wood","wood","#6b4226",["Wood Technology","Teicneolaíocht Adhmaid"],["23","23"],["junior-cycle-wood-technology"],{}],
 ["coding","coding","#5b3fa8",["Coding (short course)","Códú (gearrchúrsa)"],["23"],["junior-cycle-coding"],{}],
 ["cspe","cspe","#1f6f8b",["CSPE (short course)","OSSP (gearrchúrsa)"],["23"],["cspe"],{}],
 ["sphe","sphe","#2b7a5b",["SPHE (short course)","OSPS (gearrchúrsa)"],["23","23"],["sphe"],{}]];
var CGROUPS=[["old",["I sit the exams in 2027 or 2028","Déanfaidh mé na scrúduithe in 2027 nó 2028"]],["new",["I started 1st Year in September 2026 or later","Thosaigh mé sa chéad bhliain i Meán Fómhair 2026 nó níos déanaí"]]];
var CW={
 h:["CBA hub","Mol na MRBanna"],
 p:["All your Junior Cycle Classroom-Based Assessments in one place. See what each subject asks for, when it happens and which ones you do.","Measúnuithe Rangbhunaithe uile na Sraithe Sóisearaí in aon áit amháin. Féach cad atá ag teastáil i ngach ábhar, cathain a tharlaíonn sé agus cé acu a dhéanann tú."],
 who:["Which are you?","Cé acu tusa?"],year:["Show CBAs for","Taispeáin MRBanna do"],
 ys:[["all",["Every year","Gach bliain"]],["2",["2nd Year","An dara bliain"]],["3",["3rd Year","An tríú bliain"]]],
 must:["You must do this one","Ní mór duit é seo a dhéanamh"],may:["Your school decides","Socraíonn an scoil"],
 one:["At least one of the two","Ceann amháin den dá cheann ar a laghad"],both:["You do both","Déanann tú an dá cheann"],
 sc:["You do this one","Déanann tú é seo"],opt:["You pick one option","Roghnaíonn tú rogha amháin"],
 facts:["Good to know","Eolas úsáideach"],
 foot:["Checked in December 2026 against the Department of Education's Junior Cycle rules and the NCCA assessment guidelines. Your teacher has the final word.","Seiceáilte i mí na Nollag 2026 le rialacha na Roinne Oideachais don tSraith Shóisearach agus le treoirlínte measúnaithe an CNCM. Is ag do mhúinteoir atá an focal scoir."]
};
function cba(){
 var S=CBA.SUBJECTS,U=CBA.U,group=st.group==="new"?"new":"old",year=st.year||"all",tk=read("yerra-cba");
 var cards=CSUB.filter(function(c){return(!c[6].only||c[6].only===group)&&(!st.only||st.mine[c[0]])}).map(function(c){
  var s=S[c[1]],o=c[6],irish=g&&Array.isArray(s.c[0].n),lg=g&&!irish?' lang="en"':"",t=function(v){return Array.isArray(v)?v[irish?1:0]:v};
  var tag=s.short?(s.c.length>1?CW.opt:CW.sc):group==="new"||s.rule?CW.both:s.must?0:CW.one;
  var parts=s.c.map(function(x,i){
   if(year!=="all"&&c[4][i].indexOf(year)<0)return"";
   var n=x.k.filter(function(_,j){return tk[c[1]+"-"+(i+1)+"-"+(j+1)]}).length,must=s.must===i+1;
   return'<div class="it"><h3><span class="no">'+(s.short?"":T(U.cba)+" "+(i+1)+" ")+"</span><span"+lg+">"+esc(t(x.n))+"</span></h3>"+
    (tag?"":'<p class="tag'+(must?" yes":"")+'">'+T(must?CW.must:CW.may)+"</p>")+
    "<p"+lg+">"+esc(t(x.t))+"</p><details><summary>"+T(X.more)+"</summary><div"+lg+"><p>"+esc(t(x.w))+"</p>"+ul(x.h.map(function(y){return esc(t(y))}))+"</div></details>"+
    (n?'<p class="tk">'+ticked(n,x.k.length)+"</p>":"")+"</div>"}).join("");
  if(!parts)return"";
  var to=group==="new"&&o.newTo||g&&o.ga||c[5];
  return'<article class="card" style="--c:'+c[2]+'"><div class="top"><h2>'+T(c[3])+"</h2>"+mineBox(c[0],T(c[3]))+"</div>"+
   (g&&!irish?'<p class="tag">'+T(X.en)+"</p>":"")+(tag?'<p class="tag yes">'+T(tag)+"</p>":"")+parts+
   '<p class="go">'+to.map(function(f,i){return'<a href="../'+f+(f==="junior-cycle-coding"?"/":"/#cba")+'">'+T(X.go)+(o.names?" ("+o.names[i]+")":"")+"</a>"}).join("")+"</p></article>"}).filter(Boolean);
 var facts=[T(U.intro)].concat(group==="new"?[T(U.r0)]:[T(U.r1),T(U.at)],[T(U.date),T(U.j1)+" "+U.lv[g].join(", ")+".",T(U.j2)]);
 return hero(T(CW.h),T(CW.p))+'<div class="hw"><div class="bar">'+seg("group",T(CW.who),CGROUPS,group)+seg("year",T(CW.year),CW.ys,year)+onlyBox()+"</div>"+
  grid(cards)+'<section class="facts"><h2>'+T(CW.facts)+"</h2>"+ul(facts)+'<p class="sm">'+T(CW.foot)+"</p></section></div>"}

/* ---------- AAC hub ---------- */
/* subject in yerra-aac.js, colour, name, English folder, Irish folder */
var ASUB=[
 ["biology","#127a63",["Biology","Bitheolaíocht"],"leaving-cert-biology","bitheolaiocht"],
 ["business","#c2412d",["Business","Gnó"],"leaving-cert-business","gno"],
 ["chemistry","#0e6a78",["Chemistry","Ceimic"],"leaving-cert-chemistry","ceimic"],
 ["construction","#a8641a",["Construction Technology","Teicneolaíocht Foirgníochta"],"leaving-cert-construction-5th-year","foirgniocht-5"],
 ["engineering","#4f5d75",["Engineering","Innealtóireacht"],"leaving-cert-engineering-5th-year","innealtoireacht-5"],
 ["geography","#2f7d32",["Geography","Tíreolaíocht"],"leaving-cert-geography-5th-year","tireolaiocht-ardteist-5"],
 ["lcw","#4a6b1e",["Life, Community and Work","Saol, Pobal agus Obair"],"life-community-and-work","fiontraiocht-5"],
 ["pe","#b03a5b",["Physical Education","Corpoideachas"],"leaving-cert-pe-5th-year","corpoideachas-5"],
 ["physics","#6545b8",["Physics","Fisic"],"leaving-cert-physics","fisic"]];
var AW={
 h:["AAC hub","Mol na gComhpháirteanna Breise Measúnaithe"],
 p:["All the Leaving Cert Additional Assessment Components in one place. See how much each one is worth, when it happens and what you hand in.","Comhpháirteanna Breise Measúnaithe uile na hArdteiste in aon áit amháin. Féach cé mhéad is fiú gach ceann, cathain a tharlaíonn sé agus cad a chuireann tú isteach."],
 who:["When do you sit the Leaving Cert?","Cathain a dhéanfaidh tú an Ardteist?"],later:["{y} or later","{y} nó níos déanaí"],
 dates:["Dates for the {y} Leaving Cert","Dátaí d'Ardteist {y}"],
 days:["{n} days left","{n} lá fágtha"],day:["1 day left","Lá amháin fágtha"],now:["Due today","Le cur isteach inniu"],over:["Date has passed","Tá an dáta thart"],
 due:["Give your report to your class teacher by the date shown. Your school may set an earlier one.","Tabhair do thuairisc do do mhúinteoir ranga faoin dáta atá luaite. Seans go socróidh an scoil dáta níos luaithe."],
 topic:["This year's topic","Topaic na bliana seo"],
 notyet:["These subjects have an AAC only from the {y} Leaving Cert: {s}. If you sit it before then, you do the older course, so ask your teacher about its coursework.","Ní bheidh Comhpháirt Bhreise Mheasúnaithe sna hábhair seo go dtí Ardteist {y}: {s}. Má dhéanann tú an Ardteist roimhe sin, déanann tú an seanchúrsa, mar sin fiafraigh de do mhúinteoir faoin obair chúrsa."],
 of:["of your marks","de do mharcanna"],
 rules:["Rules for every AAC","Rialacha do gach comhpháirt"],next:["Is your subject missing?","An bhfuil d'ábhar ar iarraidh?"],
 nextp:["Only subjects with a new course have an AAC. New courses are planned for September 2027 in Accounting, Agricultural Science, Computer Science, Design and Communication Graphics, History and Music. English will follow, in 2028 at the earliest. Until then, orals, projects and practical exams in the other subjects stay as they are.","Níl Comhpháirt Bhreise Mheasúnaithe ach sna hábhair a bhfuil cúrsa nua acu. Tá cúrsaí nua beartaithe do Mheán Fómhair 2027 sa Chuntasaíocht, san Eolaíocht Talmhaíochta, sa Ríomheolaíocht, sa Dearadh agus Grafaic Chumarsáide, sa Stair agus sa Cheol. Leanfaidh an Béarla iad, in 2028 ar a luaithe. Go dtí sin, fanfaidh na scrúduithe cainte, na tionscadail agus na scrúduithe praiticiúla sna hábhair eile mar atá siad."]
};
function fill(v,o){return T(v).replace(/\{(\w)\}/g,function(_,c){return o[c]})}
var MON=["Eanáir","Feabhra","Márta","Aibreán","Bealtaine","Meitheamh","Iúil","Lúnasa","Meán Fómhair","Deireadh Fómhair","Samhain","Nollaig"],MEN=["January","February","March","April","May","June","July","August","September","October","November","December"];
function when(iso){var p=iso.split("-");return +p[2]+" "+(g?MON:MEN)[p[1]-1]+" "+p[0]}
function left(iso){
 var p=iso.split("-"),d=new Date(),n=Math.round((Date.UTC(p[0],p[1]-1,p[2])-Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/864e5);
 return[n,n<0?T(AW.over):n===0?T(AW.now):n===1?T(AW.day):fill(AW.days,{n:n})]}
function aac(){
 var S=AAC.SUBJECTS,W=AAC.WORDS,tk=read("yerra-aac"),d=new Date(),today=[d.getFullYear(),("0"+(d.getMonth()+1)).slice(-2),("0"+d.getDate()).slice(-2)].join("-");
 var live=ASUB.filter(function(a){return S[a[0]].some(function(c){return c.brief&&today<=c.brief.until})}),y=live.length?S[live[0][0]][0].brief.year:0;
 var cur=y&&st.group!=="later",list=(cur?live:ASUB).slice(),h="";
 if(cur){
  list.sort(function(a,b){return S[a[0]][0].brief.due<S[b[0]][0].brief.due?-1:1});
  h='<section class="dates"><h2>'+fill(AW.dates,{y:y})+"</h2><ol>"+list.map(function(a){var b=S[a[0]][0].brief,l=left(b.due);return'<li'+(l[0]<0?' class="past"':"")+"><b>"+T(a[2])+"</b><span>"+when(b.due)+"</span><i>"+l[1]+"</i></li>"}).join("")+'</ol><p class="sm">'+T(AW.due)+"</p></section>"}
 var cards=list.filter(function(a){return!st.only||st.mine[a[0]]}).map(function(a){
  return'<article class="card" style="--c:'+a[1]+'"><div class="top"><h2>'+T(a[2])+"</h2>"+mineBox(a[0],T(a[2]))+"</div>"+
   S[a[0]].map(function(c,i){
    var m=tk[a[0]]||{},n=c.ticks.filter(function(_,j){return m[i+"."+j]}).length;
    return'<div class="it"><h3>'+T(c.name)+'</h3><p class="tag yes">'+c.pct+"% "+T(AW.of)+"</p>"+
     (cur?"<p><b>"+T(AW.topic)+":</b> "+T(c.brief.theme)+"</p>":ul(c.when.map(T)))+
     "<details><summary>"+T(X.more)+"</summary><div>"+c.what.map(function(x){return"<p>"+T(x)+"</p>"}).join("")+ul(c.hand.map(T))+"</div></details>"+
     (n?'<p class="tk">'+ticked(n,c.ticks.length)+"</p>":"")+"</div>"}).join("")+
   '<p class="go"><a href="../'+a[g?4:3]+'/#aac">'+T(X.go)+"</a></p></article>"});
 var rest=ASUB.filter(function(a){return live.indexOf(a)<0}).map(function(a){return T(a[2])});
 return hero(T(AW.h),T(AW.p))+'<div class="hw"><p class="lead">'+T(W.intro)+'</p><div class="bar">'+
  (y?seg("group",T(AW.who),[["now",String(y)],["later",fill(AW.later,{y:y+1})]],cur?"now":"later"):"")+onlyBox()+"</div>"+h+grid(cards)+
  (cur?'<p class="note">'+fill(AW.notyet,{y:y+1,s:rest.join("; ")})+"</p>":"")+
  '<section class="facts"><h2>'+T(AW.rules)+"</h2>"+ul(AAC.RULES.map(T))+"<h2>"+T(AW.next)+"</h2><p>"+T(AW.nextp)+'</p><p><a href="https://www.examinations.ie/scr/" target="_blank" rel="noopener">'+T(W.sec)+'</a></p><p class="sm">'+T(W.check)+"</p></section></div>"}

function render(){box.innerHTML=CBA?cba():aac()}
box.addEventListener("change",function(e){
 var t=e.target,q;
 if(t.dataset.mine){if(t.checked)st.mine[t.dataset.mine]=1;else delete st.mine[t.dataset.mine];q='[data-mine="'+t.dataset.mine+'"]'}
 else if("only"in t.dataset){st.only=t.checked?1:0;q="[data-only]"}
 else{st[t.name]=t.value;q='[name="'+t.name+'"]:checked'}
 save();
 if(t.dataset.mine&&!st.only)return;
 render();var f=box.querySelector(q)||box.querySelector("[data-only]");if(f)f.focus()});
/* Ticks made on a subject page show when the student comes back */
addEventListener("pageshow",function(e){if(e.persisted)render()});
var css=document.createElement("style");
css.textContent="#hub{--line:light-dark(#cfdcdf,#2a4046);--soft:light-dark(#4f6369,#a5bac0);--card:light-dark(#f5f9fa,#132226);--link:light-dark(#0b5563,#7fd3e0)}"+
".hw{max-width:1240px;margin:0 auto;padding-inline:max(16px,4vw)}.hh{background:light-dark(#10343d,#0b262d);color:#fff;padding-block:clamp(26px,4vw,44px)}.hh p{color:#d3e6ea;margin:12px 0 0;max-width:62ch}"+
"#hub h1,#hub h2{font-family:Fredoka,Lexend,system-ui,sans-serif;font-weight:600;line-height:1.12;margin:0;text-wrap:balance}#hub h1{font-size:clamp(32px,5vw,50px)}#hub h2{font-size:26px}#hub h3{font-size:18px;line-height:1.3;margin:0 0 6px}"+
"#hub p{margin:0 0 8px;max-width:75ch}#hub .hh p{margin-top:12px}#hub ul{margin:0 0 8px;padding-left:22px;max-width:75ch}#hub li{margin:4px 0}#hub .lead{margin-top:22px}"+
"#hub a{color:var(--link)}#hub :focus-visible{outline:3px solid #ffc83d;outline-offset:2px}"+
".bar{display:flex;flex-wrap:wrap;gap:16px 32px;align-items:flex-end;margin:22px 0}.seg{border:0;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:8px}.seg legend{font-weight:700;padding:0;margin-bottom:8px}"+
".seg label{position:relative;display:flex}.seg input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}.seg span{border:2px solid var(--line);border-radius:22px;padding:8px 16px;min-height:44px;display:flex;align-items:center}.seg label:hover span{border-color:var(--link)}.seg input:checked+span{background:#ffc83d;border-color:#ffc83d;color:#14201b;font-weight:600}.seg input:focus-visible+span{outline:3px solid var(--link);outline-offset:2px}"+
".only,.my{display:flex;align-items:center;gap:8px;min-height:44px;cursor:pointer}.only input,.my input{width:22px;height:22px;margin:0;flex:none;accent-color:#0e6a78}.my{flex:none;font-size:15px}"+
".cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,350px),1fr));gap:20px}.card{display:flex;flex-direction:column;border:1px solid var(--line);border-top:8px solid var(--c);border-radius:14px;background:var(--card);padding:12px 18px 16px}.card .top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:6px}.card .top h2{padding-top:8px;font-size:24px}"+
".it{border-top:1px solid var(--line);padding:14px 0 8px}.it .no{color:var(--soft)}#hub .tag{align-self:flex-start;display:table;font-size:15px;font-weight:600;border:1px solid var(--line);border-radius:8px;padding:3px 10px;margin:2px 0 10px}#hub .tag.yes{background:light-dark(#fff0c2,#4a3a0c);border-color:light-dark(#e6bf4a,#80671f)}"+
".it summary{cursor:pointer;min-height:44px;display:list-item;padding:9px 0;color:var(--link);font-weight:600}#hub .tk{color:var(--soft);font-size:15px}"+
"#hub .go{margin:auto 0 0;padding-top:12px;display:flex;flex-wrap:wrap;gap:8px}#hub .go a{display:inline-flex;align-items:center;min-height:44px;padding:8px 16px;border-radius:22px;background:#0e5563;color:#fff;text-decoration:none;font-weight:600}#hub .go a:hover{background:#0a4350}"+
".dates{margin:0 0 24px}.dates ol{list-style:none;margin:12px 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}#hub .dates li{margin:0;border:1px solid var(--line);border-left:6px solid #ffc83d;border-radius:10px;padding:12px 14px;background:var(--card)}.dates li>*{display:block}.dates i{font-style:normal;color:var(--soft);font-size:15px}.dates .past{border-left-color:var(--line)!important}"+
"#hub .note,#hub .empty{margin:22px 0}.facts{margin:34px 0 0;border-top:1px solid var(--line);padding:24px 0 44px}#hub .facts h2{margin:0 0 10px}#hub .facts ul+h2{margin-top:26px}#hub .sm{color:var(--soft);font-size:15px}";
document.head.append(css);
render();
})();

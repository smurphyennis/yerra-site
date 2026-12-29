/* "Your AAC": the Additional Assessment Components panel on the home screen of
   the redeveloped Leaving Cert subjects, in English and Irish.
   PAGES says which subject each folder is. SUBJECTS holds the wording: every
   piece of text is [English, Irish]. A page's address with #aac opens the panel.
   Ticks are saved in the browser under "yerra-aac" and are shared by the English
   and Irish pages of a subject.
   "own" lists yerra.ie tutorials to show under "Topics here that help".
   "res" lists free resources by other people: [link, title, who made it, type and
   note]. A page's 2027-only ones can carry a year as a fifth item, which hides
   them after that brief's "until" date. Computer Science and History have ordinary
   coursework and no AAC, so they sit apart in COURSEWORK and stay out of the AAC hub.
   Each year: check every "res" link, and update the "brief" part (theme, dates, "until") when the State
   Examinations Commission (SEC) publishes the new brief. After "until" the old
   brief hides itself. Another subject also needs this file's script tag added
   to its index.html before yerra-links.js. */
(function(){
var PAGES={
"leaving-cert-biology":"biology","bitheolaiocht":"biology",
"leaving-cert-chemistry":"chemistry","ceimic":"chemistry",
"leaving-cert-physics":"physics","fisic":"physics",
"leaving-cert-business":"business","gno":"business",
"leaving-cert-geography-5th-year":"geography","tireolaiocht-ardteist-5":"geography",
"leaving-cert-construction-5th-year":"construction","foirgniocht-5":"construction",
"leaving-cert-engineering-5th-year":"engineering","innealtoireacht-5":"engineering",
"leaving-cert-pe-5th-year":"pe","corpoideachas-5":"pe",
"leaving-cert-enterprise-5th-year":"lcw","life-community-and-work":"lcw","fiontraiocht-5":"lcw",
"leaving-cert-history":"history","stair-ardteist":"history",
"leaving-cert-computer-science":"cs","riomheolaiocht":"cs"};

var CO="https://curriculumonline.ie/getmedia/",SEC="https://www.examinations.ie/docs/viewer.php?q=";

var YT="https://www.youtube.com/watch?v=";
/* Resources that suit more than one subject */
var MASTER=["https://instituteofeducation.ie/app/uploads/2026/01/In_Practice_Investigation_Masterclass_Jan-2026.pdf",["Guide to the science investigations","Treoir d'fhiosrúcháin na heolaíochta"],"The Institute of Education",["Guide (PDF). The steps, the seven headings and where the marks go, for the 2027 briefs.","Treoir (PDF). Na céimeanna, na seacht gceannteideal agus cá dtéann na marcanna, do threoracha 2027."],2027],
REFS=[YT+"xBnyjxWSzfM",["How to add references in Word","Conas tagairtí a chur isteach in Word"],"DrM@KCK",["Video, 6 minutes.","Físeán, 6 nóiméad."]],
DESIGN=["https://www.teachengineering.org/populartopics/designprocess",["The engineering design process","An próiseas dearaidh innealtóireachta"],"TeachEngineering",["Web page. Each step from the problem to testing and improving. It is American, so use your own brief for the rules.","Leathanach gréasáin. Gach céim ón bhfadhb go dtí an tástáil agus an feabhsú. Is suíomh Meiriceánach é, mar sin lean do threoir féin le haghaidh na rialacha."]];

/* Rules that are the same for every subject */
var OWN=["The work must be your own. Your teacher has to be satisfied that you did it, so show them your progress often. They can give general advice, but they can't correct or rewrite your work.",
"Ní mór gur leatsa féin an obair. Caithfidh do mhúinteoir a bheith sásta gur tusa a rinne í, mar sin taispeáin do dhul chun cinn dóibh go minic. Is féidir leo comhairle ghinearálta a thabhairt, ach ní féidir leo do chuid oibre a cheartú ná a athscríobh."],
AI=["If you use AI, say so in your references: the tool, the date, what you used it for, and the link or prompt. AI work that you don't admit to counts as plagiarism, and you could lose your result. Check the brief for this year's rule.",
"Má úsáideann tú intleacht shaorga (IS), abair é sin i do thagairtí: an uirlis, an dáta, cad chuige ar úsáid tú í, agus an nasc nó an leid. Is bradaíl é obair IS a úsáid gan é a admháil, agus d'fhéadfá do thoradh a chailleadh. Seiceáil riail na bliana seo sa treoir."],
SAVE=["Keep a copy of your work in two places, and note each source on the day you use it.",
"Coinnigh cóip de do chuid oibre in dhá áit, agus scríobh síos gach foinse an lá a úsáideann tú í."];

/* Irish pages of the four subjects that the report names */
var BONUS=["",'Má dhéanann tú an t-ábhar trí Ghaeilge, tá marcanna bónais ar fáil don chomhpháirt seo freisin, ó Ardteist 2027 ar aghaidh. <a href="https://tuairisc.ie/marcanna-bonais-le-tabhairt-do-dhaltai-ardteiste-a-dheanann-tograi-measunaithe-breise-i-ngaeilge/" target="_blank" rel="noopener">Léigh faoi ar Tuairisc.ie</a>'];

/* Biology, Chemistry and Physics share one kind of investigation */
function science(o){return{pct:40,name:o.name,
what:[["A science investigation that you plan and carry out yourself, on a topic set by the State Examinations Commission (SEC). It is worth 40% (200 marks). The written exam is worth the other 60%.",
"Fiosrúchán eolaíochta a phleanálann agus a dhéanann tú féin, ar thopaic a leagann Coimisiún na Scrúduithe Stáit (CSS) síos. Is fiú 40% é (200 marc). Is fiú an 60% eile an scrúdú scríofa."],
["Everyone gets the same brief, at Higher and Ordinary Level. It takes about 20 hours.",
"Faigheann gach duine an treoir chéanna, ag an Ardleibhéal agus ag an nGnáthleibhéal. Tógann sé thart ar 20 uair an chloig."]],
brief:o.brief,
when:[["The brief comes out in the second term of 5th Year. You hand in the report in 6th Year, by the date in the brief.",
"Foilsítear an treoir sa dara téarma den 5ú Bliain. Cuireann tú an tuairisc isteach sa 6ú Bliain, faoin dáta atá sa treoir."]],
hand:[["One digital report (PDF), with the SEC cover page first. You give it to your class teacher.",
"Tuairisc dhigiteach amháin (PDF), agus leathanach clúdaigh CSS ar dtús. Tugann tú do do mhúinteoir ranga í."],
["At most 1,500 words. References, data tables, formulas and labels don't count.",
"1,500 focal ar a mhéad. Ní chuirtear tagairtí, táblaí sonraí, foirmlí ná lipéid san áireamh."],
["At most 20 images, and no videos.","20 íomhá ar a mhéad, agus gan aon fhíseán."],
["Seven sections: Title and Introduction; Background Research; Designing and Planning; Conducting the Experiment; Data and Data Analysis; Conclusions; References.",
"Seacht gcuid: Teideal agus Réamhrá; Taighde Cúlra; Dearadh agus Pleanáil; An Turgnamh a Dhéanamh; Sonraí agus Anailís ar Shonraí; Conclúidí; Tagairtí."],
["Your investigative log is for you. You don't hand it in, but show it to your teacher.",
"Is duitse an loga fiosrúcháin. Ní chuireann tú isteach é, ach taispeáin do do mhúinteoir é."]],
marks:[[["Title, introduction, background research, references","Teideal, réamhrá, taighde cúlra, tagairtí"],50],
[["Designing, planning and doing the experiment","An turgnamh a dhearadh, a phleanáil agus a dhéanamh"],50],
[["Data, analysis and conclusions","Sonraí, anailís agus conclúidí"],50],
[["Scientific literacy, all through the report","Litearthacht eolaíochta, tríd an tuairisc ar fad"],50]],
marksNote:["These are the marks in the 2027 brief.","Seo iad na marcanna i dtreoir 2027."],
steps:[[["Read the brief","Léigh an treoir"],["1 to 2 hours","1 go 2 uair"],["Underline what you must do. Note what you know already and what interests you. Start your log.","Cuir líne faoi na rudaí nach mór duit a dhéanamh. Scríobh síos a bhfuil ar eolas agat cheana agus a gcuireann tú spéis ann. Tosaigh do loga."]],
[["Do background research","Déan taighde cúlra"],["2 to 3 hours","2 go 3 uair"],["Use a few good sources. Find the science behind your topic, and how it matters to people. Then write a question and a hypothesis that you can test.","Úsáid roinnt foinsí maithe. Faigh an eolaíocht atá taobh thiar de do thopaic, agus an tábhacht atá léi do dhaoine. Ansin scríobh ceist agus hipitéis ar féidir leat í a thástáil."]],
[["Design your experiment","Dear do thurgnamh"],["2 to 3 hours","2 go 3 uair"],["Pick one thing to change, one to measure, and list what stays the same. Decide how many times to repeat it. Write down the risks. You can talk it over with others, but the design must be yours.","Roghnaigh rud amháin le hathrú, rud amháin le tomhas, agus déan liosta de na rudaí a fhanann mar an gcéanna. Socraigh cé mhéad uair a dhéanfaidh tú arís é. Scríobh síos na rioscaí. Is féidir leat é a phlé le daoine eile, ach ní mór gur leatsa an dearadh."]],
[["Do the experiment","Déan an turgnamh"],["1 to 2 hours in the lab each time","1 go 2 uair sa tsaotharlann gach uair"],["Your teacher must be there. A classmate can help you hold equipment. Record every result straight away, even the odd ones, and take photos.","Ní mór do mhúinteoir a bheith i láthair. Is féidir le comhscoláire cabhrú leat trealamh a láimhseáil. Scríobh síos gach toradh láithreach, fiú na cinn aisteacha, agus tóg grianghraif."]],
[["Analyse and conclude","Déan anailís agus tar ar chonclúid"],["1 to 2 hours","1 go 2 uair"],["Draw a graph, find the pattern and explain it with science. Say if your hypothesis was right, what the main errors were and what you would change.","Tarraing graf, aimsigh an patrún agus mínigh é leis an eolaíocht. Abair an raibh do hipitéis ceart, cad iad na príomhearráidí agus cad a d'athrófá."]],
[["Finish the report","Críochnaigh an tuairisc"],["Up to 4 hours","Suas le 4 huaire"],["Use the seven headings. Cut it to 1,500 words, check every reference, make the PDF and read it all once more.","Úsáid na seacht gceannteideal. Gearr síos go 1,500 focal í, seiceáil gach tagairt, déan an PDF agus léigh ar fad arís í."]]],
tips:[["A simple experiment done carefully beats a clever one that doesn't work. Try it out first.","Is fearr turgnamh simplí a dhéantar go cúramach ná ceann cliste nach n-oibríonn. Bain triail as ar dtús."],
["Results you didn't expect are fine. Explain them honestly and you can still get good marks for your analysis.","Tá torthaí nach raibh tú ag súil leo ceart go leor. Mínigh go macánta iad agus is féidir marcanna maithe a fháil don anailís."],
["Join it all up: your research leads to your question, your question to your experiment, and your conclusion goes back to the question.","Ceangail gach rud le chéile: leanann do cheist ó do chuid taighde, leanann do thurgnamh ó do cheist, agus filleann do chonclúid ar an gceist."],
["Say why it matters to people, and link it to the work of scientists.","Abair cén tábhacht atá leis do dhaoine, agus ceangail le hobair eolaithe é."],OWN,AI],
ticks:[["I have read the brief and started my log","Léigh mé an treoir agus thosaigh mé mo loga"],["I have a question and a hypothesis I can test","Tá ceist agus hipitéis in-tástáilte agam"],["My teacher has seen my plan","Chonaic mo mhúinteoir mo phlean"],["I have done my experiment and repeated it","Rinne mé mo thurgnamh agus rinne mé arís é"],["I have a graph and I have explained the pattern","Tá graf agam agus mhínigh mé an patrún"],["I have written about errors and improvements","Scríobh mé faoi earráidí agus feabhsuithe"],["My report has all seven sections and at most 1,500 words","Tá na seacht gcuid i mo thuairisc agus 1,500 focal ar a mhéad"],["All sources, and any AI, are in my references","Tá gach foinse, agus aon úsáid a bhain mé as IS, sna tagairtí"],["I have given the PDF to my teacher","Thug mé an PDF do mo mhúinteoir"]],
topics:o.topics,res:[MASTER].concat(o.res,[REFS]),links:o.links}}

var SUBJECTS={
biology:[science({name:["Biology in Practice Investigation","Fiosrúchán Bitheolaíochta i gCleachtas"],
brief:{year:2027,due:"2027-02-26",until:"2027-06-30",theme:["Membranes, osmosis and food preservation. You investigate one or more things that matter here, such as temperature, concentration gradient or surface area.","Seicní, osmóis agus caomhnú bia. Fiosraíonn tú rud amháin nó níos mó a bhaineann leis seo, mar shampla teocht, grádán tiúchana nó achar dromchla."]},
topics:["investigating","nature"],
res:[["https://barebones.ie/leaving-cert-biology/investigating-in-science/the-biology-in-practice-investigation/",["Notes on the Biology investigation","Nótaí ar an bhfiosrúchán Bitheolaíochta"],"barebones",["Web page. Clear notes on the 2027 brief, section by section. You don't need an account to read them.","Leathanach gréasáin. Nótaí soiléire ar threoir 2027, cuid ar chuid. Ní gá cuntas a bheith agat chun iad a léamh."],2027],
[YT+"3XQY6lF32Cc",["Biology in Practice AAC","Comhpháirt Bitheolaíocht i gCleachtas"],"DrM@KCK",["Video, 24 minutes. A teacher's talk on the AAC.","Físeán, 24 nóiméad. Caint ó mhúinteoir faoin gcomhpháirt."]],
[YT+"0-zUmoOj6ko",["Biology investigation: the experiment","Fiosrúchán Bitheolaíochta: an turgnamh"],"The Institute of Education",["Video, 30 minutes, with Róisín Doyle.","Físeán, 30 nóiméad, le Róisín Doyle."]]],
links:[[SEC+"7b87644280731ea78cad6d9b87c5a1890e6041bf",["The 2027 brief (SEC)","Treoir 2027 (CSS, as Béarla)"],2027],[[CO+"fc6493fa-f5d7-4c8e-9c82-3fcd268ce1ba/AAC_Guidelines_Biology_Final.pdf","https://www.curriculumonline.ie/getmedia/65f42508-63d6-4d50-b5cd-f9c7f9f20ff6/AAC_Guidelines_Biology_Final_GA_1.pdf"],["Guidelines for the investigation (NCCA)","Treoirlínte don fhiosrúchán (CNCM)"]]]})],

chemistry:[science({name:["Chemistry in Practice Investigation","Fiosrúchán Ceimice i gCleachtas"],
brief:{year:2027,due:"2027-04-23",until:"2027-06-30",theme:["Controlling the rate of chemical reactions, and why that matters for health, sustainability and technology. Things that affect the rate include concentration, surface area, temperature, pressure and catalysts.","Ráta imoibrithe ceimiceacha a rialú, agus an tábhacht atá leis sin don tsláinte, don inbhuanaitheacht agus don teicneolaíocht. I measc na rudaí a théann i bhfeidhm ar an ráta tá tiúchan, achar dromchla, teocht, brú agus catalaígh."]},
topics:["investigating","nature","rates","rategraphs","catalysts"],
res:[[YT+"NezLSHCAQj4",["Chemistry in Practice AAC","Comhpháirt Ceimic i gCleachtas"],"DrM@KCK",["Video, 17 minutes. A teacher's talk on the AAC.","Físeán, 17 nóiméad. Caint ó mhúinteoir faoin gcomhpháirt."]],
["https://edu.rsc.org/download?ac=505513",["Investigating rates of reaction on screen","Rátaí imoibrithe a fhiosrú ar scáileán"],"Royal Society of Chemistry",["Activity (download). Practise collecting data, drawing the graph and explaining it. It is practice only: your own investigation needs your own experiment.","Gníomhaíocht (íoslódáil). Cleacht sonraí a bhailiú, an graf a tharraingt agus é a mhíniú. Níl ann ach cleachtadh: teastaíonn do thurgnamh féin ón bhfiosrúchán."]]],
links:[[[CO+"fbcaa25e-596b-4269-a9ed-cdfcd281ee9c/AAC_Guidelines_Chemistry_Final.pdf",CO+"1cb1fc8f-0b88-46c8-831c-af15e09bba54/AAC_Guidelines_Chemistry_Final_GA.pdf"],["Guidelines for the investigation (NCCA)","Treoirlínte don fhiosrúchán (CNCM)"]]]})],

physics:[science({name:["Physics in Practice Investigation","Fiosrúchán Fisice i gCleachtas"],
brief:{year:2027,due:"2026-12-11",until:"2027-06-30",theme:["Domestic sustainability: energy sources, energy use and energy losses in a home. The aim is a comfortable home that needs less energy.","Inbhuanaitheacht sa bhaile: foinsí fuinnimh, úsáid fuinnimh agus caillteanais fuinnimh i dteach. Is é an aidhm teach compordach a bhfuil níos lú fuinnimh ag teastáil uaidh."]},
topics:["investigating","nature","transfer","heatcapacity"],
res:[["https://phyphox.org/",["phyphox: your phone as a physics lab","phyphox: do ghuthán mar shaotharlann fisice"],"RWTH Aachen University",["Free app. It uses the sensors in your phone to take measurements. Ask your teacher before you use it for your investigation.","Aip saor in aisce. Úsáideann sí na braiteoirí i do ghuthán chun tomhais a dhéanamh. Fiafraigh de do mhúinteoir sula n-úsáideann tú í don fhiosrúchán."]]],
links:[[SEC+"6b3c0a2e43b00815830cdb979f80156798661d5a",["The 2027 brief (SEC)","Treoir 2027 (CSS, as Béarla)"],2027],[["https://www.curriculumonline.ie/getmedia/661fe09e-2b93-4f55-b548-ff87d7e38331/AAC_Guidelines_Physics_Final.pdf","https://www.curriculumonline.ie/getmedia/438c6207-066e-4522-8a88-79aa43b7afe1/AAC_Guidelines_Physics_Final_GA.pdf"],["Guidelines for the investigation (NCCA)","Treoirlínte don fhiosrúchán (CNCM)"]]]})],

business:[{pct:40,name:["Business Alive Investigative Study","Staidéar Imscrúdaitheach, Gnó Beo"],
what:[["You research a business question of your own, on a theme set by the State Examinations Commission (SEC). It is worth 40% (200 marks). The written exam is worth the other 60%.","Déanann tú taighde ar cheist ghnó de do chuid féin, ar théama a leagann Coimisiún na Scrúduithe Stáit (CSS) síos. Is fiú 40% é (200 marc). Is fiú an 60% eile an scrúdú scríofa."],
["It takes up to 20 hours. Everyone gets the same brief, and it is marked at the level you sit in the exam.","Tógann sé suas le 20 uair an chloig. Faigheann gach duine an treoir chéanna, agus marcáiltear é ag an leibhéal a dhéanann tú sa scrúdú."]],
brief:{year:2027,due:"2027-03-12",until:"2027-06-30",theme:["Digitalisation as a driver of productivity. You investigate how a work practice that uses digital technology affects either employers or employees.","An digitiú mar spreagadh don táirgiúlacht. Fiosraíonn tú an tionchar atá ag cleachtas oibre a úsáideann teicneolaíocht dhigiteach ar fhostóirí nó ar fhostaithe."]},
when:[["The brief comes out in the second term of 5th Year. You hand in the report in 6th Year, by the date in the brief.","Foilsítear an treoir sa dara téarma den 5ú Bliain. Cuireann tú an tuairisc isteach sa 6ú Bliain, faoin dáta atá sa treoir."]],
hand:[["One digital report, given to your class teacher.","Tuairisc dhigiteach amháin, a thugann tú do do mhúinteoir ranga."],
["At most 1,500 words. References, tables, graphs and labels don't count.","1,500 focal ar a mhéad. Ní chuirtear tagairtí, táblaí, graif ná lipéid san áireamh."],
["At most 10 images, each with a label such as Figure 1.","10 n-íomhá ar a mhéad, agus lipéad ar nós Fíor 1 ar gach ceann."],
["In the 2027 brief: Introduction (about 200 words); Investigation and Findings (400); Analysis and Evaluation (600); Conclusions (300); References.","I dtreoir 2027: Réamhrá (thart ar 200 focal); Imscrúdú agus Torthaí (400); Anailís agus Meastóireacht (600); Conclúidí (300); Tagairtí."]],
marks:[[["Introduction","Réamhrá"],20],[["Investigation, findings, analysis and evaluation","Imscrúdú, torthaí, anailís agus meastóireacht"],100],[["Conclusions","Conclúidí"],30],[["How well it all fits together","Cé chomh maith is a thagann sé ar fad le chéile"],50]],
marksNote:["These are the marks in the 2027 brief.","Seo iad na marcanna i dtreoir 2027."],
steps:[[["Get started","Cuir tús leis"],["2 to 3 hours","2 go 3 uair"],["Read about the theme. Ask what you know already and what you want to find out.","Léigh faoin téama. Fiafraigh díot féin cad atá ar eolas agat cheana agus cad ba mhaith leat a fháil amach."]],
[["Write your research question","Scríobh do cheist taighde"],["1 to 2 hours","1 go 2 uair"],["Make it narrow enough to answer in 1,500 words. Talk it over with your teacher. You can change it a little later.","Bíodh sí cúng go leor le freagairt in 1,500 focal. Pléigh le do mhúinteoir í. Is féidir leat í a athrú beagán níos déanaí."]],
[["Make a plan","Déan plean"],["1 to 2 hours","1 go 2 uair"],["List your aims, jobs, dates, what you need and what could go wrong. You don't hand in the plan, but you write about it in the report.","Déan liosta de na haidhmeanna, na tascanna, na dátaí, na rudaí a theastaíonn uait agus a bhféadfadh dul mícheart. Ní chuireann tú an plean isteach, ach scríobhann tú faoi sa tuairisc."]],
[["Gather and analyse data","Bailigh sonraí agus déan anailís orthu"],["6 to 8 hours","6 go 8 n-uaire"],["Use your own survey or interview, or published sources, or both. Look for more than one point of view. Find patterns, and judge how far you can trust each source.","Úsáid suirbhé nó agallamh de do chuid féin, nó foinsí foilsithe, nó iad araon. Lorg níos mó ná dearcadh amháin. Aimsigh patrúin, agus meas cé chomh hiontaofa is atá gach foinse."]],
[["Draw conclusions","Tar ar chonclúidí"],["1 to 2 hours","1 go 2 uair"],["Answer your question using your evidence. Link it to the course and to business in the news. Say how your own view changed.","Freagair do cheist le do chuid fianaise. Ceangail í leis an gcúrsa agus le gnó sa nuacht. Abair conas a d'athraigh do dhearcadh féin."]],
[["Finish the report","Críochnaigh an tuairisc"],["2 to 3 hours","2 go 3 uair"],["Follow the headings in the brief. Say what went well, what was hard and what you changed.","Lean na ceannteidil sa treoir. Abair cad a d'éirigh go maith, cad a bhí deacair agus cad a d'athraigh tú."]]],
tips:[["Half of the marks are for finding and judging evidence, so give that part most of your time.","Tá leath na marcanna ag dul don fhianaise a aimsiú agus a mheas, mar sin caith an chuid is mó de do chuid ama air sin."],
["Say what your research can't show. A survey of 10 friends is a start, but it has limits.","Abair cad nach féidir le do thaighde a léiriú. Is tús é suirbhé ar 10 gcara, ach tá teorainneacha leis."],
["Use a graph or table only when it helps to answer your question.","Ná húsáid graf ná tábla ach nuair a chabhraíonn sé le do cheist a fhreagairt."],SAVE,OWN,AI],
ticks:[["I have read the brief","Léigh mé an treoir"],["My research question is clear and my teacher has seen it","Tá mo cheist taighde soiléir agus chonaic mo mhúinteoir í"],["I have a plan with dates","Tá plean le dátaí agam"],["I have more than one kind of source","Tá níos mó ná cineál amháin foinse agam"],["I have said how far each source can be trusted","Dúirt mé cé chomh hiontaofa is atá gach foinse"],["My conclusion answers my question","Freagraíonn mo chonclúid mo cheist"],["I am within the limits for words and images","Tá mé laistigh de na teorainneacha focal agus íomhánna"],["All sources, and any AI, are in my references","Tá gach foinse, agus aon úsáid a bhain mé as IS, sna tagairtí"],["I have given the report to my teacher","Thug mé an tuairisc do mo mhúinteoir"]],
topics:["questions","project","presenting","research"],
res:[["https://www.cso.ie/en/interactivezone/learningresources/schoolresources/leavingcertbusinessaliveinvestigativestudy/",["Statistics for your Business Alive study","Staitisticí do do staidéar Gnó Beo"],"Central Statistics Office (CSO)",["Data. Irish figures picked out for the 2027 study, and a source you can trust.","Sonraí. Figiúirí Éireannacha a roghnaíodh do staidéar 2027, agus foinse iontaofa."],2027],
["https://bizteach.ie/business-alive/step-by-step-guide/",["Step-by-step guide to the 2027 study","Treoir chéim ar chéim do staidéar 2027"],"BizTeach",["Web page. The guide is free to read. The site also sells a toolkit, which you don't need.","Leathanach gréasáin. Tá an treoir saor in aisce le léamh. Díolann an suíomh pacáiste uirlisí freisin, ach ní gá duit é."],2027],
[YT+"WaHmLGDOnG0",["Section 1: Introduction","Cuid 1: Réamhrá"],"Jason Ryan",["Video, 7 minutes.","Físeán, 7 nóiméad."]],
[YT+"kiXzRZNxhjg",["Section 2: Investigation and findings","Cuid 2: Imscrúdú agus torthaí"],"Jason Ryan",["Video, 7 minutes.","Físeán, 7 nóiméad."]],
[YT+"Km3oxv1lGNI",["Section 3: Analysis and evaluation","Cuid 3: Anailís agus meastóireacht"],"Jason Ryan",["Video, 8 minutes.","Físeán, 8 nóiméad."]]],
links:[[SEC+"db4ef45cb5bbe9d0b115a50e2bb747e53406fa27",["The 2027 brief (SEC)","Treoir 2027 (CSS, as Béarla)"],2027],[["https://www.curriculumonline.ie/getmedia/875b16f7-be29-4fc0-acec-42eefcb88f75/AAC_Guidelines_LCBusiness_November-2024_EN.pdf","https://oide.ie/ga/post-primary-news/treoirlinte-chun-tacu-le-cur-i-gcrich-an-staideir-imscrudaithigh-gno-beo-gno-na-hardteistimeireachta/"],["Guidelines for the study (NCCA)","Treoirlínte don staidéar (Oide)"]]]}],

geography:[{pct:40,name:["Applied Geography Project","Tionscadal Tíreolaíochta Feidhmí"],
what:[["You ask a geographical question, collect evidence and write a report, on a brief set by the State Examinations Commission (SEC). It is worth 40%. The written exam is worth the other 60%.","Cuireann tú ceist thíreolaíoch, bailíonn tú fianaise agus scríobhann tú tuairisc, ar threoir a leagann Coimisiún na Scrúduithe Stáit (CSS) síos. Is fiú 40% é. Is fiú an 60% eile an scrúdú scríofa."],
["It takes up to 20 hours. Your evidence can come from fieldwork or from desk research.","Tógann sé suas le 20 uair an chloig. Is féidir an fhianaise a fháil ó obair allamuigh nó ó thaighde deisce."]],
when:[["The brief comes out in the second term of 5th Year. It gives the finishing date.","Foilsítear an treoir sa dara téarma den 5ú Bliain. Tá an dáta críochnaithe inti."],
["The first students to do it sit the Leaving Cert in 2028. Students sitting it in 2027 do the older Geographical Investigation instead.","Is iad na daltaí a dhéanfaidh an Ardteist in 2028 an chéad ghrúpa a dhéanfaidh é. Déanann daltaí 2027 an seanImscrúdú Tíreolaíochta ina ionad."]],
hand:[["One digital report of your own. The brief sets the headings, the number of words and the number of images.","Tuairisc dhigiteach amháin de do chuid féin. Leagann an treoir síos na ceannteidil, líon na bhfocal agus líon na n-íomhánna."],
["Graphs, maps, tables, sketches and photos are allowed. The reference list doesn't count in the words.","Ceadaítear graif, léarscáileanna, táblaí, sceitsí agus grianghraif. Ní chuirtear liosta na dtagairtí san áireamh sna focail."],
["Your inquiry log is for you. You don't hand it in, but your teacher will look at it.","Is duitse an loga fiosrúcháin. Ní chuireann tú isteach é, ach féachfaidh do mhúinteoir air."]],
steps:[[["Think about the brief","Machnaigh ar an treoir"],["Up to 1 hour","Suas le 1 uair"],["Find the key words. Note places and issues near you that fit.","Aimsigh na heochairfhocail. Scríobh síos áiteanna agus ceisteanna in aice leat a oireann."]],
[["Write your inquiry question","Ceap do cheist fiosrúcháin"],["3 to 4 hours","3 go 4 huaire"],["Read a little first. Make the question small enough to answer with evidence you can really get.","Léigh beagán ar dtús. Bíodh an cheist beag go leor le freagairt le fianaise is féidir leat a fháil i ndáiríre."]],
[["Plan your evidence","Pleanáil do chuid fianaise"],["2 to 3 hours","2 go 3 uair"],["Choose fieldwork, desk research or both. Decide what to measure, where, when and how. Check permission and safety.","Roghnaigh obair allamuigh, taighde deisce nó iad araon. Socraigh cad a thomhaisfidh tú, cén áit, cathain agus conas. Seiceáil cead agus sábháilteacht."]],
[["Collect your evidence","Bailigh do chuid fianaise"],["6 to 8 hours","6 go 8 n-uaire"],["Record places, dates and times. Take photos and make sketches as you go.","Scríobh síos áiteanna, dátaí agus amanna. Tóg grianghraif agus déan sceitsí de réir mar a théann tú ar aghaidh."]],
[["Analyse and present it","Déan anailís agus cuir i láthair í"],["2 to 3 hours","2 go 3 uair"],["Choose the right graph or map for your data. Explain the pattern, not just the numbers.","Roghnaigh an graf nó an léarscáil cheart do do chuid sonraí. Mínigh an patrún, ní na huimhreacha amháin."]],
[["Evaluate and reflect","Meas agus machnaigh"],["1 to 2 hours","1 go 2 uair"],["Say how good your evidence is, what you learned and what you would do differently.","Abair cé chomh maith is atá do chuid fianaise, cad a d'fhoghlaim tú agus cad a dhéanfá ar bhealach eile."]],
[["Finish the report","Críochnaigh an tuairisc"],["Up to 1 hour","Suas le 1 uair"],["Check it against the brief, one point at a time.","Seiceáil í leis an treoir, pointe i ndiaidh pointe."]]],
marksNote:["Your work is judged on three things: planning and doing the inquiry; analysis and communication; evaluation and reflection.","Measfar do chuid oibre ar thrí rud: an fiosrúchán a phleanáil agus a dhéanamh; anailís agus cumarsáid; meastóireacht agus machnamh."],
tips:[["Pick somewhere you can go back to if you need more data.","Roghnaigh áit ar féidir leat filleadh uirthi má theastaíonn níos mó sonraí uait."],
["Every graph or map should help to answer your question. If it doesn't, leave it out.","Ba cheart go gcabhródh gach graf nó léarscáil le do cheist a fhreagairt. Mura gcabhraíonn, fág ar lár é."],SAVE,OWN,AI],
ticks:[["I have read the brief","Léigh mé an treoir"],["My inquiry question is clear and small enough","Tá mo cheist fiosrúcháin soiléir agus beag go leor"],["I have permission and a safety plan for any fieldwork","Tá cead agus plean sábháilteachta agam d'aon obair allamuigh"],["I have collected my evidence and noted where and when","Bhailigh mé an fhianaise agus scríobh mé síos cén áit agus cathain"],["I have explained the patterns in my data","Mhínigh mé na patrúin i mo chuid sonraí"],["I have said what the limits of my evidence are","Dúirt mé cad iad teorainneacha mo chuid fianaise"],["All sources, and any AI, are in my references","Tá gach foinse, agus aon úsáid a bhain mé as IS, sna tagairtí"],["I have checked the report against the brief and handed it in","Sheiceáil mé an tuairisc leis an treoir agus chuir mé isteach í"]],
topics:["investigation","mapskills","graphskills"],
res:[["https://visual.cso.ie/?body=entity/ima/cop/2022",["Census 2022 maps","Léarscáileanna Dhaonáireamh 2022"],"Central Statistics Office (CSO)",["Data. See facts about your own area on a map.","Sonraí. Féach ar eolas faoi do cheantar féin ar léarscáil."]],
["https://rgs.org/schools/resources-for-schools/a-student-guide-to-the-a-level-independent-investigation-non-examined-assessment-nea",["Student guide to a geography investigation","Treoir do dhaltaí d'imscrúdú tíreolaíochta"],"Royal Geographical Society",["Guide (PDFs). Good on planning, collecting data and evaluation. It is written for British A Levels, so ignore its lengths and marks.","Treoir (PDFanna). Go maith ar phleanáil, ar bhailiú sonraí agus ar mheastóireacht. Is do A Levels na Breataine a scríobhadh í, mar sin déan neamhaird den fhad agus de na marcanna."]],
[YT+"81H0XZdYDeg",["The Applied Geography Project","An Tionscadal Tíreolaíochta Feidhmí"],"Hani Misdari",["Video, 6 minutes. A short introduction.","Físeán, 6 nóiméad. Réamhrá gairid."]]],
links:[[["https://www.curriculumonline.ie/getmedia/e59372b0-ef87-44a4-8db0-bff434e54a29/Guidelines-to-support-the-Applied-Geography-Project.pdf",CO+"98e11b5d-00cd-47d9-8c33-b09436bd10cb/Treoirlinte-chun-tacu-leis-an-Tionscadal-Tireolaiochta-Feidhmi.pdf"],["Guidelines for the project (NCCA)","Treoirlínte don tionscadal (CNCM)"]]]}],

construction:[{pct:30,name:["Exploring the Constructed Environment","Iniúchadh ar an Timpeallacht Thógtha"],
what:[["You design and make something in answer to a brief set by the State Examinations Commission (SEC). It is worth 30%, and takes up to 35 hours.","Dearann agus déanann tú rud éigin mar fhreagra ar threoir a leagann Coimisiún na Scrúduithe Stáit (CSS) síos. Is fiú 30% é, agus tógann sé suas le 35 uair an chloig."],
["Construction Technology has two AACs. The Craft Skills Assessment is worth another 20%, and the written exam is worth 50%.","Tá dhá chomhpháirt bhreise mheasúnaithe i dTeicneolaíocht Foirgníochta. Is fiú 20% eile an Measúnú ar Scileanna Ceardaíochta, agus is fiú 50% an scrúdú scríofa."]],
when:[["The brief comes out in the first term of 6th Year. It gives the finishing date.","Foilsítear an treoir sa chéad téarma den 6ú Bliain. Tá an dáta críochnaithe inti."],
["The first students to do it sit the Leaving Cert in 2028, so their brief is due in autumn 2027.","Is iad na daltaí a dhéanfaidh an Ardteist in 2028 an chéad ghrúpa a dhéanfaidh é, mar sin táthar ag súil lena dtreoir i bhfómhar 2027."]],
hand:[["An artefact: the thing you make.","Déantúsán: an rud a dhéanann tú."],["A printed design folio that shows your thinking. The brief sets the layout and the number of pages.","Portfóilió dearaidh clóite a léiríonn do chuid smaointeoireachta. Leagann an treoir síos an leagan amach agus líon na leathanach."]],
steps:[[["Explore and investigate","Fiosrú agus iniúchadh"],["4 to 5 hours","4 go 5 huaire"],["Study the brief. Look at buildings, materials and other people's designs.","Déan staidéar ar an treoir. Féach ar fhoirgnimh, ar ábhair agus ar dhearthaí daoine eile."]],
[["Design your solution","Réiteach dearaidh"],["4 to 5 hours","4 go 5 huaire"],["Sketch several ideas. Choose one, say why, and draw it with sizes.","Déan sceitsí de roinnt smaointe. Roghnaigh ceann amháin, abair cén fáth, agus tarraing é le toisí."]],
[["Plan the making","Plean déantúis"],["2 to 3 hours","2 go 3 uair"],["List the parts, tools, steps and safety points in order.","Déan liosta de na páirteanna, na huirlisí, na céimeanna agus na pointí sábháilteachta in ord."]],
[["Make it","Déantús"],["18 to 20 hours","18 go 20 uair"],["This is done in the school workshop, with your teacher there. Take photos of each stage.","Déantar é seo i gceardlann na scoile, agus do mhúinteoir i láthair. Tóg grianghraif de gach céim."]],
[["Evaluate and reflect","Meastóireacht agus machnamh"],["1 to 2 hours","1 go 2 uair"],["Check it against the brief. Say what works and what you would change.","Seiceáil leis an treoir é. Abair cad a oibríonn agus cad a d'athrófá."]]],
marksNote:["Your work is judged on four things: investigate; design; create; evaluate and reflect.","Measfar do chuid oibre ar cheithre rud: fiosrú; dearadh; cruthú; meastóireacht agus machnamh."],
tips:[["Do the folio as you go, not at the end.","Déan an portfóilió de réir mar a théann tú ar aghaidh, ní ag an deireadh."],["Choose a design you can make well in 20 hours.","Roghnaigh dearadh is féidir leat a dhéanamh go maith in 20 uair an chloig."],OWN,AI],
ticks:[["I have read the brief and done my research","Léigh mé an treoir agus rinne mé mo thaighde"],["I have sketched several ideas and said why I chose one","Rinne mé sceitsí de roinnt smaointe agus dúirt mé cén fáth ar roghnaigh mé ceann amháin"],["I have drawings with sizes and a making plan","Tá líníochtaí le toisí agus plean déantúis agam"],["I have photos of each stage of making","Tá grianghraif agam de gach céim den déantús"],["I have judged my work against the brief","Mheas mé mo chuid oibre leis an treoir"],["My folio has the right number of pages","Tá líon ceart na leathanach i mo phortfóilió"]],
topics:["design","drawing","wproject"],
res:[DESIGN],
links:[[[CO+"237bfb25-4205-4c6f-9e4f-298530e1e603/Guidelines-to-support-the-Additional-Assessment-Components-in-Leaving-Certificate-Construction-Technology.pdf",CO+"224e8d3c-21ab-403d-8c57-fbc47ce624f5/Treoirlinte-chun-tacu-leis-na-Comhphairteanna-Measunaithe-Breise-i-dTeicneolaiocht-Foirgniochta-na-hArdteistimeireachta.pdf"],["Guidelines for both AACs (NCCA)","Treoirlínte don dá chomhpháirt (CNCM)"]]]},
{pct:20,name:["Craft Skills Assessment","Measúnú ar Scileanna Ceardaíochta"],
what:[["A practical test. You make a set piece from drawings, on your own. It is worth 20%.","Tástáil phraiticiúil. Déanann tú píosa atá leagtha síos ó líníochtaí, i d'aonar. Is fiú 20% é."]],
when:[["One three-hour session in the last term of 6th Year, in your school workshop. The cutting list comes out in the second term.","Seisiún amháin trí huaire an chloig sa téarma deireanach den 6ú Bliain, i gceardlann na scoile. Foilsítear an liosta gearrtha sa dara téarma."]],
hand:[["The finished piece.","An píosa críochnaithe."]],
steps:[[["Read the drawings","Léirmhínigh na líníochtaí"],0,["Take time to see how the parts fit together before you mark anything.","Tóg am chun a fheiceáil conas a thagann na páirteanna le chéile sula marcálann tú aon rud."]],
[["Mark out the wood","Marcáil amach na hábhair"],0,["Work from face side and face edge. Mark the waste.","Oibrigh ón aghaidh agus ón gciumhais aghaidhe. Marcáil an fuíoll."]],
[["Cut and shape the parts","Gearr agus múnlaigh na páirteanna"],0,["Use hand tools, power tools and machines safely.","Úsáid uirlisí láimhe, uirlisí cumhachta agus meaisíní go sábháilte."]],
[["Put it together","Cuir le chéile é"],0,["Try it dry first, then glue and check that it is square.","Bain triail as gan ghliú ar dtús, ansin gliúáil é agus seiceáil go bhfuil sé cearnach."]]],
marksNote:["You are judged on reading the drawings and marking out, your craft skills, and putting the parts together.","Measfar tú ar na líníochtaí a léamh agus an marcáil amach, ar do scileanna ceardaíochta, agus ar na páirteanna a chur le chéile."],
tips:[["Practise the common joints against the clock.","Cleacht na hailt choitianta in aghaidh an chloig."],["You can't pause the three hours, so plan your time for marking out, cutting and assembly.","Ní féidir na trí huaire a chur ar sos, mar sin pleanáil do chuid ama le haghaidh marcála, gearrtha agus cóimeála."],
["Your teacher is there for safety and can't help you with the work.","Tá do mhúinteoir ann ar mhaithe le sábháilteacht agus ní féidir leo cabhrú leat leis an obair."]],
ticks:[["I can read a drawing of joined parts","Is féidir liom líníocht de pháirteanna ceangailte a léamh"],["I can mark out accurately","Is féidir liom marcáil amach go cruinn"],["I have practised the common joints","Chleacht mé na hailt choitianta"],["I have done a full practice in three hours","Rinne mé cleachtadh iomlán i dtrí huaire"]],
topics:["craft","wmark","wframe","wtest"],
res:[[YT+"vqVvxNHP110",["Practical exam 2023: marking out the parts","Scrúdú praiticiúil 2023: na páirteanna a mharcáil amach"],"Sean King",["Video, 67 minutes. From the older Construction Studies course. The skills still help, but your test will be different.","Físeán, 67 nóiméad. Ón seanchúrsa Staidéar Foirgníochta. Cabhraíonn na scileanna fós, ach beidh do thástáil féin difriúil."]]],links:[]}],

engineering:[{pct:50,name:["Design and Manufacture Project","Tionscadal Deartha agus Déantúsaíochta"],
what:[["You design, make and test a model that solves a problem set by the State Examinations Commission (SEC). It is worth 50%. The written exam is worth the other 50%.","Dearann, déanann agus tástálann tú samhail a réitíonn fadhb a leagann Coimisiún na Scrúduithe Stáit (CSS) síos. Is fiú 50% é. Is fiú an 50% eile an scrúdú scríofa."],
["It takes up to 45 hours. It is marked at the level you sit in the exam.","Tógann sé suas le 45 uair an chloig. Marcáiltear é ag an leibhéal a dhéanann tú sa scrúdú."]],
when:[["The brief comes out in the first term of 6th Year. The SEC sets the finishing date.","Foilsítear an treoir sa chéad téarma den 6ú Bliain. Socraíonn CSS an dáta críochnaithe."],
["The first students to do it sit the Leaving Cert in 2028, so their brief is due in autumn 2027.","Is iad na daltaí a dhéanfaidh an Ardteist in 2028 an chéad ghrúpa a dhéanfaidh é, mar sin táthar ag súil lena dtreoir i bhfómhar 2027."]],
hand:[["Your model. Hand in any test versions (prototypes) too.","Do shamhail. Cuir isteach aon leagan trialach (fréamhshamhail) freisin."],
["A design folio with sketches and notes, working drawings with sizes, a full parts list, and any circuit, state or CAD drawings.","Punann dearaidh le sceitsí agus nótaí, líníochtaí oibre le toisí, liosta iomlán páirteanna, agus aon líníochtaí ciorcaid, staide nó CAD."]],
steps:[[["Study the brief and plan","Déan staidéar ar an treoir agus pleanáil"],["About 3 hours","Thart ar 3 uair"],["Pick out what the model must do. Brainstorm, then make a work plan with dates.","Aimsigh cad is gá don tsamhail a dhéanamh. Déan spaisteoireacht smaointe, ansin déan plean oibre le dátaí."]],
[["Research","Taighde"],["About 6 hours","Thart ar 6 huaire"],["Look at how others solved it. Study mechanisms, materials, sensors and control.","Féach conas a réitigh daoine eile é. Déan staidéar ar mheicníochtaí, ar ábhair, ar bhraiteoirí agus ar rialú."]],
[["Develop your best solution","Forbair an réiteach is fearr"],["About 12 hours","Thart ar 12 uair"],["Sketch, compare, test small parts, then draw the final design with sizes.","Déan sceitsí, déan comparáid, tástáil páirteanna beaga, ansin tarraing an dearadh deiridh le toisí."]],
[["Make the model","Déan an tsamhail"],["About 16 hours","Thart ar 16 uair"],["Work safely and accurately. Photograph each stage for your folio.","Oibrigh go sábháilte agus go cruinn. Tóg grianghraf de gach céim do do phunann."]],
[["Test and improve","Tástáil agus feabhsaigh"],["About 4 hours","Thart ar 4 huaire"],["Test against the brief, write down the results, and fix what you can.","Tástáil leis an treoir, scríobh síos na torthaí, agus deisigh a bhfuil tú in ann."]],
[["Finish the model and folio","Críochnaigh an tsamhail agus an phunann"],["About 4 hours","Thart ar 4 huaire"],["Check the parts list, label the drawings and tidy up the finish.","Seiceáil liosta na bpáirteanna, cuir lipéid ar na líníochtaí agus cuir bailchríoch shlachtmhar air."]]],
marksNote:["Your work is judged on five things: analysis, research and planning; developing ideas; manufacturing solutions; testing and evaluation; documenting your learning.","Measfar do chuid oibre ar chúig rud: anailís, taighde agus pleanáil; smaointe a fhorbairt; teacht ar réitigh; tástáil agus meastóireacht; an fhoghlaim a thaifeadadh."],
tips:[["Keep changes and failures in the folio. They show how your design got better.","Coinnigh athruithe agus teipeanna sa phunann. Léiríonn siad conas a chuaigh do dhearadh i bhfeabhas."],
["Get a simple version working early, then improve it.","Bíodh leagan simplí ag obair go luath, ansin cuir feabhas air."],OWN,AI],
ticks:[["I have listed what the brief asks for","Rinne mé liosta dá bhfuil á lorg sa treoir"],["I have a work plan with dates","Tá plean oibre le dátaí agam"],["I have compared ideas and said why I chose one","Chuir mé smaointe i gcomparáid agus dúirt mé cén fáth ar roghnaigh mé ceann"],["I have working drawings with sizes and a parts list","Tá líníochtaí oibre le toisí agus liosta páirteanna agam"],["My model works","Oibríonn mo shamhail"],["I have test results and improvements in my folio","Tá torthaí tástála agus feabhsuithe i mo phunann"],["All sources, and any AI, are in my references","Tá gach foinse, agus aon úsáid a bhain mé as IS, sna tagairtí"]],
topics:["design","drawing","control","mechanisms"],
res:[DESIGN],
links:[[CO+"1ebe54a8-d8f7-4fb4-ae0f-3d6159e4e175/AAC_Guidelines_Engineering_EN.pdf",["Guidelines for the project (NCCA)","Treoirlínte don tionscadal (CNCM, as Béarla)"]]]}],

pe:[{pct:50,name:["Physical Education Project","Tionscadal Corpoideachais"],
what:[["You plan, carry out and review a programme of physical activity, on a brief set by the State Examinations Commission (SEC). It is worth 50%. The written exam is worth the other 50%.","Pleanálann, cuireann i gcrích agus athbhreithníonn tú clár gníomhaíochta coirp, ar threoir a leagann Coimisiún na Scrúduithe Stáit (CSS) síos. Is fiú 50% é. Is fiú an 50% eile an scrúdú scríofa."],
["It takes up to about 25 hours. It is marked at the level you sit in the exam.","Tógann sé suas le thart ar 25 uair an chloig. Marcáiltear é ag an leibhéal a dhéanann tú sa scrúdú."]],
when:[["The brief comes out in the second term of 5th Year. The SEC sets the finishing date.","Foilsítear an treoir sa dara téarma den 5ú Bliain. Socraíonn CSS an dáta críochnaithe."],
["The first students to do it sit the Leaving Cert in 2028.","Is iad na daltaí a dhéanfaidh an Ardteist in 2028 an chéad ghrúpa a dhéanfaidh é."]],
hand:[["One digital report. The brief sets the number of words, the kind of file, and whether you can use photos, graphs or video.","Tuairisc dhigiteach amháin. Leagann an treoir síos líon na bhfocal, an cineál comhaid, agus an féidir grianghraif, graif nó físeáin a úsáid."],
["The list of references doesn't count in the words.","Ní chuirtear liosta na dtagairtí san áireamh sna focail."]],
steps:[[["Explore the brief","Iniúch an treoir"],["1 to 2 hours","1 go 2 uair"],["Work out what it asks. Choose an activity you can do often.","Oibrigh amach cad atá á lorg. Roghnaigh gníomhaíocht is féidir leat a dhéanamh go minic."]],
[["Make your plan","Déan do phlean"],["3 to 5 hours","3 go 5 huaire"],["Test where you are now. Set clear goals and plan each session using training principles.","Tástáil cá bhfuil tú faoi láthair. Leag síos spriocanna soiléire agus pleanáil gach seisiún le prionsabail traenála."]],
[["Do it","Cuir i ngníomh é"],["8 to 10 hours","8 go 10 n-uaire"],["Record every session: what you did, how it felt, and results. Change the plan when you need to, and say why.","Déan taifead ar gach seisiún: cad a rinne tú, conas a mhothaigh sé, agus torthaí. Athraigh an plean nuair is gá, agus abair cén fáth."]],
[["Analyse and evaluate","Déan anailís agus meastóireacht"],["2 to 3 hours","2 go 3 uair"],["Compare your start and finish. Did you meet your goals? Why, or why not?","Cuir an tús agus an deireadh i gcomparáid. Ar bhain tú do spriocanna amach? Cén fáth?"]],
[["Present your project","Cuir do thionscadal i láthair"],["2 to 5 hours","2 go 5 huaire"],["Put it in the format in the brief. Use graphs for your results.","Cuir san fhormáid atá sa treoir é. Úsáid graif do do chuid torthaí."]]],
marksNote:["Your work is judged on five things: planning; engagement; skill proficiency and analysis; evaluation; communication.","Measfar do chuid oibre ar chúig rud: pleanáil; rannpháirtíocht; inniúlacht scile agus anailís; meastóireacht; cumarsáid."],
tips:[["Keep the diary on the day. It is hard to remember a session three weeks later.","Scríobh an dialann ar an lá féin. Tá sé deacair seisiún a thabhairt chun cuimhne trí seachtaine ina dhiaidh sin."],
["Use the same test at the start and the end, done the same way.","Úsáid an tástáil chéanna ag an tús agus ag an deireadh, ar an mbealach céanna."],
["If you get hurt or miss sessions, stop, tell your teacher, and write about how you changed your plan.","Má ghortaítear tú nó má chailleann tú seisiúin, stad, inis do do mhúinteoir, agus scríobh faoin gcaoi ar athraigh tú do phlean."],OWN,AI],
ticks:[["I have read the brief and chosen my activity","Léigh mé an treoir agus roghnaigh mé mo ghníomhaíocht"],["I have tested my starting point","Thástáil mé mo phointe tosaigh"],["I have clear goals and a session plan","Tá spriocanna soiléire agus plean seisiún agam"],["I have a record of every session","Tá taifead agam ar gach seisiún"],["I have compared my start and finish results","Chuir mé mo thorthaí tosaigh agus deiridh i gcomparáid"],["All sources, and any AI, are in my references","Tá gach foinse, agus aon úsáid a bhain mé as IS, sna tagairtí"],["I have checked my report against the brief and handed it in","Sheiceáil mé mo thuairisc leis an treoir agus chuir mé isteach í"]],
topics:["planning","principles","testing","analysis"],
res:[["https://oide.ie/wp-content/uploads/2023/09/Physical-Education-Sample-Brief.pdf",["Sample brief for the project","Treoir shamplach don tionscadal"],"State Examinations Commission",["Sample (PDF). It shows the sections, the marks, and limits of 2,000 words and 20 images. Your own brief may differ.","Sampla (PDF). Léiríonn sé na codanna, na marcanna, agus teorainn 2,000 focal agus 20 íomhá. D'fhéadfadh do threoir féin a bheith difriúil."]]],
links:[[CO+"2acfd0b3-f9b4-416c-a711-fd7f6428d8cf/GuidelinesAAC_EN.pdf",["Guidelines for the project (NCCA)","Treoirlínte don tionscadal (CNCM, as Béarla)"]]]}],

lcw:[{pct:60,name:["Portfolio in Action","An Phunann i nGníomh"],
what:[["You use your own digital portfolio from 5th and 6th Year to answer a brief set by the State Examinations Commission (SEC). It is worth 60%. The written exam is worth the other 40%.","Úsáideann tú do phunann dhigiteach féin ón 5ú agus ón 6ú Bliain chun treoir a leagann Coimisiún na Scrúduithe Stáit (CSS) síos a fhreagairt. Is fiú 60% é. Is fiú an 40% eile an scrúdú scríofa."],
["It takes about 20 hours, not counting the time you spend building your portfolio. Everyone does the same level.","Tógann sé thart ar 20 uair an chloig, gan an t-am a chaitheann tú ag tógáil na punainne a áireamh. Déanann gach duine an leibhéal céanna."]],
when:[["You build your portfolio from the start of 5th Year. The brief comes out in the first term of 6th Year, with the finishing date.","Tógann tú do phunann ó thús an 5ú Bliain. Foilsítear an treoir sa chéad téarma den 6ú Bliain, leis an dáta críochnaithe."],
["The first students to do it sit the Leaving Cert in 2028, so their brief is due in autumn 2027.","Is iad na daltaí a dhéanfaidh an Ardteist in 2028 an chéad ghrúpa a dhéanfaidh é, mar sin táthar ag súil lena dtreoir i bhfómhar 2027."]],
hand:[["Your own digital answer to the brief, using more than one format, such as writing and images. The brief sets the headings, words, images and file type.","Do fhreagra digiteach féin ar an treoir, i níos mó ná formáid amháin, mar shampla scríbhneoireacht agus íomhánna. Leagann an treoir síos na ceannteidil, na focail, na híomhánna agus an cineál comhaid."],
["You don't hand in the portfolio itself, and it isn't marked. You choose from it.","Ní chuireann tú an phunann féin isteach, agus ní mharcáiltear í. Roghnaíonn tú rudaí aisti."]],
steps:[[["Get started","Cuir tús leis"],["About 2 hours","Thart ar 2 uair"],["Read the brief and note what it asks you to show.","Léigh an treoir agus scríobh síos cad atá le léiriú agat."]],
[["Set goals and plan","Leag síos spriocanna agus pleanáil"],["About 2 hours","Thart ar 2 uair"],["Decide what to do by when.","Socraigh cad atá le déanamh agus faoi cén dáta."]],
[["Use your portfolio","Úsáid do phunann"],["About 5 hours","Thart ar 5 huaire"],["Choose the evidence that fits best: activities, feedback, photos, reflections.","Roghnaigh an fhianaise is fearr a oireann: gníomhaíochtaí, aiseolas, grianghraif, machnamh."]],
[["Reflect and improve","Déan machnamh agus feabhsaigh"],["About 6 hours","Thart ar 6 huaire"],["Say what you learned, how it changed you and how you used it next.","Abair cad a d'fhoghlaim tú, conas a d'athraigh sé tú agus conas a d'úsáid tú ina dhiaidh sin é."]],
[["Finish and hand in","Críochnaigh agus cuir isteach"],["Up to 5 hours","Suas le 5 huaire"],["Check the limits in the brief and read it all once more.","Seiceáil na teorainneacha sa treoir agus léigh ar fad arís é."]]],
marksNote:["Your work is judged on four things: participating; reflecting; applying; communicating.","Measfar do chuid oibre ar cheithre rud: glacadh páirte; machnamh; cur i bhfeidhm; cumarsáid."],
tips:[["Start now. Two lines and a photo after each activity will save you hours in 6th Year.","Tosaigh anois. Sábhálfaidh dhá líne agus grianghraf tar éis gach gníomhaíochta uaireanta an chloig ort sa 6ú Bliain."],
["Don't just say what happened. Say what you learned and what you did with it.","Ná habair cad a tharla amháin. Abair cad a d'fhoghlaim tú agus cad a rinne tú leis."],
["Ask before you use a photo of someone else.","Iarr cead sula n-úsáideann tú grianghraf de dhuine eile."],OWN,AI],
ticks:[["I have set up my digital portfolio","Chuir mé mo phunann dhigiteach ar bun"],["I add evidence and a reflection after each activity","Cuirim fianaise agus machnamh léi tar éis gach gníomhaíochta"],["I have finished my four Applied Learning Tasks","Chríochnaigh mé mo cheithre Thasc Foghlama Fheidhmeacha"],["I have read the brief and made a plan","Léigh mé an treoir agus rinne mé plean"],["I have chosen my best evidence","Roghnaigh mé an fhianaise is fearr"],["My answer says what I learned and how I used it","Deir mo fhreagra cad a d'fhoghlaim mé agus conas a d'úsáid mé é"],["I have acknowledged all sources and any AI","D'admhaigh mé gach foinse agus aon úsáid a bhain mé as IS"]],
topics:["goals","statement","diary","development","design","placement"],
res:[["https://oide.ie/wp-content/uploads/2026/11/LCW-Webinar-SMARTER-Goals-FILLABLE.pdf",["SMARTER goals worksheet","Bileog oibre ar spriocanna SMARTER"],"Oide",["Worksheet (PDF) you can type in. Made for teachers, but Activity 2 is a good way to write your own goal and list your evidence.","Bileog oibre (PDF) ar féidir clóscríobh inti. Rinneadh do mhúinteoirí í, ach is bealach maith í Gníomhaíocht 2 chun do sprioc féin a scríobh agus do chuid fianaise a liostú."]]],
links:[["https://www.curriculumonline.ie/getmedia/f28c9dd5-236d-4336-a7e8-2ce4fd6a0c58/Guidelines-to-complete-the-Portfolio-in-Action-AAC-EN.pdf",["Guidelines for the portfolio (NCCA)","Treoirlínte don phunann (CNCM, as Béarla)"]]]}]
};

/* Ordinary coursework, not an AAC, on the same kind of panel */
var COURSEWORK={cs:[{pct:30,name:["Computer Science coursework project","Tionscadal obair chúrsa Ríomheolaíochta"],
past:["The date for this one was {d}. If you are in 5th Year, your own brief comes near the end of the first term of 6th Year.","Ba é {d} an dáta deiridh dó seo. Má tá tú sa 5ú Bliain, tiocfaidh do threoir féin gar do dheireadh an chéad téarma den 6ú Bliain."],
check:["The 2027 theme and date come from LCComputerScience.com's summary of the brief, read in December 2026. Check them in your own copy of the brief.","Is ó achoimre LCComputerScience.com ar an treoir, a léadh i mí na Nollag 2026, a tháinig téama agus dáta 2027. Seiceáil iad i do chóip féin den treoir."],
due:["Hand in your project by {d}.","Cuir do thionscadal isteach faoin {d}."],
what:[["You build a computer artefact and a report about it, on your own, from a brief set by the State Examinations Commission (SEC). It is worth 30%. The written exam is worth the other 70%.","Tógann tú déantán ríomhaireachta agus tuairisc faoi, i d'aonar, ó threoir a leagann Coimisiún na Scrúduithe Stáit (CSS) síos. Is fiú 30% é. Is fiú an 70% eile an scrúdú scríofa."]],
brief:{year:2027,due:"2027-03-19",until:"2027-06-30",theme:["School life. Find a problem in school life, gather or create data about it, and build an interactive website, with charts and analysis in Python.","Saol na scoile. Aimsigh fadhb i saol na scoile, bailigh nó cruthaigh sonraí fúithi, agus tóg suíomh gréasáin idirghníomhach, le cairteacha agus anailís i Python."]},
when:[["The brief comes out near the end of the first term of 6th Year. For 2027 you have 12 school weeks.","Foilsítear an treoir gar do dheireadh an chéad téarma den 6ú Bliain. Do 2027 tá 12 sheachtain scoile agat."]],
hand:[["The code of your artefact.","Cód do dhéantáin."],["A report as a website that you code yourself. For 2027 it is at most 2,500 words.","Tuairisc i bhfoirm suíomh gréasáin a chódálann tú féin. Do 2027, 2,500 focal ar a mhéad."],["A video of at most 5 minutes that shows the artefact working.","Físeán 5 nóiméad ar a mhéad a thaispeánann an déantán ag obair."]],
steps:[[["Read the brief","Léigh an treoir"],0,["List every requirement. Pick a problem you know well.","Déan liosta de gach riachtanas. Roghnaigh fadhb a bhfuil aithne mhaith agat uirthi."]],
[["Investigate and plan","Déan taighde agus pleanáil"],0,["Look at other solutions, choose your user and sketch your design.","Féach ar réitigh eile, roghnaigh d'úsáideoir agus sceitseáil do dhearadh."]],
[["Build and test in small steps","Tóg agus tástáil i gcéimeanna beaga"],0,["Finish the basic requirements first. Keep a dated log of changes and reasons.","Críochnaigh na bunriachtanais ar dtús. Coinnigh log le dátaí, athruithe agus cúiseanna."]],
[["Make the report and video","Déan an tuairisc agus an físeán"],0,["Use your log. Then test everything on another computer with no internet.","Úsáid do log. Ansin tástáil gach rud ar ríomhaire eile gan idirlíon."]]],
marksNote:0,
tips:[["Choose a small idea that works over a big one that doesn't.","Is fearr smaoineamh beag a oibríonn ná ceann mór nach n-oibríonn."],["Back up your work every day.","Déan cúltaca de do chuid oibre gach lá."],OWN,AI],
ticks:[["I have listed every requirement in the brief","Rinne mé liosta de gach riachtanas sa treoir"],["I have a clear problem and data to work with","Tá fadhb shoiléir agus sonraí agam"],["The basic requirements work","Oibríonn na bunriachtanais"],["My log has dates and reasons","Tá dátaí agus cúiseanna i mo log"],["My report and video are within the limits","Tá mo thuairisc agus mo fhíseán laistigh de na teorainneacha"],["Everything works on another computer with no internet","Oibríonn gach rud ar ríomhaire eile gan idirlíon"]],
topics:["coursework","website"],
own:[["../flask-by-doing/",["Flask, by doing","Flask, trína dhéanamh"],["Build a small web app with Python and Flask, step by step.","Tóg aip bheag ghréasáin le Python agus Flask, céim ar chéim."]]],
res:[[YT+"fkzoF3HOP-A",["Coursework 2027: your first mistake, and good ideas","Obair chúrsa 2027: an chéad bhotún, agus smaointe maithe"],"Danny Murray",["Video, 11 minutes. Watch it before you pick your project.","Físeán, 11 nóiméad. Féach air sula roghnaíonn tú do thionscadal."],2027],
[YT+"xHpgmjuA8fI",["Coursework 2027 report: the investigation","Tuairisc 2027: an taighde"],"Danny Murray",["Video, 15 minutes.","Físeán, 15 nóiméad."],2027],
[YT+"b7ANaoNDqXk",["The whole coursework explained","An obair chúrsa ar fad mínithe"],"Danny Murray",["Video, 24 minutes. Made for the 2026 project, so the theme and requirements are different.","Físeán, 24 nóiméad. Rinneadh do thionscadal 2026 é, mar sin tá an téama agus na riachtanais difriúil."]],
["https://www.youtube.com/@DannyBMurray",["Danny Murray's channel","Cainéal Danny Murray"],"Danny Murray",["More coursework videos and exam solutions.","Tuilleadh físeán ar an obair chúrsa agus réitigh scrúdaithe."]],
["https://lccomputerscience.com/content/project27",["Project 2027 guide","Treoir do thionscadal 2027"],"LCComputerScience.com",["Web page. Every requirement of the 2027 brief, with project ideas. This page is free, but the step-by-step guides need a paid account.","Leathanach gréasáin. Gach riachtanas i dtreoir 2027, le smaointe do thionscadail. Tá an leathanach seo saor in aisce, ach teastaíonn cuntas íoctha do na treoracha céim ar chéim."],2027]],
links:[[SEC+"148171c9beed4d06fd3e983b4737fe45ee320916",["The 2027 brief (SEC)","Treoir 2027 (CSS, as Béarla)"],2027]]}],

history:[{pct:20,name:["Research Study Report (RSR)","Tuarascáil an Staidéir Taighde (RSR)"],
check:["Checked in December 2026 against a State Examinations Commission circular from 2023 and an NCCA paper from 2024. Your teacher has this year's date and rules.","Seiceáilte i mí na Nollag 2026 le ciorclán ó Choimisiún na Scrúduithe Stáit ó 2023 agus le páipéar ó CNCM ó 2024. Tá dáta agus rialacha na bliana seo ag do mhúinteoir."],
what:[["You pick a historical question of your own, research it and write a report. It is worth 20%. The written exam is worth the other 80%.","Roghnaíonn tú ceist staire de do chuid féin, déanann tú taighde uirthi agus scríobhann tú tuarascáil. Is fiú 20% í. Is fiú an 80% eile an scrúdú scríofa."],
["Your topic must matter in history. Nothing after 1993 gets marks for Ireland, or after 1992 for Europe and the wider world.","Caithfidh tábhacht staire a bheith le do thopaic. Ní thugtar marcanna d'aon rud tar éis 1993 in Éirinn, ná tar éis 1992 san Eoraip agus sa domhan mór."]],
when:[["You work on it during 5th Year, 6th Year or both. It is usually due in April of 6th Year. Ask your teacher for this year's date.","Oibríonn tú air sa 5ú Bliain, sa 6ú Bliain nó sa dá bhliain. Is gnách go mbíonn sí le cur isteach in Aibreán na 6ú Bliana. Fiafraigh de do mhúinteoir faoi dháta na bliana seo."]],
hand:[["One report booklet with three parts: outline plan, evaluation of sources, and extended essay. It has been digital since 2025.","Leabhrán tuarascála amháin le trí chuid: plean achomair, meastóireacht ar fhoinsí, agus aiste leathnaithe. Tá sé digiteach ó 2025."],
["The essay is 1,200 to 1,500 words at Higher Level, or 600 to 800 at Ordinary Level. It ends with a review of how the research went.","Tá 1,200 go 1,500 focal san aiste ag an Ardleibhéal, nó 600 go 800 ag an nGnáthleibhéal. Críochnaíonn sí le hathbhreithniú ar an gcaoi ar éirigh leis an taighde."]],
marks:[[["Outline plan","Plean achomair"],15],[["Evaluation of sources","Meastóireacht ar fhoinsí"],25],[["Extended essay, with the review","Aiste leathnaithe, leis an athbhreithniú"],60]],
steps:[[["Choose a narrow question","Roghnaigh ceist chúng"],0,["Pick a person, event or issue you can argue about. Check that you can find sources first.","Roghnaigh duine, imeacht nó ceist ar féidir leat argóint a dhéanamh fúithi. Deimhnigh ar dtús gur féidir leat foinsí a fháil."]],
[["Find your sources","Aimsigh do chuid foinsí"],0,["Try the library, archives, old newspapers and the census. Aim for three good ones.","Bain triail as an leabharlann, cartlanna, seannuachtáin agus an daonáireamh. Bíodh trí cinn mhaithe mar sprioc agat."]],
[["Write the outline plan","Scríobh an plean achomair"],0,["Give your aims, your approach and your sources, and say why the topic matters.","Tabhair d'aidhmeanna, do chur chuige agus do chuid foinsí, agus abair cén fáth a bhfuil tábhacht leis an topaic."]],
[["Judge each source","Meas gach foinse"],0,["Say why it is useful, and give its strengths and weaknesses.","Abair cén fáth a bhfuil sí úsáideach, agus tabhair a láidreachtaí agus a laigí."]],
[["Write the essay and review","Scríobh an aiste agus an t-athbhreithniú"],0,["Answer your question with evidence. Then say how well you kept to your plan.","Freagair do cheist le fianaise. Ansin abair cé chomh maith is a chloígh tú le do phlean."]]],
tips:[["Write each part in its own place in the booklet. A plan or evaluation in the wrong place gets no marks.","Scríobh gach cuid ina háit féin sa leabhrán. Ní thugtar marcanna do phlean ná do mheastóireacht san áit mhícheart."],SAVE,OWN,
["If you use AI, give it as a reference like any other source. If you hide it, that counts as plagiarism.","Má úsáideann tú intleacht shaorga (IS), tabhair í mar thagairt cosúil le haon fhoinse eile. Má cheileann tú í, is bradaíl í."]],
ticks:[["My question is narrow, and my teacher has agreed to it","Tá mo cheist cúng, agus tá mo mhúinteoir sásta léi"],["I have found my sources and noted the full details","D'aimsigh mé mo chuid foinsí agus scríobh mé síos na sonraí iomlána"],["My outline plan has aims, approach and sources","Tá aidhmeanna, cur chuige agus foinsí i mo phlean achomair"],["I have given strengths and weaknesses for each source","Thug mé láidreachtaí agus laigí gach foinse"],["My essay answers my question and is within the word limit","Freagraíonn m'aiste mo cheist agus tá sí laistigh den teorainn focal"],["I have written the review","Scríobh mé an t-athbhreithniú"]],
topics:["research"],
res:[[YT+"l3yM864h7fE",["Finding sources quickly","Foinsí a aimsiú go tapa"],"Leaving Cert History Tutor",["Video, 9 minutes. Start here.","Físeán, 9 nóiméad. Tosaigh anseo."]],
[YT+"5oo8OamEJz0",["Full marks in the outline plan","Marcanna iomlána sa phlean achomair"],"Leaving Cert History Tutor",["Video, 8 minutes. What to do and what to avoid.","Físeán, 8 nóiméad. Cad is ceart a dhéanamh agus cad is ceart a sheachaint."]],
[YT+"yar1Ed75Fd0",["The outline plan","An plean achomair"],"Miss Stout's History Class",["Video, 5 minutes.","Físeán, 5 nóiméad."]],
[YT+"rdRDAd8BCUs",["The evaluation of sources","An mheastóireacht ar fhoinsí"],"Miss Stout's History Class",["Video, 8 minutes.","Físeán, 8 nóiméad."]],
[YT+"i9UA8YPoeME",["Citing sources in your outline plan","Foinsí a lua i do phlean achomair"],"Leaving Cert History Tutor",["Video, 6 minutes. Made about 2020, when the booklet was on paper.","Físeán, 6 nóiméad. Rinneadh é thart ar 2020, nuair a bhí an leabhrán ar pháipéar."]],
["https://www.wicklow.ie/Portals/0/adam/Documents/nO_l6SBzLEKRl7puLGNNmA/Link/StudentsGuide_totheRSR.pdf",["Student's guide to the RSR","Treoir an dalta don RSR"],"Wicklow County Archives",["Guide (PDF). Every part of the report explained.","Treoir (PDF). Míniú ar gach cuid den tuarascáil."]]],
links:[]}]};

var WORDS={
h:["Your AAC","Do Chomhpháirt Bhreise Mheasúnaithe"],h2:["Your AACs","Do Chomhpháirteanna Breise Measúnaithe"],
intro:["An Additional Assessment Component (AAC) is part of your Leaving Cert that you do before the June exam. The SEC marks it, not your teacher.","Is cuid den Ardteist í Comhpháirt Bhreise Mheasúnaithe (AAC i mBéarla) a dhéanann tú roimh scrúdú an Mheithimh. CSS a mharcálann í, ní do mhúinteoir."],
of:["of your marks","de do mharcanna"],what:["What it is","Cad é féin"],when:["When it happens","Cathain a tharlaíonn sé"],hand:["What you hand in","Cad a chuireann tú isteach"],marks:["Where the marks go","Cá dtéann na marcanna"],steps:["Steps to do it","Céimeanna"],tips:["Tips for doing well","Leideanna le déanamh go maith"],ticks:["Tick-list","Ticliosta"],topics:["Topics here that help","Topaicí anseo a chabhraíonn"],res:["Helpful resources","Acmhainní cabhracha"],resp:["Made by other people. They are free, but the brief and your teacher come first.","Daoine eile a rinne iad. Tá siad saor in aisce, ach tá an tosaíocht ag an treoir agus ag do mhúinteoir."],en:[""," (as Béarla)"],
cw:["Your coursework","D'obair chúrsa"],cwi:["The SEC marks this part of your Leaving Cert, and you do it before the June exam.","CSS a mharcálann an chuid seo den Ardteist, agus déanann tú í roimh scrúdú an Mheithimh."],
links:["Official documents","Doiciméid oifigiúla"],
brief:["The brief for the {y} Leaving Cert","An treoir d'Ardteist {y}"],due:["Give your report to your teacher by {d}.","Tabhair do thuairisc do do mhúinteoir faoin {d}."],past:["The date for this one was {d}. If you are in 5th Year, wait for your own brief in the second term.","Ba é {d} an dáta deiridh dó seo. Má tá tú sa 5ú Bliain, fan le do threoir féin sa dara téarma."],
other:["If you sit the Leaving Cert after {y}, you will get a different brief.","Má dhéanann tú an Ardteist tar éis {y}, gheobhaidh tú treoir eile."],
done:["{a} of {b} ticked","{a} as {b} ticeáilte"],hub:["AAC hub: every subject's AACs and dates","Mol na gComhpháirteanna: gach ábhar agus gach dáta"],
sec:["State Examinations Commission: briefs and dates","Coimisiún na Scrúduithe Stáit: treoracha agus dátaí"],
check:["Checked against the official documents in December 2026. Your teacher and the brief have the final word.","Seiceáilte leis na doiciméid oifigiúla i mí na Nollag 2026. Is ag do mhúinteoir agus ag an treoir atá an focal scoir."]};

window.YERRA_AAC={SUBJECTS:SUBJECTS,WORDS:WORDS,RULES:[OWN,AI,SAVE]}; /* read by yerra-hub.js for aac-hub/ */
var folder=location.pathname.split("/").filter(function(x){return x&&x!=="index.html"}).pop(),key=PAGES[folder],app=document.getElementById("app");
if(!key||!app)return;
var L=document.documentElement.lang==="ga"?1:0,list=SUBJECTS[key]||COURSEWORK[key],cw=!!COURSEWORK[key],open={},saved={};
function T(x){return x[L]}
function W(k,o){return WORDS[k][L].replace(/\{(\w)\}/g,function(_,c){return o[c]})}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function ul(a){return"<ul>"+a.map(function(x){return"<li>"+T(x)+"</li>"}).join("")+"</ul>"}
function sec(k,body){return body?"<h3>"+W(k)+"</h3>"+body:""}
function url(u){return typeof u==="string"?u:u[L]}
var MONTHS=["Eanáir","Feabhra","Márta","Aibreán","Bealtaine","Meitheamh","Iúil","Lúnasa","Meán Fómhair","Deireadh Fómhair","Samhain","Nollaig"],
EN=["January","February","March","April","May","June","July","August","September","October","November","December"];
function day(iso){var p=iso.split("-");return +p[2]+" "+(L?MONTHS:EN)[p[1]-1]+" "+p[0]}
var d=new Date(),today=[d.getFullYear(),("0"+(d.getMonth()+1)).slice(-2),("0"+d.getDate()).slice(-2)].join("-");
try{saved=JSON.parse(localStorage.getItem("yerra-aac")||"{}")||{}}catch(e){}
var mine=saved[key]||(saved[key]={});
function live(c){return c.brief&&today<=c.brief.until}
function count(c,i){return W("done",{a:c.ticks.filter(function(_,j){return mine[i+"."+j]}).length,b:c.ticks.length})}
function topicLinks(ids){
 if(typeof DATA==="undefined"||!DATA.t)return"";
 return ids.map(function(id){var t=DATA.t.find(function(x){return x.id===id});return t?'<li><a href="#'+id+'">'+esc(t.t)+"</a></li>":""}).join("")}
function resources(c){
 var a=(c.res||[]).filter(function(x){return!x[4]||live(c)});
 return a.length?"<p>"+W("resp")+"</p><ul>"+a.map(function(x){return'<li><a href="'+x[0]+'" target="_blank" rel="noopener">'+T(x[1])+"</a>"+W("en")+"<br><small>"+x[2]+". "+T(x[3])+"</small></li>"}).join("")+"</ul>":""}
function part(c,i){
 var b=live(c)?c.brief:0,tl=topicLinks(c.topics)+(c.own||[]).map(function(x){return'<li><a href="'+x[0]+'">'+T(x[1])+"</a>"+W("en")+"<br><small>"+T(x[2])+"</small></li>"}).join(""),
 links=c.links.filter(function(x){return!x[2]||live(c)}).map(function(x){return[url(x[0]),T(x[1])]}).concat([["https://www.examinations.ie/scr/",W("sec")]]);
 var hub=cw?"":'<p><a href="../aac-hub/'+(L?"?ga":"")+'">'+W("hub")+"</a></p>";
 return'<details data-i="'+i+'"'+(open[i]?" open":"")+"><summary><b>"+T(c.name)+"</b><span>"+c.pct+"% "+W("of")+' · <i data-n="'+i+'">'+count(c,i)+"</i></span></summary><div>"+
 (b?'<div class="aacb"><h3>'+W("brief",{y:b.year})+"</h3><p>"+T(b.theme)+"</p><p><b>"+(today<=b.due?c.due||WORDS.due:c.past||WORDS.past)[L].replace("{d}",day(b.due))+"</b></p><p>"+W("other",{y:b.year})+"</p></div>":"")+
 sec("what",c.what.map(function(x){return"<p>"+T(x)+"</p>"}).join(""))+sec("when",ul(c.when))+sec("hand",ul(c.hand))+
 sec("marks",(c.marks?"<table>"+c.marks.map(function(m){return"<tr><th scope=row>"+T(m[0])+"</th><td>"+m[1]+"</td></tr>"}).join("")+"</table>":"")+(c.marksNote?"<p>"+T(c.marksNote)+"</p>":""))+
 sec("steps","<ol>"+c.steps.map(function(s){return"<li><b>"+T(s[0])+"</b>"+(s[1]?" <small>("+T(s[1])+")</small>":"")+"<br>"+T(s[2])+"</li>"}).join("")+"</ol>")+
 sec("tips",ul(c.tips.concat(L&&c.brief?[BONUS]:[])))+
 sec("ticks",'<div class="aact">'+c.ticks.map(function(t,j){var k=i+"."+j;return'<label><input type="checkbox" data-k="'+k+'"'+(mine[k]?" checked":"")+"><span>"+T(t)+"</span></label>"}).join("")+"</div>")+
 sec("topics",tl&&"<ul>"+tl+"</ul>")+
 sec("res",resources(c))+
 sec("links","<ul>"+links.map(function(x){return'<li><a href="'+x[0]+'" target="_blank" rel="noopener">'+x[1]+"</a></li>"}).join("")+"</ul>")+
 hub+"<p><small>"+(c.check?T(c.check):W("check"))+"</small></p></div></details>"}
function add(){
 var start=app.querySelector(".start");
 if(!start||document.getElementById("aac"))return;
 var s=document.createElement("section");s.id="aac";s.setAttribute("aria-labelledby","aach");
 if(location.hash==="#aac")open[0]=1;
 s.innerHTML='<h2 id="aach" tabindex="-1">'+W(cw?"cw":list.length>1?"h2":"h")+"</h2><p>"+W(cw?"cwi":"intro")+"</p>"+list.map(part).join("");
 s.addEventListener("change",function(e){
  var k=e.target.dataset.k;if(!k)return;
  if(e.target.checked)mine[k]=1;else delete mine[k];
  try{localStorage.setItem("yerra-aac",JSON.stringify(saved))}catch(x){}
  var i=+k.split(".")[0];s.querySelector('[data-n="'+i+'"]').textContent=count(list[i],i)});
 s.querySelectorAll("details").forEach(function(x){x.addEventListener("toggle",function(){open[x.dataset.i]=x.open})});
 start.after(s);
 if(location.hash==="#aac")setTimeout(function(){s.scrollIntoView();s.querySelector("h2").focus({preventScroll:true})},60)}
var css=document.createElement("style");
css.textContent="#aac{margin:0 0 28px;padding:clamp(16px,3vw,24px);border:1px solid var(--line);border-radius:16px;background:var(--card);scroll-margin-top:16px}#aac h2{outline:none;margin-bottom:8px}#aac p{margin:0 0 10px;max-width:72ch}#aac details{border:2px solid var(--line);border-radius:12px;background:var(--bg);margin-top:12px}#aac summary{cursor:pointer;padding:14px 18px;min-height:44px}#aac summary b{font:800 21px/1.2 Fraunces,Georgia,serif}#aac summary span{display:block;font-size:15px;color:var(--soft);margin-top:4px}#aac summary i{font-style:normal}#aac details>div{padding:0 18px 14px}#aac h3{margin:22px 0 6px}#aac ul,#aac ol{margin:0;padding-left:24px;max-width:72ch}#aac li{padding:5px 0}#aac a{color:var(--link);font-weight:600;display:inline-block;padding:9px 0}#aac small{color:var(--soft);font-size:15px}#aac table{border-collapse:collapse;margin:0 0 10px;max-width:640px;width:100%}#aac th,#aac td{border-bottom:1px solid var(--line);padding:9px 8px 9px 0;text-align:left;font-weight:400}#aac td{text-align:right;font-weight:700}.aacb{border-left:6px solid var(--gold);background:var(--card);padding:12px 16px;border-radius:0 12px 12px 0;margin-top:6px}#aac .aacb h3{margin-top:0}#aac .aacb p:last-child{margin:0}.aact label{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-top:1px solid var(--line);cursor:pointer;min-height:44px;max-width:72ch}.aact input{width:24px;height:24px;min-height:0;flex:none;margin:1px 0 0;accent-color:var(--c)}";
document.head.append(css);
new MutationObserver(add).observe(app,{childList:true});
add();
})();

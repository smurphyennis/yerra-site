/* "Your CBAs": the Classroom-Based Assessments panel on the home page of each
   Junior Cycle subject. Opened directly by adding #cba to a subject's address.
   PAGES says which subject each folder shows and which topics on that page to link.
   SUBJECTS holds the wording. A pair ["English","Gaeilge"] follows the page's
   language switch; plain text is English only. "must" is the CBA that students
   sitting the Junior Cycle in 2027 or 2028 have to do (0 = any one of them).
   Rules checked December 2026: Department circular of May 2026 on Junior Cycle
   arrangements, and the NCCA assessment guidelines linked under each subject.
   Check them again before the 2028/29 school year.
   Ticks are saved in the browser under "yerra-cba". */
(function(){
var CO="https://www.curriculumonline.ie/getmedia/";
var PAGES={
"junior-cycle-english":["english"],
"junior-cycle-english-2nd-3rd-year":["english",[["cba1","CBA 1"],["cba2","CBA 2"],["exam","The exam and the CBAs"]]],
"junior-cycle-irish":["irish",[["mrb-scrudu",["The CBAs and the exam","Na MRBanna agus an scrúdú"]]]],
"junior-cycle-irish-t2":["irish",[["scrudu","The exam and the CBAs"]]],
"junior-cycle-maths":["maths"],"matamaitic":["maths"],
"junior-cycle-science":["science"],"eolaiocht":["science"],
"junior-cycle-history":["history"],"stair":["history"],
"junior-cycle-geography":["geography"],"tireolaiocht":["geography"],
"junior-cycle-business":["business"],"staidear-gno":["business"],
"junior-cycle-french":["mfl"],"junior-cycle-german":["mfl"],
"junior-cycle-french-2nd-3rd-year":["mflold",[["exam","The exam and the CBAs"]],"junior-cycle-french"],
"junior-cycle-german-2nd-3rd-year":["mflold",[["exam","The exam and the CBAs"]],"junior-cycle-german"],
"junior-cycle-engineering":["engineering",[["mrb1","CBA 1"],["mrb2","CBA 2"]]],
"junior-cycle-wood-technology":["wood"],
"junior-cycle-religion":["religion",[["mrb1","CBA 1"],["mrb2","CBA 2"]]],
"junior-cycle-art":["art",[["exam","The CBAs and final assessment"]]],
"junior-cycle-music":["music",[["exam","The CBAs and the exam"]]],
"junior-cycle-home-economics":["homeec",[["exam","The exam, the CBAs and your folder"]]],
"junior-cycle-coding":["coding",[["cba","The CBA: Putting the pieces together"]]],
"cspe":["cspe",[["guide","The CSPE course and the Action Record"]]],
"sphe":["sphe",[["guide","The SPHE course and your CBA"]]]
};
/* Each CBA: n title, w what it is, t when, h what you hand in, s steps, d tips, k tick-list,
   res free resources by other people: [link, title, who made it, type and note], then optionally
   the only folder it is for, and "ga" if it has an Irish version. A link can be an [English, Irish]
   pair too. Same layout as /yerra-aac.js. Links checked December 2026: check them each year. */
var SUBJECTS={
english:{must:0,at:1,doc:CO+"40f1f58f-5a57-4d0f-b9b7-67af7fe50380/JC_English_Assessment_Guidelines.pdf",c:[
{n:"Oral Communication",
 w:"You talk about a topic that interests you. It can be a presentation, a performance, an interview, or a response to something such as a photo or a clip. You can work alone or in a group, but everyone in a group needs a real part.",
 t:"Usually towards the end of 2nd Year, with about three weeks to prepare. Your talk lasts about three minutes.",
 h:["The talk itself","A short reflection note: your title, your part in it, the sources you used and what you learned"],
 s:["Pick a topic you care about and agree it with your teacher","Research it, and write down each source as you go","Choose the format and plan a clear start, middle and end","Turn your notes into short prompts instead of a full script","Practise out loud, time it and ask a friend for feedback","Give the talk, take questions, then write your reflection"],
 d:["Know your purpose. Are you informing, persuading or entertaining?","Look at your audience and change your pace and tone","Leave time for questions, as they show how well you know the topic"],
 k:["My talk lasts about three minutes","I know my opening and closing lines","I have listed my sources","My reflection says what I learned, not only what I did"],
 res:[["https://www.youtube.com/watch?v=KJgmruK-WOo","The Oral Communication task","Gill Education","Video, 6 minutes. Advice from a schoolbook author. It is from 2016, so use the dates and rules on this page."],
  ["https://www.youtube.com/watch?v=Srq_xXedJQ4","English CBA 1 guide","Ardgillan College","Video, 4 minutes. A short guide presented by Transition Year students."],
  ["https://learnenglishteens.britishcouncil.org/exams/speaking-exams/oral-presentation","Giving an oral presentation","British Council","Web page. Clear dos and don'ts for speaking to a group, with a planning sheet to download."]]},
{n:"The Collection of the Student's Texts",
 w:"You build up a collection of your own writing in different genres, such as a story, a poem, a review or an opinion piece. Then you pick your two best texts.",
 t:"You write the texts during 2nd and 3rd Year. The two you choose are assessed in 3rd Year.",
 h:["Two finished texts","A reflection note with each one: the genre, why you chose it and what you learned"],
 s:["Aim to keep at least four texts in at least four genres","Save every draft and your teacher's comments","Redraft: fix the structure first, then the words, then the spelling","Choose two texts that show different strengths","Write a reflection note for each"],
 d:["Write for a real reader and keep to the rules of the genre","Choose exact words over long ones","Drafts are not marked, but they help you write a good reflection"],
 k:["I have at least four texts to choose from","My two texts show different skills","I have redrafted both","Each text has its own reflection note"],
 res:[["https://www.youtube.com/watch?v=Buklr8tQdxw","My collection of texts","Gill Education","Video, 6 minutes. Advice from a schoolbook author. It is from 2016, so use the dates and rules on this page."]]}]},

irish:{must:2,at:1,doc:CO+(/irish-t2/.test(location.pathname)?"b2864fd4-faa1-48c7-9f2b-61a4b0b2dd9a/Treoirlinte_Measunaithe_T2.pdf":"dbfe6af7-78ad-4ada-855b-5fc5660771d6/Treoirlinte_Measunaithe_T1.pdf"),docga:1,c:[
{n:["Language portfolio (Punann teanga)","Punann teanga"],
 w:["You keep a portfolio of your own work in Irish: stories, poems, projects, recordings, blogs and more. Then you choose three pieces.","Coinníonn tú punann de do chuid oibre féin i nGaeilge: scéalta, dánta, tionscadail, taifeadtaí, blaganna agus eile. Ansin roghnaíonn tú trí phíosa."],
 t:["You choose the three pieces towards the end of 2nd Year.","Roghnaíonn tú na trí phíosa i dtreo dheireadh an dara bliain."],
 h:[["Three pieces. At least one is audio or video, and at least one is based on literature","Trí phíosa. Tá píosa amháin ar a laghad ina phíosa fuaime nó físe, agus tá píosa amháin ar a laghad bunaithe ar an litríocht"],["A reflection note with each piece","Nóta machnamhach le gach píosa"]],
 s:[["Keep everything you make in one folder","Coinnigh gach rud a dhéanann tú in aon fhillteán amháin"],["Record at least one piece, such as a podcast or a short film","Taifead píosa amháin ar a laghad, podchraoladh nó gearrscannán mar shampla"],["Make a piece based on a poem, song, story or play from class","Déan píosa atá bunaithe ar dhán, amhrán, scéal nó dráma ón rang"],["Use your teacher's comments to improve your drafts","Úsáid nótaí an mhúinteora chun do dhréachtaí a fheabhsú"],["Choose three different kinds of piece","Roghnaigh trí phíosa de chineálacha éagsúla"],["Write why you chose each one and what you learned","Scríobh cén fáth ar roghnaigh tú gach ceann agus cad a d'fhoghlaim tú"]],
 d:[["Think about who the piece is for","Smaoinigh ar an duine a léifidh nó a éistfidh leis an bpíosa"],["Correct your own mistakes before anyone else does","Ceartaigh do chuid botún féin ar dtús"],["Use your own words. Don't use a translation app to write it for you","Úsáid do chuid focal féin. Ná lig d'aip aistriúcháin é a scríobh duit"]],
 k:[["I have three pieces","Tá trí phíosa agam"],["One is audio or video","Tá ceann amháin ina phíosa fuaime nó físe"],["One is based on literature","Tá ceann amháin bunaithe ar an litríocht"],["Each has a reflection note","Tá nóta machnamhach le gach ceann"]]},
{n:["Interacting through Irish (Ag Idirghníomhú trí Ghaeilge)","Ag Idirghníomhú trí Ghaeilge"],
 w:["You speak about a topic you care about, or perform a piece you wrote. Then you have a conversation about it. You can do it alone, in a pair or in a group of three.","Labhraíonn tú faoi ábhar a bhfuil suim agat ann, nó cuireann tú píosa a scríobh tú féin i láthair. Ansin bíonn comhrá agat faoi. Is féidir leat é a dhéanamh i d'aonar, i mbeirt nó i dtriúr."],
 t:["3rd Year, over about three weeks. The speaking takes 3 to 4 minutes: 1 to 2 minutes for your piece and 1 to 2 minutes for the conversation.","Sa tríú bliain, thar thrí seachtaine nó mar sin. Maireann an chaint 3 go 4 nóiméad: 1 go 2 nóiméad don phíosa agus 1 go 2 nóiméad don chomhrá."],
 h:[["Your spoken piece","Do phíosa cainte"],["The conversation about it","An comhrá faoi"],["A reflection note","Nóta machnamhach"]],
 s:[["Choose a topic you really want to talk about","Roghnaigh ábhar ar mhaith leat labhairt faoi i ndáiríre"],["Write key words, not a full script","Scríobh eochairfhocail, ní script iomlán"],["Guess five questions you might be asked and practise answers","Smaoinigh ar chúig cheist a d'fhéadfaí a chur ort agus cleachtaigh na freagraí"],["Practise the conversation with a friend","Cleachtaigh an comhrá le cara"],["Do your piece, chat about it, then finish your reflection","Déan do phíosa, labhair faoi, agus críochnaigh do nóta machnamhach"]],
 d:[["The conversation matters as much as the piece","Tá an comhrá chomh tábhachtach leis an bpíosa"],["If you're stuck, ask in Irish: \"An féidir leat é sin a rá arís?\"","Má tá tú i bponc, abair: \"An féidir leat é sin a rá arís?\""],["If you make a mistake, fix it and keep going","Má dhéanann tú botún, ceartaigh é agus lean ort"]],
 k:[["I can talk for one to two minutes without reading","Is féidir liom labhairt ar feadh nóiméad nó dhó gan léamh"],["I have practised answering questions","Tá freagairt ceisteanna cleachtaithe agam"],["I know how to ask for help in Irish","Tá a fhios agam conas cabhair a iarraidh i nGaeilge"],["My reflection note is finished","Tá mo nóta machnamhach críochnaithe"]]}]},

maths:{must:0,at:1,doc:[CO+"f5af815d-5916-4dc9-bfda-4f3d73bc4787/Assessment_Guidelines_Mathematics.pdf",CO+"57f95dd1-3661-4007-a2e6-f63b5a9a14d7/Treorlinte_Measunacht_Matamaitic.pdf"],c:[
{n:["Mathematical Investigation","Imscrúdú Matamaiticiúil"],
 w:["You choose a problem you're curious about and use maths to solve it. You can work in a small group, but you write your own report.","Roghnaíonn tú fadhb a bhfuil suim agat inti agus úsáideann tú matamaitic chun í a réiteach. Is féidir leat oibriú i ngrúpa beag, ach scríobhann tú do thuairisc féin."],
 t:["Over three weeks, finished by the end of 2nd Year.","Thar thrí seachtaine, críochnaithe faoi dheireadh an dara bliain."],
 h:[["A report. A written one is usually 400 to 600 words, but other formats are fine","Tuairisc. Bíonn 400 go 600 focal i dtuairisc scríofa de ghnáth, ach tá formáidí eile ceart go leor"],["Your research records: notes, rough work and data","Do thaifid taighde: nótaí, obair gharbh agus sonraí"]],
 s:[["Write the problem in one clear sentence","Scríobh an fhadhb in aon abairt shoiléir amháin"],["List what you know and what you will assume","Déan liosta de na rudaí atá ar eolas agat agus na rudaí a nglacfaidh tú leo"],["Turn it into maths: a table, diagram, formula or pattern","Aistrigh go matamaitic í: tábla, léaráid, foirmle nó patrún"],["Solve it and check your working","Réitigh í agus seiceáil do chuid oibre"],["Say what your answer means and how you could improve the method","Mínigh cad is brí le do fhreagra agus conas a d'fhéadfá an modh a fheabhsú"]],
 d:[["Explain why you chose your method","Mínigh cén fáth ar roghnaigh tú do mhodh"],["Use correct maths words and units","Úsáid téarmaí matamaitice agus aonaid chearta"],["Try to extend it: would it work for any number?","Déan iarracht dul níos faide: an oibreodh sé d'aon uimhir?"]],
 k:[["My problem is clearly stated","Tá m'fhadhb soiléir"],["I have listed my assumptions","Tá liosta de mo bhoinn tuisceana agam"],["My working is shown and checked","Tá mo chuid oibre le feiceáil agus seiceáilte"],["I have said what was strong and weak about my method","Dúirt mé cad a bhí láidir agus lag i mo mhodh"]],
 res:[["https://www.youtube.com/watch?v=FGw0Dqerf90",["A sample CBA 1, explained","MRB 1 samplach, mínithe"],"Olivia Brien",["Video, 16 minutes. Goes through one finished investigation.","Físeán, 16 nóiméad. Téann sé trí imscrúdú críochnaithe amháin."]],
  ["https://www.youtube.com/watch?v=oNwYZjpnc0Y",["Writing the CBA 1 report","Tuairisc MRB 1 a scríobh"],"Eolas G Mulcahy",["Video, 10 minutes. How to present your work once the investigation is done.","Físeán, 10 nóiméad. Conas do chuid oibre a chur i láthair nuair atá an t-imscrúdú déanta."]],
  ["https://www.youtube.com/watch?v=BvS6czErXig",["The 2nd Year Maths CBA","MRB Matamaitice na 2ú Bliana"],"MrNicholasMaths",["Video, 25 minutes. A maths teacher talks through the whole CBA.","Físeán, 25 nóiméad. Míníonn múinteoir matamaitice an MRB ar fad."]]]},
{n:["Statistical Investigation","Imscrúdú Staitistiúil"],
 w:["You ask a question that data can answer. Then you collect the data, show it clearly and say what it tells you. You can collect data with others, but the report is your own.","Cuireann tú ceist ar féidir le sonraí í a fhreagairt. Ansin bailíonn tú na sonraí, taispeánann tú go soiléir iad agus míníonn tú a mbrí. Is féidir leat sonraí a bhailiú le daoine eile, ach is leat féin an tuairisc."],
 t:["Over three weeks, usually in the middle of 3rd Year.","Thar thrí seachtaine, i lár an tríú bliain de ghnáth."],
 h:[["A report. A written one is usually 650 to 800 words, but other formats are fine","Tuairisc. Bíonn 650 go 800 focal i dtuairisc scríofa de ghnáth, ach tá formáidí eile ceart go leor"],["Your research records","Do thaifid taighde"]],
 s:[["Ask a question where the answers will vary","Cuir ceist a mbeidh freagraí éagsúla uirthi"],["Decide what to measure, how, and who to ask","Socraigh cad a thomhaisfidh tú, conas, agus cé a cheisteoidh tú"],["Collect the data fairly","Bailigh na sonraí ar bhealach cothrom"],["Organise it with tables, graphs, averages and spread","Eagraigh iad le táblaí, graif, meáin agus raon"],["Answer your question and say what the limits are","Freagair do cheist agus luaigh na teorainneacha"]],
 d:[["Say why you chose the mean, median or mode","Mínigh cén fáth ar roghnaigh tú an meán, an t-airmheán nó an mód"],["Think about bias. Would a different group give different answers?","Smaoinigh ar chlaonadh. An dtabharfadh grúpa eile freagraí difriúla?"],["Link every graph back to your question","Ceangail gach graf le do cheist"]],
 k:[["My question can be answered with data","Is féidir mo cheist a fhreagairt le sonraí"],["I explained how I chose my sample","Mhínigh mé conas a roghnaigh mé mo shampla"],["My graphs have titles, labels and scales","Tá teidil, lipéid agus scálaí ar mo ghraif"],["I have said how sure I can be of my answer","Dúirt mé cé chomh cinnte is atá mé faoi mo fhreagra"]],
 res:[["https://www.youtube.com/watch?v=u1VJrn7zUXs",["The 6 steps of a statistical investigation","Na 6 chéim in imscrúdú staitistiúil"],"VQIntel",["Video, 15 minutes. The general steps, with examples. It isn't made for the Irish CBA.","Físeán, 15 nóiméad. Na céimeanna ginearálta, le samplaí. Ní don MRB Éireannach a rinneadh é."]],
  ["https://www.scoilnet.ie/scoilnet-sites/post-primary/censusatschool/",["CensusAtSchool","CensusAtSchool"],"Scoilnet and the CSO",["Data. Survey questions and results from students in Ireland. Good for ideas and for comparing with your own data.","Sonraí. Ceisteanna suirbhé agus torthaí ó dhaltaí in Éirinn. Go maith le haghaidh smaointe agus chun comparáid a dhéanamh le do shonraí féin."]]]}]},

science:{must:0,at:1,doc:CO+"19b09ccd-6a02-495e-b7a0-cd7276e5dd5b/Assessment_Guidelines_Science.pdf",c:[
{n:["Extended Experimental Investigation (EEI)","Imscrúdú Turgnamhach Sínte (ITS)"],
 w:["You ask a science question and design an experiment to answer it. You can plan and carry it out in a group, but you analyse the results and write the report yourself.","Cuireann tú ceist eolaíochta agus ceapann tú turgnamh chun í a fhreagairt. Is féidir leat é a phleanáil agus a dhéanamh i ngrúpa, ach déanann tú féin anailís ar na torthaí agus scríobhann tú féin an tuairisc."],
 t:["Over three weeks, finished by the end of 2nd Year.","Thar thrí seachtaine, críochnaithe faoi dheireadh an dara bliain."],
 h:[["A report. A written one is usually 400 to 600 words, but other formats are fine","Tuairisc. Bíonn 400 go 600 focal i dtuairisc scríofa de ghnáth, ach tá formáidí eile ceart go leor"],["Your research records","Do thaifid taighde"]],
 s:[["Choose a question and write a hypothesis","Roghnaigh ceist agus scríobh hipitéis"],["Decide what you will change, measure and keep the same","Socraigh cad a athróidh tú, cad a thomhaisfidh tú agus cad a choimeádfaidh tú mar an gcéanna"],["Write a safe plan, try it out and get your teacher's approval","Scríobh plean sábháilte, triail é agus faigh cead ón múinteoir"],["Repeat your measurements and record everything","Déan na tomhais arís agus scríobh síos gach rud"],["Draw a graph and look for a pattern","Tarraing graf agus lorg patrún"],["Write your conclusion and what you would improve","Scríobh do chonclúid agus na rudaí a d'fheabhsófá"]],
 d:[["Change only one thing at a time","Ná hathraigh ach rud amháin ag an am"],["Use science you know to explain the result","Úsáid an eolaíocht atá ar eolas agat chun an toradh a mhíniú"],["An unexpected result is fine if you discuss it honestly","Tá toradh gan choinne ceart go leor má phléann tú go hionraic é"]],
 k:[["My hypothesis can be tested","Is féidir mo hipitéis a thástáil"],["I listed my variables","Tá liosta de m'athróga agam"],["I repeated my measurements","Rinne mé na tomhais arís"],["My conclusion answers my question","Freagraíonn mo chonclúid mo cheist"]],
 res:[["https://www.youtube.com/watch?v=ZU6Gb-ttzA0",["Science CBA 1 and CBA 2 guide","Treoir do MRB 1 agus MRB 2 san Eolaíocht"],"Studyclix",["Video, 6 minutes. Explains both Science CBAs from start to finish.","Físeán, 6 nóiméad. Míníonn sé an dá MRB Eolaíochta ó thús deireadh."]],
  ["https://www.youtube.com/watch?v=KFCG46OSQGc",["The Extended Experimental Investigation","An tImscrúdú Turgnamhach Sínte"],"Edco",["Video, 2 minutes. A quick look at what the EEI is.","Físeán, 2 nóiméad. Sracfhéachaint ar an ITS."]],
  ["https://www.youtube.com/watch?v=HiGGyUG9tfM",["A student's EEI from 2022","ITS a rinne dalta in 2022"],"Adalheidis",["Video example, 8 minutes. See how one project fits together, but come up with your own question.","Sampla ar fhíseán, 8 nóiméad. Féach conas a thagann tionscadal le chéile, ach ceap do cheist féin."]]]},
{n:["Science in Society Investigation (SSI)","Imscrúdú Eolaíochta sa tSochaí (IES)"],
 w:["You research how science affects people, health, technology or the environment. You compare what different sources say and give your own opinion, with reasons.","Déanann tú taighde ar an tionchar atá ag an eolaíocht ar dhaoine, ar shláinte, ar theicneolaíocht nó ar an gcomhshaol. Cuireann tú foinsí éagsúla i gcomparáid agus tugann tú do thuairim féin, le cúiseanna."],
 t:["Over three weeks, around the middle of 3rd Year.","Thar thrí seachtaine, timpeall lár an tríú bliain."],
 h:[["A report. A written one is usually 650 to 800 words, but a poster, podcast or video is fine too","Tuairisc. Bíonn 650 go 800 focal i dtuairisc scríofa de ghnáth, ach tá póstaer, podchraoladh nó físeán ceart go leor freisin"],["Your research records and list of sources","Do thaifid taighde agus liosta foinsí"]],
 s:[["Pick a topic people disagree about","Roghnaigh ábhar nach n-aontaíonn daoine faoi"],["Turn it into one research question","Déan ceist taighde amháin de"],["Find several sources and ask who wrote each one and why","Aimsigh roinnt foinsí agus fiafraigh cé a scríobh gach ceann agus cén fáth"],["Explain the science in your own words","Mínigh an eolaíocht i d'fhocail féin"],["Compare the different sides","Cuir na taobhanna éagsúla i gcomparáid"],["Give your opinion and back it up with evidence","Tabhair do thuairim agus tacaigh léi le fianaise"]],
 d:[["Don't copy and paste from sources","Ná cóipeáil téacs ó fhoinsí"],["Say which source you trust most and why","Abair cén fhoinse is mó a gcreideann tú inti agus cén fáth"],["Be fair to the side you disagree with","Bí cothrom leis an taobh nach n-aontaíonn tú leis"]],
 k:[["I have a clear research question","Tá ceist taighde shoiléir agam"],["I used more than one kind of source","D'úsáid mé níos mó ná cineál amháin foinse"],["I looked at different viewpoints","D'fhéach mé ar dhearcthaí éagsúla"],["My opinion is backed up by evidence","Tá fianaise ag tacú le mo thuairim"]],
 res:[["https://www.youtube.com/watch?v=ZU6Gb-ttzA0",["Science CBA 1 and CBA 2 guide","Treoir do MRB 1 agus MRB 2 san Eolaíocht"],"Studyclix",["Video, 6 minutes. Explains both Science CBAs from start to finish.","Físeán, 6 nóiméad. Míníonn sé an dá MRB Eolaíochta ó thús deireadh."]]]}]},

history:{must:0,at:1,doc:CO+"adcacb84-1886-4ea2-9b0a-36063e84cedc/JC_History-Assessment_Guidelines.pdf",c:[
{n:["The past in my place","An t-am atá thart i m'áit"],
 w:["You investigate something from the history of your area, your county or your own family. You show it as a display, like one in a museum. You can work alone, in a pair or in a group.","Fiosraíonn tú rud éigin ó stair do cheantair, do chontae nó do mhuintire féin. Cuireann tú ar taispeáint é, mar a bheadh i músaem. Is féidir leat oibriú i d'aonar, i mbeirt nó i ngrúpa."],
 t:["Towards the end of 2nd Year, with up to three weeks in class.","I dtreo dheireadh an dara bliain, suas le trí seachtaine sa rang."],
 h:[["A display. In a group, mark which part is yours","Taispeántas. I ngrúpa, marcáil an chuid a rinne tusa"],["Your own reflection note","Do nóta machnaimh féin"]],
 s:[["Choose a place, person, building or event near you","Roghnaigh áit, duine, foirgneamh nó eachtra in aice leat"],["Look for evidence: old photos, maps, the census, gravestones, interviews","Lorg fianaise: seanghrianghraif, léarscáileanna, an daonáireamh, leaca uaighe, agallaimh"],["Decide what the evidence tells you","Socraigh cad a insíonn an fhianaise duit"],["Design the display so it explains the story","Dear an taispeántas ionas go míneoidh sé an scéal"],["Write your reflection","Scríobh do nóta machnaimh"]],
 d:[["Connect your local story to the bigger picture of the time","Ceangail do scéal áitiúil leis an mórphictiúr ag an am"],["Show how you know. Name your sources","Taispeáin conas atá a fhios agat. Ainmnigh do chuid foinsí"],["Ask an older relative or your local library for help","Iarr cabhair ar ghaol níos sine nó ar do leabharlann áitiúil"]],
 k:[["I used real evidence","D'úsáid mé fianaise dháiríre"],["My display explains why the topic matters","Míníonn mo thaispeántas cén fáth a bhfuil an t-ábhar tábhachtach"],["I linked it to the bigger picture","Cheangail mé leis an mórphictiúr é"],["My reflection note is finished","Tá mo nóta machnaimh críochnaithe"]],
 res:[[["https://www.ouririshheritage.org/content/resources/new-junior-cycle-history-resource/the-past-in-my-place-junior-cycle-history-cba1-resource","https://www.ouririshheritage.org/content/resources/new-junior-cycle-history-resource/the-past-in-my-place-junior-cycle-history-resource-irish-version"],["The Past in My Place: student guide","An Stair i Mo Cheantar Féin: treoir do dhaltaí"],"Irish Community Archive Network",["Guide (PDF) and video from 2026. How to pick a topic, interview people, find records and put your project together.","Treoir (PDF) agus físeán ó 2026. Conas ábhar a roghnú, agallamh a chur ar dhaoine, taifid a aimsiú agus do thionscadal a chur le chéile."],"","ga"],
  ["https://nationalarchives.ie/collections/search-the-census/",["Search the 1901 and 1911 census","Cuardaigh daonáireamh 1901 agus 1911"],"National Archives",["Records. Find the people who lived in your house, street or townland.","Taifid. Aimsigh na daoine a bhí ina gcónaí i do theach, i do shráid nó i do bhaile fearainn."]],
  ["https://www.duchas.ie/en/cbes",["The Schools' Collection","Bailiúchán na Scol"],"dúchas.ie",["Records. Local stories that school children wrote down in the 1930s. You can search by place.","Taifid. Scéalta áitiúla a scríobh páistí scoile sna 1930idí. Is féidir cuardach a dhéanamh de réir áite."]],
  ["https://www.wicklow.ie/Portals/0/adam/Content/HRqXQAURu06JTzy68agjLQ/Link/Wicklow%20Local%20History%20Guide%20to%20Sources%20for%20your%20CBA%20Version%202%20Sept%202023.pdf",["Guide to sources for your History CBA","Treoir d'fhoinsí do do MRB Staire"],"Wicklow County Council Library",["Guide (PDF). A list of places to look, such as old maps, church records and newspapers. Some are only for Wicklow, but many cover all of Ireland.","Treoir (PDF). Liosta áiteanna le cuardach, mar shampla seanléarscáileanna, taifid eaglaise agus nuachtáin. Baineann cuid acu le Cill Mhantáin amháin, ach clúdaíonn go leor acu Éire ar fad."]]]},
{n:["A life in time","Saol i dTréimhse Ama"],
 w:["You research a person from the past and write about their life, or one part of it. You choose the format: an article, blog, speech, letter, script or obituary, for example. You work on your own.","Déanann tú taighde ar dhuine ón am atá thart agus scríobhann tú faoina shaol nó faoina saol, nó faoi chuid de. Roghnaíonn tú an fhormáid: alt, blag, óráid, litir, script nó tuairisc bháis, mar shampla. Oibríonn tú i d'aonar."],
 t:["The second term of 3rd Year, with up to three weeks in class.","An dara téarma den tríú bliain, suas le trí seachtaine sa rang."],
 h:[["A written record with at least two sources listed","Taifead scríofa le dhá fhoinse ar a laghad luaite"],["A reflection note","Nóta machnaimh"]],
 s:[["Choose a person who interests you and agree it with your teacher","Roghnaigh duine a bhfuil suim agat ann nó inti agus aontaigh é leis an múinteoir"],["Narrow it down to one big question about their life","Dírigh ar cheist mhór amháin faoina shaol nó faoina saol"],["Use at least two sources and compare them","Úsáid dhá fhoinse ar a laghad agus cuir i gcomparáid iad"],["Choose a format and write your draft","Roghnaigh formáid agus scríobh do dhréacht"],["Add your sources and your reflection","Cuir do chuid foinsí agus do nóta machnaimh leis"]],
 d:[["If CBA 1 was about a person, choose someone different","Má bhí MRB 1 faoi dhuine, roghnaigh duine eile"],["If CBA 1 was about a place outside Ireland, choose someone linked to Irish history","Má bhí MRB 1 faoi áit lasmuigh d'Éirinn, roghnaigh duine a bhaineann le stair na hÉireann"],["Explain what life was like at the time, not only what the person did","Mínigh conas a bhí an saol ag an am, ní hamháin cad a rinne an duine"]],
 k:[["I have listed at least two sources","Tá dhá fhoinse ar a laghad luaite agam"],["I back up what I say with evidence","Tá fianaise agam leis an méid a deirim"],["I explain the time the person lived in","Míním an tréimhse inar mhair an duine"],["My reflection note is finished","Tá mo nóta machnaimh críochnaithe"]],
 res:[["https://www.dib.ie/",["Dictionary of Irish Biography","Dictionary of Irish Biography"],"Royal Irish Academy",["Reference website. Reliable life stories of nearly 11,000 people. A good place to start if your person is Irish.","Suíomh tagartha. Beathaisnéisí iontaofa ar bheagnach 11,000 duine. Áit mhaith le tosú más Éireannach do dhuine."]],
  ["https://www.wicklow.ie/Portals/0/adam/Content/HRqXQAURu06JTzy68agjLQ/Link/Wicklow%20Local%20History%20Guide%20to%20Sources%20for%20your%20CBA%20Version%202%20Sept%202023.pdf",["Guide to sources for your History CBA","Treoir d'fhoinsí do do MRB Staire"],"Wicklow County Council Library",["Guide (PDF). A list of places to look, such as old maps, church records and newspapers. Some are only for Wicklow, but many cover all of Ireland.","Treoir (PDF). Liosta áiteanna le cuardach, mar shampla seanléarscáileanna, taifid eaglaise agus nuachtáin. Baineann cuid acu le Cill Mhantáin amháin, ach clúdaíonn go leor acu Éire ar fad."]]]}]},

geography:{must:0,at:1,doc:CO+"99635529-c82b-4224-9a2f-6b878b8debf9/Junior-Cycle-Geography_AG.pdf",c:[
{n:["Geography in the news","Tíreolaíocht sa nuacht"],
 w:["You choose a recent event in the news that has to do with geography, such as a storm, an earthquake or a new road. You investigate it and present what you find. You can work alone, in a pair or in a group.","Roghnaíonn tú eachtra ón nuacht le déanaí a bhaineann leis an tíreolaíocht, stoirm, crith talún nó bóthar nua mar shampla. Fiosraíonn tú í agus cuireann tú do chuid torthaí i láthair. Is féidir leat oibriú i d'aonar, i mbeirt nó i ngrúpa."],
 t:["The second term of 2nd Year, over three weeks.","An dara téarma den dara bliain, thar thrí seachtaine."],
 h:[["Your response, such as a report, poster, slides, blog or podcast. In a group, mark which part is yours","Do fhreagairt: tuairisc, póstaer, sleamhnáin, blag nó podchraoladh, mar shampla. I ngrúpa, marcáil an chuid a rinne tusa"]],
 s:[["Pick a recent story from a news source","Roghnaigh scéal a tharla le déanaí ó fhoinse nuachta"],["Ask who, what, where, when, how and why","Fiafraigh cé, cad, cá háit, cathain, conas agus cén fáth"],["Find more sources: maps, Met Éireann, other news sites","Aimsigh tuilleadh foinsí: léarscáileanna, Met Éireann, suíomhanna nuachta eile"],["Explain the geography behind the story","Mínigh an tíreolaíocht taobh thiar den scéal"],["Write a conclusion and present your work","Scríobh conclúid agus cuir do chuid oibre i láthair"]],
 d:[["Include a map to show where it happened","Cuir léarscáil isteach chun a thaispeáint cár tharla sé"],["Say what it means for people and for the environment in future","Abair cad is brí leis do dhaoine agus don chomhshaol amach anseo"],["Compare how two sources tell the story","Cuir i gcomparáid an chaoi a n-insíonn dhá fhoinse an scéal"]],
 k:[["My event is recent and was in the news","Tharla m'eachtra le déanaí agus bhí sí sa nuacht"],["I answered the six question words","D'fhreagair mé na sé cheistfhocal"],["I explained the geography, not only the story","Mhínigh mé an tíreolaíocht, ní hamháin an scéal"],["I listed my sources","Rinne mé liosta de mo chuid foinsí"]],
 res:[["https://www.youtube.com/watch?v=wwms_DGRcjU",["Geography in the News in under 2 minutes","Tíreolaíocht sa Nuacht i níos lú ná 2 nóiméad"],"Geography Talks",["Video, 2 minutes. A quick summary of what to do.","Físeán, 2 nóiméad. Achoimre ghasta ar a bhfuil le déanamh."]],
  ["https://www.youtube.com/watch?v=mVFEku22He8",["CBA 1 podcast, part 1","Podchraoladh MRB 1, cuid 1"],"Geography Talks",["Podcast on YouTube. The first in a series that gives you a starting point for your own story.","Podchraoladh ar YouTube. An chéad cheann i sraith a thugann pointe tosaigh duit do do scéal féin."]]]},
{n:["My geography","Mo thíreolaíocht"],
 w:["You investigate something in your own area, such as a river, traffic, land use or a beach. You collect information yourself, outdoors if you can. You can work alone, in a pair or in a group.","Fiosraíonn tú rud éigin i do cheantar féin: abhainn, trácht, úsáid talún nó trá, mar shampla. Bailíonn tú eolas tú féin, amuigh faoin aer más féidir. Is féidir leat oibriú i d'aonar, i mbeirt nó i ngrúpa."],
 t:["The first term of 3rd Year, over three weeks.","An chéad téarma den tríú bliain, thar thrí seachtaine."],
 h:[["A report in any format","Tuairisc in aon fhormáid"],["Your evaluation and reflection","Do mheastóireacht agus do mhachnamh"]],
 s:[["Choose something local and agree it with your teacher","Roghnaigh rud áitiúil agus aontaigh é leis an múinteoir"],["Write two or three questions to investigate","Scríobh dhá nó trí cheist le fiosrú"],["Collect data: count, measure, survey, sketch or take photos","Bailigh sonraí: comhair, tomhais, déan suirbhé, sceitseáil nó tóg grianghraif"],["Show it in graphs, tables or maps","Taispeáin iad i ngraif, i dtáblaí nó ar léarscáileanna"],["Say what you found and what it means","Abair cad a fuair tú amach agus cad is brí leis"],["Reflect on what worked and what you would change","Déan machnamh ar cad a d'oibrigh agus cad a d'athrófá"]],
 d:[["Stay safe: never do fieldwork alone near water or traffic","Bí sábháilte: ná déan obair pháirce i d'aonar in aice le huisce ná trácht"],["Collect enough data to see a pattern","Bailigh go leor sonraí chun patrún a fheiceáil"],["Think about sustainability in your area","Smaoinigh ar inbhuanaitheacht i do cheantar"]],
 k:[["I collected some data myself","Bhailigh mé roinnt sonraí mé féin"],["My graphs and maps are labelled","Tá lipéid ar mo ghraif agus ar mo léarscáileanna"],["My conclusion answers my questions","Freagraíonn mo chonclúid mo cheisteanna"],["My evaluation and reflection are finished","Tá mo mheastóireacht agus mo mhachnamh críochnaithe"]],
 res:[["https://storymaps.arcgis.com/stories/826172590e494b369141acdc39589f04",["CBA 2: My geography","MRB 2: Mo thíreolaíocht"],"Junior Cycle for Teachers (JCT)",["Web page. A walk through CBA 2 from the teacher support service.","Leathanach gréasáin. Cur síos ar MRB 2 ón tseirbhís tacaíochta do mhúinteoirí."]],
  ["https://www.youtube.com/watch?v=tx8HS-RvaFQ",["Stages of a fieldwork investigation","Céimeanna in imscrúdú allamuigh"],"Saint Aidan's Geography",["Video, 8 minutes. How to plan and carry out fieldwork. It is from a British school, so ignore anything about their exam.","Físeán, 8 nóiméad. Conas obair allamuigh a phleanáil agus a dhéanamh. Is ó scoil Bhriotanach é, mar sin ná bac le haon rud faoina scrúdú siúd."]],
  ["https://visual.cso.ie/?body=entity/ima/cop/2022",["Census 2022 maps","Léarscáileanna Dhaonáireamh 2022"],"Central Statistics Office (CSO)",["Data. See facts about your own area on a map.","Sonraí. Féach ar eolas faoi do cheantar féin ar léarscáil."]]]}]},

business:{must:0,at:1,doc:[CO+"51d62740-08e7-4af2-a3ad-4cbbc4a49e12/AssessmentGL_BS_2017.pdf",CO+"ea31bde8-6516-45d2-9f45-43647ea3d9a0/AssessmentGL_BS_0119_GA.pdf"],c:[
{n:["Business in Action","Gnó á chur i ngníomh"],
 w:["A group project, usually with three to five people. You choose one option: Enterprise in Action, Economics in Action or Finance in Action.","Tionscadal grúpa, le triúr go cúigear de ghnáth. Roghnaíonn sibh rogha amháin: Fiontraíocht, Eacnamaíocht nó Airgeadas á chur i ngníomh."],
 t:["Towards the end of 2nd Year, over up to four weeks.","I dtreo dheireadh an dara bliain, suas le ceithre seachtaine."],
 h:[["One group project, up to 1,500 words, with an action plan and recommendations","Tionscadal grúpa amháin, suas le 1,500 focal, le plean gníomhaíochta agus moltaí"],["Your own research evidence","D'fhianaise taighde féin"],["Your own student reflection","Do mhachnamh féin"]],
 s:[["Agree an idea and give everyone a role","Aontaígí ar smaoineamh agus tugaigí ról do gach duine"],["Do your own part of the research","Déan do chuid féin den taighde"],["Compare what you all found and check the sources","Cuirigí bhur dtorthaí i gcomparáid agus seiceálaigí na foinsí"],["Write an action plan based on the evidence","Scríobhaigí plean gníomhaíochta bunaithe ar an bhfianaise"],["Put the report together with a conclusion and recommendations","Cuirigí an tuairisc le chéile le conclúid agus moltaí"],["Write your own reflection","Scríobh do mhachnamh féin"]],
 d:[["Use primary research, such as a survey, as well as websites","Úsáid taighde príomhúil, suirbhé mar shampla, chomh maith le suíomhanna gréasáin"],["Show other points of view","Taispeáin dearcthaí eile"],["Say honestly how well the group worked together","Abair go hionraic cé chomh maith is a d'oibrigh an grúpa le chéile"]],
 k:[["I have my own research evidence","Tá m'fhianaise taighde féin agam"],["Our action plan comes from our findings","Tá ár bplean gníomhaíochta bunaithe ar ár dtorthaí"],["We have recommendations","Tá moltaí againn"],["My reflection covers my own role","Tá mo ról féin i mo mhachnamh"]],
 res:[["https://www.youtube.com/watch?v=X4fR_-8im5w",["The CBA 1 process","Próiseas MRB 1"],"Corrys Homework",["Video, 12 minutes. The steps in a good CBA 1 and the three areas you can choose from.","Físeán, 12 nóiméad. Na céimeanna in MRB 1 maith agus na trí réimse is féidir a roghnú."]]]},
{n:["Presentation","Cur i láthair"],
 w:["You investigate a business topic of your own choice and present it. You work on your own, and the topic can't be the same as your Business in Action project.","Fiosraíonn tú ábhar gnó de do rogha féin agus cuireann tú i láthair é. Oibríonn tú i d'aonar, agus ní féidir an t-ábhar céanna a úsáid is a bhí i do thionscadal do MRB 1."],
 t:["The first term of 3rd Year, over up to three weeks. The presentation lasts about three minutes.","An chéad téarma den tríú bliain, suas le trí seachtaine. Maireann an cur i láthair timpeall trí nóiméad."],
 h:[["Your presentation, with slides, a poster or props if you like","Do chur i láthair, le sleamhnáin, póstaer nó áiseanna eile más mian leat"]],
 s:[["Choose a topic you can explain in three minutes","Roghnaigh ábhar is féidir leat a mhíniú i dtrí nóiméad"],["Research it and note your sources","Déan taighde air agus scríobh síos do chuid foinsí"],["Work out what you think and how your view changed","Socraigh cad é do thuairim agus conas a d'athraigh sí"],["Plan a clear start, middle and end","Pleanáil tús, lár agus deireadh soiléir"],["Practise out loud and time it","Cleachtaigh os ard agus tomhais an t-am"]],
 d:[["Keep slides short and speak to the class","Coinnigh na sleamhnáin gearr agus labhair leis an rang"],["Use one strong graph or figure","Úsáid graf nó figiúr láidir amháin"],["Tell the class what you learned","Inis don rang cad a d'fhoghlaim tú"]],
 k:[["My topic is different from CBA 1","Tá m'ábhar difriúil ó MRB 1"],["It lasts about three minutes","Maireann sé timpeall trí nóiméad"],["I say how my view developed","Deirim conas a d'fhorbair mo thuairim"],["I am ready for questions","Tá mé réidh do cheisteanna"]],
 res:[["https://www.youtube.com/watch?v=U3t8e2jcZu8",["Business CBA 2 guide","Treoir do MRB 2 sa Ghnó"],"Ardgillan College",["Video, 2 minutes. A short guide presented by Transition Year students.","Físeán, 2 nóiméad. Treoir ghearr ó dhaltaí Idirbhliana."]],
  ["https://www.youtube.com/watch?v=8i1kQrybUmI",["How to prepare a great presentation","Conas cur i láthair den scoth a ullmhú"],"British Council",["Video, 2 minutes. Three simple tips.","Físeán, 2 nóiméad. Trí leid shimplí."]]]}]},

mfl:{must:0,at:0,who:"These CBAs are for students who started 1st Year in September 2026 or later. If you started before that, see the CBAs on the 2nd and 3rd Year page.",whoTo:{"junior-cycle-french":"junior-cycle-french-2nd-3rd-year","junior-cycle-german":"junior-cycle-german-2nd-3rd-year"},rule:"You do both CBAs, one in 2nd Year and one in 3rd Year.",
doc:"https://curriculumonline.ie/junior-cycle/junior-cycle-subjects/modern-foreign-languages/2025/assessment-and-reporting/",docName:"NCCA: assessment in Modern Foreign Languages (2025 course)",c:[
{n:"Examples from my Student Language Portfolio",
 w:"You keep a portfolio of your own work from the start of 1st Year: posters, blogs, recordings, videos and more. Then you choose three pieces.",
 t:"You choose the three pieces in 2nd Year.",
 h:["Three pieces in different formats. At least one has you speaking, and at least one shows something about culture","A reflection with each piece"],
 s:["Save everything you make in one folder","Record yourself early, then again later, to hear how you improve","Make at least one piece about life where the language is spoken","Choose three pieces in different formats","Write a reflection for each: its purpose, what you learned and what you would do differently"],
 d:["Pick pieces that show variety, not three posters","Correct your drafts using your teacher's comments","Use phrases you know well before you try harder ones"],
 k:["One piece has me speaking","One piece shows culture","My three pieces are in different formats","Each piece has a reflection"]},
{n:"Oral Communication Task",
 w:"You speak in the language. You choose an interview, a role-play, a presentation or a conversation about something such as a photo. Your teacher then asks a few simple questions you haven't prepared. You can work alone, in a pair or in a group.",
 t:"3rd Year.",
 h:["The task itself. Your teacher will tell you if there is anything to write"],
 s:["Choose a topic and format that suit you","Write key words and phrases, not a full script","Practise the sounds out loud","Get a friend to ask you surprise questions","Do the task and answer the follow-up questions"],
 d:["You can ask for a question to be repeated, so learn how to say that","You can start from a portfolio piece, but don't repeat what you did for CBA 1","If you make a mistake, fix it and keep going"],
 k:["I can speak without reading","I can ask for a question to be repeated","I have practised surprise questions","My topic doesn't repeat my CBA 1 work"]}]},

mflold:{must:1,at:1,who:"These CBAs are for students who started 1st Year before September 2026. If you started later, the CBAs are different.",whoTo:{"junior-cycle-french-2nd-3rd-year":"junior-cycle-french","junior-cycle-german-2nd-3rd-year":"junior-cycle-german"},doc:CO+"e21d9e9d-cede-4b50-8377-9268f8cb7166/MFL_Assessment_Guidelines.pdf",c:[
{n:"Oral Communication",
 w:"You speak in the language. You choose an interview, a role-play, a presentation with questions, or a conversation about something such as a photo. You can work alone, in a pair or in a group.",
 t:"By the end of 2nd Year, with up to three weeks to prepare. It lasts about 3 to 4 minutes, including your teacher's questions.",
 h:["The task itself","Your own reflection note: your part in it, the materials you used and what you learned"],
 s:["Choose a topic and format that suit you","Write key words and phrases, not a full script","Practise the sounds out loud and record yourself","Get a friend to ask you surprise questions","Do the task, then write your reflection note"],
 d:["Learn how to ask for a question to be repeated","If you make a mistake, fix it and keep going","Clear and simple beats long and confusing"],
 k:["I can speak without reading","I can ask for a question to be repeated","I have practised surprise questions","My reflection note is finished"],
 res:[["https://www.youtube.com/watch?v=tryAYTZQQmE","French CBA 1: introduction","Edel Reidy","Video, 21 minutes. A teacher's first lesson on the oral CBA.","french"],
  ["https://www.youtube.com/watch?v=GVySLsVa2dk","French CBA 1 for a 2nd Year class","LCr","Video, 12 minutes. A teacher introduces the oral CBA to the class.","french"]]},
{n:"The Student Language Portfolio",
 w:"You build a collection of your own work in the language: written, spoken or digital. Then you choose three pieces.",
 t:"You make the pieces in 2nd and 3rd Year, and choose the three in 3rd Year.",
 h:["Three pieces. At least one is spoken, and at least one shows something about the country or culture","A reflection note with each piece"],
 s:["Save everything you make in one folder","Record at least one spoken piece","Make at least one piece about a place where the language is spoken","Improve your drafts using your teacher's comments","Choose three and write a reflection note for each"],
 d:["Pick pieces that show different skills","Think about who each piece is for","Show how you improved from the first draft"],
 k:["One piece is spoken","One piece shows the country or culture","I corrected my drafts","Each piece has a reflection note"]}]},

engineering:{must:2,at:0,doc:CO+"bb96a1bf-ad0c-4a7a-bd62-5bd797ce9e37/Engineering-AG.pdf",c:[
{n:"Engineering in action",
 w:"You investigate how engineering is used in real life and present what you find. You can research with others, but you hand in your own work.",
 t:"Up to three weeks in class. It comes before CBA 2.",
 h:["Your own learning log in any format: a report, slides, video, blog or audio","Models or photos, if you made any"],
 s:["Choose something engineered, such as a bridge, a bike or a wind turbine","Research how it works and how it is made","Explain the engineering principles behind it","Evaluate it: what works well and what could be better?","Present your findings"],
 d:["Use labelled sketches and diagrams","Link the idea to materials and processes you have used in the workshop","Finish with a real conclusion, not a summary"],
 k:["I explained the engineering principles","I used more than one source","I evaluated what I found","My log covers research, principles, evaluation and presentation"]},
{n:"Research and development",
 w:"You research the theme set for the final project. It gives you ideas before you start making. You work on your own.",
 t:"3rd Year, over up to three weeks, before the project.",
 h:["Your own research in any format: written, digital, visual or audio"],
 s:["Read the theme and the project instructions carefully","Research existing products and solutions","Explore the ideas behind them: mechanisms, materials, electronics","Sketch early ideas of your own","Present your research clearly"],
 d:["Do this well and your project gets easier","Say how each finding could help your design","Keep all your sketches, even rough ones"],
 k:["My research fits the theme","I looked at existing solutions","I explained the main ideas","I can use this in my project"]}]},

wood:{must:2,at:0,doc:CO+"33dcb2a2-019c-44a3-91e9-5d16d6ae9c00/Wood-Technology-AG.pdf",c:[
{n:"Wood science in our environment",
 w:"You investigate a wood science topic, such as forestry, biodiversity, moisture in wood or timber in building. You can research with others, but you hand in your own work.",
 t:"Up to three weeks in class. It comes before CBA 2.",
 h:["Your own learning log in any format: written, digital, visual or audio","Models or samples, if you made any"],
 s:["Choose a topic and turn it into a question","Research it, and test or observe something if you can","Explain the wood science behind it","Link it to your area or to the wider world","Evaluate what you found and present it"],
 d:["Photos of real trees, timber and joints make good evidence","Name the wood species you talk about","Finish with a conclusion that answers your question"],
 k:["My topic is about wood science","I linked it to a local or global issue","I evaluated my findings","I listed my sources"]},
{n:"Student self-analysis and evaluation",
 w:"You look back at your own project work and judge your skills: research, sketching, hand tools, machines and finishing. You work on your own.",
 t:"Up to three weeks in class, looking back at work from 1st and 2nd Year. It helps you get ready for the final project.",
 h:["Your own analysis in any format: written, digital, visual or audio"],
 s:["Gather evidence: old projects, photos, sketches and teacher feedback","Go through each skill in turn","Say what you do well and show proof","Say what needs work and why","Plan how you will use this in your final project"],
 d:["Take photos of your projects from 1st Year on","Be exact: \"my dovetail had a 2 mm gap\" beats \"it was OK\"","Being honest about a weakness is a strength here"],
 k:["I covered several different skills","I have evidence for each one","I named strengths and areas to improve","I said how this will help my project"]}]},

religion:{must:0,at:1,doc:CO+"ff1ce67e-383a-4b07-93b9-ecd75eaa77a9/RE-Assessment-Guidelines-EN.pdf",c:[
{n:"A person of commitment",
 w:"You research a person whose religious beliefs or worldview led them to make a positive difference. You can work alone or in a group of up to three or four.",
 t:"Three weeks, finished by the end of 2nd Year.",
 h:["A report in any format, such as an essay, blog, interview, letter or talk. A talk lasts about three minutes","In a group, your own page on what you did and what you learned"],
 s:["Choose a person and agree it with your teacher. They can be famous or local, living or dead","Write your questions about them","Find out what they believed and what they did","Show how their beliefs led to their actions","Say what you learned for your own life","Put your report together"],
 d:["The link between beliefs and actions is the main point","Someone local can be a great choice","Use more than one source"],
 k:["I showed what they believed","I showed the difference they made","I linked their beliefs to their actions","I included my own reflection"],
 res:[["https://www.dib.ie/",["Dictionary of Irish Biography","Dictionary of Irish Biography"],"Royal Irish Academy","Reference website. Reliable life stories of nearly 11,000 people. Useful if you choose someone Irish."]]},
{n:"The human search for meaning",
 w:"You explore how people have searched for answers to life's big questions. You look at evidence from art, buildings or archaeology, such as a painting, a song, a mosque or a tomb. You can work alone or in a group of up to three or four.",
 t:"Three weeks in 3rd Year.",
 h:["A report in any format. A talk lasts about three minutes","In a group, your own page on what you did and what you learned"],
 s:["Pick a big question, such as \"What happens when we die?\"","Choose a piece of art, a building or an ancient site that explores it","Find out who made it, when and why","Explain what it says about the big question","Give your own response","Put your report together"],
 d:["Describe the evidence closely before you explain it","Your own faith is not being assessed","Don't just download information. Say what you think"],
 k:["My big question is clear","My evidence is art, a building or archaeology","I explained how the two are linked","I gave my own response"]}]},

art:{must:2,at:0,doc:CO+"96b1498e-8eac-4391-80b0-2744098568fe/Assessment_Guidelines_Visual_Art.pdf",c:[
{n:"From Process to Realisation",
 w:"You take one of three set themes and turn it into a finished piece in one area: Art, Craft or Design. You can work alone or in a group of up to three.",
 t:"2nd Year, over up to four months.",
 h:["Your sketchpad, showing research, experiments and development","Your finished work","A reflection. A recorded one can be up to three minutes"],
 s:["Choose a theme","Draw from real things and collect ideas in your sketchpad","Try different materials and write notes beside them","Develop your best idea step by step","Make the finished piece","Reflect on what you did and learned"],
 d:["The journey counts, so don't tear pages out","Use the words: line, shape, colour, texture, tone","Look at artists who worked on a similar idea"],
 k:["My sketchpad shows how the idea developed","I wrote notes beside my work","My finished piece fits the theme","My reflection is done"],
 res:[["https://www.youtube.com/watch?v=7G-NXj2OSWg","Joe Caslin on his artistic process","Junior Cycle","Video, 10 minutes. An Irish artist explains how an idea becomes a finished piece. It was made to support this CBA."]]},
{n:"Communicate and Reflect",
 w:"You choose from the themes in the State Examinations Commission brief and start developing ideas in your sketchpad. Then you present them to your teacher and classmates and use their feedback. You work on your own, in the two areas you didn't use for CBA 1.",
 t:"3rd Year, over up to three months. The brief comes out at the start of 3rd Year.",
 h:["A selection from your sketchpad","The Communicate and Reflect form, with the feedback you got and what you will do next"],
 s:["Read the brief and choose your theme or themes","Research and draw from real things","Try out ideas in both areas","Choose the best pages to show","Present them and listen to the feedback","Fill in the form with your next steps"],
 d:["This is the starting point for your final pieces","Ask for feedback you can use: \"What should I develop?\"","If CBA 1 wasn't 3D, one area is normally 3D. Ask your teacher, as this was dropped for the 2027 exam"],
 k:["My work fits the theme","I have ideas in both areas","I wrote down the feedback","I know my next steps"]}]},

music:{must:2,at:0,doc:CO+"38743663-f701-4574-8c8e-702d6dc315c1/AssessmentGuidelines_Music.pdf",c:[
{n:"Composition portfolio",
 w:"You compose music over time and keep it in a portfolio. Then you choose two pieces. Any style is fine, for voice or instruments.",
 t:"You choose your two pieces towards the end of 2nd Year.",
 h:["Two compositions: written, recorded or digital","A reflection with each: the idea, where it came from and what you learned"],
 s:["Save every idea, even a four-bar tune","Decide what each piece is for: a film scene, a song, a jingle","Develop it: repeat, change, add harmony or rhythm","Record it and listen back","Choose your best two","Write your reflections"],
 d:["A short idea that develops well beats a long one that doesn't","Write for instruments you know, so it can be played","Explain your choices using music words"],
 k:["I have two finished pieces","Each piece has a clear purpose","Each piece develops an idea","Each has a reflection"],
 res:[["https://www.youtube.com/watch?v=jPqXyXia0Zo","Composing a soundtrack for your CBA","The King's Hospital Music Tutorials","Video, 14 minutes. A lesson from an Irish school. The second of its soundtrack videos."],
  ["https://www.youtube.com/watch?v=-npi9-IuwBs","5 mistakes every student composer makes","Ryan Leach","Video, 9 minutes. General composing advice. It isn't made for the Junior Cycle."]]},
{n:"Programme note",
 w:"You write a short note that introduces the three pieces in your practical exam to the audience.",
 t:"3rd Year, with up to three weeks to write it. It's due two weeks before the practical exams start.",
 h:["Your own programme note in any format. It covers all three pieces"],
 s:["List your three pieces and who wrote them","Research each composer or songwriter","Find out when and why each piece was written","Give the listener one thing to listen out for in each","Say what your part is if you play in a group"],
 d:["Keep it short and lively, like a real concert programme","Use your own words","Listen to a well-known performer play your piece"],
 k:["All three pieces are included","Each has some background","Each has something to listen for","I said what my role is in group pieces"],
 res:[["https://mymusictheory.com/how-to-write-programme-notes/","How to write programme notes","My Music Theory","Web page. Good on research and writing for an audience. It is for older music exam students, so keep yours much shorter."]]}]},

homeec:{must:2,at:0,doc:CO+"23c8f863-8812-4141-8224-886f69ab291a/HomeEC_AssessmentGL_190418.pdf",c:[
{n:"Creative textiles",
 w:"You make a textile item for a person or the home, or you upcycle an old one. You follow the design brief process and work on your own.",
 t:"2nd Year, over about 8 to 10 weeks.",
 h:["Your textile item, with a care label attached","Your design brief folder: two sketched solutions, your choice with reasons, a list of resources and a work plan","A short reflection"],
 s:["Choose your brief: make or upcycle","List the factors to think about: cost, time, skill, use","Sketch two solutions and pick one, with two reasons","List your resources and write a work plan","Make the item and attach the care label","Reflect on how it went"],
 d:["Pick something you can finish well in the time","Neat stitching beats a complicated design","Show how it is sustainable"],
 k:["I sketched two solutions","I gave two reasons for my choice","My care label is correct and attached","My reflection is done"],
 res:[["https://www.youtube.com/watch?v=l-PfkdN2DSA","Envelope pillow cover, 3 ways","Tamara's Joy","Video, 12 minutes. A sewing lesson for beginners. Handy if you are making a cushion cover."]]},
{n:"Food literacy skills brief",
 w:"You research and plan the brief for your practical food exam. You draw the brief from a list set by the State Examinations Commission. You work on your own.",
 t:"3rd Year, before the practical food exam.",
 h:["Your plan: the brief, three factors, two possible solutions, two sources, your choice and two reasons","A reflection on the feedback you got and how you used it"],
 s:["Read the brief and underline the key words","List three factors to think about","Research and find two possible solutions","Choose one and give two reasons","Get feedback from your teacher and classmates","Write your reflection and update your plan"],
 d:["This is the plan for your practical exam, which is worth half of your final exam marks","Choose dishes you have cooked before","Check that every dish answers the brief"],
 k:["I have three factors","I have two solutions and two sources","I gave two reasons for my choice","I used the feedback I got"]}]},

coding:{short:1,doc:CO+"79e917af-e0ef-4bdc-9f38-bb7b6d11a372/CODING_Assessment_Guidelines_2025_EN.pdf",who:"This follows the 2025 course. If you started 1st Year before September 2026, ask your teacher which version you are doing.",c:[
{n:"Putting the pieces together",
 w:"You choose one of two options. In the software project, a team of two or three plans, builds and presents a program. In the coding portfolio, you collect three to five examples of your own coding work from across the course.",
 t:"2nd or 3rd Year, after you have worked on all three strands. It takes about 6 to 8 hours.",
 h:["Software project: notes on your own part and your code, the presentation, and a reflection on the feedback","Coding portfolio: three to five pieces, a short note with each, and an overall reflection"],
 s:["Choose your option with your teacher","Project: agree the idea and who does what. Portfolio: gather all your coding work","Project: design, build and test. Portfolio: choose pieces from all three strands","Write down what you did and why","Project: present it and note the feedback. Portfolio: write a reflection for each piece","Finish your overall reflection"],
 d:["Add comments to your code as you go","Take screenshots of bugs and how you fixed them","Mention any legal or ethical issues, such as privacy or copyright"],
 k:["My own part is clear","My code is tested and has comments","I mentioned an ethical or legal issue","My reflection shows how I solved problems"]}]},

cspe:{short:1,doc:CO+"85185792-37f3-4249-be55-a0525aa850f8/CSPE_AssessmentGuidelines_Feb2017.pdf",c:[
{n:"Citizenship Action Record",
 w:"You take part in citizenship actions during the course, such as a campaign, a survey or a fundraiser. Then you make a record of one of them. The action can be done in a group, but the record is your own.",
 t:"2nd or 3rd Year. It takes about 6 to 8 hours of class time.",
 h:["Your own Action Record in any format: written, digital, visual or audio","Evidence, such as photos, screenshots or letters"],
 s:["Choose the action that meant the most to you","Say why you chose it and what you hoped to achieve","Describe what you did yourself","Say what you learned and which skills you built","Say if your opinions changed","Add your evidence"],
 d:["Collect photos and notes during the action, not afterwards","Write \"I\" as well as \"we\", so your own part is clear","It's fine if the action didn't fully work. Say what you learned"],
 k:["My own part is clear","I have evidence","I said what skills I built","I reflected on what it means for me now"],
 res:[["https://www.youtube.com/watch?v=zaL1K7cKZI0","How to tackle the CSPE CBA","Gary Carmody","Video, 5 minutes. A short tutorial. It is about six years old, so use the rules on this page."]]}]},

sphe:{short:1,doc:CO+"1563ea80-abf5-4fd1-91f0-77b0b8b8df5f/Assessment-Guidelines-for-publication-2024.pdf",c:[
{n:"Option 1: Portfolio of my learning",opt:1,
 w:"You choose three pieces of your work from SPHE that mattered to you, and reflect on each. You do this on your own.",
 t:"You gather work all through the course and make your final choice in 3rd Year.",
 h:["Three pieces of work, such as writing, posters, audio or video","A reflection with each piece"],
 s:["Keep your SPHE work in one place","Choose three pieces from different parts of the course","Say why you chose each one","Say what you learned and how it helps in your life"],
 d:["Share only what you are comfortable with your teacher reading","Choose pieces that show how you changed or grew","Talk to your teacher if a topic is hard for you"],
 k:["I have three pieces","They come from different strands","I said why I chose each","I linked each to my own life"],
 res:[["https://www.youtube.com/watch?v=vNBDzGsuDG0","Cracking the Junior Cycle SPHE CBA","Skilly","Video, 6 minutes. An overview of the SPHE CBA."]]},
{n:"Option 2: Taking action for SPHE",opt:1,
 w:"You research a health or wellbeing topic and take action on it, such as running a campaign at school. It works best in a pair or a group of three, but you write your own report.",
 t:"2nd or 3rd Year. It takes about 6 hours of class time.",
 h:["The project, in any format","Your own report on your part and what you learned"],
 s:["Choose a topic that matters to people your age","Find reliable information, such as from the HSE","Decide who your audience is and how to reach them","Carry out your action","Write your own report and reflection"],
 d:["Check who runs a website before you trust it","Think about how your audience might feel","Say what you would do differently next time"],
 k:["My sources are reliable","I thought about my audience","My own part is clear","My reflection says what I learned"],
 res:[["https://www.youtube.com/watch?v=vNBDzGsuDG0","Cracking the Junior Cycle SPHE CBA","Skilly","Video, 6 minutes. An overview of the SPHE CBA."]]}]}
};
var U={
 title:["Your CBAs","Do chuid MRBanna"],one:["Your CBA","Do MRB"],
 intro:["A Classroom-Based Assessment (CBA) is work you do in class. Your own teacher assesses it.","Is obair a dhéanann tú sa rang é Measúnú Rangbhunaithe (MRB). Déanann do mhúinteoir féin measúnú air."],
 cba:["CBA","MRB"],w:["What it is","Cad é féin"],t:["When it happens","Cathain a dhéantar é"],h:["What you hand in","Cad a thugann tú isteach"],s:["Steps","Céimeanna"],d:["Tips for doing well","Leideanna"],k:["Check before you finish","Seiceáil sula gcríochnaíonn tú"],
 ticks:["Your ticks are saved on this device.","Sábháiltear do chuid ticeanna ar an ngléas seo."],
 which:["Which ones do I do?","Cé acu a dhéanaim?"],
 r0:["Started 1st Year in September 2026 or later: you do both CBAs.","Má thosaigh tú sa chéad bhliain i Meán Fómhair 2026 nó níos déanaí, déanann tú an dá MRB."],
 r1:["Sitting the Junior Cycle exams in 2027 or 2028: you do at least one CBA. Your school decides if you do one or both.","Má tá tú ag déanamh scrúduithe na Sraithe Sóisearaí in 2027 nó 2028, déanann tú MRB amháin ar a laghad. Socraíonn an scoil an ndéanfaidh tú ceann amháin nó an dá cheann."],
 rm:["Sitting the Junior Cycle exams in 2027 or 2028: you must do CBA #. Your school decides if you do the other one too.","Má tá tú ag déanamh scrúduithe na Sraithe Sóisearaí in 2027 nó 2028, ní mór duit MRB # a dhéanamh. Socraíonn an scoil an ndéanfaidh tú an ceann eile freisin."],
 at:["There is no Assessment Task for the 2027 and 2028 exams.","Níl aon Tasc Measúnaithe ann do scrúduithe 2027 agus 2028."],
 rs:["This is a short course, so there is one CBA and no exam.",""],opt:["You do one of these two options, not both.",""],
 date:["Your school sets the exact dates, so ask your teacher.","Socraíonn an scoil na dátaí cruinne, mar sin fiafraigh de do mhúinteoir."],
 judge:["How is it judged?","Conas a dhéantar measúnú air?"],
 j1:["Your teacher picks the description that fits your work best:","Roghnaíonn do mhúinteoir an tuairisc is fearr a oireann do do chuid oibre:"],
 lv:[["Exceptional","Above expectations","In line with expectations","Yet to meet expectations"],["Thar barr ar fad","Os cionn na n-ionchas","Ag teacht leis na hionchais","Níor chomhlíon na hionchais go fóill"]],
 j2:["It appears on your Junior Cycle Profile of Achievement (JCPA). It is separate from your exam grade.","Bíonn sé ar do Phróifíl Gnóthachtála na Sraithe Sóisearaí (PGSS). Tá sé ar leithligh ó do ghrád scrúdaithe."],
 res:["Helpful resources","Acmhainní cabhracha"],resp:["Free, and made by other people. Your teacher's advice comes first.","Saor in aisce, agus déanta ag daoine eile. Is í comhairle do mhúinteora is tábhachtaí."],
 more:["More on this site:","Tuilleadh ar an suíomh seo:"],doc:["Official NCCA assessment guidelines","Treoirlínte oifigiúla an CNCM"],docen:["","(i mBéarla)"],other:"See those CBAs",hub:["CBA hub: every subject's CBAs","Mol na MRBanna: MRBanna gach ábhair"]
};
window.YERRA_CBA={SUBJECTS:SUBJECTS,U:U}; /* read by yerra-hub.js for cba-hub/ */
var folder=location.pathname.replace(/\/(index\.html)?$/,"").split("/").pop(),P=PAGES[folder],S=P&&SUBJECTS[P[0]],app=document.getElementById("app");
if(!S||!app)return;
var KEY="yerra-cba",saved={},open={};
try{saved=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var bilingual=Array.isArray(S.c[0].n);
var lang=function(){return bilingual&&document.documentElement.lang==="ga"?1:0};
var L=function(v){return Array.isArray(v)?v[lang()]:v};
var li=function(a){return a.map(function(x){return"<li>"+esc(L(x))+"</li>"}).join("")};
/* Free resources for one CBA. Irish pages say when a resource is in English. */
var help=function(c){
  var r=(c.res||[]).filter(function(x){return!x[4]||folder.indexOf(x[4])>-1});
  return r.length?"<h3>"+L(U.res)+"</h3><p>"+L(U.resp)+'</p><ul class="yres">'+r.map(function(x){
    return'<li><a href="'+esc(L(x[0]))+'" target="_blank" rel="noopener">'+esc(L(x[1]))+"</a>"+(lang()&&x[5]!=="ga"?" (as Béarla)":"")+"<br><small>"+esc(x[2])+". "+esc(L(x[3]))+"</small></li>"}).join("")+"</ul>":"";
};
var now=function(){return decodeURIComponent(location.hash.slice(1))};

function rules(){
  var r=[];
  if(S.short)r=[L(S.c.length>1?U.opt:U.rs)];
  else if(S.rule)r=[S.rule];
  else{
    if(P[0]!=="mflold")r.push(L(U.r0));
    r.push(S.must?L(U.rm).replace("#",S.must):L(U.r1));
    if(S.at)r.push(L(U.at));
  }
  r.push(L(U.date));
  return"<ul>"+r.map(function(x){return"<li>"+esc(x)+"</li>"}).join("")+"</ul>";
}
function html(){
  var one=S.c.length===1,g=lang();
  var h='<h2 tabindex="-1">'+L(one||S.short?U.one:U.title)+"</h2><p>"+L(U.intro)+"</p>";
  if(S.who)h+='<p class="yfor">'+esc(S.who)+(S.whoTo&&S.whoTo[folder]?' <a href="../'+S.whoTo[folder]+'/#cba">'+U.other+"</a>":"")+"</p>";
  S.c.forEach(function(c,i){
    var id=P[0]+"-"+(i+1);
    h+='<details data-n="'+i+'"'+(open[i]?" open":"")+"><summary>"+(one||c.opt?"":"<b>"+L(U.cba)+" "+(i+1)+"</b> ")+esc(L(c.n))+"</summary><div>"+
      "<h3>"+L(U.w)+"</h3><p>"+esc(L(c.w))+"</p><h3>"+L(U.t)+"</h3><p>"+esc(L(c.t))+"</p>"+
      "<h3>"+L(U.h)+"</h3><ul>"+li(c.h)+"</ul><h3>"+L(U.s)+"</h3><ol>"+li(c.s)+"</ol><h3>"+L(U.d)+"</h3><ul>"+li(c.d)+"</ul>"+
      "<h3>"+L(U.k)+'</h3><ul class="tk">'+c.k.map(function(x,j){var k=id+"-"+(j+1);return'<li><label><input type="checkbox" data-k="'+k+'"'+(saved[k]?" checked":"")+"> <span>"+esc(L(x))+"</span></label></li>"}).join("")+'</ul><p class="sm">'+L(U.ticks)+"</p>"+help(c)+"</div></details>";
  });
  h+='<details data-n="r"'+(open.r?" open":"")+"><summary>"+L(S.short||S.rule?U.judge:U.which)+"</summary><div>"+rules()+
    (S.short||S.rule?"":"<h3>"+L(U.judge)+"</h3>")+"<p>"+L(U.j1)+"</p><ul>"+U.lv[g].map(function(x){return"<li>"+x+"</li>"}).join("")+"</ul><p>"+L(U.j2)+"</p></div></details>";
  var f=[];
  if(P[1])f.push(L(U.more)+" "+P[1].map(function(x){return'<a href="#'+x[0]+'">'+esc(L(x[1]))+"</a>"}).join(", "));
  f.push('<a href="../cba-hub/'+(lang()?"?ga":"")+'">'+L(U.hub)+"</a>");
  f.push('<a href="'+esc(L(S.doc))+'" target="_blank" rel="noopener">'+esc(S.docName||L(U.doc))+"</a>"+(S.docga?(g?"":" (in Irish)"):g&&!Array.isArray(S.doc)?" "+L(U.docen):""));
  return h+'<p class="sm">'+f.join("<br>")+"</p>";
}
function add(){
  if(document.getElementById("cba"))return;
  var start=app.querySelector(".start"),main=start?null:app.querySelector(".hero")&&app.querySelector("main");
  if(!start&&!main)return;
  var s=document.createElement("section");s.id="cba";s.className="ycba";s.innerHTML=html();
  if(start)start.after(s);else main.prepend(s);
  s.querySelectorAll("details").forEach(function(d){d.addEventListener("toggle",function(){open[d.dataset.n]=d.open})});
  s.addEventListener("change",function(e){
    var k=e.target.dataset.k;if(!k)return;
    try{saved=JSON.parse(localStorage.getItem(KEY))||{}}catch(x){}
    if(e.target.checked)saved[k]=1;else delete saved[k];
    try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(x){}
  });
}
function jump(){
  if(now()!=="cba")return;
  add();var s=document.getElementById("cba");if(!s)return;
  var d=s.querySelector("details");d.open=true;
  s.scrollIntoView({block:"start"});s.querySelector("h2").focus({preventScroll:true});
}
var css=document.createElement("style");
css.textContent=".ycba{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px 20px;margin:0 0 24px;scroll-margin-top:84px}main>.ycba:first-child{margin-top:24px}"+
".ycba h2{margin:0 0 6px;font-size:26px}.ycba h2:focus{outline:none}.ycba h3{margin:16px 0 4px;font-size:18px}.ycba p{margin:0 0 10px;max-width:75ch}"+
".ycba details{background:var(--bg);border:1px solid var(--line);border-radius:12px;margin:8px 0}.ycba summary{cursor:pointer;padding:12px 14px;min-height:44px;font-weight:600}"+
".ycba summary:focus-visible,.ycba a:focus-visible{outline:3px solid var(--gold,#ffc83d);outline-offset:2px}.ycba summary b{margin-right:6px}"+
".ycba details>div{padding:0 16px 12px}.ycba details h3:first-child{margin-top:4px}.ycba ul,.ycba ol{margin:0 0 8px;padding-left:24px;max-width:70ch}.ycba li{margin:4px 0}"+
".ycba .tk{list-style:none;padding:0}.ycba .tk label{display:flex;gap:10px;align-items:flex-start;min-height:32px;cursor:pointer}.ycba .tk input{flex:none;width:20px;height:20px;min-height:0;margin:3px 0 0!important;accent-color:#0e6a78}"+
".ycba .yres li{margin:8px 0}.ycba .yres small{color:var(--soft);font-size:15px}.ycba .sm{color:var(--soft);font-size:15px;margin:10px 0 0}.ycba .yfor{font-weight:600}.ycba a{color:var(--link,var(--ink));text-decoration:underline}";
document.head.append(css);
new MutationObserver(add).observe(app,{childList:true,subtree:true});
addEventListener("hashchange",function(){setTimeout(jump,80)});
add();setTimeout(jump,120);
})();

/* Podcast episodes for each topic, shown beside the videos on a subject page.
   To add one: put the topic id (the part after # in the address) under its
   folder in TOPICS. Each episode is [link, title, who made it, minutes, note].
   Minutes and note can be left out. "more" holds the rest of a series, folded away.
   Another subject also needs this file's script tag added before yerra-links.js.
   Presses are counted in GoatCounter as "Podcast: <title>". */
(function(){
var AB="https://audioboom.com/posts/",EP="https://theenglishpod.buzzsprout.com/1938126/episodes/",BBC="https://www.bbc.co.uk/programmes/",
SG="https://podcasts.apple.com/ie/podcast/id1508537475?i=",HH="https://podcasts.apple.com/ie/podcast/id1544934711?i=",
S="Studyclix Explains",E="The English Pod",I="BBC, In Our Time",G="Skin in the Game",H="History Hub",
JC="Junior Cycle level: a quick recap";
var treaty=[HH+"1000502439582","The Anglo-Irish Treaty, with Diarmaid Ferriter",H,34],
lockout=[HH+"1000514251104","Trade unions and the 1913 Lockout, with Catherine Cox",H,20];
var TOPICS={
"leaving-cert-english":{
 exam:{list:[[EP+"10694514-paper-one-exam-advice","Paper One: exam advice",E,22]]},
 othello:{list:[[AB+"8032535-the-othello-podcast-1-overview-of-othello","Othello 1: overview of the play",S,16],[AB+"8032540-the-othello-podcast-3-iago-s-character","Othello 3: Iago",S,12]],
  more:[[AB+"8032537-the-othello-podcast-2-othello-s-character","Othello 2: Othello",S,14],[AB+"8032542-the-othello-podcast-4-desdemona-s-character","Othello 4: Desdemona",S,15],[AB+"8032545-the-othello-podcast-5-minor-characters","Othello 5: minor characters",S,16],[AB+"8032548-the-othello-podcast-6-key-scenes","Othello 6: key scenes",S,24],[AB+"8032550-the-othello-podcast-7-themes","Othello 7: themes",S,18],[AB+"8032552-the-othello-podcast-8-shakespeare-s-writing-techniques","Othello 8: Shakespeare's writing techniques",S,14]]},
 hamlet:{list:[[AB+"8449767-the-hamlet-podcast-2-plot-overview","Hamlet 2: the plot",S,6],[AB+"8449773-the-hamlet-podcast-3-the-character-of-hamlet","Hamlet 3: Hamlet",S,10]],
  more:[[AB+"8449151-the-hamlet-podcast-1-background-to-the-play","Hamlet 1: background to the play",S,9],[AB+"8449779-the-hamlet-podcast-4-the-character-of-claudius","Hamlet 4: Claudius",S,6],[AB+"8449783-the-hamlet-podcast-5-the-characters-of-gertrude-and-ophelia","Hamlet 5: Gertrude and Ophelia",S,5],[AB+"8449800-the-hamlet-podcast-6-the-characters-of-polonius-and-laertes","Hamlet 6: Polonius and Laertes",S,6],[AB+"8449802-the-hamlet-podcast-7-minor-characters","Hamlet 7: minor characters",S,7],[AB+"8449805-the-hamlet-podcast-8-themes","Hamlet 8: themes",S,11],[AB+"8449808-the-hamlet-podcast-9-imagery-and-symbolism","Hamlet 9: imagery and symbolism",S,5]]},
 gatsby:{list:[[BBC+"m000r4tq","The Great Gatsby",I,56,"A discussion between experts, not an exam guide"]]},
 hamnet:{list:[["https://www.folger.edu/podcasts/shakespeare-unlimited/maggie-ofarrell-hamnet/","Maggie O'Farrell on Hamnet","Folger Shakespeare Library",0,"An interview with the author. It talks about how the book ends"]]},
 dracula:{list:[[BBC+"m0034z6m","Dracula",I,0,"A discussion between experts, not an exam guide"]]},
 comparative:{list:[[AB+"8072994-lc-english-tips-for-the-comparative","Tips for the comparative",S,26]]},
 unseen:{list:[[AB+"8083088-lc-english-tips-for-unseen-poetry","Tips for unseen poetry",S,36]]},
 dickinson:{list:[[AB+"8166087-emily-dickinson","Emily Dickinson: ten poems, with tips",S,44],[EP+"12927689-emily-dickinson","Emily Dickinson",E,34]]},
 donne:{list:[[BBC+"m001gx0k","John Donne",I,52,"A discussion between experts, not an exam guide"]]},
 yeats:{list:[[AB+"8225774-w-b-yeats","W. B. Yeats: the poems, with tips",S,44,"Made in 2023. It does not list An Acre of Grass"],[EP+"10662264-w-b-yeats","W. B. Yeats",E,37]]},
 meehan:{list:[[AB+"8254799-paula-meehan","Paula Meehan: ten poems, with tips",S,40]]},
 bishop:{list:[[EP+"10624553-elizabeth-bishop","Elizabeth Bishop",E,38]]},
 kavanagh:{list:[[AB+"8658441-patrick-kavanagh-poem-summaries-tips-for-leaving-cert-english-poetry-revision","Patrick Kavanagh: ten poems, with tips",S,46]]},
 mahon:{list:[[EP+"12845852-derek-mahon","Derek Mahon",E,34]]},
 heaney:{list:[["https://nli.ie/learn/podcast-leaving-cert-heaney-mythology-and-tradition","Heaney: mythology and tradition","National Library of Ireland",12,"Works through a sample exam question"],[AB+"8386178-seamus-heaney-poem-summaries-and-tips-for-the-leaving-cert-english-poetry-exam","Seamus Heaney: the poems, with tips",S,52]]},
 hopkins:{list:[[BBC+"m0003clk","Gerard Manley Hopkins",I,48,"A discussion between experts, not an exam guide"]]},
 nichuilleanain:{list:[[AB+"8408425-eilean-ni-chuilleanain-poem-summaries-tips-for-leaving-cert-english-poetry-revision","Eiléan Ní Chuilleanáin: the poems, with tips",S,45]]},
 plath:{list:[[AB+"8289243-the-sylvia-plath-podcast","Sylvia Plath: ten poems, with tips",S,39]]}
},
"leaving-cert-history":{
 famine:{list:[[BBC+"m0003rj1","The Great Irish Famine",I,0,"A discussion between historians, not an exam guide"]]},
 parnell:{list:[["https://www.newstalk.com/podcasts/hidden-histories/hidden-histories-parnellism","Parnellism, with Donal Fallon","Newstalk, Hidden Histories"]]},
 newnationalism:{list:[[HH+"1000505081600","Votes for women in Ireland, with Fionnuala Walsh",H,34],[SG+"1000559982606","Identities on the island of Ireland in 1911",G,8]]},
 lockout:{list:[lockout]},
 cs1913:{list:[lockout]},
 rising:{list:[[SG+"1000559982607","Unionist opposition to Home Rule",G,7],[SG+"1000560132038","Planning the 1916 Rising",G,7]],
  more:[[SG+"1000559982610","The political landscape in 1911",G,6],[SG+"1000559982609","Nationalist opposition to partition",G,8],[SG+"1000559982608","The Larne and Howth gun-runnings",G,6],[SG+"1000560132039","James Connolly and the Irish Citizen Army",G,8],[SG+"1000560135194","The 1916 Rising, part 1",G,7]]},
 treaty:{list:[treaty,[SG+"1000491516111","The Anglo-Irish Treaty, 1921",G,9,JC]],
  more:[[SG+"1000491516110","The War of Independence, 1919 to 1921",G,11,JC],[SG+"1000492339138","The Civil War, 1922 to 1923",G,11,JC]]},
 ireland3cs:{list:[treaty]},
 freestate:{list:[[HH+"1000516271264","Culture and religion in independent Ireland, with Susannah Riordan",H,35,"Answers a 2018 Higher Level exam question"]]},
 ni2:{list:[[SG+"1000508386936","The causes of the Troubles",G,11,JC],[SG+"1000508518234","The beginning of the Troubles",G,13,JC]]},
 ni3:{list:[[SG+"1000514267753","The Troubles: the search for peace",G,13,JC]]},
 ni5cs:{list:[["https://shows.acast.com/the-beltel/episodes/sunningdale-and-the-ulster-workers-strike-the-forgotten-powe","Sunningdale and the Ulster Workers' Strike, part 1","The BelTel, Belfast Telegraph"]]},
 republic1:{list:[[HH+"1000518204415","Economic change in the 1950s, with Paul Rouse",H,21]]},
 republic2:{list:[[SG+"1000507311571","Ireland in the 1960s",G,13,JC]]},
 germany1:{list:[[BBC+"b019gy9p","1848: Year of Revolution",I,42,"A discussion between historians, not an exam guide"]]},
 italy:{list:[[BBC+"b083qx9j","Garibaldi and the Risorgimento",I,0,"A discussion between historians, not an exam guide"]]},
 reich:{list:[[BBC+"b00775pm","Bismarck",I,28,"A discussion between historians, not an exam guide"]]},
 fascism:{list:[[SG+"1000542606806","Mussolini's March on Rome",G,7],[SG+"1000550609008","Hitler's rise to power, part 1",G,6]],
  more:[[SG+"1000539998969","The origins of Mussolini's Fascist Party",G,7],[SG+"1000542607350","The Fascist victory in the 1924 election",G,6],[SG+"1000542609023","Propaganda in Fascist Italy",G,8],[SG+"1000542609562","Corporatism in Fascist Italy",G,6],[SG+"1000542610122","Indoctrination in Fascist Italy",G,6],[SG+"1000544216939","Chaos in the Weimar Republic after World War I",G,8],[SG+"1000544218265","Stresemann and the golden era of the Weimar Republic",G,6],[SG+"1000550609007","Hitler's rise to power, part 2",G,8],[SG+"1000550611760","Terror in Nazi Germany",G,6],[SG+"1000550611761","Economic policies in Nazi Germany",G,6],[SG+"1000553484586","Propaganda in Nazi Germany, part 1",G,6],[SG+"1000559979540","Propaganda in Nazi Germany, part 2",G,8],[HH+"1000506915395","Fascist regimes in Europe between the wars, with Robert Gerwarth",H,23]]},
 stalin:{list:[[SG+"1000537893209","Collectivisation in the USSR",G,7],[SG+"1000538140527","The Great Terror in the USSR",G,9]],
  more:[[SG+"1000537394485","Propaganda in the USSR",G,7],[SG+"1000537657791","Industrialisation of the USSR",G,7]]},
 eur3cs:{list:[[SG+"1000559979541","The Nuremberg rallies",G,12],[SG+"1000539637049","The show trials: the Trial of the Sixteen",G,7]],
  more:[[SG+"1000539637048","The show trials: the Trial of the Seventeen",G,5],[SG+"1000539639220","The show trials: the Trial of the Twenty-One",G,7]]},
 ww2:{list:[[SG+"1000489178525","The course of World War II, part 1",G,14,JC],[SG+"1000490690225","World War II, part 2",G,15,JC]]},
 coldwar:{list:[[SG+"1000505723640","Causes of the Cold War",G,9,JC]]},
 usa1:{list:[[SG+"1000505723641","The Vietnam War",G,10,JC]]},
 usa2:{list:[[SG+"1000506154418","Civil rights movements",G,11,JC]]},
 usacs:{list:[[BBC+"w3ct4xf6","How Rosa Parks took a stand against racism","BBC, Witness History",9,"Includes some outdated and offensive language from the time"],[SG+"1000506154417","The Space Race",G,10,JC]]}
}};
var folder=location.pathname.replace(/\/(index\.html)?$/,"").split("/").pop(),T=TOPICS[folder],app=document.getElementById("app");
if(!T||!app)return;
var esc=function(s){return s.replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var item=function(p){return '<li><a href="'+esc(p[0])+'" target="_blank" rel="noopener" data-pod="'+esc(p[1])+'">'+esc(p[1])+'</a><br><span class="lks">'+esc(p[2])+(p[3]?", "+p[3]+" min":"")+(p[4]?". "+esc(p[4]):"")+"</span></li>"};
var ul=function(a){return '<ul class="lkv">'+a.map(item).join("")+"</ul>"};
var OLD="Videos and exam questions",NEW="Videos, podcasts and exam questions";
function add(){
  var s=document.getElementById("lk"),t=T[decodeURIComponent(location.hash.slice(1))],g=s&&s.querySelector(".lkg");
  if(!g||!t||s.querySelector(".lkpod"))return;
  var d=document.createElement("div");d.className="lkpod";
  d.innerHTML="<h3>Podcasts to listen to</h3>"+ul(t.list)+(t.more?"<details><summary>"+t.more.length+" more episodes</summary>"+ul(t.more)+"</details>":"")+
   '<p class="lks">To listen without internet later, save the episode in your podcast app, or use the download button if the page has one.</p>';
  g.insertBefore(d,g.children[1]||null);
  var h=s.querySelector("h2");if(h&&h.textContent===OLD)h.textContent=NEW;
  app.querySelectorAll(".tabs button").forEach(function(b){if(b.textContent===OLD)b.textContent=NEW});
}
function count(e){
  if(e.type==="auxclick"&&e.button!==1)return;
  var a=e.target.closest&&e.target.closest("a[data-pod]");if(!a)return;
  if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:"Podcast: "+a.dataset.pod,title:a.dataset.pod,event:true});
}
document.addEventListener("click",count);document.addEventListener("auxclick",count);
new MutationObserver(add).observe(app,{childList:true,subtree:true});add();
})();

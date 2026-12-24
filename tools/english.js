/* Pop-up for the English pages (opened by yerra-tools.js): literary terms with examples, a planner for the comparative essay
   (Leaving Cert only) and a paragraph planner. The pages are in English only, so this has no Irish.
   What's typed in the planners is kept in this browser only. The examples were written for this page, except the lines marked Shakespeare. */
(function(){
/* group: [name, [[term, meaning, example, what it does, 1 for Leaving Cert only]]] */
var W=[["Imagery",[
["Simile","Compares two things using \"like\" or \"as\".","The lake lay flat as a sheet of tin.","Gives the reader a quick, clear picture."],
["Metaphor","Says one thing is another, without \"like\" or \"as\".","Her voice was a locked door.","Makes a feeling or idea solid, so we can see it."],
["Personification","Gives human actions or feelings to something that isn't human.","The wind picked at the window all night.","Makes a setting feel alive, friendly or threatening."],
["Imagery","Words that appeal to the senses: sight, sound, smell, taste, touch.","Wet wool, turf smoke, and the hiss of the kettle.","Puts the reader in the place."],
["Symbol","A thing that stands for a bigger idea.","A caged bird can stand for lost freedom.","Carries a theme through a text without stating it."],
["Extended metaphor","One metaphor kept going over several lines or a whole poem.","School is a ship: teachers steer, bells ring the watches, exams are the storm.","Lets the writer explore an idea from many sides."],
["Pathetic fallacy","Weather or nature that matches the mood.","Rain began as the coffin was lifted.","Builds mood before anyone speaks.",1]]],
["Sound",[
["Alliteration","The same first sound in words close together.","Cold clay clung to his coat.","Makes a phrase stick, and sets a pace."],
["Onomatopoeia","A word that sounds like what it means.","Crash, hiss, murmur, thud.","Lets us hear the scene."],
["Assonance","The same vowel sound repeated in nearby words.","The slow road home.","Long vowels slow a line down. Short ones speed it up."],
["Sibilance","Repeated \"s\" and \"sh\" sounds.","The sea slid softly over the sand.","Can sound calm, secret or sinister.",1],
["Rhyme","Words that end with the same sound.","Light and night. Stone and alone.","Links ideas and makes lines easy to remember."],
["Rhythm","The beat of the stressed and unstressed syllables.","And miles of road, and miles of rain.","A steady beat feels calm. A broken one feels uneasy."]]],
["Structure",[
["Repetition","Using a word or phrase again on purpose.","Never again. Never here. Never like this.","Drives a point home, or shows an obsession."],
["Contrast","Putting two very different things side by side.","Inside, music and light. Outside, one boy in the snow.","Each side makes the other stronger."],
["Rule of three","Three words or phrases in a row.","Tired, hungry and a long way from home.","Sounds complete and builds to the last item."],
["Short sentence","A very short sentence after longer ones.","We searched the beach until dark, calling and calling. Nothing.","Stops the reader. Adds shock or finality."],
["Enjambment","A line of poetry that runs on into the next with no pause.","I ran until the field / became the sky.","Keeps the poem moving, or creates a small surprise."],
["Stanza","A group of lines in a poem, like a paragraph.","A sonnet can have an eight-line part and a six-line part.","A new stanza often brings a new idea or a change of mood."],
["Anaphora","Starting several sentences or lines with the same words.","We will wait. We will watch. We will not forget.","Builds power, so it's common in speeches.",1],
["Antithesis","Opposite ideas balanced in one sentence.","We came as strangers and left as friends.","Makes a sharp, memorable contrast.",1],
["Circular ending","The ending returns to the opening image or idea.","It opens at a bus stop and closes at the same stop, a year later.","Shows what has changed, and what hasn't."],
["Volta","The turn in a poem where the thought or mood changes.","In many sonnets it comes at line nine.","Look for it: it often holds the poem's main point.",1]]],
["Story",[
["Narrator","The voice telling the story.","\"I\" for first person, \"he\", \"she\" or \"they\" for third person.","Decides what we know and whose side we take."],
["Unreliable narrator","A narrator we can't fully trust.","\"I wasn't jealous. I only followed them to the station.\"","Makes us read between the lines.",1],
["Setting","The time and place of the story.","A lighthouse in winter, 1950.","Shapes mood and what the characters can do."],
["Mood","The feeling a text gives the reader.","Empty street, one flickering light: uneasy.","Prepares us for what is coming."],
["Tone","The writer's or speaker's attitude, heard in the words.","\"Oh, wonderful. More rain.\" The tone is sarcastic.","Tells us how to take what is said."],
["Foreshadowing","A hint of what will happen later.","She noticed the brakes were soft, and drove on.","Builds tension."],
["Flashback","A jump back to an earlier time.","He smelled the polish and was six again.","Explains why a character acts as they do."],
["Climax","The point of highest tension.","The moment the door finally opens.","The conflict comes to a head."],
["Conflict","A struggle between people, or inside one person.","She wants to leave, and is afraid to.","No conflict, no story."],
["Theme","A big idea that the text explores.","Power, belonging, growing up, justice.","State it as an idea: \"power changes people\"."],
["Protagonist","The main character.","Often the one who changes most.","We follow the story through them."],
["Foil","A character who shows up another by being different.","A calm friend beside a reckless one.","Makes both characters clearer.",1]]],
["Drama and film",[
["Soliloquy","A character alone on stage speaks their thoughts.","\"To be, or not to be: that is the question.\" Shakespeare, Hamlet","We hear the truth that other characters don't."],
["Aside","A short remark that only the audience hears.","A villain turns to us and says what he really plans.","Lets us in on a secret."],
["Stage directions","The playwright's notes on movement, voice, set and light.","(He folds the letter, slowly.)","Quote them: they are evidence too."],
["Dramatic irony","The audience knows something a character doesn't.","We know Juliet is only asleep. Romeo doesn't.","Creates tension, pity or humour."],
["Tragic hero","A great or admired person brought down, partly by a flaw.","Macbeth: brave, but ruled by ambition.","We feel both pity and fear.",1],
["Close-up","A shot that fills the screen with a face or an object.","A trembling hand on a phone.","Shows emotion, or tells us that something matters."],
["Low angle","The camera looks up at someone.","A teacher seen from a small child's height.","Makes a person look powerful or threatening."],
["Soundtrack","Music and sound in a film.","The music stops just before the door opens.","Guides how we feel. Silence counts too."]]],
["Persuasion and irony",[
["Rhetorical question","A question asked for effect, not for an answer.","Is this the best we can do?","Pulls the listener onto the speaker's side."],
["Hyperbole","Exaggeration on purpose.","I've told you a million times.","Adds humour or force."],
["Understatement","Making something sound smaller than it is.","After the flood: \"The kitchen is a bit damp.\"","Can be funny, or show control of strong feeling.",1],
["Irony","The opposite of what is said, meant or expected.","A fire station burns down.","Makes us notice a gap between words and truth."],
["Anecdote","A short personal story used to make a point.","\"When I was twelve, I lost my first match nine-nil…\"","Makes an argument human."],
["Statistic","A number used as evidence.","\"Seven in ten of our students walk to school.\"","Sounds solid. Always ask where it came from."],
["Emotive language","Words chosen to stir feelings.","\"Abandoned\" in place of \"left\".","Pushes us to feel before we think."],
["Paradox","A statement that seems to contradict itself but holds a truth.","The more you know, the less you're sure of.","Makes the reader stop and think.",1],
["Allusion","A reference to another story, person or event.","He was no Cú Chulainn.","Adds meaning in very few words.",1]]]];
var MODE={theme:["Theme or Issue",["How is the theme introduced?","How does it affect the main character?","Which key moment shows it best?","What do we understand about it at the end?"]],
context:["Cultural Context (Social Setting at Ordinary Level)",["Who has power in this world, and who has none?","How do money and class matter?","What is expected of men and women?","What part do religion, family or law play?","Can people break the rules? What happens to them?"]],
vision:["General Vision and Viewpoint (Higher, 2027)",["Is the opening hopeful or bleak?","Do relationships help or harm people?","What happens to good people here?","How does the ending leave you feeling?"]],
genre:["Literary Genre (Higher, 2028)",["Who tells the story, and how does that shape it?","How is tension built?","How are the characters made vivid?","How is setting, imagery, sound or camera work used?","Is the ending closed or open?"]],
relations:["Relationships (Ordinary, 2027)",["Is the relationship positive or negative?","How does it change?","What helps it or harms it?"]],
hero:["Hero, Heroine or Villain (Ordinary, 2028)",["What qualities does this character show?","What do they struggle against?","Do we feel sympathy? Why?","How do they change?"]]};
var LK=["Similarly,","In the same way,","Even more so,","Whereas","In contrast,","However,"];
var KEY="yerra-english",mem;try{mem=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){mem={}}
var save=function(){try{localStorage.setItem(KEY,JSON.stringify(mem))}catch(e){}},q="",grp="",pt=0;
YerraPop.add("english",{css:
'.tm{border-top:1px solid var(--line);padding:12px 0}.tm h4{font:800 20px/1.25 Fraunces,Georgia,serif;margin:0 0 4px}.tm p{margin:0 0 5px}.tm q,.tm .x{quotes:none;display:block;background:var(--card);border-left:4px solid var(--k);border-radius:0 10px 10px 0;padding:8px 12px;margin:0 0 6px}textarea{font:inherit;font-size:16px;color:inherit;display:block;width:100%;min-height:78px;margin-top:3px;padding:8px 10px;border:2px solid var(--line);border-radius:10px;background:var(--bg);resize:vertical;font-weight:400}.f{margin-bottom:12px}.f select{margin:3px 0 6px}.ask{margin:0 0 12px;padding:0 0 0 20px}.ask li{margin-bottom:3px}.pl{white-space:pre-wrap;overflow-wrap:anywhere;background:var(--card);border-radius:12px;padding:12px 14px;margin:0 0 12px}.no{color:var(--soft)}',
start:function(b0,A){var E=A.E,lc=/leaving/.test(A.folder);
 var area=function(k,l,v,h){return'<div class="f"><label>'+E(l)+(h||"")+'<textarea data-k="'+k+'" rows="3">'+E(v[k]||"")+"</textarea></label></div>"};
 function terms(b){b.onclick=null;
  b.innerHTML='<div class="r"><label>Search<input type="search" autocomplete="off" placeholder="metaphor" value="'+E(q)+'"></label><label>Group<select><option value="">All terms</option>'+W.map(function(g,i){return'<option value="'+i+'"'+(grp===""+i?" selected":"")+">"+g[0]+"</option>"}).join("")+'</select></label></div><p class="s">Naming a technique wins little by itself. Say what it does to the reader.</p><div class="ls"></div>';
  var up=function(){var s=q.trim().toLowerCase(),h="";W.forEach(function(g,i){if(grp&&grp!==""+i)return;g[1].forEach(function(t){if(t[4]&&!lc)return;if(s&&(t[0]+" "+t[1]+" "+t[2]).toLowerCase().indexOf(s)<0)return;h+='<div class="tm"><h4>'+E(t[0])+"</h4><p>"+E(t[1])+'</p><div class="x">'+E(t[2])+"</div><p><strong>Effect:</strong> "+E(t[3])+"</p></div>"})});b.querySelector(".ls").innerHTML=h||"<p>No term matches that. Try a shorter word.</p>"};
  b.querySelector("input").oninput=function(){q=this.value;up()};b.querySelector("select").onchange=function(){grp=this.value;up()};up()}
 /* copy button shared by the two planners */
 var copy=function(btn,text){var done=function(ok){btn.textContent=ok?"Copied":"Couldn't copy";setTimeout(function(){btn.textContent="Copy plan"},1800)};
  var old=function(){var t=document.createElement("textarea");t.value=text;t.style.cssText="position:fixed;opacity:0";document.body.append(t);t.select();var ok=false;try{ok=document.execCommand("copy")}catch(e){}t.remove();btn.focus();done(ok)};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(function(){done(true)},old);else old()};
 var foot='<h3>Your plan</h3><div class="pl"></div><div class="r"><button type="button" class="go" data-copy>Copy plan</button><button type="button" data-clear>Clear all</button></div><p class="s">Your notes stay in this browser until you clear them.</p>';
 /* clearing takes a second tap, as it can't be undone */
 var clear=function(btn,f){if(btn._y){f();return}btn._y=1;btn.textContent="Tap again to clear";setTimeout(function(){btn._y=0;btn.textContent="Clear all"},3000)};
 function comp(b){var v=mem.c=mem.c||{},m=MODE[v.mode]?v.mode:"theme",tn=function(i){return(v["t"+i]||"").trim()||"Text "+(i+1)};
  var link=function(k){return'<select data-k="'+k+'" aria-label="Linking words">'+LK.map(function(l){return"<option"+(v[k]===l?" selected":"")+">"+l+"</option>"}).join("")+"</select>"};
  b.innerHTML='<div class="r"><label>Mode<select data-k="mode">'+Object.keys(MODE).map(function(k){return'<option value="'+k+'"'+(k===m?" selected":"")+">"+MODE[k][0]+"</option>"}).join("")+'</select></label></div><h3>Your three texts</h3><div class="r">'+[0,1,2].map(function(i){return'<label style="flex-basis:140px">Text '+(i+1)+'<input data-k="t'+i+'" autocomplete="off" value="'+E(v["t"+i]||"")+'"></label>'}).join("")+'</div><h3>Questions to ask of each text</h3><ul class="ask">'+MODE[m][1].map(function(x){return"<li>"+E(x)+"</li>"}).join("")+'</ul><div class="seg">'+[0,1,2,3].map(function(i){return'<button type="button" data-p="'+i+'" aria-pressed="'+(i===pt)+'">Point '+(i+1)+"</button>"}).join("")+"</div>"+
  area("a"+pt,"1. The idea you're comparing",v)+area("b"+pt,"2. Key moment in "+tn(0),v)+area("c"+pt,"3. Compare "+tn(1),v,link("x"+pt))+area("d"+pt,"4. Compare "+tn(2),v,link("y"+pt))+area("e"+pt,"5. What does the comparison show?",v)+foot;
  var plan=function(){var o=[MODE[m][0],"Texts: "+[0,1,2].map(tn).join(", ")],any=false;[0,1,2,3].forEach(function(p){var g=function(k){return(v[k+p]||"").trim()},l=[];if(g("a"))l.push("Idea: "+g("a"));if(g("b"))l.push(tn(0)+": "+g("b"));if(g("c"))l.push((v["x"+p]||LK[0])+" "+tn(1)+": "+g("c"));if(g("d"))l.push((v["y"+p]||LK[0])+" "+tn(2)+": "+g("d"));if(g("e"))l.push("Judgement: "+g("e"));if(l.length){any=true;o.push("","POINT "+(p+1));o=o.concat(l)}});return any?o.join("\n"):""};
  var show=function(){var p=plan(),d=b.querySelector(".pl");d.textContent=p||"Your points appear here as you type. Compare in every paragraph, and organise by idea, not by text.";d.classList.toggle("no",!p);b.querySelector("[data-copy]").disabled=!p};
  b.oninput=null;b.querySelectorAll("[data-k]").forEach(function(x){x.oninput=function(){v[x.dataset.k]=x.value;save();if(x.dataset.k==="mode"){comp(b);b.querySelector("select").focus()}else show()};if(/^t\d/.test(x.dataset.k))x.onchange=function(){[["b",0,"2. Key moment in "]].concat([["c",1,"3. Compare "],["d",2,"4. Compare "]]).forEach(function(z){b.querySelector('[data-k="'+z[0]+pt+'"]').parentNode.firstChild.textContent=z[2]+tn(z[1])})}});
  b.onclick=function(e){var x=e.target.closest("[data-p],[data-copy],[data-clear]");if(!x)return;if(x.dataset.p){pt=+x.dataset.p;var y=b.scrollTop;comp(b);b.scrollTop=y;b.querySelector('[data-p="'+pt+'"]').focus({preventScroll:true})}else if("copy"in x.dataset)copy(x,plan());else clear(x,function(){mem.c={};pt=0;save();comp(b);b.scrollTop=0})};show()}
 var PA=[["p","1. Point","Say one thing that answers the question.","The poet makes the sea seem dangerous."],["e","2. Evidence","A short quotation or a key moment.","\"The wave stood up behind him.\""],["x","3. Explain","How does the evidence prove your point? Name the technique and its effect.","The personification makes the wave sound like an attacker, so we feel afraid for him."],["l","4. Link","Tie it back to the question.","This is why the poem leaves me uneasy."]];
 function para(b){var v=mem.p=mem.p||{};
  b.innerHTML='<p>Plan one paragraph at a time. It works for poetry, plays, novels and films.</p><div class="f"><label>The question<textarea data-k="q" rows="2">'+E(v.q||"")+"</textarea></label></div>"+PA.map(function(p){return'<div class="f"><label>'+p[1]+'<span class="s" style="display:block;font-weight:400">'+E(p[2])+'</span><textarea data-k="'+p[0]+'" rows="3" placeholder="'+E(p[3])+'">'+E(v[p[0]]||"")+"</textarea></label></div>"}).join("")+foot.replace("Your plan","Your paragraph");
  var plan=function(){return PA.map(function(p){return(v[p[0]]||"").trim()}).filter(Boolean).join(" ")},show=function(){var p=plan(),d=b.querySelector(".pl");d.textContent=p||"Your four parts appear here as one paragraph. Read it aloud, then fix the joins.";d.classList.toggle("no",!p);b.querySelector("[data-copy]").disabled=!p};
  b.querySelectorAll("[data-k]").forEach(function(x){x.oninput=function(){v[x.dataset.k]=x.value;save();show()}});
  b.onclick=function(e){var x=e.target.closest("[data-copy],[data-clear]");if(!x)return;if("copy"in x.dataset)copy(x,plan());else clear(x,function(){mem.p={};save();para(b);b.scrollTop=0})};show()}
 A.tabs([["t","Terms",terms]].concat(lc?[["c","Comparative",comp]]:[],[["p","Paragraph",para]]),"t")}});
})();

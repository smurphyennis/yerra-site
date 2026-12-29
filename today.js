/* Today's interactive: a different one on the front page each day, and "Surprise me" for a random one.
   The list is the subject showpieces (INFO) plus everything in MORE. To add one, add a line to MORE. */
(()=>{const S=globalThis.SHOW,box=document.getElementById("today");if(!S||!box)return;
const A="https://claude.ai/artifact/";
/* name in the showpiece list → [subject, site, one line for students] */
const INFO={
"Chaos: the double pendulum":["LC Applied Maths","VuSsNKbBJsxyAnHrngLcQo","Two pendulums that start almost the same end up completely different. Why can't we predict it?"],
"Gravity sandbox: make your own solar system":["LC Physics","CVE9WBBeqYV6DSrfFjiER9","Launch planets and moons and see if you can get a stable orbit."],
"Zoom into the Mandelbrot set":["LC Maths","WoPSVn8n4j7BUDezbGanqX","One simple rule with complex numbers makes a pattern you can zoom into for ever."],
"The Galton board: where the bell curve comes from":["JC Maths","R35wzrBMqRvkYXWBHaTcqo","Drop hundreds of balls and watch the bell curve build itself."],
"Gas particles in a box":["LC Chemistry","4TbvMMnKoRj7ZcQMHNf1mj","Heat the gas, squash the box, and watch pressure change."],
"Natural selection in action":["LC Biology","McCyYMPRDmYSZE99jc55Cm","Watch a population change colour over generations as predators hunt."],
"Predators and prey: foxes, rabbits and grass":["LC Agricultural Science","PYQEA1Mi7JxUKfw3FngZtR","Too many foxes, then too few rabbits. Find the balance."],
"Seasons and daylight":["Geography","223HXUixxu1kiVzZbZo2vp","Tilt the Earth and see why Ireland gets long summer days."],
"Pathfinder: how computers find the shortest route":["Computer Science and Coding","LWnv39B1kuVGAPdVcLq88q","Draw walls and watch a computer search for the shortest path."],
"States of matter: heat the particles":["JC Science","QKzedLmhLNn89WRXWe1nXN","Heat particles from solid to liquid to gas."],
"Run your own smoothie stall":["Business","9ViaBWA5NHXaKVNLChoF3z","Set your prices and see if your stall makes a profit."],
"Beat maker":["Music","9vqMG47ML57iDoncYE4Whs","Build a drum beat and play it on a loop."],
"Symmetry drawing":["Art","VFaHr9mVHozC3u3N77aTjK","Draw once and get a mirrored pattern."],
"Writing analyser":["English","Pg3XaWnVGu7iFZaMaXAEtZ","Paste your writing and see sentence lengths, word choice and more."],
"Numbers machine":["German","F4PQtjwFsxUfhPkHa6erDT","Type any number, see how to write it in German, then hear it said."],
"Cyrillic typewriter":["LC Russian and Ukrainian","Jp43enqm3CbNJmSNBqwUP7","Type in English letters and watch them turn into Cyrillic."],
"Séimhiú and urú machine":["Irish","6HFeVyTY4t2sagnDCZkecs","See how words change after mo, do, ar an and more."],
"The cosmic calendar":["Religious Education","JnjKfYjHhuR9Rpowt2J3L3","The whole history of the universe squeezed into one year."],
"Bacteria and the danger zone":["Home Economics","H5KUdvNuwM27CaiwMJBBvJ","Leave food out and watch bacteria multiply."],
"Reaction time test":["PE","AtCey4bi5iTbYmutUiCbDZ","How fast are your reactions? Try to beat your best."],
"3D solids and their views":["DCG","7Bz3byNGHV65LJ8k1YhTed","Turn a 3D shape and see its plan and elevations."],
"Beam under load":["Construction and Wood Technology","Gm6svRpuGxUTe5umrGcDdu","Load a beam and see where it bends most."],
"Gear train":["Engineering","P2ZTZUz2UAV4gJwZYGfnC9","Change the gears and see speed and turning force change."],
"CAO points calculator":["LC Careers","2wPCCAuN9ciDBHNqyc6pCA","Enter grades and work out CAO points."],
"The Game of Life":["Transition Year","79mhUwPogwzZPgvR3dKGrP","Simple rules, amazing patterns. Draw cells and press play."],
"The forgetting curve: how to remember more":["Study skills","Gg6h4AzfpFQ7EaJmycv9SD","See why spaced revision beats cramming."]};
/* the smaller interactives from the Explore tabs, some timelines and processes, and a few full-page tools:
   [name, subject, site, one line for students, what to run (or the page to open), settings for it]. Leave the site empty for something that belongs to no one subject */
const W=S.parts||{};
/* the games from the Explore tabs. They need yerra-games.js and the words in game-picks.js, which are fetched the first time one is opened.
   game(which game, which set of words): the game ids are in yerra-games.js, the sets in game-picks.js */
const fetched={},need=u=>fetched[u]||(fetched[u]=new Promise((ok,no)=>{const s=document.createElement("script");s.src=u;s.onload=ok;s.onerror=()=>{delete fetched[u];s.remove();no(new Error(u))};document.head.append(s)}));
const game=(id,set)=>el=>{const line=el.previousSibling;el.textContent="Loading the game…";Promise.all([need("yerra-games.js?v=2"),need("game-picks.js")]).then(()=>{if(!el.isConnected)return;const[title,lang,k,q]=YERRAPICKS[set];el.textContent="";/* the game gives its own instructions */line&&line.remove();
YERRAGAMES.play(id,el,{title,lang,t:{id:set},u:{k:k.map(([k,m])=>({k,m})),q:q.map(([q,r,...w])=>({q,r,w}))}})}).catch(e=>{console.error(e);el.textContent="Sorry, this did not load. Check your internet, then close this and try again."})};
const MORE=[
["Quadratic graph explorer","LC Maths","WoPSVn8n4j7BUDezbGanqX","Slide a, h and k and watch the curve stretch, flip and move.",W.grapher,{title:"Quadratic"}],
["Slope explorer: calculus you can see","LC Maths","WoPSVn8n4j7BUDezbGanqX","Move along a curve and watch the tangent tilt. Where is the slope zero?",W.grapher,{title:"Differentiation"}],
["Area under a curve","LC Maths","WoPSVn8n4j7BUDezbGanqX","Shade the area under a graph and see what integration really means.",W.grapher,{title:"Integration"}],
["Sin, cos and tan explorer","JC Maths","R35wzrBMqRvkYXWBHaTcqo","Change the angle of a triangle and see which numbers stay the same.",W.tri],
["Probability simulator","JC Maths","R35wzrBMqRvkYXWBHaTcqo","Roll two dice 1,000 times. Which total comes up most?",W.prob],
["Data explorer","JC Maths","R35wzrBMqRvkYXWBHaTcqo","Type any numbers, add an outlier and see what happens to the mean.",W.stats],
["Money growth calculator","Business","9ViaBWA5NHXaKVNLChoF3z","How much would your savings grow in 30 years? Move the sliders and see.",W.money],
["Projectile launcher","LC Applied Maths","VuSsNKbBJsxyAnHrngLcQo","Which angle makes the ball land farthest away?",W.proj],
["Motion graphs","LC Physics","CVE9WBBeqYV6DSrfFjiER9","Speed up a car and watch its distance and velocity graphs change.",W.motion],
["Wave machine","LC Physics","CVE9WBBeqYV6DSrfFjiER9","Make a wave, then change its height, frequency and speed.",W.wave],
["Circuit builder","JC Science","QKzedLmhLNn89WRXWe1nXN","Switch between series and parallel. Which resistor uses the most power?",W.circuit],
["Half-life simulator","LC Physics","CVE9WBBeqYV6DSrfFjiER9","Watch 100 atoms decay at random and see a pattern appear.",W.decay],
["Balance the lever","Engineering","P2ZTZUz2UAV4gJwZYGfnC9","Move the weights until the beam balances.",W.lever],
["Atom builder","LC Chemistry","4TbvMMnKoRj7ZcQMHNf1mj","Pick an element, then add or take away electrons.",W.atom],
["The pH scale","JC Science","QKzedLmhLNn89WRXWe1nXN","Slide from strong acid to strong base and meet everyday examples.",W.ph],
["Binary converter","Computer Science and Coding","LWnv39B1kuVGAPdVcLq88q","Tap the bits on and off and build any number a computer way.",W.binary],
["Logic gates","Computer Science and Coding","LWnv39B1kuVGAPdVcLq88q","Flip the inputs and see what each gate decides.",W.logic],
["Sorting visualiser","Computer Science and Coding","LWnv39B1kuVGAPdVcLq88q","Watch three ways to sort a list, one step at a time.",W.sorter],
["Supply and demand","LC Business","Dtkg5i8333iJGcW2ECRc5S","Shift the curves, set a price, and cause a shortage or a surplus.",W.market],
["Break-even chart","LC Business","Dtkg5i8333iJGcW2ECRc5S","How many do you need to sell before you make a profit?",W.breakeven],
["Demographic transition model","Geography","223HXUixxu1kiVzZbZo2vp","Move through time and see why populations boom, then settle.",W.dtm],
["Grid reference trainer","Geography","223HXUixxu1kiVzZbZo2vp","Tap the map to read grid references, then take the challenge.",W.gridref],
["Plate boundaries","Geography","223HXUixxu1kiVzZbZo2vp","Push plates together, pull them apart, and see what happens.",W.plates],
["Keyboard and scale builder","LC Music","5JQRhXfrqBhY1koEaMtkgY","Play the keys, then build scales and chords in any key.",W.keys],
["The water cycle","Geography","223HXUixxu1kiVzZbZo2vp","Follow a drop of water from the sea to the clouds and back.",W.cycle,{cy:"water"}],
["The rock cycle","Geography","223HXUixxu1kiVzZbZo2vp","See how magma, sandstone and marble are all connected.",W.cycle,{cy:"rock"}],
["The carbon cycle","LC Biology","McCyYMPRDmYSZE99jc55Cm","Track carbon through plants, animals, fossil fuels and the air.",W.cycle,{cy:"carbon"}],
["The nitrogen cycle","LC Agricultural Science","PYQEA1Mi7JxUKfw3FngZtR","Find out how tiny bacteria keep plants fed.",W.cycle,{cy:"nitrogen"}],
["Inside a cell","JC Science","QKzedLmhLNn89WRXWe1nXN","Tap the parts of animal and plant cells, then test yourself.",W.diagram,{dg:"cell"}],
["Inside the heart","LC Biology","McCyYMPRDmYSZE99jc55Cm","Follow the blood around the heart and learn each part.",W.diagram,{dg:"heart"}],
["Parts of a flower","JC Science","QKzedLmhLNn89WRXWe1nXN","Tap each part to see what it does, then test yourself.",W.diagram,{dg:"flower"}],
["Irish history: put it in order","History","Su73ssG5Ea1QUAqLRNP1bJ","From Clontarf to the Good Friday Agreement. Can you get the order right?",W.timeline,{ev:[
[1014,"Brian Boru's army wins the Battle of Clontarf."],[1169,"The first Normans land in Wexford."],[1601,"The Irish and Spanish lose the Battle of Kinsale."],[1607,"The Flight of the Earls: Ulster chiefs leave Ireland."],[1690,"William of Orange wins the Battle of the Boyne."],[1798,"The United Irishmen rebel."],[1829,"Catholic Emancipation is won by Daniel O'Connell's campaign."],[1845,"Potato blight arrives and the Great Famine begins."],[1879,"The Land League is founded in Co. Mayo."],[1916,"The Easter Rising takes place in Dublin."],[1919,"The First Dáil meets in the Mansion House."],[1922,"The Irish Free State is set up."],[1937,"Voters approve a new constitution, Bunreacht na hÉireann."],[1973,"Ireland joins the EEC, now the European Union."],[1998,"The Good Friday Agreement is signed."]]}],
["History detective","History","Su73ssG5Ea1QUAqLRNP1bJ","Letters, photos, maps and one source you can't trust. Can you work out what really happened?","history-detective/"],
["Walk through time: Dublin","History","Su73ssG5Ea1QUAqLRNP1bJ","Slide from a Viking camp to the ruins of 1916 and walk the streets in 3D.","walk-through-time/"],
["You decide: History","History","Su73ssG5Ea1QUAqLRNP1bJ","Sign the Treaty or refuse? Play a real person at a turning point, then see what really happened.","you-decide/"],
["Dig it up","JC History","Su73ssG5Ea1QUAqLRNP1bJ","Scrape back the soil, lift the finds, date them and work out who lived there.","dig-it-up/"],
["Dig under Viking Dublin","JC History","Su73ssG5Ea1QUAqLRNP1bJ","A comb, a coin, a toy boat, and one find that shouldn't be there. Can you explain it?","dig-it-up/#town"],
["What is under the fairy fort?","JC History","Su73ssG5Ea1QUAqLRNP1bJ","Three layers, nearly 4,000 years. Dig down and find out who was here.","dig-it-up/#hill"],
["The 20th century: put it in order","LC History","QrvLBR9yL2iHxtgMBtsxSa","Wars, walls and a Moon landing. Which came first?",W.timeline,{ev:[
[1914,"The First World War begins."],[1917,"The Bolsheviks take power in Russia."],[1919,"The Treaty of Versailles is signed."],[1929,"The Wall Street Crash starts the Great Depression."],[1933,"Hitler becomes Chancellor of Germany."],[1939,"Germany invades Poland and the Second World War begins."],[1944,"Allied troops land in Normandy on D-Day."],[1948,"The state of Israel is declared."],[1961,"The Berlin Wall is built."],[1962,"The Cuban Missile Crisis brings the world close to nuclear war."],[1963,"Martin Luther King gives his “I have a dream” speech."],[1969,"Neil Armstrong walks on the Moon."],[1989,"The Berlin Wall falls."],[1991,"The Soviet Union breaks up."]]}],
["The story of computers: put it in order","Computer Science and Coding","LWnv39B1kuVGAPdVcLq88q","From Ada Lovelace to ChatGPT. Can you put the big moments in order?",W.timeline,{ev:[
[1843,"Ada Lovelace publishes a program for Babbage's planned Analytical Engine."],[1936,"Alan Turing describes the Turing machine."],[1947,"The transistor is invented at Bell Labs."],[1969,"The first message is sent on ARPANET, the network that led to the internet."],[1971,"Intel sells the first microprocessor on a single chip."],[1981,"IBM launches its Personal Computer."],[1989,"Tim Berners-Lee proposes the World Wide Web."],[1998,"Google is founded."],[2007,"Apple releases the first iPhone."],[2016,"AlphaGo beats champion Lee Sedol at the board game Go."],[2022,"ChatGPT is released to the public."]]}],
["Exploring space: put it in order","JC Science","QKzedLmhLNn89WRXWe1nXN","Moons, pulsars and black holes. What did we find out first?",W.timeline,{ev:[
[1610,"Galileo sees moons going around Jupiter."],[1687,"Newton publishes his law of gravity."],[1781,"William Herschel discovers Uranus."],[1957,"Sputnik 1 becomes the first satellite in orbit."],[1961,"Yuri Gagarin is the first person in space."],[1963,"Valentina Tereshkova is the first woman in space."],[1967,"Jocelyn Bell Burnell, from Co. Armagh, discovers pulsars."],[1969,"Apollo 11 lands on the Moon."],[1977,"The two Voyager probes are launched."],[1990,"The Hubble Space Telescope is launched."],[2012,"The Curiosity rover lands on Mars."],[2019,"The first picture of a black hole is published."],[2021,"The James Webb Space Telescope is launched."]]}],
["How a bill becomes a law","CSPE","SwKeqCCrEPX6YjsLs1CD2e","Follow a bill through the Dáil and Seanad, then build the steps yourself.",W.flow,{o:{q:"How a bill becomes a law in Ireland",s:["First Stage: the bill is introduced in the Dáil or the Seanad.","Second Stage: members debate the main idea of the bill.","Committee Stage: the bill is examined section by section and can be changed.","Report Stage: the changes are checked and more can be suggested.","Final Stage: the House votes to pass the bill.","The other House goes through the bill too.","The President signs the bill and it becomes law."]}}],
["The journey of your lunch","JC Science","QKzedLmhLNn89WRXWe1nXN","What happens to a sandwich after you swallow it? Put the steps in order.",W.flow,{o:{q:"The journey of food through your body",s:["Mouth: teeth break up the food and saliva starts to digest starch.","Oesophagus: muscles push the food down.","Stomach: food is churned and mixed with acid and enzymes.","Small intestine: digestion finishes and nutrients pass into the blood.","Large intestine: water is taken back into the body.","Rectum and anus: the waste is stored, then leaves the body."]}}],
["French numbers machine","French","3izKU3EBT6uX9ij4z2g228","Why is 97 “four-twenty-seventeen”? Type any number and hear it in French.",W.numbers,"fr"],
["French oral practice","French","3izKU3EBT6uX9ij4z2g228","Hear a question, answer against the clock, then play yourself back.","oral-practice/?l=fr"],
["German oral practice","German","F4PQtjwFsxUfhPkHa6erDT","Can you get your money back for a damaged jacket, in German? Try the role play.","oral-practice/?l=de#jacke"],
["Irish oral practice","Irish","6HFeVyTY4t2sagnDCZkecs","Answer oral-style questions as Gaeilge and hear how you sound.","oral-practice/?l=ga"],
["Russian oral practice","LC Russian and Ukrainian","Jp43enqm3CbNJmSNBqwUP7","Answer questions out loud in Russian, then compare with a sample answer.","oral-practice/?l=ru"],
["Ukrainian typewriter","LC Ukrainian","KcBKzVuMtcWUw5m6LME3AC","Type your name in English letters and watch it turn into Ukrainian.",W.cyrillic,"uk"],
["Branch Quest: the evolution tree","LC Biology","McCyYMPRDmYSZE99jc55Cm","Follow the branches to find where two living things last shared an ancestor.","leaving-cert-biology/branch-quest.html"],
["Know Your Dinosaurs","JC Science","QKzedLmhLNn89WRXWe1nXN","Match the clues to the dinosaurs, trace their family tree and put them in order of time.","junior-cycle-science/know-your-dinosaurs.html"],
["Turing Machine Lab","Computer Science and Coding","LWnv39B1kuVGAPdVcLq88q","Run the simple imaginary machine behind every computer.","turing-machine-lab/"],
["Von Neumann Machine","Computer Science and Coding","LWnv39B1kuVGAPdVcLq88q","Look inside a computer as it runs a program, one step at a time.","von-neumann-machine/"],
["Virtual kitchen","Home Economics","H5KUdvNuwM27CaiwMJBBvJ","Cook a dish against the clock, then zoom in to see what the heat is doing inside it.","virtual-kitchen/"],
["The germ chase: chicken wraps","Home Economics","H5KUdvNuwM27CaiwMJBBvJ","Raw chicken, fresh salad and germ goggles. Can you keep a million germs off the plate?","virtual-kitchen/#chicken"],
["Storm room","Geography","223HXUixxu1kiVzZbZo2vp","A storm is heading for Ireland and you are in charge. Set the warnings, decide on schools and send out the flood crews.","storm-room/"],
["Bridge builder","Engineering","P2ZTZUz2UAV4gJwZYGfnC9","Design a bridge on a budget, then drive a lorry over it and see where it breaks.","bridge-builder/"],
["Test yourself","LC Physical Education","UGD5zTSck7b2xwVbskcH6T","How fast do you react, how high do you jump and how long can you stand on one leg? Find out with your phone.","test-yourself/"],
["Wind turbine lab","LC Physics","CVE9WBBeqYV6DSrfFjiER9","Run a 3D wind turbine by hand through an Atlantic storm. Can you beat its computer?","wind-turbine/"],
["Engine workshop","Engineering","P2ZTZUz2UAV4gJwZYGfnC9","Take a 3D engine to pieces, put it back together and start it. Can you get every part on in the right order?","engine-workshop/"],
["Car engine workshop","Engineering","P2ZTZUz2UAV4gJwZYGfnC9","See through a 3D car engine and follow its oil, coolant and exhaust, then watch four cylinders fire in turn. Which one is next?","engine-workshop/car/"],
["Pulley lab","LC Applied Maths","VuSsNKbBJsxyAnHrngLcQo","Which side drops, and how fast? Guess, let go and see if you were right.","pulley-lab/"],
["Ratio Workshop","JC Maths","R35wzrBMqRvkYXWBHaTcqo","Mix, share and scale to get the hang of ratios.","ratio-workshop/"],
["Virtual chemistry lab","JC Science","QKzedLmhLNn89WRXWe1nXN","Mix, heat and test chemicals safely on screen, and see what each one does.","chemistry-lab/?jc"],
["Explosions in the chemistry lab","LC Chemistry","4TbvMMnKoRj7ZcQMHNf1mj","Set off reactions you could never try at school, and find out why they go bang.","chemistry-lab/?lc#explosions"],
["The loudest balloon","LC Chemistry","4TbvMMnKoRj7ZcQMHNf1mj","Which gas makes the loudest bang? Fill the balloons and find out.","chemistry-lab/?lc#balloon"],
["The egg drop challenge","JC Science","QKzedLmhLNn89WRXWe1nXN","Drop an egg from up to 10 metres. Which landing will save it, and why?","physics-lab/?jc#egg"],
["Hammer and feather on the Moon","JC Science","QKzedLmhLNn89WRXWe1nXN","Drop them together on Earth, on Mars and on the Moon. Which one lands first?","physics-lab/?jc#moondrop"],
["Alpha, beta or gamma?","LC Physics","CVE9WBBeqYV6DSrfFjiER9","A mystery source, a sheet of paper and a block of lead. Can you work out what it is?","physics-lab/?lc#radiation"],
["Virtual physics lab","LC Physics","CVE9WBBeqYV6DSrfFjiER9","Take your own readings, plot the graph and measure gravity, light and sound.","physics-lab/?lc"],
["Virtual biology lab","LC Biology","McCyYMPRDmYSZE99jc55Cm","Grow seeds, test food, count cells and find out how living things work.","biology-lab/?lc"],
["From DNA to protein","LC Biology","McCyYMPRDmYSZE99jc55Cm","Watch a ribosome read a gene and build a protein. Change one letter and see what happens.","biology-lab/?lc#protein"],
["DNA detective: who ate the cake?","LC Biology","McCyYMPRDmYSZE99jc55Cm","Someone left saliva on a fork in the staff room. Run a gel and find out who.","biology-lab/?lc#gel"],
["Where do woodlice like to live?","JC Science","QKzedLmhLNn89WRXWe1nXN","Damp or dry, dark or bright? Let 20 woodlice choose, then see where they end up.","biology-lab/?jc#woodlice"],
["Blow up a balloon with yeast","JC Science","QKzedLmhLNn89WRXWe1nXN","Which temperature makes the most gas? Too cold is slow, and too hot kills the yeast.","biology-lab/?jc#yeast"],
["Virtual ag science lab","LC Agricultural Science","PYQEA1Mi7JxUKfw3FngZtR","Test soil, grow crops, count earthworms and find out what makes a farm work.","agscience-lab/"],
 ["Farm safety walk","LC Agricultural Science","PYQEA1Mi7JxUKfw3FngZtR","Seven dangers are hiding in this farmyard. Can you find them all?","agscience-lab/#farm"],
 ["Count the earthworms","LC Agricultural Science","PYQEA1Mi7JxUKfw3FngZtR","Pour mustard water on a field and see who comes up. How many live under a hectare?","agscience-lab/#earthworms"],
 ["Name the mystery soil","LC Agricultural Science","PYQEA1Mi7JxUKfw3FngZtR","Shake it in a jar, let it settle and read the layers. Is it sand, silt, clay or loam?","agscience-lab/#sedimentation"],
 ["Make silage in a jar","LC Agricultural Science","PYQEA1Mi7JxUKfw3FngZtR","Wet or wilted, sealed or open? Two choices decide if the grass keeps for the winter.","agscience-lab/#silage"],
 ["Make an eclipse","JC Science","QKzedLmhLNn89WRXWe1nXN","Move the Moon until it covers the Sun, then turn the Moon red. Why doesn't it happen every month?","space-lab/#eclipse"],
["Fire Newton's cannon","JC Science","QKzedLmhLNn89WRXWe1nXN","Can you put a cannonball into orbit, or send it away from the Earth for ever?","space-lab/#cannon"],
["Plan a trip to Mars","JC Science","QKzedLmhLNn89WRXWe1nXN","Your rocket can carry only 40 tonnes. What will you bring, and will the crew get home safe?","space-lab/#mars"],
["Earth and space lab","JC Science","QKzedLmhLNn89WRXWe1nXN","Seasons, comets, craters, climate and more: seventeen things to try, with tasks to tick off.","space-lab/"],
["Shape the land","Geography","223HXUixxu1kiVzZbZo2vp","Build a mountain with your finger, make it rain and watch rivers find their way to the sea.","shape-the-land/"],
["Send a glacier down a valley","Geography","223HXUixxu1kiVzZbZo2vp","Go back to the Ice Age. What does the ice do to a V-shaped valley?","shape-the-land/#ice"],
["Dissect a heart","JC Science","QKzedLmhLNn89WRXWe1nXN","Pick your tool, open both sides and watch the valves beat. No mess, drawings only.","dissection/?jc#heart"],
["Dissect an eye","LC Biology","McCyYMPRDmYSZE99jc55Cm","Lift out the lens, peel back the retina and find the shiny layer that makes a cow's eyes glow.","dissection/?lc#eye"],
["Drawing pad","Art","VFaHr9mVHozC3u3N77aTjK","Learn to shade a ball, draw a face or mix a colour, one step at a time.","drawing-pad/"],
["Music studio","Music","9vqMG47ML57iDoncYE4Whs","Write a tune, add a band and see it as sheet music.","music-studio/"],
["Ear trainer","LC Music","5JQRhXfrqBhY1koEaMtkgY","Can you name the instrument, the chord or the dance just by listening?","ear-trainer/"],
["Set works listening guide","LC Music","5JQRhXfrqBhY1koEaMtkgY","See which theme, key and instruments you are hearing in Mozart, Berlioz, Deane and the Beatles.","set-works/"],
["Trad session","Music","9vqMG47ML57iDoncYE4Whs","Bring in the fiddle, flute, pipes and bodhrán one at a time, then switch from a reel to a jig.","trad-session/"],
["Sing it back","LC Music","5JQRhXfrqBhY1koEaMtkgY","Sing a note or a tune and watch your voice draw a line. Nothing is recorded.","sing-it-back/"],
["Critical path lab","LC Applied Maths","VuSsNKbBJsxyAnHrngLcQo","Can you put on a school musical in 18 days with only two workers? Plan it, then slide the bars.","critical-path-lab/#musical-workers"],
["Circular motion lab","LC Applied Maths","VuSsNKbBJsxyAnHrngLcQo","Loop the loop, take a bend, or swing a bucket of water over your head. Work out the speed, then watch.","circular-lab/"],
["Collisions lab","LC Applied Maths","VuSsNKbBJsxyAnHrngLcQo","Crash two spheres, play a ricochet at mini golf, or stop one dead. Work out the answer, then watch.","collisions-lab/"],
["Projectiles lab","LC Applied Maths","VuSsNKbBJsxyAnHrngLcQo","Get a pumpkin over a castle wall or a sliotar over the bar. Work out the angle, then fire and see.","projectiles-lab/"],
["Movement lab","LC Physical Education","UGD5zTSck7b2xwVbskcH6T","A 3D player takes a hurling puck and something is wrong with it. Slow it down, turn it round and find the fault.","movement-lab/#puck/fix"],
["Manage the team","LC Physical Education","UGD5zTSck7b2xwVbskcH6T","You're the county manager for 16 weeks. Train them, rest them, pick the tactics and peak for the final.","manage-the-team/"],
["Survive the year","JC Business","9ViaBWA5NHXaKVNLChoF3z","Your first job, your first rent and a phone full of messages. Can you live on your wages for 12 months?","survive-the-year/"],
["Run a company","Business","9ViaBWA5NHXaKVNLChoF3z","You're the boss for 12 months. Set prices, hire staff and see if you can make a profit.","run-a-company/"],
["Escape the space station","JC Science","QKzedLmhLNn89WRXWe1nXN","Open four locks with what you know about space, then crack the code on the door. How fast can you get out?",game("escape","space")],
["Escape room: Ireland 1911 to 1923","History","Su73ssG5Ea1QUAqLRNP1bJ","Four locks, one door code and the years that changed Ireland. Can you get out?",game("escape","rising")],
["Volcano crossword","Geography","223HXUixxu1kiVzZbZo2vp","A quick crossword on volcanoes and earthquakes. It's different each time.",game("cross","volcano")],
["Word catch: at the French café","French","3izKU3EBT6uX9ij4z2g228","Tap the right French word before it lands. Catch 10 to win.",game("catch","cafe")],
["Mystery word: German pets","German","F4PQtjwFsxUfhPkHa6erDT","Guess the hidden German word one letter at a time. You have 7 lives.",game("mystery","pets")],
["Spin a challenge: food in Irish","Irish","Sq5fuGk95rLfBkj9EgxKz2","Spin the wheel, then draw it, act it or say it as Gaeilge.",game("spin","food")],
["Spot the slip: immunity","LC Biology","McCyYMPRDmYSZE99jc55Cm","One of these facts has a mistake in it. Can you find it in all five rounds?",game("slip","immunity")],
["Don't say it: writer's tricks","LC English","Pg3XaWnVGu7iFZaMaXAEtZ","Describe the word to a friend without the banned words. You have 60 seconds.",game("dont","style")],
["Mystery word: trad music","Music","9vqMG47ML57iDoncYE4Whs","Reels, pipes and more. Guess the hidden word before your 7 lives run out.",game("mystery","trad")],
["Where in Ireland?","Geography","223HXUixxu1kiVzZbZo2vp","Look at a photo of an Irish landscape, pin it on the map and name the feature. How close can you get?","where-in-ireland/"],
["Class quiz battle","Whole class","","Split into teams and battle it out on the whiteboard, in any subject.","class-quiz/"]];
/* gives each piece the kind of topic it expects */
const topic=o=>typeof o==="string"||!o?o:{...o,ev:(o.ev||[]).map(e=>({y:e[0],x:e[1],l:String(e[0])})),u:{o:o.o?[o.o]:[]}};
const all=S.PICK.filter(p=>INFO[p[1]]);
MORE.forEach(([name,sub,site,line,run,opt])=>{if(!run)return;INFO[name]=[sub,site,line];
all.push(typeof run==="string"?[0,name,null,run]:[0,name,el=>{const v=document.createElement("div"),b=document.createElement("div");v.className="vz";v.innerHTML=`<p>${E(line)}</p>`;v.append(b);el.append(v);run(b,topic(opt))}])});
if(!all.length)return;
/* spread the subjects out: step through the list in big jumps that still reach every one */
const gcd=(a,b)=>b?gcd(b,a%b):a,N=all.length;let jump=Math.max(1,Math.round(N*.38));while(gcd(jump,N)>1)jump++;
const L=all.map((_,k)=>all[k*jump%N]);
/* the ones this student has seen, so Surprise me doesn't repeat until they have seen them all */
const KEY="yerra-try-seen";let seen=[];try{const v=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(v))seen=v}catch(e){}
const saw=n=>{if(!seen.includes(n)){seen.push(n);try{localStorage.setItem(KEY,JSON.stringify(seen))}catch(e){}}};
/* the full games: until they have been seen, every second press of Surprise me on average gives one of these, so they aren't lost in the long list */
const GAMES=["Engine workshop","Car engine workshop","Know Your Dinosaurs","Branch Quest: the evolution tree","Escape the space station","Escape room: Ireland 1911 to 1923","Volcano crossword","Word catch: at the French café","Virtual kitchen","The germ chase: chicken wraps","Bridge builder","Run a company","Survive the year","You decide: History","Where in Ireland?","History detective","Walk through time: Dublin"];
const next=k=>{const o=L.filter((p,j)=>j!==k);let c=o.filter(p=>!seen.includes(p[1]));if(!c.length){seen=[];c=o}
const d=c.filter(p=>INFO[p[1]][0]!==INFO[L[k][1]][0]);if(d.length)c=d;const g=c.filter(p=>GAMES.includes(p[1]));if(g.length&&Math.random()<.5)c=g;return L.indexOf(c[Math.floor(Math.random()*c.length)])};
/* the day number in Irish time, so it changes at midnight here */
const day=()=>{const d=new Date(new Date().toLocaleString("en-US",{timeZone:"Europe/Dublin"}));return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const E=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const q=new URLSearchParams(location.search).get("sim");
/* the newest ones take every second day from Christmas Day 2026, then the list goes on as usual. To feature another, add its name */
const NEWEST=["Trad session","Explosions in the chemistry lab","Sing it back","Drawing pad","Music studio","The loudest balloon","Class quiz battle","Ear trainer","Virtual chemistry lab","Run a company","Survive the year","You decide: History","Walk through time: Dublin","Engine workshop","Car engine workshop"],FROM=Date.UTC(2026,11,25)/864e5;
const onDay=d=>{const k=(d-FROM)/2,j=k>=0&&Number.isInteger(k)&&k<NEWEST.length?L.findIndex(p=>p[1]===NEWEST[k]):-1;return j<0?d%L.length:j};
const i=q!==null&&!isNaN(+q)?(+q)%L.length:onDay(day());
const open=p=>{const last=document.activeElement,o=document.createElement("div");o.className="smo";o.innerHTML=`<div role="dialog" aria-modal="true" aria-label="${E(p[1])}"><header><h2>✨ ${E(p[1])}</h2><button data-x>Close ✕</button></header><div class="sb"></div></div>`;document.body.append(o);const b=o.querySelector(".sb");document.body.style.overflow="hidden";
const close=()=>{b.dispatchEvent(new Event("vzclose"));o.remove();document.body.style.overflow="";try{speechSynthesis.cancel()}catch(e){}last&&last.focus&&last.focus()};
o.querySelector("[data-x]").onclick=close;o.addEventListener("keydown",e=>{if(e.key==="Escape")close()});o.addEventListener("click",e=>{if(e.target===o)close()});o.querySelector("[data-x]").focus();
try{p[2](b);S.lab(b)}catch(e){console.error(e);b.textContent="Sorry, this did not load."}};
const show=(k,isToday)=>{saw(L[k][1]);const p=L[k],f=INFO[p[1]],n=L[onDay(day()+1)],of=f[1]?` <a class="td-of" href="${A+f[1]}" target="_blank" rel="noopener">More ${E(f[0])}</a>`:"";
box.innerHTML=`<div class="td-top"><h2 id="td-h">${isToday?"Today's interactive":"Try this one"}</h2><span class="td-sub">${E(f[0])}</span></div>
<h3>${E(p[1])}</h3><p>${E(f[2])}</p>
<div class="td-row">${p[3]?`<a class="td-site td-go" href="${E(p[3])}">✨ Try it now</a>`:`<button type="button" class="td-go">✨ Try it now</button>`}<button type="button" class="td-any">🎲 Surprise me</button></div>
${isToday?`<p class="td-next">Tomorrow: ${E(n[1])} (${E(INFO[n[1]][0])}). A new one every day.${of}</p>`:`<p class="td-next"><button type="button" class="td-back">Back to today's</button> ${N} to discover, and no repeats until you've seen them all.${of}</p>`}`;
if(!p[3])box.querySelector(".td-go").onclick=()=>open(p);
box.querySelector(".td-any").onclick=()=>{show(next(k),0);box.querySelector(".td-any").focus()};
const bk=box.querySelector(".td-back");if(bk)bk.onclick=()=>show(i,1)};
show(i,1)})();

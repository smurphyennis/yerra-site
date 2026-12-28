/* Virtual theatre: the three scenes, every choice a director can make, and how each one changes the mood.
   All the wording is here, in English only, as the Junior Cycle English pages are. VTMOOD at the end does the sums, with no page needed,
   so a script can check that every brief can be met.
   In a choice, m is the change to each feeling and w is the reason shown to the student. A scene's own `own` list replaces the general one. */
globalThis.VTDATA={
feel:{fear:["Fear","#7fb0e8"],suspense:["Suspense","#e8b23f"],pity:["Pity","#b58fe0"],warmth:["Warmth","#ef8d6b"],laughter:["Laughter","#8ecf77"]},
light:{
 col:{
  gold:{n:"Warm gold",c:"#ffc777",m:{warmth:2,fear:-1},w:"Warm gold looks like candles or sunset, so the stage feels safe and human."},
  white:{n:"Plain white",c:"#fff4e2",m:{fear:-1},w:"Plain white light hides nothing. It feels honest, but it adds little mood of its own."},
  blue:{n:"Cold blue",c:"#6fa4ff",m:{fear:2,pity:1,warmth:-1},w:"Cold blue says night and loneliness."},
  red:{n:"Blood red",c:"#ff4a3a",m:{fear:2,suspense:2,warmth:-1},w:"Red warns us of danger, anger or blood."},
  green:{n:"Sickly green",c:"#8dff8a",m:{fear:2,warmth:-2},w:"Green light makes skin look ill, so things feel unnatural."}},
 ang:{
  front:{n:"From the front",m:{pity:1,fear:-1},w:"Light from the front shows every face clearly, so we read each feeling."},
  side:{n:"From the side",m:{suspense:2},w:"Side light leaves half of each face dark, as if something is being hidden."},
  above:{n:"From above",m:{pity:2,suspense:1},w:"One light straight down makes a person look small and alone."},
  below:{n:"From below",m:{fear:3,warmth:-1},w:"Light from below throws shadows the wrong way up a face. It looks like a nightmare."},
  behind:{n:"From behind",m:{suspense:2,fear:1},w:"Light from behind turns actors into dark shapes, so we can't tell what they are thinking."}},
 lvl:{
  dim:{n:"Dim",v:.62,m:{fear:1,suspense:1,laughter:-1},w:"In dim light we lean in and imagine what we can't see."},
  mid:{n:"Medium",v:.8,m:{},w:""},
  full:{n:"Bright",v:1.25,m:{fear:-2,suspense:-1,laughter:1},w:"Bright light is cheerful. It is hard to be scared when we can see everything."}},
 haze:{no:{n:"Clear air",m:{},w:""},yes:{n:"Mist",m:{fear:1,suspense:1},w:"Mist makes the beams of light visible and blurs the edges of the stage."}}},
snd:{
 silence:{n:"Silence",m:{suspense:2},w:"Silence makes an audience listen hard. Every breath can be heard."},
 heart:{n:"Heartbeat",m:{suspense:3,fear:1},w:"A heartbeat puts us inside a frightened body."},
 drone:{n:"Low hum",m:{fear:2,suspense:1,warmth:-1},w:"A low hum is felt more than heard. We know something is wrong before we know what."},
 storm:{n:"Wind and thunder",m:{fear:2,suspense:1},w:"In Shakespeare a storm often means that the world itself is upset."},
 night:{n:"Night birds",m:{warmth:2},w:"Birdsong and a soft night make the place feel real and gentle."},
 lute:{n:"Lively lute",m:{laughter:3,warmth:1,fear:-3,suspense:-2},w:"A bouncy tune tells the audience that they are allowed to laugh."},
 strings:{n:"Slow strings",m:{pity:3,warmth:1},w:"Slow strings ask us to feel sorry for someone."},
 bell:{n:"A tolling bell",m:{suspense:2,pity:1,fear:1},w:"A bell tolls for time running out, or for a death."}},
say:{
 plain:{n:"Plainly",m:{},w:""},
 whisper:{n:"In a whisper",m:{suspense:4,fear:1.5},w:"A whisper sounds like a secret, so we lean in."},
 shout:{n:"Shouted",m:{suspense:2,fear:1.5,pity:-1},w:"A shout has force, but only if other lines are quiet."},
 slow:{n:"Slowly, with pauses",m:{suspense:3,pity:2},w:"Pauses give each word weight and make us wait for the next one."},
 shaky:{n:"Voice shaking",m:{pity:4,fear:1.5},w:"A shaking voice tells us what the words try to hide."},
 light:{n:"Lightly, almost laughing",m:{laughter:4,warmth:1.5,fear:-2.5,suspense:-1},w:"A laugh in the voice takes the danger away, or makes the speaker seem not to notice it."}},
pose:{
 stand:{n:"Stand tall",m:{},w:""},
 kneel:{n:"Kneel",m:{pity:2},w:"{a} kneels, which gives all the power to the other person."},
 reach:{n:"Reach out",m:{warmth:1,suspense:1},w:"{a} reaches out, so we wonder if the gap will close."},
 back:{n:"Shrink back",m:{fear:1.5,pity:1},w:"{a} shrinks back. Fear in an actor spreads to the audience."}},
face:{to:{n:"The other person",m:{},w:""},out:{n:"The audience",m:{pity:1},w:"{a} faces out, so we see every thought cross their face."},away:{n:"Away",m:{suspense:1,warmth:-1},w:"{a} looks away, so we wonder what they won't say."}},
gap:{
 near:{m:{suspense:1.5},w:"They are close enough to touch. That is exciting, and it can feel dangerous."},
 mid:{m:{},w:""},
 far:{m:{pity:1,suspense:1},w:"The wide gap between them shows how far apart they really are."}},
level:{down:{m:{suspense:.5},w:"{a} is downstage, close to us, so we feel part of the scene."}},
look:{
 period:{n:"Long ago",w:"Old costumes and a full set take us to the time and place of the story."},
 modern:{n:"Today",w:"Modern clothes say that this could happen now, to people like us."},
 bare:{n:"Bare stage",w:"With black clothes and an empty stage, there is nothing to look at but the actors and the words."}},
scenes:{
caesar:{
 t:"The ghost of Caesar",play:"Julius Caesar",ref:"Act 4, Scene 3",card:"Brutus killed his friend. Tonight that friend comes back.",
 story:"Brutus helped to murder Julius Caesar. Now it is the night before a great battle. Everyone else is asleep. He tries to read by candlelight, and the flame begins to fail.",
 ask:"Is the ghost real, or is it Brutus's guilt? The play never says. You decide.",
 cast:{brutus:{n:"Brutus",c:"#f0c987"},ghost:{n:"The ghost",c:"#a9c8f5"}},pair:["brutus","ghost"],
 turnName:"The ghost speaks",turn:3,openName:"Before it speaks",
 base:{fear:1,suspense:1},
 looks:{period:"A Roman army tent",modern:"An army base",bare:"A table and a candle"},
 lines:[
  ["brutus",["How ill this taper burns! Ha! who comes here?"],"This candle is burning badly. Who's there?"],
  ["brutus",["I think it is the weakness of mine eyes","That shapes this monstrous apparition."],"My tired eyes must be inventing this horrible thing."],
  ["brutus",["Speak to me what thou art."],"Tell me what you are."],
  ["ghost",["Thy evil spirit, Brutus."],"I am your evil spirit, Brutus."],
  ["brutus",["Why comest thou?"],"Why have you come?"],
  ["ghost",["To tell thee thou shalt see me at Philippi."],"To tell you that you'll see me at Philippi, where the battle will be."],
  ["brutus",["Why, I will see thee at Philippi, then."],"Then I'll see you there."]],
 start:{look:"period",say:["plain","plain","plain","plain","plain","plain","plain"],pic:{col:"white",ang:"front",lvl:"mid",haze:"no",snd:"silence",act:{brutus:{x:-1.6,z:.9,face:"to",pose:"stand"},ghost:{x:2.4,z:-1.6,face:"to",pose:"stand"}}}},
 own:{"snd.lute":{m:{laughter:4,fear:-4,suspense:-2},w:"A bouncy tune under a ghost turns the scene into a joke. That can work, but it has to be on purpose."},
  "gap.near":{m:{fear:2,suspense:1},w:"The ghost is within reach of Brutus. The audience wants him to run."},
  "gap.far":{m:{pity:1.5},w:"With so much empty stage around him, Brutus looks completely alone."},
  "pose.reach.ghost":{m:{fear:1.5,suspense:1},w:"The ghost stretches out a hand. Will it touch him?"},
  "pose.kneel.ghost":{m:{pity:2,fear:-1},w:"A kneeling ghost is a surprise. It looks like the friend who was betrayed."},
  "face.away.brutus":{m:{pity:1,suspense:1.5},w:"Brutus won't look at the ghost. Perhaps he knows it is his own guilt."},
  "face.out.ghost":{m:{fear:1.5},w:"The ghost stares straight at us, as if we are guilty too."},
  "face.away.ghost":{m:{suspense:1.5},w:"We never see the ghost's face, so we imagine something worse."}},
 briefs:[
  {id:"a",n:"Frighten us",d:"When the ghost speaks, nobody in the theatre should dare to move.",pic:1,need:{fear:8,suspense:6},max:{laughter:2}},
  {id:"b",n:"Make us pity Brutus",d:"Show a tired, guilty man. By the end we should feel sorry for him, even though he is a killer.",pic:1,need:{pity:7},max:{laughter:2,fear:6}}],
 think:"On Shakespeare's stage this scene was played in daylight, so the words had to make the darkness. Which words tell the audience that it is night?"},
romeo:{
 t:"The balcony",play:"Romeo and Juliet",ref:"Act 2, Scene 2",card:"He's in love. He's also in his enemy's garden.",
 story:"Romeo and Juliet met tonight and fell in love. Then they learned that their families are deadly enemies. Romeo has climbed the wall into Juliet's garden. She doesn't know that he can hear her.",
 ask:"Is this the most romantic scene ever written, or the most dangerous? It can be both. Which will your audience feel first?",
 cast:{romeo:{n:"Romeo",c:"#f3b78a"},juliet:{n:"Juliet",c:"#b9d8f6"}},pair:["romeo","juliet"],fixed:["juliet"],
 turnName:"The danger",turn:5,openName:"In the garden",
 base:{warmth:1,suspense:1},
 looks:{period:"A garden in Verona",modern:"A block of flats",bare:"A platform and a ladder"},
 lines:[
  ["romeo",["But, soft! what light through yonder window breaks?","It is the east, and Juliet is the sun."],"Quiet! What's that light in the window? Juliet is like the sun rising."],
  ["juliet",["O Romeo, Romeo! wherefore art thou Romeo?","Deny thy father and refuse thy name;"],"Why do you have to be Romeo, a Montague? Give up your family name."],
  ["romeo",["Shall I hear more, or shall I speak at this?"],"Will I keep listening, or will I say something? (Only the audience hears this. It is an aside.)"],
  ["juliet",["What's in a name? that which we call a rose","By any other name would smell as sweet;"],"What does a name matter? A rose would smell just as sweet if we called it something else."],
  ["romeo",["I take thee at thy word:"],"I'll do what you say. (Now she knows that he's there.)"],
  ["juliet",["If they do see thee, they will murder thee."],"If my family see you, they'll kill you."],
  ["romeo",["Alack, there lies more peril in thine eye","Than twenty of their swords:"],"One look from you is more dangerous to me than twenty of their swords."]],
 start:{look:"period",say:["plain","plain","plain","plain","plain","plain","plain"],pic:{col:"white",ang:"front",lvl:"mid",haze:"no",snd:"silence",act:{romeo:{x:2.6,z:1.2,face:"to",pose:"stand"},juliet:{x:-2.3,z:-1.4,face:"to",pose:"stand"}}}},
 own:{"light.col.blue":{m:{warmth:1,suspense:1},w:"Blue is moonlight here: beautiful, and dark enough to hide in."},
  "light.ang.behind":{m:{suspense:2,warmth:1},w:"With the light behind them they are two shapes in the dark, like a secret."},
  "gap.near":{m:{warmth:2.5},w:"Romeo is right under the balcony. Only the wall keeps them apart."},
  "gap.far":{m:{suspense:2,warmth:-1},w:"Romeo keeps his distance in the shadows. He is spying, and he could be caught."},
  "say.whisper":{m:{suspense:3,warmth:2},w:"Whispering is what people do when they are in love, and when they are afraid of being heard."},
  "say.slow":{m:{warmth:3,suspense:1},w:"Slow words sound as if they are being thought for the first time."},
  "say.shout":{m:{suspense:3,laughter:2,warmth:-1},w:"He is hiding in an enemy's garden. If anyone shouts, the audience will laugh or panic."},
  "say.light":{m:{laughter:2,warmth:3,suspense:-1},w:"Laughter in the voice makes them sound young and giddy with love."},
  "pose.reach.romeo":{m:{warmth:2},w:"Romeo reaches up, and he can't quite touch her."},
  "pose.reach.juliet":{m:{warmth:2},w:"Juliet leans down over the edge towards him."},
  "pose.kneel.romeo":{m:{warmth:1.5,pity:.5},w:"Romeo kneels, as if she is a saint. He uses religious words about her in this scene."},
  "pose.back.juliet":{m:{suspense:2,fear:1},w:"Juliet pulls back from the edge. Has she heard someone in the house?"},
  "face.away.juliet":{m:{suspense:1.5},w:"Juliet watches the door behind her, so we do too."},
  "snd.lute":{m:{warmth:2,laughter:2,suspense:-2},w:"A lute was the sound of a love song. A quick tune makes the scene playful."},
  "snd.heart":{m:{suspense:3,warmth:1},w:"A heartbeat could be love or fear. The audience will feel both."}},
 briefs:[
  {id:"a",n:"Make us fall in love",d:"In the garden, before the danger, the audience should forget that these two families are at war.",pic:0,need:{warmth:8},max:{fear:3}},
  {id:"b",n:"Make us afraid for them",d:"When Juliet warns him, we should be watching the shadows for a guard.",pic:1,need:{suspense:9,fear:4},max:{laughter:2}}],
 think:"“Wherefore” means “why”, not “where”. How would you help an audience to understand that, using only the actor's voice and body?"},
merchant:{
 t:"A pound of flesh",play:"The Merchant of Venice",ref:"Act 4, Scene 1",card:"The knife is out. Then a young lawyer says: wait.",
 story:"Antonio borrowed money from Shylock and can't pay it back. The deal said that Shylock could then cut a pound of flesh from Antonio's body. The lawyer Balthazar is really Portia in disguise. She seems to say that the law is on Shylock's side.",
 ask:"Shylock has been insulted and spat on for being Jewish, and he is insulted again in this court. He also wants to kill a man. Who should your audience feel for?",
 cast:{portia:{n:"Portia",c:"#f0a9a0"},shylock:{n:"Shylock",c:"#d9c48c"},antonio:{n:"Antonio",c:"#a8d5c2"}},pair:["shylock","antonio"],pair2:["portia","shylock"],
 turnName:"Portia stops him",turn:2,openName:"The knife",
 base:{suspense:1,fear:.5},
 looks:{period:"A court in old Venice",modern:"A courtroom",bare:"A table and the scales"},
 lines:[
  ["portia",["And you must cut this flesh from off his breast:","The law allows it, and the court awards it."],"You may cut the flesh from his chest. The law lets you."],
  ["shylock",["Most learned judge! A sentence! Come, prepare!"],"What a wise judge! That's the verdict. Get ready!"],
  ["portia",["Tarry a little; there is something else."],"Wait a moment. There's something else."],
  ["portia",["This bond doth give thee here no jot of blood;"],"This contract doesn't give you one drop of blood."],
  ["shylock",["Is that the law?"],"Is that really the law?"],
  ["shylock",["Give me my principal, and let me go."],"Just give me back the money I lent, and let me leave."],
  ["portia",["He shall have merely justice and his bond."],"He'll get only what the contract says, and nothing more."]],
 start:{look:"period",say:["plain","plain","plain","plain","plain","plain","plain"],pic:{col:"white",ang:"front",lvl:"mid",haze:"no",snd:"silence",act:{portia:{x:2.9,z:.3,face:"to",pose:"stand"},shylock:{x:-1.1,z:.9,face:"to",pose:"stand"},antonio:{x:-3.4,z:-.5,face:"to",pose:"stand"}}}},
 own:{"gap.near":{m:{suspense:2.5,fear:1.5},w:"Shylock's knife is within reach of Antonio."},
  "gap.far":{m:{suspense:-1},w:"Shylock is far from Antonio, so the knife feels less of a threat."},
  "gap2.near":{m:{suspense:1},w:"Portia stands right in front of Shylock. She isn't afraid of him, and she has all the power."},
  "gap2.far":{m:{pity:1.5},w:"Shylock stands far from Portia with nobody beside him. The whole court is against him."},
  "pose.kneel.shylock":{m:{pity:3},w:"Shylock is on his knees. A minute ago he held the knife."},
  "pose.back.shylock":{m:{pity:2},w:"Shylock shrinks back. We see a man who has lost everything."},
  "pose.reach.shylock":{m:{suspense:2,fear:1},w:"Shylock's arm is out, with the knife in his hand."},
  "pose.kneel.antonio":{m:{pity:1.5,fear:1},w:"Antonio kneels and waits for the knife."},
  "pose.back.antonio":{m:{fear:2,suspense:1},w:"Antonio pulls away from the blade."},
  "face.out.shylock":{m:{pity:1.5},w:"Shylock faces us, so we see his face as the law turns on him."},
  "say.light":{m:{laughter:3,suspense:-1},w:"A laugh in a courtroom is cruel. Listen to who is laughing at whom."},
  "snd.lute":{m:{laughter:4,suspense:-3,fear:-2},w:"A bouncy tune invites the audience to laugh at Shylock. Do you want them to?"}},
 briefs:[
  {id:"a",n:"Make us hold our breath",d:"In the first part the audience should believe that Antonio is about to die.",pic:0,need:{suspense:9,fear:5},max:{laughter:1}},
  {id:"b",n:"Make us feel for Shylock",d:"When the law turns on him, we should see a person, not a villain.",pic:1,need:{pity:8},max:{laughter:1}}],
 think:"For a long time Shylock was played as a joke or a monster. Many directors today show how badly he is treated. Which of your choices would tell an audience whose side you are on?"}}};

/* ---- the sums ---- */
globalThis.VTMOOD=(()=>{"use strict";const D=VTDATA,F=Object.keys(D.feel);
const dist=(p,s,a,b)=>{const A=p.act[a],B=p.act[b];return Math.hypot(A.x-B.x,A.z-B.z)-((s.fixed||[]).length?.6:0)};
/* the nine areas of the stage, named from the actor's side: stage right is on the audience's left */
const area=(x,z)=>[z<-1.1?"Upstage":z>.9?"Downstage":"Centre stage",x<-1.7?"right":x>1.7?"left":"centre"];
const areaName=(x,z)=>{const[a,b]=area(x,z);return a==="Centre stage"?b==="centre"?a:"Centre "+b:a+" "+b};
/* every choice in one picture that changes the mood: [name, change, reason, group] */
function parts(id,st,k){const s=D.scenes[id],p=st.pics[k],own=s.own||{},out=[];
 const add=(key,def,name,grp,a)=>{const o=(a&&own[key+"."+a])||own[key]||def;if(!o||!Object.keys(o.m).length)return;out.push({name,m:o.m,w:o.w.replace(/\{a\}/g,a?s.cast[a].n:""),g:grp})};
 for(const q of["col","ang","lvl","haze"])add(`light.${q}.${p[q]}`,D.light[q][p[q]],q==="haze"?"Mist":q==="col"?D.light.col[p.col].n+" light":q==="ang"?"Light "+D.light.ang[p.ang].n.toLowerCase():D.light.lvl[p.lvl].n+" light","light");
 add("snd."+p.snd,D.snd[p.snd],D.snd[p.snd].n,"snd");
 const gapOf=(a,b,key)=>{const d=dist(p,s,a,b),g=d<2.15?"near":d>4.6?"far":"mid";add(key+"."+g,D.gap[g],`${s.cast[a].n} and ${s.cast[b].n.replace(/^The /,"the ")} ${g==="near"?"close together":"far apart"}`,"act")};
 gapOf(...s.pair,"gap");if(s.pair2)gapOf(...s.pair2,"gap2");
 for(const a in s.cast){const q=p.act[a],n=s.cast[a].n;add("pose."+q.pose,D.pose[q.pose],`${n}: ${D.pose[q.pose].n.toLowerCase()}`,"act",a);
  add("face."+q.face,D.face[q.face],q.face==="out"?`${n} faces the audience`:`${n} looks away`,"act",a);
  if(!(s.fixed||[]).includes(a)&&q.z>.9)add("level.down",D.level.down,`${n} downstage`,"act",a)}
 /* the voices: each line in this part of the scene has an equal share */
 const ix=s.lines.map((_,i)=>i).filter(i=>(i>=s.turn?1:0)===k),by={};ix.forEach(i=>{const v=st.say[i];(by[v]=by[v]||[]).push(i)});
 for(const v in by){const o=own["say."+v]||D.say[v],m={};for(const f in o.m)m[f]=o.m[f]*by[v].length/ix.length;if(Object.keys(m).length)out.push({name:by[v].length===1?`“${s.lines[by[v][0]][1][0].split(/[!?:;,]/)[0]}” ${v==="shout"?"shouted":D.say[v].n.toLowerCase()}`:`${by[v].length} lines ${v==="shout"?"shouted":D.say[v].n.toLowerCase()}`,m,w:o.w,g:"say"})}
 if(ix.length>2&&(by.shout||[]).length===ix.length)out.push({name:"Every line shouted",m:{suspense:-3,laughter:1},w:"If every line is shouted, no line stands out. Try keeping the shout for one moment.",g:"say"});
 if(k===1){const a=st.pics[0],b=p,ch=["col","ang","lvl","snd","haze"].filter(q=>a[q]!==b[q]).length;if(ch)out.push({name:"A change at the turning point",m:{suspense:1},w:"The audience notices a change in light or sound, even if they can't say why. It tells them that this moment matters.",g:"cue"})}
 return out}
function mood(id,st,k){const s=D.scenes[id],ps=parts(id,st,k),m={};for(const f of F){let v=(s.base[f]||0);for(const p of ps)v+=p.m[f]||0;m[f]=Math.max(0,Math.min(10,v))}return{m,parts:ps}}
const WORD={fear:["uneasy","frightened","terrified"],suspense:["curious","tense","holding its breath"],pity:["concerned","moved","close to tears"],warmth:["at ease","warm-hearted","in love with it"],laughter:["smiling","amused","laughing out loud"]};
function words(m){const t=F.map(f=>[f,m[f]]).sort((a,b)=>b[1]-a[1]),w=([f,v])=>WORD[f][v<4?0:v<7?1:2];if(t[0][1]<2)return"not sure what to feel";return t[1][1]>=3?w(t[0])+" and "+w(t[1]):w(t[0])}
/* how a brief went: what helped, what pulled the other way, and whether it's met */
function judge(id,st,b){const{m,parts:ps}=mood(id,st,b.pic),miss=[];let short=0;
 for(const f in b.need)if(m[f]<b.need[f]){miss.push([f,1]);short+=b.need[f]-m[f]}for(const f in b.max)if(m[f]>b.max[f]){miss.push([f,-1]);short+=m[f]-b.max[f]}
 const worth=p=>{let v=0;for(const f in p.m){if(b.need[f])v+=p.m[f];else if(f in b.max&&m[f]>b.max[f])v-=p.m[f]}return v},r=ps.map(p=>[worth(p),p]).sort((x,y)=>y[0]-x[0]);
 return{m,miss,met:!miss.length,near:short<=2.5,good:r.filter(x=>x[0]>0).slice(0,3).map(x=>x[1]),bad:r.filter(x=>x[0]<0).slice(-2).reverse().map(x=>x[1])}}
return{parts,mood,words,judge,area,areaName}})();

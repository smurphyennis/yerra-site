/* What a tune is and what can be done to it: keys, chords, ready-made openings, reusing an idea, choosing chords, checking.
   Nothing here touches the page. Tune: {name, key:"G" or "Em", m:"4/4", b: bars, q: beats a minute, fine: 1 for semiquavers in the grid,
   n: [[t, d, p, a]] with t and d in semiquavers, p the place (middle C is 28) and a = 1 or -1 when raised or lowered from the key,
   c: one chord per slot ("" keeps the last one going), inst, cs/ci chord style and instrument, bs bass style, dr: 4 drum rows, v: volumes 0 to 3}. */
(()=>{"use strict";
const {METRE,LET,sig,midi,noteName}=YMUS;
const GA=/^ga/i.test(document.documentElement.lang),P=(e,g)=>GA?g:e;
const KEYS={C:0,G:1,D:2,A:3,E:4,F:-1,"B♭":-2,"E♭":-3,"A♭":-4,Am:0,Em:1,Bm:2,"F♯m":3,"C♯m":4,Dm:-1,Gm:-2,Cm:-3,Fm:-4};
const LO=27,HI=40,INST={piano:P("Piano","Pianó"),violin:P("Violin","Veidhlín"),flute:P("Flute","Fliúit"),clarinet:P("Clarinet","Cláirnéid"),trumpet:P("Trumpet","Trumpa"),sax:P("Saxophone","Sacsafón"),harp:P("Harp","Cláirseach"),guitar:P("Guitar","Giotár"),xylophone:P("Xylophone","Xileafón")};
const slots=m=>m==="4/4"||m==="6/8"?2:1,minor=k=>k.endsWith("m"),ton=k=>LET.indexOf(k[0]);
/* the sharp or flat a place has before any change: the key signature, and the raised 7th note in minor keys */
const base=(k,p)=>{const l=(p%7+7)%7,x=sig(KEYS[k],l);return minor(k)&&l===(ton(k)+6)%7?x+1:x};
const deg=(k,p)=>((p-ton(k))%7+7)%7,alt=(k,n)=>base(k,n[2])+(n[3]||0),pitch=(k,n)=>midi(n[2],alt(k,n));
const keyName=k=>{const r=k.replace("m","");return minor(k)?P(r+" minor",r+" mion"):P(r+" major",r+" mór")};
/* chords: degree of the root, then changes. up: raise the 3rd. V7 and II7 have four notes */
const CH={M:{I:[0],ii:[1],iii:[2],IV:[3],V:[4],V7:[4,7],vi:[5],II7:[1,7,1]},m:{i:[0],III:[2,0,0,1],iv:[3],V:[4],V7:[4,7],VI:[5],VII:[6,0,0,1]}};
const chordsIn=k=>CH[minor(k)?"m":"M"];
const chord=(k,r)=>{const c=chordsIn(k)[r];if(!c)return null;const l=[0,2,4].concat(c[1]?[6]:[]).map((z,i)=>{const p=ton(k)+c[0]+z,x=(c[3]?sig(KEYS[k],p%7):base(k,p))+(c[2]&&i===1?1:0);return{p,x,m:midi(p,x)}}),t=l[1].m-l[0].m;
 return{r,l,name:noteName(l[0].p,l[0].x)+(t===3?"m":"")+(c[1]?"7":""),pcs:l.map(z=>z.m%12)}};
const total=s=>s.b*METRE[s.m].bar,slotLen=s=>METRE[s.m].bar/slots(s.m);
/* the chord sounding in each slot, once gaps are filled from the left. It stops after the last bar with a note or a chord in it */
const sounding=s=>{const B=METRE[s.m].bar,q=slots(s.m),e=Math.max((s.c.reduce((a,c,i)=>c?i:a,-1)/q|0)+1,...s.n.map(n=>Math.ceil((n[0]+n[1])/B)))*q;let z="";return s.c.map((c,i)=>i<e?z=c||z:"")};

/* ---------- what a tune may contain (tunes also come from links, so nothing is trusted) ---------- */
const int=(v,a,b,d)=>Number.isFinite(+v)?Math.max(a,Math.min(b,Math.round(+v))):d,pick=(v,l,d)=>l.includes(v)?v:d;
const CS=["off","long","beats","broken","oompah","strum"],BS=["off","root","fifth","walk"];
const drums=m=>METRE[m].bar/2;
const clean=o=>{o=o&&typeof o==="object"?o:{};const m=pick(o.m,["4/4","3/4","2/4","6/8"],"4/4"),key=pick(o.key,Object.keys(KEYS),"C"),b=pick(+o.b,[4,8,12,16],8),T=b*METRE[m].bar;
 const s={name:String(o.name||"").slice(0,60),key,m,b,q:int(o.q,40,200,100),fine:o.fine?1:0,inst:pick(o.inst,Object.keys(INST),"piano"),cs:pick(o.cs,CS,"beats"),ci:pick(o.ci,["piano","guitar","harp"],"piano"),bs:pick(o.bs,BS,"root"),
 v:["t","c","b","d"].reduce((a,k)=>(a[k]=int((o.v||{})[k],0,3,2),a),{}),dr:[0,1,2,3].map(i=>Array.from({length:drums(m)},(_,j)=>((o.dr||[])[i]||[])[j]?1:0)),c:Array.from({length:b*slots(m)},(_,i)=>Object.hasOwn(chordsIn(key),(o.c||[])[i])?o.c[i]:""),n:[]};
 (Array.isArray(o.n)?o.n:[]).slice(0,400).forEach(n=>{if(!Array.isArray(n))return;const t=int(n[0],0,T-1,0),d=int(n[1],1,16,4),p=int(n[2],LO,HI,33);let a=int(n[3]||0,-1,1,0);if(Math.abs(base(key,p)+a)>1)a=0;put(s,[t,d,p,a])});
 if(s.n.some(n=>n[0]%2||n[1]%2))s.fine=1;return s};
/* one note at a time: a new note shortens the one before it and replaces any it covers */
const put=(s,n)=>{const T=total(s);n[1]=Math.max(1,Math.min(n[1],T-n[0]));const e=n[0]+n[1];s.n=s.n.filter(x=>x[0]<n[0]||x[0]>=e);s.n.forEach(x=>{if(x[0]<n[0]&&x[0]+x[1]>n[0])x[1]=n[0]-x[0]});s.n.push(n);s.n.sort((a,b)=>a[0]-b[0]);return s.n.indexOf(n)};

/* ---------- drums ---------- */
const beat=(...r)=>r.map(x=>[...x].map(z=>+z));
const DRUMS={"4/4":[beat("10001100","00100010","11111111","00000000"),beat("10101010","00100010","01010101","00000000"),beat("10001000","00100011","00000000","00000000"),beat("00000000","00000000","00000000","10110110")],
"2/4":[beat("1010","0010","1111","0000"),beat("1010","0010","0101","0000"),beat("1000","0011","0000","0000"),beat("0000","0000","0000","1011")],
"3/4":[beat("100000","001010","111111","000000"),beat("100000","001010","000000","000000"),beat("100000","001011","000000","000000"),beat("000000","000000","000000","101010")],
"6/8":[beat("100100","000100","111111","000000"),beat("100000","000100","101101","000000"),beat("100000","000111","000000","000000"),beat("000000","000000","000000","101111")]};
const DNAME=[P("Pop","Popcheol"),P("Dance","Damhsa"),P("March","Máirseáil"),P("Bodhrán","Bodhrán")];

/* ---------- ready-made openings. "D4:4" is a D of 4 semiquavers; r is a rest ---------- */
const read=(key,str)=>{let t=0;const n=[];str.split(/[\s|]+/).filter(Boolean).forEach(z=>{const m=/^([A-Gr])([#bn]?)(\d?):(\d+)$/.exec(z),d=+m[4];if(m[1]!=="r"){const p=LET.indexOf(m[1])+7*m[3],x={"#":1,b:-1,n:0,"":0}[m[2]];n.push([t,d,p,x-base(key,p)])}t+=d});return n};
const mk=(key,m,b,q,str,c,o={})=>({key,m,b,q,n:read(key,str),c:c?c.split(" ").map(x=>x==="."?"":x):[],...o});
const START=[
["pop",P("A finished pop tune","Fonn popcheoil críochnaithe"),P("Listen first, then change anything you like.","Éist leis ar dtús, ansin athraigh rud ar bith is mian leat."),()=>mk("G","4/4",8,104,"B4:4 D5:4 B4:2 A4:2 G4:4 | A4:4 F#4:4 A4:2 B4:2 A4:4 | E4:4 G4:4 B4:4 G4:4 | C5:6 B4:2 A4:2 G4:2 E4:4 | B4:4 D5:4 B4:2 A4:2 G4:4 | G4:4 E4:4 G4:2 A4:2 B4:4 | C5:4 E5:4 D5:2 C5:2 A4:4 | G4:16","I . V . vi . IV . I . vi . IV V I .",{cs:"strum",ci:"guitar",dr:DRUMS["4/4"][0]})],
["blank",P("An empty page","Leathanach bán"),P("Eight bars for your own tune.","Ocht mbarra do d'fhonn féin."),()=>mk("C","4/4",8,100,"","")],
["answer",P("Answer the question (8 bars)","Freagair an cheist (8 mbarra)"),P("Bars 1 to 4 ask a question. Write bars 5 to 8 so that it sounds finished.","Cuireann barraí 1 go 4 ceist. Scríobh barraí 5 go 8 ionas go mbeidh fuaim chríochnaithe air."),()=>mk("C","4/4",8,104,"C4:4 E4:4 G4:4 E4:4 | F4:4 A4:4 G4:8 | E4:4 F4:2 E4:2 D4:4 C4:4 | D4:12","")],
["jingle",P("Finish the jingle (4 bars)","Críochnaigh an fonn fógraíochta (4 bharra)"),P("Bars 1 and 2 are written. Add a catchy ending that lands on C.","Tá barraí 1 agus 2 scríofa. Cuir críoch tharraingteach leis a chríochnaíonn ar C."),()=>mk("C","4/4",4,126,"G4:2 E4:2 G4:4 A4:4 G4:4 | C5:4 A4:4 G4:8","I . IV V",{inst:"xylophone",dr:DRUMS["4/4"][1]})],
["ode",P("Ode to Joy: change the theme","Óid an Áthais: athraigh an téama"),P("Beethoven's tune. Try it in a minor key, in a new metre, upside down or on another instrument.","Fonn Beethoven. Bain triail as i mionghléas, i méadar nua, bunoscionn nó ar uirlis eile."),()=>mk("D","4/4",8,112,"F#4:4 F#4:4 G4:4 A4:4 | A4:4 G4:4 F#4:4 E4:4 | D4:4 D4:4 E4:4 F#4:4 | F#4:6 E4:2 E4:8 | F#4:4 F#4:4 G4:4 A4:4 | A4:4 G4:4 F#4:4 E4:4 | D4:4 D4:4 E4:4 F#4:4 | E4:6 D4:2 D4:8","I . V7 . I . I V I . V7 . I . V I",{cs:"beats"})],
["melody",P("Exam style: finish the tune (16 bars)","Stíl an scrúdaithe: críochnaigh an fonn (16 bharra)"),P("The first 4 bars are given. Write the other 12, with a new idea in the middle and one high point.","Tugtar na chéad 4 bharra. Scríobh an 12 eile, le smaoineamh nua sa lár agus buaicphointe amháin."),()=>mk("D","4/4",16,100,"D4:4 F#4:4 A4:6 B4:2 | A4:4 F#4:2 G4:2 A4:8 | B4:4 G4:4 F#4:4 D4:4 | E4:4 F#4:4 E4:8","")],
["minor",P("Exam style: a tune in E minor (16 bars)","Stíl an scrúdaithe: fonn in E mion (16 bharra)"),P("The first 4 bars are given. D is raised to D♯ for you in this key.","Tugtar na chéad 4 bharra. Tá D ardaithe go D♯ duit sa ghléas seo."),()=>mk("Em","3/4",16,96,"E4:4 G4:4 B4:4 | A4:6 G4:2 F#4:4 | G4:2 A4:2 B4:4 E5:4 | B4:12","",{inst:"violin"})],
["jig",P("Exam style: finish the jig (16 bars)","Stíl an scrúdaithe: críochnaigh an port (16 bharra)"),P("The first 4 bars are given, in 6/8. Keep the quavers in threes.","Tugtar na chéad 4 bharra, in 6/8. Coinnigh na camáin ina dtriúranna."),()=>mk("G","6/8",16,104,"G4:2 A4:2 B4:2 D5:4 B4:2 | C5:2 B4:2 A4:2 G4:4 D4:2 | E4:2 F#4:2 G4:2 A4:2 B4:2 C5:2 | B4:4 G4:2 A4:6","",{inst:"flute",dr:DRUMS["6/8"][3],cs:"oompah",ci:"guitar"})],
["move",P("Come home from the dominant (16 bars)","Fill abhaile ón gceannasach (16 bharra)"),P("The F♯ in bar 7 takes this tune from C to G. Write bars 9 to 16 to bring it home to C.","Tugann an F♯ i mbarra 7 an fonn seo ó C go G. Scríobh barraí 9 go 16 chun é a thabhairt abhaile go C."),()=>mk("C","4/4",16,104,"E4:4 G4:4 C5:6 B4:2 | A4:4 F4:4 G4:8 | E4:4 G4:4 C5:6 D5:2 | B4:4 G4:4 D5:8 | C5:4 B4:4 A4:4 G4:4 | A4:4 D5:4 C5:4 A4:4 | B4:4 G4:4 A4:4 F#4:4 | G4:16","I . IV I I . V . vi . ii . V II7 V .")]];

/* ---------- reuse an idea ---------- */
const reuse=(s,from,len,to,how,chords)=>{const B=METRE[s.m].bar,L=Math.min(len,s.b-to)*B,a=from*B,z=to*B,src=s.n.filter(n=>n[0]>=a&&n[0]<a+L).map(n=>[n[0]-a,Math.min(n[1],L-(n[0]-a)),n[2],n[3]||0]);if(!src.length)return 0;
 let l=src;if(how==="up")l=src.map(n=>[n[0],n[1],n[2]+1,0]);if(how==="down")l=src.map(n=>[n[0],n[1],n[2]-1,0]);
 if(how==="flip"){const f=src[0][2];l=src.map(n=>[n[0],n[1],2*f-n[2],0])}if(how==="back")l=src.map(n=>[L-n[0]-n[1],n[1],n[2],n[3]]);
 /* keep it on the grid by moving it an octave if that is enough */
 const lo=Math.min(...l.map(n=>n[2])),hi=Math.max(...l.map(n=>n[2])),k=lo<LO&&hi+7<=HI?7:hi>HI&&lo-7>=LO?-7:0;if(lo+k<LO||hi+k>HI)return-1;
 s.n=s.n.filter(n=>n[0]<z||n[0]>=z+L);s.n.forEach(n=>{if(n[0]<z&&n[0]+n[1]>z)n[1]=z-n[0]});l.forEach(n=>{let x=n[3];if(Math.abs(base(s.key,n[2]+k)+x)>1)x=0;put(s,[z+n[0],n[1],n[2]+k,x])});
 if(chords){const q=slots(s.m),w=sounding(s);for(let i=0;i<L/B*q;i++)s.c[to*q+i]=i?s.c[from*q+i]:w[from*q]}return 1};

/* ---------- choose chords for the tune: the best path through the chords, by fit and by strong moves ---------- */
const fits=(s,i,r)=>{const L=slotLen(s),a=i*L,B=METRE[s.m],c=chord(s.key,r);let z=0;s.n.forEach(n=>{const o=Math.min(n[0]+n[1],a+L)-Math.max(n[0],a);if(o<=0)return;const w=o*(Math.max(n[0],a)%B.beat===0?1.5:.6)*(n[0]<=a?1.4:1);z+=c.pcs.includes(pitch(s.key,n)%12)?w:-w*.9});return z/L};
const suggest=s=>{const mn=minor(s.key),R=mn?["i","iv","V","VI"]:["I","ii","IV","V","vi"],one=R[0],q=slots(s.m),N=Math.max(1,...s.n.map(n=>Math.ceil((n[0]+n[1])/METRE[s.m].bar)))*q;
 const move=(a,b,i)=>{if(a===b)return q===2&&i%2?.5:-.2;const k=a+" "+b;if(/^V (IV|ii|iv)$/.test(k))return-3;if(/^(V [Ii]|ii V|IV V|iv V|vi ii|VI iv|[Ii] (IV|iv|vi|VI|V)|vi IV)$/.test(k))return .35;return 0};
 let D=R.map(r=>({z:fits(s,0,r)+(r===one?1.2:0),w:[r]}));
 for(let i=1;i<N;i++)D=R.map(r=>{const end=i===N-1&&N===s.c.length,ph=(i+1)%(4*q)===0&&!end;let bst=null;D.forEach(d=>{const z=d.z+fits(s,i,r)*1.2+move(d.w[i-1],r,i)+(end?(r===one?2.5:0)+(r===one&&d.w[i-1]==="V"?1:0):ph?(r==="V"?.5:r===one?.2:0):0);if(!bst||z>bst.z)bst={z,w:d.w.concat(r)}});return bst});
 const w=D.reduce((a,b)=>b.z>a.z?b:a).w;s.c=s.c.map((_,i)=>i>=N||i%q&&w[i-1]===w[i]?"":w[i])};
const LOOPS=k=>minor(k)?[["i VI III VII",0],["i iv V i",0],["i VI iv V",0]]:[["I V vi IV",P("pop","popcheol")],["I vi IV V",P("1950s","1950idí")],["I IV V I",0],["I ii V I",0],["I I I I IV IV I I V IV I I",P("12-bar blues","gormacha 12 bharra")]];

/* ---------- check my tune: the advice in the notes, as tests ---------- */
const cadence=(k,a,b)=>{const m=minor(k),o=m?"i":"I";b=b==="V7"?"V":b;a=a==="V7"?"V":a;if(a==="V"&&b===o)return P("perfect cadence","críochdhúnadh");if(a===(m?"iv":"IV")&&b===o)return P("plagal cadence","dúnadh tánaisteach");if(b==="V")return P("imperfect cadence","leathdhúnadh");if(a==="V"&&b===(m?"VI":"vi"))return P("interrupted cadence","dúnadh briste");return""};
const check=s=>{const R=[],ok=(t,y)=>R.push([y?1:0,t]),B=METRE[s.m].bar,N=s.n,k=s.key;if(N.length<4)return[[0,P("Write a few bars first, then check again.","Scríobh cúpla barra ar dtús, ansin seiceáil arís.")]];
 const has=b=>N.some(n=>n[0]<b*B+B&&n[0]+n[1]>b*B),gaps=[];for(let b=0;b<s.b;b++)if(!has(b))gaps.push(b+1);
 const L=N[N.length-1],doh=deg(k,L[2])===0&&!L[3],home=noteName(ton(k),sig(KEYS[k],ton(k)));
 if(gaps.length)R.push([0,P(`Empty bars: ${gaps.join(", ")}. Fill them, or shorten the tune.`,`Barraí folmha: ${gaps.join(", ")}. Líon iad, nó giorraigh an fonn.`)]);
 else ok(doh?P(`It ends on the home note, ${home}.`,`Críochnaíonn sé ar an nóta baile, ${home}.`):P(`It doesn't end on the home note, ${home}, so it sounds unfinished.`,`Ní chríochnaíonn sé ar an nóta baile, ${home}, mar sin tá fuaim neamhchríochnaithe air.`),doh);
 const M=N.map(n=>pitch(k,n)),hi=Math.max(...M),at=N.filter((n,i)=>M[i]===hi),hb=[...new Set(at.map(n=>(n[0]/B|0)+1))],late=hb[0]>s.b/2;
 ok(hb.length>1?P(`The highest note comes in bars ${hb.join(", ")}. One clear high point is stronger.`,`Tá an nóta is airde i mbarraí ${hb.join(", ")}. Tá buaicphointe soiléir amháin níos láidre.`):late?P(`There is one high point, in bar ${hb[0]}.`,`Tá buaicphointe amháin ann, i mbarra ${hb[0]}.`):P(`The high point is in bar ${hb[0]}. Later, in the second half, usually works better.`,`Tá an buaicphointe i mbarra ${hb[0]}. Is fearr é níos déanaí de ghnáth, sa dara leath.`),hb.length===1&&late);
 const J=M.slice(1).map((m,i)=>Math.abs(m-M[i])),st=J.filter(j=>j<=2).length/J.length,big=J.map((j,i)=>j>9&&j!==12?(N[i+1][0]/B|0)+1:0).filter(Boolean);
 ok(big.length?P(`There is a very wide leap into bar ${[...new Set(big)].join(", ")}. It may be hard to sing.`,`Tá léim an-mhór go barra ${[...new Set(big)].join(", ")}. D'fhéadfadh sé a bheith deacair é a chanadh.`):st>=.45?P("It moves mostly by step, with some leaps, so it is easy to sing.","Gluaiseann sé ina chéimeanna den chuid is mó, le roinnt léimeanna, mar sin is furasta é a chanadh."):P("There are more leaps than steps. Fill in some of the gaps.","Tá níos mó léimeanna ná céimeanna ann. Líon cuid de na bearnaí."),!big.length&&st>=.45);
 const rg=hi-Math.min(...M);ok(rg<=17?P("The range suits a voice or an instrument.","Oireann an raon do ghuth nó d'uirlis."):P("The range is wide: more than an octave and a fourth.","Tá an raon leathan: níos mó ná ochtáibh agus ceathrú."),rg<=17);
 const pat={};for(let b=0;b<s.b;b++)if(has(b)){const r=N.filter(n=>n[0]>=b*B&&n[0]<b*B+B).map(n=>n[0]-b*B+":"+n[1]).join();pat[r]=(pat[r]||0)+1}const u=Object.keys(pat).length,f=s.b-gaps.length;
 if(f>=4)ok(u===1?P("Every bar has the same rhythm. Change one or two.","Tá an rithim chéanna i ngach barra. Athraigh ceann nó dhó."):u<=Math.max(3,f*.7)?P("Rhythms come back, so the tune holds together.","Filleann na rithimí, mar sin tá an fonn aontaithe."):P("Nearly every bar has a new rhythm. Bring one back.","Tá rithim nua i mbeagnach gach barra. Tabhair ceann acu ar ais."),u>1&&u<=Math.max(3,f*.7));
 const w=sounding(s);if(w.some(Boolean)){const q=slots(s.m),pre=e=>{let i=e;while(i>0&&w[i]===w[e])i--;return w[e]?cadence(k,w[i],w[e]):""};
  const end=pre(w.length-1);if(!gaps.length&&w[w.length-1])ok(end&&w[w.length-1].toLowerCase()==="i"?P(`The last chords make a ${end}.`,`Déanann na cordaí deireanacha ${end}.`):P(`The last chords don't settle on chord ${minor(k)?"i":"I"}. End with V and then ${minor(k)?"i":"I"}.`,`Ní shocraíonn na cordaí deireanacha ar chorda ${minor(k)?"i":"I"}. Críochnaigh le V agus ansin ${minor(k)?"i":"I"}.`),end&&w[w.length-1].toLowerCase()==="i");
  const ph=[];for(let b=4;b<s.b;b+=4){const c=pre(b*q-1);if(c)ph.push(P(`bar ${b}: ${c}`,`barra ${b}: ${c}`))}if(ph.length)R.push([2,P("Where the phrases end: ","Deireadh na bhfrásaí: ")+ph.join("; ")+"."]);
  const weak=[];w.forEach((c,i)=>{if(i&&/^V7?$/.test(w[i-1])&&/^(IV|ii|iv)$/.test(c))weak.push((i/q|0)+1)});if(weak.length)ok(P(`Weak chord move into bar ${[...new Set(weak)].join(", ")}: V sounds as if it is going backwards. V to ${minor(k)?"i":"I"} is stronger.`,`Gluaiseacht lag corda go barra ${[...new Set(weak)].join(", ")}: tá fuaim ar V mar a bheadh sé ag dul siar. Tá V go ${minor(k)?"i":"I"} níos láidre.`),0);
  const bad=[];w.forEach((r,i)=>{if(r&&s.n.some(n=>n[0]<i*slotLen(s)+slotLen(s)&&n[0]+n[1]>i*slotLen(s))&&fits(s,i,r)<0)bad.push((i/q|0)+1)});
  ok(bad.length?P(`Chord and tune clash in bar ${[...new Set(bad)].join(", ")}. Choose a chord with the tune's main notes in it.`,`Tá an corda agus an fonn ag teacht salach ar a chéile i mbarra ${[...new Set(bad)].join(", ")}. Roghnaigh corda ina bhfuil príomhnótaí an fhoinn.`):P("The chords fit the tune.","Oireann na cordaí don fhonn."),!bad.length)}
 return R};

/* move the tune to a new key, keeping its shape and staying on the grid */
const toKey=(s,k)=>{const mode=minor(k)!==minor(s.key);let d=ton(k)-ton(s.key);if(d>3)d-=7;if(d<-3)d+=7;const P0=s.n.map(n=>n[2]);if(P0.length){const lo=Math.min(...P0),hi=Math.max(...P0);if(hi+d>HI&&lo+d-7>=LO)d-=7;else if(lo+d<LO&&hi+d+7<=HI)d+=7;if(hi+d>HI)d=HI-hi>=0&&lo+d-7<LO?d:d}
 s.key=k;s.n.forEach(n=>{n[2]=Math.max(LO,Math.min(HI,n[2]+d));if(mode||Math.abs(base(k,n[2])+(n[3]||0))>1)n[3]=0});if(mode){const X=minor(k)?{I:"i",ii:"iv",iii:"III",IV:"iv",vi:"VI",II7:"V"}:{i:"I",iv:"IV",VI:"vi",III:"iii",VII:"V"};s.c=s.c.map(c=>X[c]||c)}};
/* a new metre keeps the notes where they are in each bar as far as they fit */
const toMetre=(s,m)=>{const A=METRE[s.m].bar,B=METRE[m].bar,q0=slots(s.m),q=slots(m),c=s.c,old=s.m;s.m=m;const n=s.n;s.n=[];n.forEach(x=>{const b=x[0]/A|0,o=x[0]%A;if(o<B)put(s,[b*B+o,Math.min(x[1],B-o),x[2],x[3]])});s.c=Array.from({length:s.b*q},(_,i)=>c[(i/q|0)*q0+(i%q<q0?i%q:0)]||"");
 const pr=DRUMS[old].findIndex(d=>JSON.stringify(d)===JSON.stringify(s.dr));s.dr=pr>=0?DRUMS[m][pr].map(r=>r.slice(0,drums(m))):[0,1,2,3].map(()=>Array(drums(m)).fill(0))};
const toBars=(s,b)=>{s.b=b;const T=total(s);s.n=s.n.filter(n=>n[0]<T);s.n.forEach(n=>n[1]=Math.min(n[1],T-n[0]));const N=b*slots(s.m);s.c=Array.from({length:N},(_,i)=>s.c[i]||"")};
YMUS.T={GA,P,KEYS,LO,HI,INST,CS,BS,DRUMS,DNAME,START,LOOPS,slots,minor,ton,base,deg,alt,pitch,keyName,chordsIn,chord,total,slotLen,sounding,clean,put,reuse,suggest,check,toKey,toMetre,toBars,drums}})();

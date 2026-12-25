/* Sound for music-studio/, ear-trainer/, trad-session/ and sing-it-back/: real instrument notes from samples/, and drums made here.
   samples/<instrument>-<midi note>.mp3 come from tonejs-instruments by N. Brosowsky (CC BY 3.0), which gathers the VSCO 2
   Community Edition, Karoryfer, University of Iowa and Freesound (flcellogrl) recordings. They were cut short and evened out.
   The accordion and oboe are from the FluidR3 sound font by Frank Wen (MIT licence, see samples/FluidR3-licence.txt).
   Phones only allow sound that starts inside a tap, so call YMUS.wake() first thing in the click handler, before any waiting. */
window.YMUS=(()=>{"use strict";
/* the notes there are of each instrument, and how many cents sharp each recording is */
const SET={piano:{36:-4,40:-4,44:0,48:0,52:0,56:2,60:4,64:2,68:4,72:4,76:-2,80:8,84:6},violin:{55:-2,60:-16,64:8,67:12,72:0,76:26,79:0,84:-20,88:-4},cello:{36:0,40:-54,44:0,48:0,52:-8,56:-26,60:2,64:6,68:-4,72:12},flute:{60:2,64:-2,69:6,72:2,76:2,81:10,84:2,88:6},clarinet:{50:4,53:2,58:0,62:2,65:4,70:2,74:4,77:6,82:4},trumpet:{53:-10,57:0,63:-2,67:0,74:-2,77:4,81:-2,84:0},horn:{50:0,53:0,57:0,60:0,74:0,77:0},trombone:{41:0,44:8,48:-2,51:6,56:-2,60:0,63:0,65:0},bassoon:{43:-2,48:0,55:-2,60:0,64:0,67:0,72:0},harp:{45:-6,52:-4,59:-10,65:-2,69:-10,76:-12,83:-8},xylophone:{67:14,72:12,79:14,84:16,91:16,96:16},guitar:{40:-2,44:-2,48:-2,52:0,56:0,60:0,64:4,68:4,72:2,74:2},bass:{30:0,34:0,38:2,42:-2,49:2,56:4},sax:{55:0,59:0,63:0,67:0,71:-2,75:0,79:2,81:-2},accordion:{62:-4,65:0,68:-2,71:-2,74:-2,77:-2,80:12,83:12,86:12},oboe:{62:-2,65:-4,68:0,71:0,74:-6,77:2,80:4,83:-10,86:-8}};
const RING={piano:.22,harp:.5,guitar:.3,xylophone:.8,bass:.12},LOUD={bass:1.25,xylophone:.8,trumpet:.8,harp:1.15,guitar:1.1};
const base=new URL("samples/",document.currentScript.src).href,BUF={},ASK={};
let C=null,IN=null;
/* everything goes through a little room echo and a limiter, so a full band never crackles */
const chain=c=>{const i=c.createGain(),lim=c.createDynamicsCompressor(),v=c.createGain(),wet=c.createGain(),cv=c.createConvolver(),n=c.sampleRate*.9|0,b=c.createBuffer(2,n,c.sampleRate);
 for(let k=0;k<2;k++){const d=b.getChannelData(k);for(let j=0;j<n;j++)d[j]=(Math.random()*2-1)*Math.pow(1-j/n,3.2)}
 cv.buffer=b;wet.gain.value=.16;lim.threshold.value=-16;lim.ratio.value=8;lim.attack.value=.003;lim.release.value=.2;v.gain.value=.98;
 i.connect(lim);i.connect(cv).connect(wet).connect(lim);lim.connect(v).connect(c.destination);return i};
/* a page that also listens sets YMUS.mic, because iPhones block the microphone in "playback" */
let mic=false;
const wake=()=>{try{try{if(navigator.audioSession)navigator.audioSession.type=mic?"play-and-record":"playback"}catch(e){}
 if(!C){C=new(window.AudioContext||window.webkitAudioContext)();IN=chain(C)}if(C.state!=="running")C.resume()}catch(e){C=null}return C};
const Off=()=>window.OfflineAudioContext||window.webkitOfflineAudioContext;
const decode=a=>new Promise((ok,no)=>{const o=new(Off())(1,1,44100),p=o.decodeAudioData(a,ok,no);if(p&&p.catch)p.catch(no)});
/* load(["piano"]) fetches an instrument once. A note that fails to load is left out: strike() uses the nearest one, or a plain tone */
const load=l=>Promise.all([...new Set(l)].map(k=>ASK[k]||(ASK[k]=Promise.all(Object.keys(SET[k]||{}).map(m=>fetch(base+k+"-"+m+".mp3").then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(decode).then(b=>{(BUF[k]=BUF[k]||{})[m]=b;return 1},()=>0))).then(r=>{if(r.includes(0))ASK[k]=null}))));
const bus=(c=C,to=IN)=>{const g=c.createGain();g.connect(to);return{c,out:g}};
/* some recordings take a moment to swell. quick=true starts them where they are already sounding, for fast tunes */
const SKIP=new WeakMap(),lead=b=>{if(SKIP.has(b))return SKIP.get(b);const x=b.getChannelData(0),w=b.sampleRate/100|0,E=[];for(let i=0;i<60;i++){let s=0;for(let j=i*w;j<i*w+w&&j<x.length;j++)s+=x[j]*x[j];E.push(Math.sqrt(s/w))}const top=E.slice(20).sort((a,b)=>a-b)[20],i=E.findIndex(e=>e>=top*.6),v=Math.max(0,i-1)/100;SKIP.set(b,v);return v};
const strike=(T,k,m,t,d,v=1,quick=false)=>{const c=T.c,g=c.createGain(),S=BUF[k],ring=RING[k]||.09;v*=LOUD[k]||1;g.connect(T.out);
 if(!S){const o=c.createOscillator();o.type="triangle";o.frequency.value=440*2**((m-69)/12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.2*v,t+.012);g.gain.linearRampToValueAtTime(.12*v,t+d*.8);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);o.start(t);o.stop(t+d+.02);return}
 const n=Object.keys(S).map(Number).reduce((a,b)=>Math.abs(b-m)<Math.abs(a-m)?b:a),s=c.createBufferSource(),r=2**((m-n-(SET[k][n]||0)/100)/12);
 s.buffer=S[n];s.playbackRate.value=r;const from=quick?lead(S[n]):0,e=Math.min(d,(S[n].duration-from)/r-ring);if(from){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012)}else g.gain.setValueAtTime(v,t);g.gain.setValueAtTime(v,t+Math.max(.02,e));g.gain.linearRampToValueAtTime(0,t+Math.max(.02,e)+ring);s.connect(g);s.start(t,from);s.stop(t+Math.max(.02,e)+ring+.02)};
/* drums: phone speakers can't play very low notes, so the deep ones have a middle and a click as well */
let NZ=null;const noise=c=>{if(!NZ){NZ=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=NZ.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return NZ};
const thump=(T,t,f0,f1,len,v,type="sine")=>{const o=T.c.createOscillator(),g=T.c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+len*.5);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(T.out);o.start(t);o.stop(t+len)};
const hiss=(T,t,type,f,len,v)=>{const s=T.c.createBufferSource(),q=T.c.createBiquadFilter(),g=T.c.createGain();s.buffer=noise(T.c);q.type=type;q.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);s.connect(q).connect(g).connect(T.out);s.start(t,Math.random()*.5);s.stop(t+len)};
const DRUM={kick(T,t,v){thump(T,t,190,52,.28,.75*v);thump(T,t,420,120,.07,.3*v,"triangle");hiss(T,t,"lowpass",2400,.02,.35*v)},
snare(T,t,v){hiss(T,t,"highpass",1500,.17,.36*v);thump(T,t,330,180,.11,.32*v,"triangle")},
hat(T,t,v){hiss(T,t,"highpass",7000,.05,.26*v)},
/* tone above 1 is the skin pressed tighter with the hand */
bodhran(T,t,v,tone=1){thump(T,t,260*tone,115*tone,.2/tone,.6*v,"triangle");thump(T,t,150*tone,85*tone,.26/tone,.45*v);hiss(T,t,"bandpass",900*tone,.05,.3*v)},
click(T,t,v){thump(T,t,1500,1100,.05,.4*v,"triangle")}};
const drum=(T,k,t,v=1,tone)=>DRUM[k](T,t,v,tone);
/* render(seconds, T=>{...}) plays into a file instead of the speakers */
const render=(sec,fn)=>{NZ=null;const c=new(Off())(1,Math.ceil(sec*44100),44100),i=chain(c);fn({c,out:i});return new Promise((ok,no)=>{c.oncomplete=e=>ok(e.renderedBuffer);const p=c.startRendering();if(p&&p.then)p.then(ok,no)}).finally(()=>{NZ=null})};
const wav=b=>{const d=b.getChannelData(0),n=d.length,v=new DataView(new ArrayBuffer(44+n*2)),w=(o,s)=>[...s].forEach((x,i)=>v.setUint8(o+i,x.charCodeAt(0)));w(0,"RIFF");v.setUint32(4,36+n*2,true);w(8,"WAVEfmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,b.sampleRate,true);v.setUint32(28,b.sampleRate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,"data");v.setUint32(40,n*2,true);for(let i=0;i<n;i++)v.setInt16(44+i*2,Math.max(-1,Math.min(1,d[i]))*32767,true);return new Blob([v],{type:"audio/wav"})};
return{SET,wake,load,bus,strike,drum,render,wav,get ctx(){return C},get mic(){return mic},set mic(v){mic=!!v}}})();

/* Virtual theatre: everything you hear. The spoken lines are the MP3s in voices/, made in six deliveries each with a computer voice
   (Kokoro-82M, Apache 2.0). The sound effects and music are made here in the browser, so there is nothing else to load.
   VTSOUND.bed(name) fades one background sound into another; VTSOUND.line(key, delivery) plays a line and says when it starts. */
globalThis.VTSOUND=(()=>{"use strict";
let A=null,out,hall,vox,bedNow=null,noiseB=null,cur=null,onFlash=null;const bufs={};
const R=Math.random,now=()=>A.currentTime;
function wake(){if(!A){const X=window.AudioContext||window.webkitAudioContext;if(!X)return null;A=new X();const c=A.createDynamicsCompressor();c.threshold.value=-12;c.ratio.value=4;c.connect(A.destination);out=A.createGain();out.gain.value=.9;out.connect(c);
  /* the hall: a short echo, so that everything sounds as if it is in one room */
  hall=A.createConvolver();const n=A.sampleRate*1.7|0,b=A.createBuffer(2,n,A.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);for(let i=0;i<n;i++)d[i]=(R()*2-1)*Math.pow(1-i/n,3.2)*.5}hall.buffer=b;const hg=A.createGain();hg.gain.value=.5;hall.connect(hg);hg.connect(out);
  vox=A.createGain();vox.gain.value=.72;vox.connect(out)}
 if(A.state!=="running")A.resume().catch(()=>{});return A}
const noise=()=>{if(!noiseB){noiseB=A.createBuffer(1,A.sampleRate*4,A.sampleRate);const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1}const s=A.createBufferSource();s.buffer=noiseB;s.loop=true;return s};
const G=(v,to)=>{const g=A.createGain();g.gain.value=v;g.connect(to);return g},F=(t,f,q,to)=>{const b=A.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=q;b.connect(to);return b};
/* one note that swells and dies away */
const tone=(f,t,d,v,type,to,atk=.01)=>{const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+atk);g.gain.exponentialRampToValueAtTime(.0004,t+d);o.connect(g);g.connect(to);o.start(t);o.stop(t+d+.05);return o};
/* a plucked string: a burst of noise going round a short loop */
const pluckB={};const pluck=(f,t,v,to)=>{const k=Math.round(f);if(!pluckB[k]){const n=A.sampleRate*1.4|0,p=Math.round(A.sampleRate/f),b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<p;i++){l=l*.45+(R()*2-1)*.55;d[i]=l}for(let i=p;i<n;i++)d[i]=(d[i-p]+d[i-p+1>=i?i-p:i-p+1])*.4975;pluckB[k]=b}const s=A.createBufferSource(),g=G(v,to);s.buffer=pluckB[k];s.connect(g);s.start(t)};
const mid=n=>440*2**((n-69)/12);
/* repeat a part every so often, always planning a little ahead */
const every=(sec,fn,first=0)=>{let t=now()+.06+first,id;const go=()=>{while(t<now()+.6){fn(t);t+=typeof sec==="function"?sec():sec}};go();id=setInterval(go,200);return()=>clearInterval(id)};
const BED={
heart(g){const s=G(1,g);const thump=(t,v)=>{const o=A.createOscillator(),e=A.createGain();o.frequency.setValueAtTime(95,t);o.frequency.exponentialRampToValueAtTime(46,t+.13);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+.012);e.gain.exponentialRampToValueAtTime(.001,t+.26);o.connect(e);e.connect(s);o.start(t);o.stop(t+.3);tone(150,t,.09,v*.35,"triangle",s)};return[every(.92,t=>{thump(t,1);thump(t+.27,.7)})]},
drone(g){const f=F("lowpass",260,1,g),os=[[55,.34,"sawtooth"],[55.6,.34,"sawtooth"],[82.1,.16,"sawtooth"],[116.8,.1,"triangle"]].map(([q,v,t])=>{const o=A.createOscillator();o.type=t;o.frequency.value=q;o.connect(G(v,f));o.start();return o});const l=A.createOscillator(),lg=A.createGain();l.frequency.value=.09;lg.gain.value=130;l.connect(lg);lg.connect(f.frequency);l.start();return[()=>[...os,l].forEach(o=>o.stop())]},
storm(g){const n=noise(),b=F("bandpass",420,.7,G(.9,g));n.connect(b);const h=noise(),hb=F("bandpass",900,6,G(.35,g));h.connect(hb);n.start();h.start();const l=A.createOscillator(),q=A.createGain(),q2=A.createGain();l.frequency.value=.13;q.gain.value=240;q2.gain.value=380;l.connect(q);l.connect(q2);q.connect(b.frequency);q2.connect(hb.frequency);l.start();
 const th=every(()=>7+R()*5,t=>{const s=noise(),f=F("lowpass",190,.5,g),e=A.createGain();e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(3.4,t+.05);e.gain.exponentialRampToValueAtTime(1.1,t+.5);e.gain.linearRampToValueAtTime(1.7,t+.8);e.gain.exponentialRampToValueAtTime(.001,t+3.6);s.connect(e);e.connect(f);s.start(t,R()*3);s.stop(t+3.7);setTimeout(()=>onFlash&&bedNow&&bedNow.n==="storm"&&onFlash(),Math.max(0,(t-now())*1000-160))},.7);return[th,()=>[n,h,l].forEach(o=>o.stop())]},
night(g){const w=noise(),wf=F("lowpass",300,.4,G(.22,g));w.connect(wf);w.start();const cr=every(1.7,t=>{for(let i=0;i<4;i++)tone(4300,t+i*.055,.045,.03,"sine",g,.006)}),
 bird=every(()=>3.4+R()*2.6,t=>{const b=2100+R()*500,k=R()*3|0;const chirp=(at,a,c,d,v=.13)=>{const o=A.createOscillator(),e=A.createGain();o.frequency.setValueAtTime(a,at);o.frequency.exponentialRampToValueAtTime(c,at+d);e.gain.setValueAtTime(0,at);e.gain.linearRampToValueAtTime(v,at+d*.25);e.gain.linearRampToValueAtTime(0,at+d);o.connect(e);e.connect(g);e.connect(hall);o.start(at);o.stop(at+d+.02)};if(k===0)for(let i=0;i<6;i++)chirp(t+i*.13,b,b*1.35,.09);else if(k===1){for(let i=0;i<3;i++)chirp(t+i*.34,b*.8,b*.82,.27,.1);chirp(t+1.05,b*1.5,b*.9,.22)}else for(let i=0;i<9;i++)chirp(t+i*.075,b*(1+.25*(i%2)),b*1.1,.055)},.4);return[cr,bird,()=>w.stop()]},
lute(g){/* a jig made up for this page, in G */const tune=[67,71,74,79,74,71, 72,76,79,76,72,69, 74,78,81,78,74,71, 72,71,69,67,62,67, 67,71,74,79,83,79, 81,79,76,72,76,79, 78,74,69,72,71,69, 67,71,67,55,62,67],bass=[43,48,50,43,43,48,50,43];let i=0;return[every(.158,t=>{const k=i%tune.length;pluck(mid(tune[k]),t,.5+(k%3===0?.22:0),g);if(k%6===0)pluck(mid(bass[k/6]),t,.7,g);if(k%6===3)pluck(mid(bass[k/6|0]+12),t,.45,g);i++})]},
strings(g){/* four slow chords, made up for this page */const ch=[[45,57,60,64,69],[41,53,57,60,65],[38,50,57,62,65],[40,52,56,59,64]];let i=0;const f=F("lowpass",1300,.5,g);return[every(3.6,t=>{for(const n of ch[i%4])for(const d of[-5,4]){const o=A.createOscillator(),e=A.createGain(),v=A.createOscillator(),vg=A.createGain();o.type="sawtooth";o.frequency.value=mid(n);o.detune.value=d;v.frequency.value=5.1;vg.gain.value=7;v.connect(vg);vg.connect(o.detune);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(n<50?.085:.06,t+1.1);e.gain.linearRampToValueAtTime(.045,t+2.9);e.gain.linearRampToValueAtTime(0,t+4.4);o.connect(e);e.connect(f);for(const q of[o,v]){q.start(t);q.stop(t+4.5)}}i++})]},
bell(g){return[every(4.6,t=>{for(const[r,v,d]of[[.5,.3,5],[1,.42,4.2],[1.19,.24,3.2],[1.5,.16,2.6],[2,.2,2.2],[2.74,.1,1.4],[4.1,.06,.8]])tone(196*r,t,d,v,"sine",g,.004)})]},
silence(){return[]}};
const LV={heart:.75,drone:.5,storm:.42,night:.9,lute:.42,strings:.62,bell:.5,silence:0};
function bed(n,fade=1){if(!A){return}if(bedNow&&bedNow.n===n)return;if(bedNow){const b=bedNow;b.g.gain.cancelScheduledValues(now());b.g.gain.setTargetAtTime(0,now(),fade/3);setTimeout(()=>{b.off.forEach(f=>{try{f()}catch(e){}});b.g.disconnect()},fade*1400+200)}bedNow=null;if(!n)return;
 const g=A.createGain();g.gain.value=0;g.connect(out);const h=A.createGain();h.gain.value=.35;g.connect(h);h.connect(hall);g.gain.setTargetAtTime(LV[n],now()+.02,fade/3);bedNow={n,g,off:BED[n](g)}}
/* turn the background down while someone speaks */
const duck=v=>{if(bedNow)bedNow.g.gain.setTargetAtTime(LV[bedNow.n]*v,now(),.18)};
const url=(k,v)=>`voices/${k}-${v}.mp3`;
function load(k,v){const n=k+"-"+v;return bufs[n]||(bufs[n]=fetch(url(k,v)).then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}).then(b=>new Promise((y,n)=>A.decodeAudioData(b,y,n))).catch(e=>{delete bufs[n];return null}))}
async function line(k,v,ghost){stop();const my=cur={};const b=A?await Promise.race([load(k,v),new Promise(y=>setTimeout(y,5000,null))]):null;if(cur!==my)return null;const len=VTCUES[k][v][0];if(!b)return{t0:performance.now()/1000,len,quiet:true};
 const s=A.createBufferSource();s.buffer=b;s.connect(vox);const w=G(ghost?.95:.16,hall);s.connect(w);if(ghost){const d=A.createDelay(1),f=G(.32,d);d.delayTime.value=.19;s.connect(d);d.connect(f);d.connect(G(.4,out))}
 duck(.42);s.start();s.onended=()=>{if(cur===my)duck(1)};my.s=s;return{t0:performance.now()/1000,len}}
function stop(){if(cur&&cur.s)try{cur.s.stop()}catch(e){}cur=null;if(A)duck(1)}
/* clapping: many short bursts, each a little different */
function clap(sec=4){if(!A)return;const g=G(.32,out),f=F("bandpass",1500,.6,g),t0=now();for(let i=0;i<sec*70;i++){const t=t0+R()*sec,k=1-Math.abs(t-t0-sec*.35)/(sec*.7),s=noise(),e=A.createGain();e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(Math.max(.05,k)*(.4+R()*.8),t+.002);e.gain.exponentialRampToValueAtTime(.001,t+.03+R()*.03);s.connect(e);e.connect(f);s.start(t,R()*3.5);s.stop(t+.08)}}
return{wake,bed,line,stop,clap,load:(k,v)=>A&&load(k,v),flash:f=>onFlash=f,mute:m=>{if(A)out.gain.setTargetAtTime(m?0:.9,now(),.03)},ctx:()=>A,BED,LV}})();

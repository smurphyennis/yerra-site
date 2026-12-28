/* Engine workshop: the sounds, all made in the browser. run(rpm) keeps the engine sound going, one bang for every two turns from each cylinder (cyl) */
globalThis.EWSOUND=()=>{let C=null,out,noise,on=true,rpm=0,next=0,timer=0,cyl=1;
const start=()=>{if(C){if(C.state==="suspended")C.resume();return true}const A=globalThis.AudioContext||globalThis.webkitAudioContext;if(!A)return false;C=new A();out=C.createGain();out.gain.value=on?.8:0;const k=C.createDynamicsCompressor();out.connect(k).connect(C.destination);noise=C.createBuffer(1,C.sampleRate,C.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return true};
const hiss=(t,len,f,q,v,type="bandpass")=>{const s=C.createBufferSource();s.buffer=noise;const b=C.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;const g=C.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+len);s.connect(b).connect(g).connect(out);s.start(t,Math.random()*.5,len+.02)};
const tone=(t,len,f0,f1,v,type="sine")=>{const o=C.createOscillator(),g=C.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+len);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+len);o.connect(g).connect(out);o.start(t);o.stop(t+len+.02)};
const bang=(t,r,v=1)=>{const len=Math.min(.16,100/r);tone(t,len,125+r*.012,48,.5*v);hiss(t,len*.8,260+r*.09,.8,.5*v,"lowpass");hiss(t,.03,1900,1.2,.05*v)};
const tick=()=>{if(!rpm)return;const now=C.currentTime;if(next<now)next=now+.02;while(next<now+.14){bang(next,rpm*(cyl>1?1.7:1),(.85+Math.random()*.2)*(cyl>1?.6:1));next+=120/rpm/cyl*(1+(Math.random()-.5)*.03)}};
return{start,cylinders(n){cyl=n},set(v){on=v;if(C)out.gain.setTargetAtTime(v?.8:0,C.currentTime,.03)},get on(){return on},
 run(r){if(!r){rpm=0;clearInterval(timer);timer=0;return}if(!start())return;rpm=r;if(!timer){next=0;timer=setInterval(tick,50);tick()}},
 crank(sec,cough){if(!start())return;const t=C.currentTime;for(let i=0;i<sec*7;i++){const a=t+i/7;tone(a,.12,i%2?210:260,i%2?170:190,.1,"sawtooth");hiss(a,.1,900,1,.09)}if(cough)for(const q of[.55,.8])bang(t+sec*q,700,.6)},
 clunk(big){if(!start())return;const t=C.currentTime;hiss(t,.05,2600,3,.25);tone(t,.12,big?300:900,big?120:620,.16,"triangle");tone(t+.02,.2,big?1300:2300,big?1250:2250,.04)},
 pop(){if(start())bang(C.currentTime,900,.9)},air(){if(start())hiss(C.currentTime,1.5,4200,.7,.22)},
 good(){if(!start())return;const t=C.currentTime;[523,659,784].forEach((f,i)=>tone(t+i*.09,.3,f,f,.12,"triangle"))}}};

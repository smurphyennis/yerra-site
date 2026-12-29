/* Wind turbine: how it behaves. No drawing here, so it can be run and checked on its own in Node.
   The machine is the size of a Vestas V150-4.2 MW: 150 m rotor, 4.2 MW, 1:143 gearbox, works from 3 to 24.5 m/s. How much of the wind's
   power the blades take (cp) is a standard textbook curve (Heier), scaled so that its best value is 0.45. It depends on the tip speed ratio
   (tip speed ÷ wind speed) and on the pitch, the angle the blades are turned to. */
globalThis.WTPHYS=(()=>{"use strict";
const{PI,exp,min,max,cos,abs,sin}=Math,RHO=1.225,R0=75,GEAR=143,RATED=4.2e6,J=4e7,CPMAX=.45,TSR=8.1,CUTIN=3,CUTOUT=24.5,TRIP=12.5,TOP=10.4;
const ETA={gear:.97,gen:.965,trafo:.99},eta=ETA.gear*ETA.gen*ETA.trafo,RPM=60/(2*PI),clamp=(x,a,b)=>min(b,max(a,x));
const area=(r=R0)=>PI*r*r,wind=(v,r=R0)=>.5*RHO*area(r)*v**3;
const cp=(l,b)=>{if(l<.05)return 0;const q=1/(l+.08*b)-.035/(b**3+1),c=.5176*(116*q-.4*b-5)*exp(-21*q)+.0068*l;return max(-.3,c>0?c*CPMAX/.48:c)};
/* the turning force of the wind on the rotor, in N m. A little is added at low speed so that a stopped rotor can start */
const torque=(v,b,w,r=R0)=>{if(v<.1)return w>0?-2e4:0;const l=w*r/v,q=cp(l,b)/max(l,.6)+(b<45?.03*max(0,1-l/4)*(1-b/45):0);return max(-7e6,.5*RHO*area(r)*r*v*v*q)-(w>.002?2e4:0)};
const K=(r=R0)=>.5*RHO*area(r)*r**3*CPMAX/TSR**3;
/* settled output in watts, for the investigations: no upper limit from the generator */
const steady=(v,b=0,yaw=0,r=R0)=>{v*=cos(yaw*PI/180);let w=TSR*v/r;const j=J*(r/R0)**4,k=K(r);for(let i=0;i<4000;i++)w=max(0,w+(torque(v,b,w,r)-k*w*w)/j*.1);return k*w**3*eta};
/* a running turbine. auto: the turbine's own computer sets the pitch and turns it to face the wind */
const make=(o={})=>{const s={v:8,dir:0,yaw:0,beta:0,want:0,w:.86,auto:true,on:true,trip:null,off:0,angle:0,E:0,p:0,pw:0,pr:0,face:0,...o};
 s.step=dt=>{const d=((s.dir-s.yaw+540)%360)-180,v=max(0,s.v*cos(d*PI/180)),rpm=s.w*RPM;s.face=d;
  if(s.v>CUTOUT)s.off=1;else if(s.v<22)s.off=0;
  if(s.auto){if(abs(d)>2)s.turning=1;else if(abs(d)<.3)s.turning=0;if(s.turning)s.yaw+=clamp(d,-1,1)*min(1,abs(d))*4*dt;
   if(!s.trip){if(s.off)s.want=88;else{if(s.want>40)s.want=v>14?20:v>10?8:0;const e=s.w-TOP/RPM,de=s.last===undefined?0:(s.w-s.last)/dt;s.want=clamp(s.want+(150*de+22*e)*dt,0,40);if(v<8.5&&e<-.03)s.want=max(0,s.want-3*dt)}}}
  s.last=s.w;if(s.trip)s.want=88;
  s.beta+=clamp(s.want-s.beta,-8*dt,8*dt);s.beta=clamp(s.beta,0,88);
  const run=!s.trip&&s.beta<45&&s.w>.3;let T=run?min(K()*s.w*s.w,RATED/eta/max(s.w,.3)):0;const Ta=torque(v,s.beta,s.w);
  s.w=max(0,s.w+(Ta-T)/J*dt);if(s.w<.004&&(s.beta>60||s.v<.5))s.w=0;s.angle+=s.w*dt;
  s.pw=wind(s.v);s.pr=max(0,Ta*s.w);s.pg=T*s.w;s.p=T*s.w*eta;s.E+=s.p*dt;s.cp=s.pw>1?s.pr/s.pw:0;
  if(!s.trip&&s.w*RPM>TRIP)s.trip="fast";return s};
 return s};
/* how much the wind slows at the rotor, from the momentum of the air: cp = 4a(1-a)². The air far behind moves at v(1-2a) */
const slow=c=>{c=clamp(c,0,.592);let a=0,b=1/3;for(let i=0;i<30;i++){const m=(a+b)/2;4*m*(1-m)**2<c?a=m:b=m}return a};
/* the wind in a shift: v and direction every second, from a level and a seed */
const LEVELS=[{v:[7,9,8,10.5,9,7.5,9.5,11,8.5,8],g:.7,d:[0,10,38,46,30,-8,-40,-46,-20,4]},{v:[8,11,14,10,15,12,17,13,9,12],g:1.5,d:[0,20,42,28,-10,-38,-30,8,34,40]},{v:[10,14,19,16,23,28,29,24,18,13],g:1.9,d:[0,-14,-30,-12,16,34,44,30,16,8]}],LONG=90;
const shift=(level,seed)=>{const L=LEVELS[level];let q=seed*16807%2147483647;const r=()=>(q=q*16807%2147483647)/2147483647,ph=[r()*6,r()*6,r()*6,r()*6],flip=r()<.5?-1:1,k=.96+r()*.08;
 const at=(a,t)=>{const x=clamp(t/LONG,0,.9999)*(a.length-1),i=x|0,u=x-i,s=u*u*(3-2*u);return a[i]+(a[i+1]-a[i])*s};
 return t=>({v:max(1,at(L.v,t)*k+L.g*(.6*sin(t*.55+ph[0])+.4*sin(t*1.13+ph[1])+.25*sin(t*2.1+ph[2]))*min(1,t/6)),dir:flip*at(L.d,t)+2*sin(t*.4+ph[3])})};
return{RHO,R0,GEAR,RATED,TOP,TRIP,CUTIN,CUTOUT,ETA,eta,RPM,LONG,CPMAX,TSR,area,wind,cp,torque,steady,make,slow,shift}})();

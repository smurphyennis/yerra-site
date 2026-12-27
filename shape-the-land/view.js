/* Shape the land: the 3D picture. It uses WebGL directly, so there is nothing else to load. YVIEW(canvas) gives an object that draws
   the land, water, ice, towns and rain, and says which point of the land is under the pointer. Heights are drawn EX times
   too tall, as in most models of the land, so that hills are easy to see. If the device has no WebGL 2, YVIEW gives null. */
globalThis.YVIEW=canvas=>{"use strict";
const{N,M,CELL,cl}=YLAND,HALF=(N-1)*CELL/2,EX=2.1,K=EX/HALF,BASE=-95;
const gl=canvas.getContext("webgl2",{antialias:true,alpha:false});if(!gl)return null;
const prog=(v,f,at)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,"#version 300 es\nprecision highp float;\n"+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
at.forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const q=gl.getActiveUniform(p,i).name;u[q]=gl.getUniformLocation(p,q)}return{p,u}};
const VS=`in vec2 xz;in vec3 hn;in vec3 wi;uniform mat4 vp;uniform float k;uniform int mode;out float h;out vec3 n;out vec2 p;out float w;out float fl;out float ice;out vec3 pos;
void main(){h=hn.x;n=vec3(hn.y,1.,hn.z);p=xz;w=wi.x;fl=wi.y;ice=wi.z;float y=mode==0?h:mode==1?w:ice;pos=vec3(xz.x,y*k,xz.y);gl_Position=vp*vec4(pos,1.);}`;
const land=prog(VS,`in float h;in vec3 n;in vec2 p;in float w;in vec3 pos;uniform float iv,sea,ringR,wet;uniform vec2 ring;uniform vec3 ringC;uniform sampler2D ov;uniform float cont;out vec4 o;
float hs(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 m=normalize(vec3(n.x,1.,n.z));float sl=length(n.xz);float g=ns(p*26.)*.6+ns(p*71.)*.4;float e=h+(g-.5)*46.;
vec3 c=mix(vec3(.46,.66,.31),vec3(.60,.67,.34),smoothstep(20.,170.,e));c=mix(c,vec3(.64,.54,.36),smoothstep(190.,340.,e));c=mix(c,vec3(.58,.52,.48),smoothstep(380.,520.,e));c=mix(c,vec3(.95,.97,.99),smoothstep(640.,730.,e));
c=mix(c,vec3(.55,.51,.47),smoothstep(.62,.95,sl+(g-.5)*.2)*.85);c=mix(c,vec3(.90,.82,.60),(1.-smoothstep(1.5,5.5,h-sea+(g-.5)*3.))*(1.-smoothstep(.18,.4,sl)));c*=.94+.12*g;
vec3 q=normalize(vec3(n.x*2.1,1.,n.z*2.1));float li=dot(q,normalize(vec3(-.55,.75,-.45)));c*=.52+.62*max(li,0.)+.1*q.y;c*=mix(1.,.8,wet);
vec4 t=texture(ov,p*.5+.5);if(h>w-1.)c=mix(c,t.rgb/max(t.a,.001),t.a);
if(cont>.5&&h>w){float a=h/iv,d=fwidth(a),f=abs(fract(a-.5)-.5)/max(d,1e-5);float b=h/(iv*5.),bd=fwidth(b),bf=abs(fract(b-.5)-.5)/max(bd,1e-5);float l=(1.-smoothstep(.5,1.35,f))*(1.-smoothstep(.22,.5,d))*.62;l=max(l,(1.-smoothstep(.95,1.9,bf))*(1.-smoothstep(.3,.6,bd))*.95);if(h<iv*.5)l=0.;c=mix(c,vec3(.36,.17,.06),l);}
if(ringR>0.){float d=distance(p,ring),f=fwidth(d);float r=1.-smoothstep(1.,2.2,abs(d-ringR)/f);c=mix(c,ringC,max(r,(1.-smoothstep(0.,ringR,d))*.22));}
o=vec4(c,1.);}`,["xz","hn","wi"]);
const water=prog(VS,`in float h;in vec2 p;in float w;in float fl;in vec3 pos;uniform float t;uniform vec3 eye;out vec4 o;
void main(){float d=w-h;if(d<=0.||w<-500.)discard;vec2 q=p*46.;float a=sin(q.x*1.7+q.y+t*1.1)+sin(q.y*2.3-q.x*.6-t*.9),b=cos(q.y*1.9+q.x*.7+t)+cos(q.x*2.6-q.y-t*1.2);vec3 n=normalize(vec3(a*.045,1.,b*.045)),v=normalize(eye-pos);
float f=pow(1.-max(dot(n,v),0.),3.);vec3 c=mix(vec3(.36,.68,.78),vec3(.05,.30,.45),smoothstep(0.,42.,d));c=mix(c,vec3(.46,.45,.38),clamp(fl,0.,1.)*.62);c=mix(c,vec3(.80,.90,.94),f*.55);float s=pow(max(dot(reflect(-normalize(vec3(-.55,.75,-.45)),n),v),0.),60.);c+=s*.35;
float r=1.-smoothstep(.6,1.8,d/max(fwidth(d),1e-4));c=mix(c,vec3(.95,.98,1.),r*.55);o=vec4(c,mix(.62,.9,smoothstep(0.,26.,d)));}`,["xz","hn","wi"]);
const icep=prog(VS,`in float h;in vec2 p;in float ice;in vec3 pos;out vec4 o;float hs(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
void main(){float d=ice-h;if(d<=0.||ice<-500.)discard;vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));if(n.y<0.)n=-n;float li=max(dot(n,normalize(vec3(-.55,.75,-.45))),0.);float s=ns(p*vec2(38.,90.))*.5+ns(p*vec2(90.,38.))*.5;
vec3 c=mix(vec3(.72,.87,.95),vec3(.97,.99,1.),smoothstep(.3,.75,s));c*=.62+.5*li;c=mix(vec3(.55,.78,.90),c,smoothstep(0.,26.,d));o=vec4(c,.96);}`,["xz","hn","wi"]);
const flat=prog(`in vec3 xyz;in vec4 col;uniform mat4 vp;uniform float ps;out vec4 c;void main(){c=col;gl_Position=vp*vec4(xyz,1.);gl_PointSize=ps/gl_Position.w;}`,`in vec4 c;uniform float pt;out vec4 o;void main(){float a=c.a;if(pt>.5){float d=length(gl_PointCoord-.5)*2.;a*=1.-smoothstep(pt>1.5?.1:.7,1.,d);}o=vec4(c.rgb,a);}`,["xyz","col"]);
/* the grid */
const xz=new Float32Array(M*2),dyn=new Float32Array(M*6),ix=new Uint32Array((N-1)*(N-1)*6);for(let c=0;c<M;c++){xz[c*2]=(c%N)/(N-1)*2-1;xz[c*2+1]=(c/N|0)/(N-1)*2-1}
{let k=0;for(let j=0;j<N-1;j++)for(let i=0;i<N-1;i++){const c=j*N+i;if(i+j&1){ix.set([c,c+N,c+1,c+1,c+N,c+N+1],k)}else ix.set([c,c+N,c+N+1,c,c+N+1,c+1],k);k+=6}}
const vao=gl.createVertexArray(),B=()=>gl.createBuffer(),bx=B(),bd=B(),bi=B();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,bx);gl.bufferData(gl.ARRAY_BUFFER,xz,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
gl.bindBuffer(gl.ARRAY_BUFFER,bd);gl.bufferData(gl.ARRAY_BUFFER,dyn.byteLength,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,3,gl.FLOAT,false,24,12);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,bi);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
/* everything drawn in plain colours: the sides of the block, the houses, the rain and the drops of water */
const soup=()=>{const v=gl.createVertexArray(),b=B();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,28,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,28,12);return{v,b,n:0,set(a){gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,a instanceof Float32Array?a:new Float32Array(a),gl.DYNAMIC_DRAW);this.n=a.length/7}}};
const side=soup(),wside=soup(),home=soup(),rainS=soup(),drops=soup(),cloud=soup();
const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.generateMipmap(gl.TEXTURE_2D);
/* ---------- the camera ---------- */
const cam={az:-.62,el:.66,d:3.75,x:.02,z:.1};let VP=new Float32Array(16),eye=[0,0,0];
const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o};
let ax={};
function look(){const W=canvas.width,H=canvas.height,as=W/H,fv=.62*(as<1.2?1.2/as:1)**.6,f=1/Math.tan(fv/2),n=.1,F=20;const ce=Math.cos(cam.el),se=Math.sin(cam.el),t=[cam.x,.02,cam.z];eye=[t[0]+cam.d*ce*Math.sin(cam.az),t[1]+cam.d*se,t[2]+cam.d*ce*Math.cos(cam.az)];
const z=[eye[0]-t[0],eye[1]-t[1],eye[2]-t[2]].map(v=>v/cam.d),x=[Math.cos(cam.az),0,-Math.sin(cam.az)],y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];ax={x,y,z,f,as};
const V=new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-(x[0]*eye[0]+x[1]*eye[1]+x[2]*eye[2]),-(y[0]*eye[0]+y[1]*eye[1]+y[2]*eye[2]),-(z[0]*eye[0]+z[1]*eye[1]+z[2]*eye[2]),1]);
VP=mul(new Float32Array([f/as,0,0,0,0,f,0,0,0,0,(F+n)/(n-F),-1,0,0,2*F*n/(n-F),0]),V)}
const X=x=>x/(N-1)*2-1;
/* a point of the land as a place on the picture, from 0 to 1 each way */
const project=(x,y,h)=>{const a=X(x),b=h*K,c=X(y),w=VP[3]*a+VP[7]*b+VP[11]*c+VP[15];return[(VP[0]*a+VP[4]*b+VP[8]*c+VP[12])/w*.5+.5,.5-(VP[1]*a+VP[5]*b+VP[9]*c+VP[13])/w*.5]};
/* the point of the land at a place on the picture, or null */
const pick=(h,u,v)=>{const a=(u*2-1)*ax.as/ax.f,b=(1-v*2)/ax.f,d=[0,1,2].map(i=>ax.x[i]*a+ax.y[i]*b-ax.z[i]);let pv=0;for(let s=cam.d*.3;s<cam.d*2.4;s+=.008){const x=eye[0]+d[0]*s,y=eye[1]+d[1]*s,z=eye[2]+d[2]*s;if(Math.abs(x)<=1&&Math.abs(z)<=1){const g=YLAND.at(h,(x+1)/2*(N-1),(z+1)/2*(N-1))*K;if(y<=g)return[(x+1)/2*(N-1),(z+1)/2*(N-1)]}pv=y}return null};
/* ---------- new heights, water and ice ---------- */
function land_(S){const{h,lv,kind,ice}=S;for(let c=0;c<M;c++){const x=c%N,y=c/N|0,l=x?c-1:c,r=x<N-1?c+1:c,u=y?c-N:c,d=y<N-1?c+N:c,k=c*6;dyn[k]=h[c];dyn[k+1]=(h[l]-h[r])/((r-l)*CELL);dyn[k+2]=(h[u]-h[d])/((d-u)/N*CELL);dyn[k+3]=lv[c];dyn[k+4]=kind[c];dyn[k+5]=ice?Math.max(ice[c],h[c]-30):h[c]-30}
gl.bindBuffer(gl.ARRAY_BUFFER,bd);gl.bufferSubData(gl.ARRAY_BUFFER,0,dyn);
const a=[],b=[],E=[[...Array(N).keys()].map(i=>(N-1)*N+i),[...Array(N).keys()],[...Array(N).keys()].map(i=>i*N),[...Array(N).keys()].map(i=>i*N+N-1)],sh=[.92,.6,.78,.7];
const q=(o,c1,c2,t1,t2,b1,b2,ct,cb)=>{const x1=xz[c1*2],z1=xz[c1*2+1],x2=xz[c2*2],z2=xz[c2*2+1];o.push(x1,t1*K,z1,...ct,x1,b1*K,z1,...cb,x2,t2*K,z2,...ct,x2,t2*K,z2,...ct,x1,b1*K,z1,...cb,x2,b2*K,z2,...cb)};
E.forEach((e,s)=>{const m=sh[s];for(let i=0;i<N-1;i++){const c=e[i],d=e[i+1],L=[[0,[.42,.34,.22]],[9,[.60,.47,.32]],[42,[.52,.42,.32]],[90,[.45,.41,.38]],[1e4,[.38,.35,.34]]];
for(let k=0;k<L.length-1;k++){const f=v=>Math.max(BASE,v),t1=f(h[c]-L[k][0]),t2=f(h[d]-L[k][0]),b1=f(h[c]-L[k+1][0]),b2=f(h[d]-L[k+1][0]);if(t1>b1||t2>b2){const w=[...L[k+1][1].map(v=>v*m),1];q(a,c,d,t1,t2,b1,b2,w,w)}}
if(lv[c]>h[c]||lv[d]>h[d]){const t1=Math.max(h[c],lv[c]),t2=Math.max(h[d],lv[d]);q(b,c,d,t1,t2,h[c],h[d],[.30*m+.1,.62*m+.1,.74*m+.1,.72],[.06,.28*m,.42*m,.88])}}});side.set(a);wside.set(b)}
/* houses, on the ground as it is now */
function towns(T,h){const o=[],tri=(p,c,k)=>p.forEach(v=>o.push(...v,c[0]*k,c[1]*k,c[2]*k,1));T.forEach((t,n)=>{for(let i=0;i<10;i++){const g=i*2.4+n,r=i?1.1+1.15*Math.sqrt(i):0,x=t.x+r*Math.cos(g),y=t.y+r*Math.sin(g);if(x<1||y<1||x>N-2||y>N-2)continue;const y0=YLAND.at(h,x,y)*K-.004,cx=X(x),cz=X(y),ch=!i,w=ch?.011:.0125,l=ch?.018:.0095,H=ch?.03:.017,R=H+(ch?.014:.013),rot=(i*1.3+n)%3.14,cs=Math.cos(rot),sn=Math.sin(rot),P=(a,b,c)=>[cx+a*cs-c*sn,y0+b,cz+a*sn+c*cs];
const wall=[[.97,.95,.90],[.98,.88,.66],[.90,.93,.96],[.96,.80,.74]][i%4],roof=ch?[.36,.40,.46]:[[.60,.27,.20],[.36,.38,.42]][i%2];
const s=[[-w,-l],[w,-l],[w,l],[-w,l]];for(let k=0;k<4;k++){const a=s[k],b=s[(k+1)%4],m=[.78,.95,1,.86][k];tri([P(a[0],0,a[1]),P(b[0],0,b[1]),P(b[0],H,b[1]),P(a[0],0,a[1]),P(b[0],H,b[1]),P(a[0],H,a[1])],wall,m)}
tri([P(-w,H,-l),P(-w,H,l),P(0,R,l),P(-w,H,-l),P(0,R,l),P(0,R,-l)],roof,1.15);tri([P(w,H,-l),P(w,H,l),P(0,R,l),P(w,H,-l),P(0,R,l),P(0,R,-l)],roof,.85);tri([P(-w,H,-l),P(w,H,-l),P(0,R,-l)],wall,.78);tri([P(-w,H,l),P(w,H,l),P(0,R,l)],wall,1);
if(ch){const e=.006,z=l;const q=[[-e,z-e],[e,z-e],[e,z+e],[-e,z+e]];for(let k=0;k<4;k++){const a=q[k],b=q[(k+1)%4],m=[.75,.9,.98,.82][k];tri([P(a[0],0,a[1]),P(b[0],0,b[1]),P(b[0],.046,b[1]),P(a[0],0,a[1]),P(b[0],.046,b[1]),P(a[0],.046,a[1])],[.80,.80,.78],m);tri([P(a[0],.046,a[1]),P(b[0],.046,b[1]),P(0,.07,z)],[.34,.38,.44],m)}}}});home.set(o)}
function overlay(cv){gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cv);gl.generateMipmap(gl.TEXTURE_2D)}
/* ---------- one picture ---------- */
const put=(s,pt=0,ps=1,mode=gl.TRIANGLES)=>{if(!s.n)return;gl.useProgram(flat.p);gl.uniformMatrix4fv(flat.u.vp,false,VP);gl.uniform1f(flat.u.pt,pt);gl.uniform1f(flat.u.ps,ps);gl.bindVertexArray(s.v);gl.drawArrays(mode,0,s.n)};
function draw(o){const W=canvas.width,H=canvas.height;gl.viewport(0,0,W,H);look();const g=o.rain/3;gl.clearColor(cl(.80-.22*g),cl(.89-.20*g),cl(.93-.17*g),1);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
const use=(p,m)=>{gl.useProgram(p.p);gl.uniformMatrix4fv(p.u.vp,false,VP);gl.uniform1f(p.u.k,K);gl.uniform1i(p.u.mode,m);gl.bindVertexArray(vao);return p.u};
let u=use(land,0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1f(u.iv,o.iv);gl.uniform1f(u.sea,o.sea);gl.uniform1f(u.cont,o.cont?1:0);gl.uniform1f(u.wet,g*.6);gl.uniform1f(u.ringR,o.ring?o.ring[2]/(N-1)*2:0);if(o.ring){gl.uniform2f(u.ring,X(o.ring[0]),X(o.ring[1]));gl.uniform3f(u.ringC,...o.ring[3])}
gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_INT,0);put(side);put(home);if(o.ice){use(icep,2);gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_INT,0)}
gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);if(o.drops&&o.drops.length){drops.set(o.drops);gl.depthMask(false);put(drops,1,.021*H,gl.POINTS);gl.depthMask(true)}
u=use(water,1);gl.uniform1f(u.t,o.t);gl.uniform3f(u.eye,...eye);gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_INT,0);gl.depthMask(false);put(wside);
if(o.rain>0){const a=[],n=[0,160,380,700][o.rain],sl=.03;for(let i=0;i<n;i++){const r=(i*.61803)%1,q=(i*.75488)%1,y=1.05-((i*.3217+o.t*(1.1+.3*r))%1)*1.15,x=r*2-1,z=q*2-1;a.push(x,y,z,.93,.97,1,.05,x+sl*.5,y-.07-.02*o.rain,z,.90,.96,1,.6)}rainS.set(a);put(rainS,0,1,gl.LINES);
const c=[],m=[0,7,13,20][o.rain];for(let i=0;i<m;i++){const x=((i*.61803+o.t*.012)%1)*2.2-1.1,z=((i*.75488)%1)*1.8-.9,s=.94-.09*o.rain;c.push(x,1.02+.07*((i*.33)%1),z,s,s+.02,s+.04,.4)}cloud.set(c);put(cloud,2,.95*H,gl.POINTS)}
gl.depthMask(true)}
/* where a drop of water is, for the list that draw() takes */
const drop=(a,x,y,h)=>a.push(X(x),h*K+.006,X(y),.80,.94,1,.95);
return{cam,draw,look,project,pick,land:land_,towns,overlay,drop,gl}};

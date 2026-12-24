/* Pictures the workshop toolkit draws itself: joints in 3D, drawing symbols, and tools and materials with no good free photo. Loaded by yerra-toolkit.js.
   YERRADRAW.joint(canvas, key, apart 0..1, turn in radians) draws a joint.
   YERRADRAW.symbol(key) and picture(key) give SVG text. */
(function(){"use strict";
/* ---------- joints ----------
   Each part is a convex outline pushed along one axis (z is up), so any joint is a list of parts.
   part: [group, axis, outline, from, to, round]. The outline is in the other two axes, in x, y, z order.
   Groups move by off[group] when the joint is apart. Parts of one group that sit flush show no line between them. */
var box=function(g,x0,x1,y0,y1,z0,z1){return[g,"z",[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],z0,z1]};
var round=function(g,ax,cu,cv,r,a,b,n){var p=[],i;n=n||28;for(i=0;i<n;i++){var t=i/n*2*Math.PI+(n<8?Math.PI/n:0);p.push([cu+r*Math.cos(t),cv+r*Math.sin(t)])}return[g,ax,p,a,b,n>8]};
var W=[[226,184,128],[176,120,72],[245,214,160]],M=[[178,190,200],[126,144,160],[224,140,40]];
var JOINTS=(function(){var J={},i,a;
J.butt={c:W,off:[[0,0,0],[0,40,0]],p:[box(0,0,120,0,20,0,60),box(1,100,120,20,120,0,60)]};
J.mitre={c:W,off:[[-14,0,0],[14,34,0]],p:[[0,"z",[[0,0],[120,0],[100,20],[0,20]],0,60],[1,"z",[[120,0],[120,120],[100,120],[100,20]],0,60]]};
J.halving={c:W,off:[[0,0,0],[0,0,38]],p:[box(0,0,120,0,34,0,12),box(0,0,86,0,34,12,24),box(1,86,120,34,130,0,24),box(1,86,120,0,34,12,24)]};
J.cross={c:W,off:[[0,0,0],[0,0,40]],p:[box(0,0,140,53,87,0,12),box(0,0,53,53,87,12,24),box(0,87,140,53,87,12,24),box(1,53,87,0,53,0,24),box(1,53,87,87,140,0,24),box(1,53,87,53,87,12,24)]};
J.housing={c:W,off:[[0,0,0],[50,0,0]],p:[box(0,0,14,0,70,0,140),box(0,14,22,0,70,0,60),box(0,14,22,0,70,80,140),box(1,14,120,0,70,60,80)]};
J.mt={c:W,off:[[0,0,0],[62,0,0]],p:[box(0,0,40,0,12,0,140),box(0,0,40,24,36,0,140),box(0,0,40,12,24,0,45),box(0,0,40,12,24,95,140),box(1,40,130,0,36,40,100),box(1,0,40,12,24,45,95)]};
J.bridle={c:W,off:[[0,0,0],[62,0,0]],p:[box(0,0,40,0,36,0,90),box(0,0,40,12,24,90,130),box(1,40,130,0,36,90,130),box(1,0,40,0,12,90,130),box(1,0,40,24,36,90,130)]};
a=[box(0,0,100,0,18,0,84),box(1,100,118,18,120,0,84)];
/* tails widen towards the end of the board; the pins fill the gaps */
[14,42,70].forEach(function(z){a.push([0,"y",[[100,z-7],[118,z-11],[118,z+11],[100,z+7]],0,18])});
[[0,7,0,3],[21,35,25,31],[49,63,53,59],[77,84,81,84]].forEach(function(q){a.push([1,"y",[[100,q[0]],[118,q[2]],[118,q[3]],[100,q[1]]],0,18])});
J.dovetail={c:W,off:[[0,0,0],[0,42,0]],p:a};
a=[box(0,0,100,0,18,0,84),box(1,100,118,18,120,0,84)];
for(i=0;i<7;i++)a.push(box(i%2,100,118,0,18,i*12,i*12+12));
J.comb={c:W,off:[[0,0,0],[0,42,0]],p:a};
a=[box(0,0,30,0,60,0,130),box(1,30,130,0,60,40,90)];
J.dowel={c:W,off:[[0,0,0],[84,0,0],[40,0,0]],p:a.concat([round(2,"x",15,65,7,8,52),round(2,"x",45,65,7,8,52)])};
a=[];for(i=0;i<24;i++){var t=i/24*2*Math.PI;a.push([30+16*Math.cos(t),45+26*Math.sin(t)])}
J.biscuit={c:W,off:[[-20,0,0],[24,0,0],[0,0,0]],p:[box(0,-40,30,0,90,0,24),box(1,30,100,0,90,0,24),[2,"z",a,10,14,true]]};
J.tg={c:W,off:[[0,0,0],[0,40,0]],p:[box(0,0,140,0,50,0,24),box(0,0,140,50,58,8,16),box(1,0,140,58,108,0,24),box(1,0,140,50,58,0,8),box(1,0,140,50,58,16,24)]};
/* metal */
J.rivet={c:M,off:[[0,0,0],[0,0,30],[0,0,66]],p:[box(0,0,100,0,70,0,8),box(1,50,150,0,70,8,16)].concat([18,52].reduce(function(o,y){return o.concat([round(2,"z",75,y,6,0,16),round(2,"z",75,y,11,16,20),round(2,"z",75,y,8,20,23)])},[]))};
J.bolt={c:M,off:[[0,0,0],[0,0,26],[0,0,74],[0,0,-34]],p:[box(0,0,100,0,60,0,10),box(1,40,140,0,60,10,20),round(2,"z",70,30,8,-22,20),round(2,"z",70,30,15,20,31,6),round(3,"z",70,30,15,-12,0,6)]};
J.bweld={c:M,off:[[-16,0,0],[16,0,0],[0,0,34]],p:[[0,"y",[[0,0],[68,0],[56,18],[0,18]],0,90],[1,"y",[[72,0],[140,0],[140,18],[84,18]],0,90],[2,"y",[[68,0],[72,0],[84,18],[78,22],[62,22],[56,18]],0,90]]};
J.fweld={c:M,off:[[0,0,0],[0,0,24],[34,0,24]],p:[box(0,0,130,0,90,0,12),box(1,45,57,0,90,12,90),[2,"y",[[57,12],[75,12],[57,30]],0,90]]};
J.braze={c:M,off:[[0,0,0],[0,0,48],[0,0,24]],p:[box(0,0,90,0,70,0,9),box(2,50,90,0,70,9,12),box(1,50,140,0,70,12,21)]};
return J})();
/* part -> faces with corners and an outward direction */
var XYZ={x:function(u,v,w){return[w,u,v]},y:function(u,v,w){return[u,w,v]},z:function(u,v,w){return[u,v,w]}};
var faces=function(p){var f=XYZ[p[1]],o=p[2],n=o.length,F=[],cu=0,cv=0,i;o.forEach(function(q){cu+=q[0]/n;cv+=q[1]/n});
 F.push({v:o.map(function(q){return f(q[0],q[1],p[3])}),n:f(0,0,-1)},{v:o.map(function(q){return f(q[0],q[1],p[4])}),n:f(0,0,1)});
 for(i=0;i<n;i++){var a=o[i],b=o[(i+1)%n],nu=b[1]-a[1],nv=a[0]-b[0],l=Math.hypot(nu,nv)||1;if(nu*((a[0]+b[0])/2-cu)+nv*((a[1]+b[1])/2-cv)<0){nu=-nu;nv=-nv}
  F.push({v:[f(a[0],a[1],p[3]),f(b[0],b[1],p[3]),f(b[0],b[1],p[4]),f(a[0],a[1],p[4])],n:f(nu/l,nv/l,0),r:p[5]})}
 return F};
var bufs={},view={};
var joint=function(cv,key,apart,turn){var J=JOINTS[key];if(!J)return;var w=cv.width,h=cv.height,N=w*h,B=bufs[w+"x"+h]||(bufs[w+"x"+h]={z:new Float32Array(N),id:new Int32Array(N),c:new Uint32Array(N)});
 var ids={},idn=0,c=Math.cos(turn),s=Math.sin(turn),se=Math.sin(.56),ce=Math.cos(.56);
 var parts=J.F||(J.F=J.p.map(function(p){return{g:p[0],f:faces(p)}}));
 /* one fixed size and centre for each joint, found from it fully apart, so it doesn't jump about */
 var V=view[key];if(!V){var lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];parts.forEach(function(p){p.f.forEach(function(f){f.v.forEach(function(q){for(var i=0;i<3;i++){var t=q[i]+J.off[p.g][i];lo[i]=Math.min(lo[i],t,q[i]);hi[i]=Math.max(hi[i],t,q[i])}})})});
  var d=[hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2]],flat=Math.hypot(d[0],d[1]);V=view[key]={m:[(lo[0]+hi[0])/2,(lo[1]+hi[1])/2,(lo[2]+hi[2])/2],w:flat,h:flat*se+d[2]*ce}}
 var k=Math.min(w*.94/V.w,h*.94/V.h);
 B.z.fill(-1e9);B.id.fill(0);B.c.fill(0);
 var eye=[c*0+s*ce,-s*0+c*ce,se];/* unit direction towards the viewer */
 /* centre what is seen from this side, counting the parts both together and apart */
 var X0=1e9,X1=-1e9,Y0=1e9,Y1=-1e9;parts.forEach(function(p){p.f.forEach(function(f){f.v.forEach(function(q){for(var i=0;i<2;i++){var o=J.off[p.g],x=q[0]+o[0]*i-V.m[0],y=q[1]+o[1]*i-V.m[1],z=q[2]+o[2]*i-V.m[2],a=x*c-y*s,b=(x*s+y*c)*se-z*ce;X0=Math.min(X0,a);X1=Math.max(X1,a);Y0=Math.min(Y0,b);Y1=Math.max(Y1,b)}})})});
 var mx=w/2-(X0+X1)/2*k,my=h/2-(Y0+Y1)/2*k;
 var P=function(q,o){var x=q[0]+o[0]*apart-V.m[0],y=q[1]+o[1]*apart-V.m[1],z=q[2]+o[2]*apart-V.m[2],a=x*c-y*s,b=x*s+y*c;return[mx+a*k,my+(b*se-z*ce)*k,(b*ce+z*se)]};
 parts.forEach(function(p){var o=J.off[p.g],col=J.c[p.g]||J.c[1];p.f.forEach(function(f){var n=f.n,dot=n[0]*eye[0]+n[1]*eye[1]+n[2]*eye[2];if(dot<=.001)return;
  /* light from the upper left */
  var na=n[0]*c-n[1]*s,nb=n[0]*s+n[1]*c,L=.62+.34*Math.max(0,n[2])+.16*nb-.14*na;
  var r=Math.min(255,col[0]*L),g=Math.min(255,col[1]*L),b=Math.min(255,col[2]*L),C=(255<<24|b<<16|g<<8|r)>>>0;
  var q0=f.v[0],off=n[0]*q0[0]+n[1]*q0[1]+n[2]*q0[2],key2=p.g+(f.r?"r"+(n[2]?"z":"s"):":"+n.map(function(t){return Math.round(t*100)}).join()+":"+Math.round(off*10));
  var id=ids[key2]||(ids[key2]=++idn),v=f.v.map(function(q){return P(q,o)});
  for(var i=1;i<v.length-1;i++)tri(v[0],v[i],v[i+1],id,C)})});
 function tri(a,b,d,id,C){var x0=Math.max(0,Math.floor(Math.min(a[0],b[0],d[0]))),x1=Math.min(w-1,Math.ceil(Math.max(a[0],b[0],d[0]))),y0=Math.max(0,Math.floor(Math.min(a[1],b[1],d[1]))),y1=Math.min(h-1,Math.ceil(Math.max(a[1],b[1],d[1]))),A=(b[0]-a[0])*(d[1]-a[1])-(d[0]-a[0])*(b[1]-a[1]);if(Math.abs(A)<1e-6)return;
  for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++){var px=x+.5,py=y+.5,u=((b[0]-px)*(d[1]-py)-(d[0]-px)*(b[1]-py))/A,t=((d[0]-px)*(a[1]-py)-(a[0]-px)*(d[1]-py))/A,e=1-u-t;if(u<-1e-6||t<-1e-6||e<-1e-6)continue;var z=u*a[2]+t*b[2]+e*d[2],i=y*w+x;if(z>B.z[i]+1e-3){B.z[i]=z;B.id[i]=id;B.c[i]=C}}}
 var g2=cv.getContext("2d"),im=g2.createImageData(w,h),out=new Uint32Array(im.data.buffer),line=(255<<24|18<<16|28<<8|40)>>>0,th=Math.max(1,Math.round(w/420));
 for(var y=0;y<h;y++)for(var x=0;x<w;x++){var i=y*w+x,m=B.id[i],e=false;for(var d=1;d<=th&&!e;d++)e=x+d<w&&B.id[i+d]!==m||y+d<h&&B.id[i+d*w]!==m;out[i]=e?line:B.c[i]}
 g2.putImageData(im,0,0)};

/* ---------- symbols: 120 x 80 ---------- */
var L=function(x1,y1,x2,y2,w,x){return'<path d="M'+x1+" "+y1+"L"+x2+" "+y2+'" stroke-width="'+(w||2)+'"'+(x||"")+"/>"},
R=function(x,y,w,h,s){return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" stroke-width="'+(s||3)+'"/>'},
C=function(x,y,r,s){return'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke-width="'+(s||3)+'"/>'},
A=function(x,y,a,z){z=z||9;return'<path d="M0 0L'+-z+" "+-z*.4+"V"+z*.4+'z" transform="translate('+x+" "+y+") rotate("+a+')" fill="currentColor" stroke="none"/>'},
X=function(x,y,t,s){return'<text x="'+x+'" y="'+y+'" font-size="'+(s||16)+'" text-anchor="middle">'+t+"</text>"},
P=function(d,w,x){return'<path d="'+d+'" stroke-width="'+(w||3)+'"'+(x||"")+"/>"},
many=function(n,f){var o="";for(var i=0;i<n;i++)o+=f(i);return o},
clip=function(id,x,y,w,h,b){return'<clipPath id="'+id+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/></clipPath><g clip-path="url(#'+id+')">'+b+"</g>"+R(x,y,w,h)},
wires=function(a,b){return L(6,40,a,40,3)+L(b,40,114,40,3)},
slope=many(16,function(i){return L(-60+i*12,72,4+i*12,8,1.6)}),back=many(16,function(i){return L(-60+i*12,8,4+i*12,72,1.6)}),
light=function(x,y,a){return'<g transform="translate('+x+" "+y+") rotate("+a+')">'+L(0,0,15,0,2)+A(18,0,0,8)+"</g>"},
cone=function(x){return P("M"+x+" 28L"+(x+34)+" 20V60L"+x+" 52z",3)+L(x-5,40,x+39,40,1.4,' stroke-dasharray="12 3 2 3"')},
rings=function(x){return C(x,40,20)+C(x,40,12)+L(x-25,40,x+25,40,1.4,' stroke-dasharray="12 3 2 3"')+L(x,15,x,65,1.4,' stroke-dasharray="12 3 2 3"')},
tri=P("M44 24V56L74 40z",3)+L(74,24,74,56,3);
var SYM={
outline:L(10,40,110,40,4.5),
hidden:L(10,40,110,40,2.5,' stroke-dasharray="11 6"'),
centre:L(6,40,114,40,1.8,' stroke-dasharray="24 5 3 5"'),
cutplane:L(18,52,102,52,1.8,' stroke-dasharray="20 5 3 5"')+L(12,52,28,52,5)+L(92,52,108,52,5)+L(14,52,14,34,2)+L(106,52,106,34,2)+A(14,24,-90,11)+A(106,24,-90,11)+X(30,34,"A")+X(90,34,"A"),
dim:L(16,22,16,66,1.5)+L(104,22,104,66,1.5)+L(18,48,102,48,1.5)+A(16,48,180)+A(104,48,0)+X(60,42,"120"),
hatch:clip("yh",20,8,80,64,slope),
first:cone(12)+rings(86),
third:rings(34)+cone(74),
dia:C(38,40,26)+L(18,58,58,22,1.5)+A(19,57,138)+A(57,23,-42)+X(92,46,"Ø40",18),
rad:P("M22 66A44 44 0 0 1 66 22H72",3)+P("M22 66V72",3)+L(66,66,35,35,1.5)+A(35,35,-135)+X(92,58,"R20",18),
thread:R(14,20,50,40)+L(14,26,64,26,1.5)+L(14,54,64,54,1.5)+X(92,46,"M10",18),
finish:P("M34 44L46 62L78 14H104",3)+L(18,63,108,63,1.6)+X(26,36,"1.6",15),
sbrick:clip("yb",20,8,80,64,many(12,function(i){return L(-50+i*16,72,14+i*16,8,1.8)}))+"",
sblock:clip("yk",20,8,80,64,slope+back),
sconcrete:clip("yc",20,8,80,64,[[32,20],[52,30],[70,18],[88,34],[38,48],[60,56],[82,60],[28,64],[48,14],[92,14],[74,44]].map(function(p){return'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.8" fill="currentColor" stroke="none"/>'}).join("")+P("M34 32l8-5 4 8-8 3zM62 38l7-6 5 8zM50 66l3-8 8 4-3 6zM84 46l8-3 3 7-7 3zM78 24l5-5 4 6zM26 40l5-3 2 6z",1.6)),
stimber:R(34,8,52,64)+L(34,8,86,72,2)+L(86,8,34,72,2),
sinsul:clip("yi",10,20,100,40,P("M4 60"+many(8,function(){return"c22 0 18-40 7-40s-15 40 7 40"}),2)),
shard:clip("yr",10,16,100,48,P("M10 34l14-14 14 8-4 16-16 4zM40 24l16-6 10 12-10 12-16-4zM70 20l18-2 6 16-14 8-12-8zM96 24l16-4v20l-12 2zM18 52l14-4 8 10-8 10H16zM42 48l14-2 10 12-8 10H44zM70 46l16-2 8 12-8 12H72zM96 48l16-4v22H98z",2)),
searth:L(8,30,112,30,4)+many(4,function(i){var x=12+i*27;return L(x+10,32,x,48,2)+L(x+16,32,x+6,48,2)+L(x+22,32,x+12,48,2)}),
dpc:R(38,4,44,72,2)+L(38,24,82,24,1.4)+L(38,58,82,58,1.4)+L(34,42,86,42,7)+L(82,64,112,64,3)+many(3,function(i){return L(92+i*8,65,86+i*8,73,1.6)}),
door:R(4,56,22,14)+R(90,56,26,14)+L(27,56,27,4,3)+P("M27 4A52 52 0 0 1 79 56",1.4)+L(79,56,90,56,1.4,' stroke-dasharray="3 3"'),
windowp:R(4,30,24,20)+R(92,30,24,20)+L(28,31,92,31,2)+L(28,40,92,40,2)+L(28,49,92,49,2),
stairsp:R(8,22,104,36)+many(7,function(i){return L(21+i*13,22,21+i*13,58,2)})+L(14,40,98,40,2)+A(104,40,0,11)+C(14,40,2.5,2),
north:C(60,46,24,2)+P("M60 16L72 64L60 54L48 64z",2.5)+P("M60 16L60 54L48 64z",1,' fill="currentColor"')+X(60,12,"N",15),
cell:wires(55,65)+L(55,18,55,62,3)+L(65,28,65,52,6)+X(43,24,"+",18),
battery:wires(34,86)+L(34,18,34,62,3)+L(44,28,44,52,6)+L(44,40,76,40,3,' stroke-dasharray="5 5"')+L(76,18,76,62,3)+L(86,28,86,52,6)+X(23,24,"+",18),
lamp:wires(40,80)+C(60,40,20)+L(46,26,74,54,3)+L(74,26,46,54,3),
"switch":wires(38,82)+C(40,40,3.5)+C(80,40,3.5)+L(43,38,76,18,3),
res:wires(34,86)+R(34,29,52,22),
vres:wires(34,86)+R(34,29,52,22)+L(40,64,78,18,2.5)+A(83,12,-50,11),
ldr:wires(34,86)+R(34,33,52,22)+light(30,4,50)+light(48,4,50),
therm:wires(34,86)+R(34,29,52,22)+P("M30 62H42L82 16",2.5),
diode:wires(44,74)+tri,
led:wires(44,74)+tri+light(66,20,-45)+light(80,24,-45),
cap:wires(54,66)+L(54,18,54,62,4)+L(66,18,66,62,4),
npn:C(62,40,26,2)+L(6,40,52,40,3)+L(52,24,52,56,5)+L(52,33,74,20,3)+L(74,20,74,2,3)+L(52,47,74,60,3)+L(74,60,74,78,3)+A(73,59.5,31,11)+X(14,34,"b",13)+X(86,12,"c",13)+X(86,76,"e",13),
motor:wires(40,80)+C(60,40,20)+X(60,47,"M",20),
fuse:wires(34,86)+R(34,30,52,20)+L(34,40,86,40,2)
};
var uid=0;
var symbol=function(k){var s=SYM[k];if(!s)return"";uid++;
 /* clip ids must differ each time a symbol is on the page */
 return'<svg viewBox="0 0 120 80" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round">'+s.replace(/(id="|url\(#)(y\w)/g,"$1$2"+uid)+"</svg>"};

/* ---------- drawn tools and materials, used where there's no good free photo: 240 x 160 ---------- */
var q=function(d,f,x){return'<path d="'+d+'" fill="'+f+'"'+(x||"")+"/>"},b=function(x,y,w,h,f,r,z){return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||0)+'" fill="'+f+'"'+(z||"")+"/>"},o=function(x,y,r,f){return'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'},
ln=function(d,w,c){return'<path d="'+d+'" fill="none" stroke-width="'+(w||2)+'"'+(c?' stroke="'+c+'"':"")+"/>"},g=function(t,s){return'<g transform="'+t+'">'+s+"</g>"},
wd="#c98a4b",dk="#8a5427",sl="#c3ced4",sd="#8697a1",rd="#d8432f",yl="#ffc83d",bk="#33424a";
var teeth=function(x0,x1,y,n,h){var d="M"+x0+" "+y,w=(x1-x0)/n;for(var i=0;i<n;i++)d+="l"+w/2+" "+h+"l"+w/2+" "+-h;return d};
var slab=function(top,front,side,extra){return q("M20 62L96 26L222 62L146 98z",top)+q("M20 62L146 98V126L20 90z",front)+q("M146 98L222 62V90L146 126z",side)+(extra||"")};
var bars=function(a,c,e){return[[60,96],[104,96],[148,96],[82,62],[126,62]].map(function(p){return q("M"+p[0]+" "+(p[1]-20)+"L"+(p[0]+62)+" "+(p[1]-52)+"A20 20 0 0 1 "+(p[0]+74)+" "+(p[1]-16)+"L"+(p[0]+12)+" "+(p[1]+16)+"z",c)+o(p[0],p[1],20,a)+ln("M"+(p[0]-9)+" "+(p[1]-9)+"a13 13 0 0 1 9-4",3,e)}).join("")};
var PIC={
coping:ln("M40 112V44Q40 28 56 28H150Q166 28 166 44V112",8,sd)+ln(teeth(40,166,112,21,5),2.5)+b(160,100,14,22,sl)+b(174,102,54,18,wd,9)+b(34,102,12,20,sl),
hacksaw:ln("M30 116V52H172V84",9,sd)+b(24,108,150,9,sl)+ln(teeth(34,168,117,26,5),2)+q("M168 70H204Q222 70 222 90V120Q222 136 204 136H184Q168 136 168 120z",rd)+q("M184 90H204V118H184z","#fff"),
cordless:b(36,34,104,42,rd,12)+b(20,42,20,26,bk,4)+b(4,51,18,8,sd,2)+q("M96 74H136L148 120H108z",bk)+b(92,118,70,26,rd,6)+q("M94 82q-12 8-4 22h12z",yl)+b(134,44,14,22,bk,3),
router:b(78,28,84,62,rd,14)+b(92,16,56,16,bk,6)+q("M84 90H156L166 112H74z",sd)+b(54,112,132,12,bk,3)+o(56,76,15,bk)+o(184,76,15,bk)+b(68,70,14,12,bk)+b(158,70,14,12,bk)+b(114,124,12,14,sl)+q("M111 138H129L126 152H114z",sd),
snips:q("M120 74L212 34Q222 32 216 42L136 88z",sl)+q("M120 86L214 104Q224 108 214 112L128 102z",sd)+ln("M122 88Q76 112 26 126",15,rd)+ln("M122 80Q74 76 30 44",15,rd)+o(126,86,11,sd)+o(126,86,3,bk),
chisel:g("rotate(-18 120 80)",b(16,64,84,32,wd,14)+b(96,68,12,24,sd)+q("M108 72H124L132 66H204L222 80V94H132L124 88H108z",sl)+ln("M204 66V94",2)+b(12,68,8,24,sd,3)),
mallet:b(108,62,24,92,wd,6)+q("M62 14H178L186 70H54z",dk)+ln("M66 28H176M62 44H180M58 58H184",1.5,"#5f3714"),
vice:b(24,124,150,16,bk,3)+q("M60 124L72 92H130L142 124z","#3f7fa8")+q("M64 40H98V92H64z","#3f7fa8")+q("M128 40H162V92H128z","#4f93bf")+b(98,40,7,20,sl)+b(121,40,7,20,sl)+b(98,68,30,12,sl)+b(162,70,48,10,sl)+b(204,44,8,62,sd,4)+o(208,44,6,sd)+o(208,106,6,sd)+b(80,132,14,4,sl)+b(118,132,14,4,sl),
scriber:g("rotate(-22 120 80)",b(66,74,96,12,sd,4)+ln("M74 74V86M82 74V86M90 74V86M98 74V86M106 74V86",1.5)+q("M162 75L226 80L162 85z",sl)+q("M66 75L30 78L22 98L16 96L24 72L66 74z",sl)),
tapdie:g("translate(66 0)",b(-52,36,104,12,sd,5)+b(-14,28,28,28,bk,4)+b(-9,56,18,18,sl)+q("M-10 74H10V136L5 146H-5L-10 136z",sl)+ln("M-10 82L10 87M-10 92L10 97M-10 102L10 107M-10 112L10 117M-10 122L10 127",2))+o(172,86,42,sd)+o(172,86,30,sl)+q("M172 72a14 14 0 1 0 .1 0z","#fff")+o(157,71,6,"#fff")+o(187,71,6,"#fff")+o(172,107,6,"#fff")+ln("M172 44V58",3),
compass:ln("M116 26L74 140",9,sd)+ln("M124 26L164 122",9,sd)+q("M70 134L78 138L68 154z",bk)+b(113,6,14,18,bk,3)+o(120,28,11,sl)+g("rotate(-22 168 120)",b(162,76,13,58,yl)+q("M162 134H175L168.500 150z","#f0cfa0"))+ln("M92 92H150",3,bk),
protractor:q("M20 122A100 100 0 0 1 220 122V134H20z","#cfe9f2")+q("M66 122A54 54 0 0 1 174 122z","#fff")+many(19,function(i){var a=i*Math.PI/18,r=i%3?88:82,c=Math.cos(a),t=Math.sin(a);return ln("M"+(120-100*c).toFixed(1)+" "+(122-100*t).toFixed(1)+"L"+(120-r*c).toFixed(1)+" "+(122-r*t).toFixed(1),1.8)})+ln("M120 122V112M112 122H128",2)+'<text x="120" y="54" font-size="13" text-anchor="middle">90</text><text x="42" y="118" font-size="13" text-anchor="middle">0</text><text x="198" y="118" font-size="13" text-anchor="middle">180</text>',
rule:g("rotate(-12 120 80)",b(8,58,224,44,sl,3)+o(220,80,5,"#fff")+many(39,function(i){return ln("M"+(16+i*5)+" 58V"+(i%10===0?80:i%5===0?74:68),1.4)})+[0,10,20,30].map(function(n){return'<text x="'+(16+n*5+(n?0:3))+'" y="95" font-size="12" text-anchor="middle">'+n+"</text>"}).join("")),
scalerule:g("rotate(-10 120 80)",q("M8 62L232 62L232 84L8 84z","#fbf4e2")+q("M8 84L232 84L224 104L16 104z","#e3d5b0")+many(41,function(i){return ln("M"+(16+i*5)+" 62V"+(i%10===0?76:i%5===0?72:68),1.3)})+many(21,function(i){return ln("M"+(20+i*10)+" 104V"+(i%5===0?94:98),1.3)})+'<text x="206" y="81" font-size="11" text-anchor="middle">1:20</text><text x="190" y="95" font-size="10" text-anchor="middle">1:50</text>'),
drawingboard:q("M36 20H204L226 128H14z",wd)+q("M58 32H182L194 104H46z","#fff")+ln("M78 88V60H122V88zM78 60L100 44L122 60M140 88V60H166V88z",2.2)+q("M8 108H232V120H8z","#f0c98f")+b(4,98,12,32,dk,2)+q("M20 134H34L28 154H16zM206 134H220L226 154H212z",dk),
pine:slab("#f1cf93","#e6bd7a","#d3a562",ln("M44 60Q92 34 152 52T200 62M70 74Q110 44 176 64M96 82Q132 60 190 68",1.6,"#c08a45")+ln("M20 74L146 110M20 82L146 118",1.4,"#c08a45")+'<ellipse cx="104" cy="58" rx="9" ry="4.500" fill="#a4662c"/>'+ln("M150 104q34-28 68-28M150 114q34-24 68-26",1.4,"#a87436")),
oak:slab("#c79a63","#b5864f","#9b6f3c",ln("M40 62L112 34M58 68L134 38M78 74L156 44M100 80L178 50M122 86L200 56",1.6,"#7d5427")+many(16,function(i){return ln("M"+(38+i*10)+" "+(58+(i*7)%20)+"l9-4",2.6,"#e2c08e")})+ln("M20 72L146 108M20 81L146 117",1.4,"#7d5427")+ln("M150 106q30-14 68-30M152 114l64-28",1.4,"#6d4519")),
steel:bars("#b4bfc6","#8e9ca5","#e6edf0"),
brass:bars("#e8c04a","#b98f22","#fff0b0"),
castiron:b(30,122,180,18,"#4a5358",3)+q("M52 122L64 84H176L188 122z","#5d676c")+q("M42 40H198L190 84H50z","#6a757b")+q("M42 40L14 48Q18 72 50 74z","#5d676c")+many(26,function(i){return o(68+(i*37)%104,50+(i*23)%68,1.6,"#3a4246")})+b(60,128,10,6,"#22292c")+b(170,128,10,6,"#22292c"),
eps:slab("#fff","#eef3f5","#dbe4e8",many(34,function(i){var x=44+(i*41)%150,y=62+((i*17)%30-15)*(1-Math.abs(x-121)/110);return'<circle cx="'+x+'" cy="'+y.toFixed(1)+'" r="4" fill="none" stroke="#b5c4cb" stroke-width="1.300"/>'})+many(12,function(i){return'<circle cx="'+(28+i*10)+'" cy="'+(78+i*2.86).toFixed(1)+'" r="4" fill="none" stroke="#a9bac2" stroke-width="1.300"/>'})),
slates:[0,1,2,3].map(function(r){return many(6,function(i){return b(-20+i*48+(r%2)*24,104-r*32,46,48,["#56636e","#64727e","#4c5863"][(i+r*2)%3],1)})}).reverse().join(""),
acrylic:q("M28 48L150 20V108L28 136z","#48b8d8",' fill-opacity=".75"')+q("M58 54L180 26V114L58 142z","#ffc83d",' fill-opacity=".7"')+q("M88 60L210 32V120L88 148z","#e2553f",' fill-opacity=".65"')+ln("M104 74L140 66M104 88L126 83",4,"#fff")
};
var picture=function(k){return PIC[k]?'<svg viewBox="0 0 240 160" aria-hidden="true" stroke="#1c2529" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+PIC[k]+"</svg>":""};
window.YERRADRAW={joint:joint,symbol:symbol,picture:picture,pictures:PIC,joints:JOINTS,symbols:SYM};
})();

/* Hizmet kartları: fotoğrafın kendisi canlanır. Kamera sahneye ilerler; rüzgâr, su ve ışık gerçekçi hareket eder (WebGL).
   img/m: maske (R rüzgâr, B gökyüzü/duvar/ışık bölgesi) */
(function(){
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var TUR={'hizmet-peyzaj-tasarimi':1,'hizmet-pergola-tas-duvar':2,'hizmet-otomatik-sulama-cim':3,'alci':4,'alcipan':5,'hizmet-ic-dekorasyon':6,'ic-cephe':7,'mantolama':8,'boya-tadilat':9};
var VS='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
var FS=`precision highp float;varying vec2 v;uniform sampler2D f,m;uniform float t,k,tur,en;uniform vec2 kes,fa;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
float fb(vec2 p){return n(p)*.5+n(p*2.1+3.)*.27+n(p*4.3+7.)*.15+n(p*8.7)*.08;}
float lam(vec2 u,vec2 c,float r){vec2 d=(u-c)*vec2(1.,en);return exp(-dot(d,d)/(r*r));}
float ls(vec3 c){return dot(c,vec3(.3,.59,.11));}
float su(vec2 u,vec2 a0,vec2 b,float ac){vec2 s=vec2(1.,en);vec2 d=(u-a0)*s,e=(b-a0)*s;float L=length(e),r=length(d)/L,g=atan(d.x*e.y-d.y*e.x,dot(d,e));float w=exp(-g*g/(ac*ac)*2.)*smoothstep(.0,.08,r)*smoothstep(1.15,.4,r);if(w<.01)return 0.;
float ip=n(vec2(g*70./ac*.2+9.*a0.x,r*5.-t*3.4)),in2=n(vec2(g*190./ac*.2,r*34.-t*13.)),si=fb(vec2(g*9./ac*.2,r*3.-t*.9));return w*(ip*ip*.5+smoothstep(.62,.95,in2)*.75*(1.-r*.6)+si*.45*r);}
vec3 kay(vec3 c,vec3 r,float g){return clamp(r*g,0.,1.);}
vec3 renk(float i){i=mod(i,4.);return i<.5?vec3(.60,.66,.58):i<1.5?vec3(.78,.55,.44):i<2.5?vec3(.50,.60,.68):vec3(.86,.78,.64);}
void main(){vec2 vp=tur<1.5?vec2(.5,.36):tur<2.5?vec2(.52,.5):tur<3.5?vec2(.5,.3):tur<4.5?vec2(.45,.45):tur<5.5?vec2(.45,.6):tur<6.5?vec2(.52,.5):tur<8.5?vec2(.5,.45):vec2(.35,.35);
vec2 u=(v-.5)*kes+.5;vec2 d=(u-vp)*vec2(1.,en);float r2=min(dot(d,d),.5);float il=k*(.62+.38*(1.-cos(t*.42))*.5);
u=vp+(u-vp)/(1.+il*(.055+.26*r2));u+=fa*k*(.004+.05*r2);vec2 z=u;
vec4 M=texture2D(m,u);float es=.55+.45*sin(t*.7-u.x*4.)+.3*sin(t*1.33-u.x*7.+1.);
vec2 w=vec2(sin(t*1.5+n(u*9.)*6.+u.x*8.)*.7+sin(t*3.7+n(u*26.)*9.)*.35,sin(t*1.9+n(u*13.+4.)*7.)*.4);
z+=w*M.r*es*.0052*k;z=clamp(z,.002,.998);vec3 F=texture2D(f,z).rgb,c=F;float B=texture2D(m,z).b,l=ls(F);float g1=smoothstep(.2,1.,k),s1=smoothstep(.3,2.6,t)*k;
if(tur<1.5){float bu=smoothstep(.38,.66,fb(vec2(u.x*1.5-t*.13,u.y*2.2+t*.02)));float yr=smoothstep(.27,.42,u.y);c*=mix(vec3(1.),mix(vec3(.62,.68,.78),vec3(1.16,1.09,.95),bu),yr*.95+.05);
float a=atan(u.x+.15,(u.y+.25)*en);float hz=smoothstep(.42,.75,n(vec2(a*9.+t*.07,2.)))*smoothstep(1.1,.1,u.y)*smoothstep(1.1,.0,u.x);c+=vec3(1.,.86,.6)*hz*.2*(.5+.5*bu);}
else if(tur<2.5){float ak=smoothstep(.2,2.4,t);vec3 gc=pow(F,vec3(1.18))*vec3(.36,.42,.60);gc=mix(gc,mix(vec3(.10,.15,.30),vec3(.42,.36,.42),smoothstep(0.,.36,u.y))*(.75+.4*l),B);
float y1=smoothstep(1.3,1.55,t)*(.93+.07*n(vec2(t*9.,1.))),y2=smoothstep(1.9,2.3,t),y3=smoothstep(2.4,3.,t);
float L=lam(u,vec2(.543,.43),.05)+lam(u,vec2(.543,.54),.075)+lam(u,vec2(.746,.43),.05)+lam(u,vec2(.746,.54),.075),o=lam(u,vec2(.645,.62),.27),by=lam(u,vec2(.061,.672),.05)+lam(u,vec2(.236,.735),.05)+lam(u,vec2(.32,.61),.04);
gc+=F*vec3(1.25,.82,.46)*(L*.95*y1+o*.62*y1+by*1.1*y3+lam(u,vec2(.935,.6),.13)*.8*y2);gc+=vec3(1.,.72,.4)*(L*.05*y1+by*.07*y3);c=mix(F,gc,ak);}
else if(tur<3.5){float s=su(u,vec2(.403,.319),vec2(.217,.166),.3)+su(u,vec2(.403,.319),vec2(.533,.175),.3)+su(u,vec2(.708,.4),vec2(.522,.255),.24)+su(u,vec2(.708,.4),vec2(.85,.207),.26)+su(u,vec2(.908,.333),vec2(.767,.19),.24)+su(u,vec2(.091,.541),vec2(.261,.348),.24)+su(u,vec2(.831,.822),vec2(.261,.422),.17);
float bu=smoothstep(.36,.66,fb(vec2(u.x*1.4-t*.1,u.y*2.)));c*=mix(vec3(.80,.85,.9),vec3(1.08,1.06,.97),bu);c+=vec3(.95,.98,.93)*clamp(s,0.,1.)*(.38+.22*bu);
float sis=fb(vec2(u.x*3.-t*.22,u.y*5.+t*.1));c+=vec3(.9,.95,.88)*smoothstep(.45,.8,sis)*.1*smoothstep(.75,.3,u.y)*smoothstep(.12,.3,u.y);}
else if(tur<4.5){vec2 q=vec2(u.x*1.1+u.y*.35,u.y*en-.22*u.x)*3.4;q.x-=.25+.1*t*.9;q.y+=.05*sin(t*.2);vec2 g=abs(fract(q)-.5);float ic=smoothstep(-.06,.06,q.x)*smoothstep(3.06,2.94,q.x)*smoothstep(-.26,-.14,q.y)*smoothstep(2.06,1.94,q.y);float cam=smoothstep(.485,.40,g.x)*smoothstep(.485,.40,g.y)*ic;
vec2 yk=vec2(u.x*5.+.22*sin(t*.8+u.y*3.),u.y*5.+.14*sin(t*.63));float yp=smoothstep(.44,.62,fb(yk));cam*=1.-.72*yp;c*=mix(vec3(.78,.79,.82),vec3(1.07,1.03,.95),cam*B)*1.;c=mix(F*vec3(.84,.85,.89)*mix(1.,1.,B),c,B);}
else if(tur<5.5){float a=.05*sin(t*1.7)*exp(-t*.03);vec2 p1=vec2(.27+a,.367+a*a*2.),p2=vec2(.77+.03*sin(t*1.5+1.),.341);float L=lam(u,p1,.36)+lam(u,p2,.24)*.8;float D=lam(u,p1,.05)+lam(u,p2,.04);c=F*vec3(.50,.55,.66)+F*vec3(1.05,.80,.50)*L*1.05;c+=vec3(1.,.80,.5)*D*.5;}
else if(tur<6.5){float ak=smoothstep(.2,2.2,t),yn=smoothstep(1.2,2.4,t);float s=B*smoothstep(.42,.9,l);vec3 gc=F*vec3(.62,.64,.74);gc+=F*vec3(1.0,.76,.48)*(s*.62+B*.16+lam(u,vec2(.52,.2),.42)*.32)*yn;gc+=vec3(1.,.75,.42)*s*s*.08*yn;gc+=F*vec3(1.,.8,.55)*lam(u,vec2(.87,.48),.16)*.45*yn;c=mix(F,gc,ak);}
else if(tur<7.5){float q=max(t-.9,0.)/6.,i=floor(q),p=smoothstep(0.,.42,fract(q));float g=l/.55;vec3 y=renk(i)*g,o=i<.5?F:renk(i-1.)*g;float x=u.x+.03*(fb(vec2(u.y*9.,i))-.5);float ge=smoothstep(p*1.5-.02,p*1.5-.34,x);c=mix(F,mix(o,y,t<.9?0.:ge),B);float gu=smoothstep(.35,.7,fb(vec2(u.x*2.-t*.1,u.y*2.)));c*=mix(vec3(.92,.94,.97),vec3(1.07,1.04,.98),gu);}
else if(tur<8.5){float bu=smoothstep(.36,.64,fb(vec2(u.x*1.3-t*.16,u.y*1.4)));float ak=smoothstep(4.,8.,mod(t,16.))*smoothstep(16.,14.,mod(t,16.));vec3 gd=F*mix(vec3(.70,.75,.84),vec3(1.2,1.12,.98),bu);vec3 gc=F*vec3(.42,.45,.62);gc=mix(gc,mix(vec3(.16,.22,.42),vec3(.80,.50,.40),smoothstep(.0,.34,u.y))*(.7+.35*l),B);
float cy=smoothstep(.262,.268,z.y)*smoothstep(.452,.446,z.y),ca=cy*(smoothstep(.499,.502,z.x)*smoothstep(.550,.547,z.x)+smoothstep(.612,.615,z.x)*smoothstep(.664,.661,z.x))+smoothstep(.587,.590,z.x)*smoothstep(.678,.675,z.x)*smoothstep(.570,.573,z.y)*smoothstep(.594,.591,z.y);gc+=(F*1.1+.05)*vec3(1.25,.86,.46)*min(ca,1.)*(.62+.25*(z.y-.26)/.19);gc+=F*vec3(1.,.7,.4)*lam(u,vec2(.52,.53),.16)*.55;c=mix(gd,gc,ak);}
else{float q=max(t-.5,0.)/7.,i=floor(q),p=fract(q)*1.35;float g=l/.82;vec3 y=renk(i)*g,o=i<.5?F:renk(i-1.)*g;float se=u.x*6.,cc=floor(se),yl=p*7.2-cc;float yy=mod(cc,2.)<.5?u.y:1.-u.y;float ke=yl-yy*.95-.05*smoothstep(.12,.0,min(fract(se),1.-fract(se)))-.035*n(vec2(u.x*70.,cc))-.02*n(vec2(u.x*220.,cc));float bb=smoothstep(0.,.045,ke);float is=bb*smoothstep(.5,.0,ke);c=mix(F,mix(o,y*(1.-.10*is),t<.5?0.:bb),B);c+=vec3(.05)*is*n(vec2(u.x*160.,u.y*6.))*B;}
c=clamp(c,0.,1.);gl_FragColor=vec4(mix(F,c,g1),1.);}`;
function kur(im,img,tur,ad){
 var cv=document.createElement('canvas');cv.className='cf';cv.setAttribute('aria-hidden','true');var gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return null;
 var S=function(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x},pr=gl.createProgram();
 try{gl.attachShader(pr,S(gl.VERTEX_SHADER,VS));gl.attachShader(pr,S(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw 'link'}catch(e){return null}
 gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 var U=function(a){return gl.getUniformLocation(pr,a)},uT=U('t'),uK=U('k'),uC=U('kes'),o={k:0,h:0,fx:0,fy:0,hazir:false,cv:cv};gl.uniform1i(U('f'),0);gl.uniform1i(U('m'),1);gl.uniform1f(U('tur'),tur);
 var dok=function(i,x){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,x);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(function(a){gl.texParameteri(gl.TEXTURE_2D,a[0],a[1])})};
 var mk=new Image();mk.onload=function(){var go=function(){var W=im.clientWidth,H=im.clientHeight,d=Math.min(devicePixelRatio||1,1.75);cv.width=Math.round(W*d);cv.height=Math.round(H*d);
   var r=img.naturalWidth/img.naturalHeight,R=W/H,tw=Math.min(img.naturalWidth,Math.round(Math.max(cv.width,cv.height*r)*1.12)),c2=document.createElement('canvas');c2.width=tw;c2.height=Math.round(tw/r);var x=c2.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(img,0,0,c2.width,c2.height);
   try{dok(0,c2);dok(1,mk)}catch(e){return}gl.viewport(0,0,cv.width,cv.height);gl.uniform1f(U('en'),1/r);gl.uniform2f(uC,R>r?1:R/r,R>r?r/R:1);im.appendChild(cv);o.hazir=true;basla()};img.complete&&img.naturalWidth?go():img.addEventListener('load',go,{once:true})};mk.src='img/m/'+ad+'.jpg';
 var son=0,t=0,rf=0,gx=0,gy=0,uF=U('fa');function ciz(z){var dt=Math.min(.05,(z-son)/1000||.016);son=z;t+=dt;o.k=Math.max(0,Math.min(1,o.k+(o.h?dt/1.4:-dt/.8)));if(o.k===0)t=0;if(!o.h&&!o.k){o.k=0;cv.style.opacity=0;rf=0;return}
  cv.style.opacity=1;gl.uniform1f(uT,t);var e=o.k*o.k*(3-2*o.k),q=1-Math.exp(-dt*3.5);gx+=(o.fx-gx)*q;gy+=(o.fy-gy)*q;gl.uniform2f(uF,gx,gy);gl.uniform1f(uK,e);gl.drawArrays(gl.TRIANGLES,0,3);rf=requestAnimationFrame(ciz)}
 function basla(){if(o.hazir&&!rf&&(o.h||o.k)){son=performance.now();rf=requestAnimationFrame(ciz)}}
 o.ayar=function(h){o.h=h;basla()};cv.addEventListener('webglcontextlost',function(e){e.preventDefault();o.hazir=false;cv.remove()});return o}
window.canliFoto=function(kap){kap.querySelectorAll('.sv').forEach(function(c){var im=c.querySelector('.im'),img=im&&im.querySelector('img');if(!img||im._cf)return;im._cf=1;
 var ad=(img.getAttribute('src')||'').split('/').pop().replace(/\.\w+$/,''),tur=TUR[ad];if(!tur)return;var o=null,ac=function(h){if(!o&&h){o=kur(im,img,tur,ad);if(o)im.classList.add('cfv')}if(o)o.ayar(h)};
 if(matchMedia('(hover:none)').matches){if('IntersectionObserver' in window)new IntersectionObserver(function(e){ac(e[0].intersectionRatio>.7?1:0)},{threshold:[0,.7]}).observe(im)}
 else{c.addEventListener('pointerenter',function(){ac(1)});c.addEventListener('pointermove',function(e){if(!o)return;var r=c.getBoundingClientRect();o.fx=(e.clientX-r.left)/r.width-.5;o.fy=(e.clientY-r.top)/r.height-.5});c.addEventListener('pointerleave',function(){ac(0);if(o)o.fx=o.fy=0})}})};
['pc','dc'].forEach(function(i){var x=document.getElementById(i);if(x){canliFoto(x);new MutationObserver(function(){canliFoto(x)}).observe(x,{childList:true})}});
})();

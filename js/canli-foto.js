/* Hizmet kartları: fotoğraf fırça darbesiyle anime çizimine döner ve canlanır (WebGL).
   img/a: anime sürüm | img/m: maske (R rüzgâr, G derinlik, B gökyüzü/duvar/ışık bölgesi) */
(function(){
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var TUR={'hizmet-peyzaj-tasarimi':1,'hizmet-pergola-tas-duvar':2,'hizmet-otomatik-sulama-cim':3,'alci':4,'alcipan':5,'hizmet-ic-dekorasyon':6,'ic-cephe':7,'mantolama':8,'boya-tadilat':9};
var VS='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
var FS=`precision highp float;varying vec2 v;uniform sampler2D f,m,a;uniform float t,k,tur,en;uniform vec2 kes;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
float fb(vec2 p){return n(p)*.5+n(p*2.1+3.)*.26+n(p*4.3+7.)*.15+n(p*8.7)*.09;}
float su(vec2 u,vec2 a0,vec2 b,float ac){vec2 s=vec2(1.,.75);vec2 d=(u-a0)*s,e=(b-a0)*s;float L=length(e),r=length(d)/L;float g=atan(d.x*e.y-d.y*e.x,dot(d,e));float w=exp(-g*g/(ac*ac)*1.6)*smoothstep(.0,.1,r)*smoothstep(1.15,.55,r);if(w<.02)return 0.;
float q=n(vec2(g*30./ac*.2+7.*a0.x,r*7.-t*2.6));float dm=smoothstep(.72,.8,n(vec2(g*120./ac*.2,r*26.-t*5.)));return w*(smoothstep(.45,.6,q)*.55+dm*.9);}
float lam(vec2 u,vec2 c,float r){vec2 d=(u-c)*vec2(1.,en);return exp(-dot(d,d)/(r*r));}
vec2 pet(vec2 u,float N,vec2 hz,float b,float sd){vec2 q=u*vec2(N,N*en)-hz*t+sd;q.y+=.35*sin(t*1.1+q.x*1.3);vec2 i=floor(q),p=fract(q)-.5;float r=h(i+sd);if(r<.5)return vec2(0.);p-=vec2(h(i+3.)-.5,h(i+9.)-.5)*.45;float c=t*(1.2+r*1.6)+r*6.3;p=mat2(cos(c),-sin(c),sin(c),cos(c))*p;p.y*=1.7+1.2*abs(sin(t*1.7+r*9.));return vec2(smoothstep(b,b*.72,length(p)+p.x*.25),r);}
float yil(vec2 u,float N,float sd){vec2 q=u*vec2(N,N*en)+sd;vec2 i=floor(q),p=fract(q)-.5;float r=h(i+sd);if(r<.62)return 0.;p-=vec2(h(i+2.)-.5,h(i+5.)-.5)*.6;float s=pow(.5+.5*sin(t*(1.5+r*2.)+r*40.),4.);p=abs(p);return s*clamp(.012/(p.x*p.y*60.+dot(p,p)*3.+.012)-.12,0.,1.);}
vec3 gokyuzu(vec2 u,vec3 us,vec3 al){vec3 c=mix(us,al,smoothstep(0.,.36,u.y));vec2 p=vec2(u.x*3.-t*.05,u.y*en*7.);float q=fb(p)+.16*(1.-u.y*2.);float g=smoothstep(.55,.585,q),ic=smoothstep(.63,.67,fb(p+vec2(-.12,.2))+.16*(1.-u.y*2.));return mix(c,mix(vec3(.8,.88,.97),vec3(1.),ic),g);}
vec3 renk(float i){i=mod(i,4.);return i<.5?vec3(.55,.78,.7):i<1.5?vec3(.95,.66,.55):i<2.5?vec3(.55,.7,.9):vec3(.98,.84,.5);}
float boya(vec2 u,float p){float s=u.x*7.,c=floor(s);float l=p*9.2-c;float y=mod(c,2.)<.5?u.y:1.-u.y;return smoothstep(0.,.03,l-y*.95-.06*n(vec2(u.x*60.,c)));}
void main(){vec2 u=(v-.5)*kes/(1.+.06*k)+.5;vec4 m0=texture2D(m,u);float e=smoothstep(0.,1.,k);
float es=.6+.4*sin(t*.8+u.x*5.)+.35*sin(t*.37+u.x*2.);
vec2 w=vec2(sin(t*1.8+u.x*13.+u.y*7.)+.4*sin(t*3.1+u.x*31.-u.y*17.),.35*sin(t*2.2+u.x*21.));
vec2 z=clamp(u+w*m0.r*es*.0085*e,.002,.998);vec3 F=texture2D(f,z).rgb,c=texture2D(a,z).rgb;float B=texture2D(m,z).b,par=0.;
if(tur<1.5){c=mix(c,gokyuzu(u,vec3(.27,.62,.93),vec3(.78,.93,.98)),B);float s=smoothstep(.45,.5,n(vec2(u.x*2.-t*.22,u.y*3.)));c*=mix(vec3(.8,.86,.98),vec3(1.06,1.05,1.),mix(1.,s,smoothstep(.36,.45,u.y)));vec2 p=pet(u,6.,vec2(.55,.22),.1,0.);c=mix(c,mix(vec3(.72,.55,.95),vec3(1.,.8,.9),p.y),p.x);p=pet(u,10.,vec2(.8,.3),.1,5.);c=mix(c,vec3(.93,.98,.75),p.x*.9);}
else if(tur<2.5){vec3 d=c*vec3(.42,.5,.78);vec3 gk=mix(vec3(.1,.14,.38),vec3(.62,.42,.62),smoothstep(0.,.36,u.y));gk+=yil(u,16.,2.);gk=mix(gk,vec3(1.,.96,.8),smoothstep(.036,.032,length((u-vec2(.1,.17))*vec2(1.,en)))*(1.-smoothstep(.034,.03,length((u-vec2(.114,.16))*vec2(1.,en)))));d=mix(d,gk,B);
float L=lam(u,vec2(.543,.445),.085)+lam(u,vec2(.543,.525),.085)+lam(u,vec2(.746,.445),.085)+lam(u,vec2(.746,.525),.085),o=lam(u,vec2(.645,.6),.3),y=lam(u,vec2(.061,.672),.045)+lam(u,vec2(.236,.735),.045)+lam(u,vec2(.32,.61),.03);L=floor(L*5.+.5)/5.*.5+L*.5;
d+=c*vec3(1.2,.78,.38)*(L*.6+o*.5+y*1.2+lam(u,vec2(.935,.6),.12)*.7);d+=vec3(1.,.75,.4)*(L*.08+y*.14);c=d;vec2 q=u+vec2(.02*sin(t*.7+u.y*9.),.02*cos(t*.6+u.x*8.));c+=vec3(.95,1.,.45)*yil(q,9.,4.)*step(.3,u.y)*smoothstep(.45,.3,u.x)*1.3;}
else if(tur<3.5){float s=su(u,vec2(.403,.319),vec2(.217,.166),.3)+su(u,vec2(.403,.319),vec2(.533,.175),.3)+su(u,vec2(.708,.4),vec2(.522,.255),.24)+su(u,vec2(.708,.4),vec2(.85,.207),.26)+su(u,vec2(.908,.333),vec2(.767,.19),.24)+su(u,vec2(.091,.541),vec2(.261,.348),.24)+su(u,vec2(.831,.822),vec2(.261,.422),.17);c=mix(c,vec3(.93,.99,1.),clamp(s,0.,1.)*.75);
float r=length((u-vec2(.5,.72))*vec2(1.,en));float g=(r-.36)/.05;if(g>0.&&g<1.&&u.y<.62)c+=(.5+.5*cos(6.28*(g*.8+vec3(0.,.33,.67))))*.2*smoothstep(0.,.2,g)*smoothstep(1.,.8,g);c+=yil(u+vec2(0.,.0),10.,1.)*step(.3,u.y);}
else if(tur<4.5){vec2 q=vec2(u.x*1.1+u.y*.35-.02*sin(t*.3),u.y*en-.22*u.x)*4.;q.x-=.5+.25*sin(t*.22);vec2 g=abs(fract(q)-.5);float ic=step(0.,q.x)*step(q.x,3.)*step(-.2,q.y)*step(q.y,2.);float cam=smoothstep(.46,.44,g.x)*smoothstep(.46,.44,g.y)*ic;float yp=smoothstep(.5,.56,fb(vec2(u.x*6.+.25*sin(t*.9+u.y*4.),u.y*5.+.15*sin(t*.7))));cam*=1.-.75*yp;c=mix(c,c*mix(vec3(.8,.85,.95),vec3(1.12,1.04,.86),cam),B);par=.8;}
else if(tur<5.5){float g=.75+.25*sin(t*2.3)*sin(t*1.1);float L=lam(u,vec2(.27,.367),.2)+lam(u,vec2(.77,.341),.18);c=c*(.62+.2*vec3(.8,.95,1.2))+c*vec3(1.5,1.05,.5)*L*g+vec3(1.,.8,.4)*(lam(u,vec2(.27,.367),.045)+lam(u,vec2(.77,.341),.045))*g*.6;float ac=atan(u.x-.27,(u.y-.36)*en);c+=vec3(1.,.85,.5)*.12*smoothstep(.35,.6,n(vec2(ac*7.+t*.15,1.)))*step(.367,u.y)*smoothstep(.75,.1,abs(ac));par=1.;}
else if(tur<6.5){float d=.5+.5*sin(t*.55);vec3 l=mix(vec3(1.25,.85,.45),vec3(.65,.85,1.3),smoothstep(.45,.75,d));float s=B*smoothstep(.5,.95,dot(c,vec3(.333)));c=c*vec3(.86,.86,.92);c+=l*s*.34+c*l*B*.22;c+=c*vec3(1.1,.95,.6)*.28*smoothstep(.5,.54,fract((u.x+u.y*.6)*2.2-t*.05))*smoothstep(.5,.62,u.y)*smoothstep(.6,.3,u.x);par=.7;}
else if(tur<7.5||tur>8.5){float i=floor(t/6.),p=clamp(fract(t/6.)*1.7,0.,1.);float g=dot(c,vec3(.3,.5,.2))/(tur<8.?.62:.9);float bb=boya(tur<8.?u:vec2(u.x*1.15,u.y),p);vec3 y=renk(i)*g,o=i<.5?c:renk(i-1.)*g;c=mix(c,mix(o,y*1.04,bb),B);float ke=bb*(1.-smoothstep(0.,.5,bb))*0.;c+=ke;par=.5;}
else{c=mix(c,gokyuzu(u,vec3(.3,.6,.9),vec3(.98,.86,.74)),B);vec2 p=pet(u,6.,vec2(.6,.3),.12,1.);c=mix(c,mix(vec3(.95,.45,.12),vec3(1.,.75,.2),p.y),p.x);p=pet(u,11.,vec2(.95,.4),.11,8.);c=mix(c,vec3(.88,.32,.1),p.x);}
if(par>0.)c+=vec3(1.,.93,.7)*yil(u+vec2(t*.006,-t*.004),9.,3.)*par;
float q=u.x*.8+u.y*en*.5+.09*n(vec2(u.x*3.-u.y*14.,u.y*9.+u.x*20.));float s=k*1.65-.1;float ac=smoothstep(s,s-.035,q);c=mix(c,vec3(1.,.99,.94),smoothstep(.07,0.,abs(q-s+.03))*.85*step(.001,k)*step(k,.995));
gl_FragColor=vec4(mix(F,c,ac),1.);}`;
function kur(im,img,tur,ad){
 var cv=document.createElement('canvas');cv.className='cf';cv.setAttribute('aria-hidden','true');var gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return null;
 var S=function(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x},pr=gl.createProgram();
 try{gl.attachShader(pr,S(gl.VERTEX_SHADER,VS));gl.attachShader(pr,S(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw 'link'}catch(e){return null}
 gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 var U=function(a){return gl.getUniformLocation(pr,a)},uT=U('t'),uK=U('k'),uC=U('kes'),o={k:0,h:0,hazir:false,cv:cv};gl.uniform1i(U('f'),0);gl.uniform1i(U('m'),1);gl.uniform1i(U('a'),2);gl.uniform1f(U('tur'),tur);
 var dok=function(i,x){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,x);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(function(a){gl.texParameteri(gl.TEXTURE_2D,a[0],a[1])})};
 var mk=new Image(),an=new Image(),nn=0;an.onload=mk.onload=function(){if(++nn<2)return;var go=function(){var W=im.clientWidth,H=im.clientHeight,d=Math.min(devicePixelRatio||1,1.75);cv.width=Math.round(W*d);cv.height=Math.round(H*d);
   var r=img.naturalWidth/img.naturalHeight,R=W/H,tw=Math.min(img.naturalWidth,Math.round(Math.max(cv.width,cv.height*r)*1.12)),c2=document.createElement('canvas');c2.width=tw;c2.height=Math.round(tw/r);var x=c2.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(img,0,0,c2.width,c2.height);
   try{dok(0,c2);dok(1,mk);dok(2,an)}catch(e){return}gl.viewport(0,0,cv.width,cv.height);gl.uniform1f(U('en'),1/r);gl.uniform2f(uC,R>r?1:R/r,R>r?r/R:1);im.appendChild(cv);o.hazir=true;basla()};img.complete&&img.naturalWidth?go():img.addEventListener('load',go,{once:true})};mk.src='img/m/'+ad+'.jpg';an.src='img/a/'+ad+'.jpg';
 var son=0,t=0,rf=0;function ciz(z){var dt=Math.min(.05,(z-son)/1000||.016);son=z;t+=dt;o.k=Math.max(0,Math.min(1,o.k+(o.h?dt/1.15:-dt/.7)));if(o.k===0)t=0;if(!o.h&&!o.k){o.k=0;cv.style.opacity=0;rf=0;return}
  cv.style.opacity=1;gl.uniform1f(uT,t);gl.uniform1f(uK,o.k);gl.drawArrays(gl.TRIANGLES,0,3);rf=requestAnimationFrame(ciz)}
 function basla(){if(o.hazir&&!rf&&(o.h||o.k)){son=performance.now();rf=requestAnimationFrame(ciz)}}
 o.ayar=function(h){o.h=h;basla()};cv.addEventListener('webglcontextlost',function(e){e.preventDefault();o.hazir=false;cv.remove()});return o}
window.canliFoto=function(kap){kap.querySelectorAll('.sv').forEach(function(c){var im=c.querySelector('.im'),img=im&&im.querySelector('img');if(!img||im._cf)return;im._cf=1;
 var ad=(img.getAttribute('src')||'').split('/').pop().replace(/\.\w+$/,''),tur=TUR[ad];if(!tur)return;var o=null,ac=function(h){if(!o&&h){o=kur(im,img,tur,ad);if(o)im.classList.add('cfv')}if(o)o.ayar(h)};
 if(matchMedia('(hover:none)').matches){if('IntersectionObserver' in window)new IntersectionObserver(function(e){ac(e[0].intersectionRatio>.7?1:0)},{threshold:[0,.7]}).observe(im)}
 else{c.addEventListener('pointerenter',function(){ac(1)});c.addEventListener('pointerleave',function(){ac(0)})}})};
['pc','dc'].forEach(function(i){var x=document.getElementById(i);if(x){canliFoto(x);new MutationObserver(function(){canliFoto(x)}).observe(x,{childList:true})}});
})();

/* Hizmet fotoğraflarının kendisini hareketlendirir (WebGL). Maske: R=rüzgâr, G=derinlik, B=ışık/su bölgesi */
(function(){
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var TUR={'hizmet-peyzaj-tasarimi':1,'hizmet-pergola-tas-duvar':2,'hizmet-otomatik-sulama-cim':3};
var VS='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
var FS='precision highp float;varying vec2 v;uniform sampler2D f,m;uniform float t,k,tur;uniform vec2 kes;'+
'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}'+
'float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}'+
'float su(vec2 u,vec2 a,vec2 b,float ac){vec2 s=vec2(1.,.75);vec2 d=(u-a)*s,e=(b-a)*s;float L=length(e),r=length(d)/L;float g=atan(d.x*e.y-d.y*e.x,dot(d,e));float w=exp(-g*g/(ac*ac)*1.6)*smoothstep(.0,.1,r)*smoothstep(1.15,.55,r);if(w<.02)return 0.;'+
'float q=n(vec2(g*46./ac*.2+7.*a.x,r*9.-t*3.1))*.6+n(vec2(g*110./ac*.2,r*22.-t*5.2))*.4;float dm=smoothstep(.8,.93,n(vec2(g*230./ac*.2,r*46.-t*7.)));return w*((q-.46)*1.5+dm*.75);}'+
'float lam(vec2 u,vec2 c,float r){vec2 d=(u-c)*vec2(1.,.75);return exp(-dot(d,d)/(r*r));}'+
'void main(){vec2 u=(v-.5)*kes/(1.+.07*k)+.5;vec4 m0=texture2D(m,u);'+
'u.x+=(m0.g-.5)*.02*k*sin(t*.55);'+
'm0=texture2D(m,u);float es=.6+.4*sin(t*.8+u.x*5.)+.35*sin(t*.37+u.x*2.);'+
'vec2 w=vec2(sin(t*2.1+u.x*17.+u.y*9.)+.5*sin(t*3.7+u.x*41.-u.y*23.),.35*sin(t*2.6+u.x*29.+u.y*13.));'+
'u+=w*m0.r*es*.0062*k;vec3 c=texture2D(f,clamp(u,.002,.998)).rgb;'+
'if(tur<1.5){float b=n(vec2(u.x*2.2-t*.28,u.y*3.4+t*.05))*.7+n(vec2(u.x*5.-t*.45,u.y*7.))*.3;float s=smoothstep(.36,.64,b);vec3 l=c*mix(vec3(.66,.72,.84),vec3(1.17,1.1,.97),s);c=mix(c,l,m0.b*k*.85+.1*k);}'+
'else if(tur<2.5){float a=k;vec3 d=pow(c,vec3(1.22))*vec3(.42,.48,.72);d=mix(d,vec3(.1,.17,.27)+c*vec3(.3,.25,.27),m0.b*.75);'+
'float L=lam(u,vec2(.543,.445),.085)+lam(u,vec2(.543,.525),.085)+lam(u,vec2(.746,.445),.085)+lam(u,vec2(.746,.525),.085);float o=lam(u,vec2(.645,.6),.3);float y=lam(u,vec2(.061,.672),.045)+lam(u,vec2(.236,.735),.045)+lam(u,vec2(.32,.61),.03);float ic=lam(u,vec2(.935,.6),.12)+lam(u,vec2(.42,.42),.05);'+
'd+=c*vec3(1.25,.78,.36)*(L*.5+o*.42+y*1.1+ic*.6);d+=vec3(1.,.7,.32)*(L*.06+y*.12);c=mix(c,d,a);}'+
'else{float s=su(u,vec2(.403,.319),vec2(.217,.166),.3)+su(u,vec2(.403,.319),vec2(.533,.175),.3)+su(u,vec2(.708,.4),vec2(.522,.255),.24)+su(u,vec2(.708,.4),vec2(.85,.207),.26)+su(u,vec2(.908,.333),vec2(.767,.19),.24)+su(u,vec2(.091,.541),vec2(.261,.348),.24)+su(u,vec2(.831,.822),vec2(.261,.422),.17);'+
'c+=vec3(.97,1.,.9)*s*.33*k;}'+
'gl_FragColor=vec4(c,1.);}';
function kur(im,img,tur,ad){
 var cv=document.createElement('canvas');cv.className='cf';cv.setAttribute('aria-hidden','true');var gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return null;
 var S=function(t,s){var x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x},pr=gl.createProgram();
 try{gl.attachShader(pr,S(gl.VERTEX_SHADER,VS));gl.attachShader(pr,S(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw 'link'}catch(e){return null}
 gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);var l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 var U=function(a){return gl.getUniformLocation(pr,a)},uT=U('t'),uK=U('k'),uC=U('kes'),o={k:0,h:0,hazir:false,cv:cv};gl.uniform1i(U('f'),0);gl.uniform1i(U('m'),1);gl.uniform1f(U('tur'),tur);
 var dok=function(i,x){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,x);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(function(a){gl.texParameteri(gl.TEXTURE_2D,a[0],a[1])})};
 var mk=new Image();mk.onload=function(){var go=function(){var W=im.clientWidth,H=im.clientHeight,d=Math.min(devicePixelRatio||1,1.75);cv.width=Math.round(W*d);cv.height=Math.round(H*d);
   var r=img.naturalWidth/img.naturalHeight,R=W/H,tw=Math.min(img.naturalWidth,Math.round(Math.max(cv.width,cv.height*r)*1.12)),c2=document.createElement('canvas');c2.width=tw;c2.height=Math.round(tw/r);var x=c2.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(img,0,0,c2.width,c2.height);
   try{dok(0,c2);dok(1,mk)}catch(e){return}gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(uC,R>r?1:R/r,R>r?r/R:1);im.appendChild(cv);o.hazir=true;basla()};img.complete&&img.naturalWidth?go():img.addEventListener('load',go,{once:true})};mk.src='img/m/'+ad+'.jpg';
 var son=0,t=0,rf=0;function ciz(z){var dt=Math.min(.05,(z-son)/1000||.016);son=z;t+=dt;o.k+=(o.h-o.k)*(1-Math.exp(-dt*(tur===2?1.5:2.6)));if(o.h===0&&o.k<.012){o.k=0;cv.style.opacity=0;rf=0;return}
  cv.style.opacity=1;gl.uniform1f(uT,t);gl.uniform1f(uK,o.k);gl.drawArrays(gl.TRIANGLES,0,3);rf=requestAnimationFrame(ciz)}
 function basla(){if(o.hazir&&!rf&&(o.h||o.k)){son=performance.now();rf=requestAnimationFrame(ciz)}}
 o.ayar=function(h){o.h=h;basla()};cv.addEventListener('webglcontextlost',function(e){e.preventDefault();o.hazir=false;cv.remove()});return o}
window.canliFoto=function(kap){kap.querySelectorAll('.sv').forEach(function(c){var im=c.querySelector('.im'),img=im&&im.querySelector('img');if(!img||im._cf)return;im._cf=1;
 var ad=(img.getAttribute('src')||'').split('/').pop().replace(/\.\w+$/,''),tur=TUR[ad];if(!tur)return;var o=null,ac=function(h){if(!o&&h){o=kur(im,img,tur,ad.replace('hizmet-',''));if(o)im.classList.add('cfv')}if(o)o.ayar(h)};
 if(matchMedia('(hover:none)').matches){if('IntersectionObserver' in window)new IntersectionObserver(function(e){ac(e[0].intersectionRatio>.7?1:0)},{threshold:[0,.7]}).observe(im)}
 else{c.addEventListener('pointerenter',function(){ac(1)});c.addEventListener('pointerleave',function(){ac(0)})}})};
var pc=document.getElementById('pc');if(pc){canliFoto(pc);new MutationObserver(function(){canliFoto(pc)}).observe(pc,{childList:true})}
})();

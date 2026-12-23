/* Bakım takvimi: her ayın gerçek fotoğrafı, üzerine gelince (telefonda ortadayken) canlanır.
   Tek tuval ve tek WebGL bağlamı kartlar arasında taşınır. img/t/NN.jpg: fotoğraf, NN-m.jpg: maske (R rüzgâr, G uzaklık, B zemin/ışık) */
(function(){
var tk=document.querySelector('#takvim .tk');if(!tk)return;
var li=[].slice.call(tk.children),yol='img/t/',iki=function(i){return('0'+(i+1)).slice(-2)};
li.forEach(function(x,i){x.insertAdjacentHTML('afterbegin','<div class="tf" aria-hidden="true"><img src="'+yol+iki(i)+'.jpg" width="480" height="300" alt="" loading="lazy" decoding="async"><em>'+iki(i)+'</em></div>')});
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var VS='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
var FS=`precision highp float;varying vec2 v;uniform sampler2D f,m;uniform float t,k;const float en=1.6;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
float fb(vec2 p){return n(p)*.52+n(p*2.1+3.)*.28+n(p*4.3+7.)*.2;}
float ls(vec3 c){return dot(c,vec3(.3,.59,.11));}
float lam(vec2 u,vec2 c,float r){vec2 d=(u-c)*vec2(en,1.);return exp(-dot(d,d)/(r*r));}
/* s: kare sayısı, hz: düşüş, r: yarıçap, b: bulanıklık */
float kar(vec2 u,float s,float hz,float r,float b,float o){vec2 p=vec2(u.x*en,u.y)*s+vec2(o*7.3,o*3.1);p.y-=t*hz;p.x+=t*hz*.16+.45*sin(t*.5+u.y*2.6+o)+.2*sin(t*.93+u.y*5.+o*2.);vec2 i=floor(p),q=fract(p);float a=h(i+o),c=h(i*1.7+o+9.);
vec2 d=q-vec2(.3+.4*a,.3+.4*c);d.y*=.74;return smoothstep(r+b,max(r-b,0.),length(d)*(1.+.5*c))*step(.38,h(i+31.+o))*(.55+.45*a);}
float yag(vec2 u,float sx,float sy,float hz,float g,float o){vec2 p=vec2(u.x*en+u.y*.09,u.y);p.x*=sx;float s=floor(p.x);p.y=p.y*sy-t*hz*(.85+.3*h(vec2(s,o)))+h(vec2(s,o+4.))*17.;float a=h(vec2(s,floor(p.y))+o),y=fract(p.y),x=abs(fract(p.x)-.3-.4*a);return smoothstep(g,0.,x)*smoothstep(0.,.5,y)*smoothstep(1.,.86,y)*step(.5,a);}
float su(vec2 u,vec2 a0,vec2 b,float ac){vec2 s=vec2(en,1.);vec2 d=(u-a0)*s,e=(b-a0)*s;float L=length(e),r=length(d)/L,g=atan(d.x*e.y-d.y*e.x,dot(d,e));float w=exp(-g*g/(ac*ac)*2.)*smoothstep(.0,.08,r)*smoothstep(1.15,.4,r);if(w<.01)return 0.;
float ip=n(vec2(g*14./ac+9.*a0.x,r*5.-t*3.2)),i2=n(vec2(g*36./ac,r*30.-t*12.)),si=fb(vec2(g*2./ac,r*3.-t*.9));return w*(ip*ip*.5+smoothstep(.62,.95,i2)*.6*(1.-r*.6)+si*.45*r);}
vec4 yap(vec4 z,vec2 u,float i,float T,float s,float b){float q=t/T+h(vec2(i,3.)),c=floor(q),y=fract(q),a=h(vec2(i,c)),sl=t*(1.3+a)+i;vec2 g=vec2((.06+.98*a)*en+.075*sin(sl)+.10*y,y*1.3-.15+.018*sin(sl*2.));
vec2 d=vec2(u.x*en,u.y)-g;float ro=.9*cos(sl)+i*2.1+y*2.,cs=cos(ro),sn=sin(ro);d=vec2(cs*d.x+sn*d.y,-sn*d.x+cs*d.y);float tk=.25+.75*abs(cos(t*(1.7+a)+i*4.));d.y/=tk;
float e=length(vec2(d.x,abs(d.y)+s*.75))-s*1.25,al=smoothstep(b,-b,e);vec3 r=mix(vec3(.74,.30,.09),vec3(.90,.62,.20),h(vec2(i,c+5.)))*(.55+.55*tk);return vec4(mix(z.rgb,r,al*z.a),z.a);}
void main(){vec2 u=v;vec2 o1=vec2(.07,.05),o2=vec2(.07,-.05);
#if AY==1||AY==12
float d0=.45;
#else
float d0=(texture2D(m,v).g*2.+texture2D(m,v+o1).g+texture2D(m,v-o1).g+texture2D(m,v+o2).g+texture2D(m,v-o2).g)/6.;
#endif
float e=k*(1.-exp(-t*.2));
vec2 vp=vec2(.5,.42);u=vp+(v-vp)/(1.+e*(.04+.075*(1.-d0)))+k*vec2(.006*sin(t*.23)*(.75-d0),0.);
vec4 M=texture2D(m,u);float d=M.g,B=M.b,R=M.r;
float es=.35+.65*smoothstep(.25,.75,n(vec2(u.x*1.6-t*.55,t*.22)));
vec2 w=vec2(sin(t*1.5+n(u*8.)*6.+u.x*7.)*.7+sin(t*3.3+n(u*22.)*9.)*.35,sin(t*1.9+n(u*12.+4.)*7.)*.4);
#if AY==4||AY==8
float kk=smoothstep(1.1,.15,u.y);w=vec2(.0135*sin(t*.95)+.006*sin(t*2.1+u.y*2.5),.0035*sin(t*1.3+1.))*(.25+.75*kk)*(.55+.45*es);w+=.0016*vec2(sin(t*3.+u.y*14.+u.x*9.),sin(t*2.6+u.x*16.));w=w*R-(1.-R)*vec2(.0025*sin(t*.6),0.);
#elif AY==1||AY==2||AY==11||AY==12
w*=R*es*.0016;
#elif AY==3
w=(w*.0038+vec2(0.,.0012*sin(t*9.+n(u*30.)*20.)))*R*es;
#else
w*=R*es*.0046;
#endif
#if AY==7
float hz=smoothstep(.30,.62,d)*smoothstep(1.,.8,d+.12*step(.95,d));w+=vec2(n(vec2(u.x*26.,u.y*34.+t*2.6))-.5,(n(vec2(u.x*22.+5.,u.y*30.+t*3.1))-.5)*1.3)*.0062*hz;
#endif
vec2 z=clamp(u+w*k,.003,.997);vec3 F=texture2D(f,z).rgb,c=F;float l=ls(F);
#if AY==1
c*=.985+.03*n(vec2(t*.3,1.));c=mix(c,vec3(.83,.86,.90),.16*smoothstep(.3,.9,d)*fb(vec2(u.x*2.-t*.12,u.y*3.)));
float a=kar(u,30.,3.6,.12,.10,1.)*.62*smoothstep(.35,.6,d)+kar(u,19.,3.,.11,.09,2.)*.8*smoothstep(.12,.4,d);a=max(a,kar(v,10.5,2.2,.105,.09,3.)*.86);a=max(a,kar(v,5.2,1.5,.085,.10,4.)*.55);a=max(a,kar(v,2.6,.95,.10,.16,5.)*.30);c=mix(c,vec3(.97,.98,1.),a);
#elif AY==2
float g=.5+.5*sin(t*.28-1.2),a=atan((u.y+.12)*1.,(1.06-u.x)*en);float is=smoothstep(.42,.78,n(vec2(a*7.+t*.05,3.)))*smoothstep(1.7,.2,length((u-vec2(1.02,-.05))*vec2(en,1.)));
c*=mix(vec3(.90,.94,1.02),vec3(1.10,1.04,.96),g*smoothstep(1.3,.1,distance(u,vec2(1.,.2))));c+=vec3(1.,.84,.64)*is*(.10+.10*g);
float s=fb(vec2(u.x*2.4-t*.10,u.y*6.+t*.03))*smoothstep(.05,.30,d)*smoothstep(.98,.6,d);c=mix(c,vec3(.88,.87,.88),smoothstep(.34,.72,s)*.55);
#elif AY==3
float bu=fb(vec2(u.x*2.-t*.25,u.y*1.5));c*=.93+.12*bu;c=mix(c,vec3(.70,.74,.78),smoothstep(.3,.95,d)*.30*bu);
float yn=n(vec2(u.x*14.+.6*sin(t*1.7+u.y*40.),u.y*34.-t*.5));c+=vec3(.62,.67,.72)*B*smoothstep(.45,.9,yn)*.22;
vec2 gp=vec2((u.x-.5)*en/(u.y-.18),1.5/(u.y-.18))*7.;float ze=step(.45,u.y)*(.30+.9*B);vec2 gi=floor(gp),gq=fract(gp)-.5;float fz=t*1.9+h(gi)*9.,hh=h(gi+floor(fz)*.37),yr=fract(fz);vec2 of=(vec2(hh,h(gi+hh))-.5)*.5;float rg=length((gq-of)*vec2(1.,1.2));c+=vec3(.75,.80,.84)*smoothstep(.07,.0,abs(rg-yr*.24))*(1.-yr)*step(.55,hh)*ze*.34;
float a=yag(u,95.,5.5,11.,.30,1.)*.13*smoothstep(.1,.5,d)+yag(v,50.,3.4,9.5,.20,2.)*.16+yag(v,17.,1.7,7.,.10,3.)*.16;c=mix(c,vec3(.86,.90,.94),a);
#elif AY==4
float g=smoothstep(.3,.7,n(vec2(t*.16,2.)));c*=mix(vec3(.94,.97,.98),vec3(1.09,1.07,.98),g);float bk=fb(vec2(u.x*2.2+t*.07,u.y*2.-t*.05));c*=mix(1.,.80+.42*bk,B);c+=vec3(1.,.95,.72)*lam(u,vec2(1.02,-.05),.75)*(.08+.10*g);
#elif AY==5
float a=smoothstep(.34,.58,fb(vec2(u.x*2.6-t*.05+.10*sin(t*.5),u.y*4.5+.10*sin(t*.37))));a=mix(1.,a,smoothstep(.12,.34,u.y));c*=mix(vec3(.78,.84,.90),vec3(1.09,1.06,.97),a);c+=vec3(.10,.13,.02)*R*a*smoothstep(.55,.9,n(u*vec2(70.,50.)+w*900.))*.6;
#elif AY==6
float s=su(u,vec2(.403,.26),vec2(.217,.09),.3)+su(u,vec2(.403,.26),vec2(.533,.10),.3)+su(u,vec2(.708,.365),vec2(.522,.18),.24)+su(u,vec2(.708,.365),vec2(.85,.12),.26)+su(u,vec2(.908,.27),vec2(.79,.12),.24)+su(u,vec2(.095,.53),vec2(.261,.31),.24)+su(u,vec2(.828,.865),vec2(.29,.40),.17);
float bu=smoothstep(.34,.64,fb(vec2(u.x*1.2-t*.11,u.y*1.8)));c*=mix(vec3(.72,.78,.86),vec3(1.09,1.06,.97),bu);c+=vec3(.95,.98,.92)*clamp(s,0.,1.)*(.34+.24*bu);
#elif AY==7
c*=1.02+.05*sin(t*.3);c+=vec3(1.,.90,.66)*(lam(u,vec2(.62,-.1),.62)*.20*(.8+.2*sin(t*.4))+hz*.045);float a=smoothstep(.40,.66,fb(vec2(u.x*2.4-t*.045,u.y*3.4)));c*=mix(vec3(.88,.90,.95),vec3(1.05,1.03,.98),a);
#elif AY==8
float g=smoothstep(.3,.7,n(vec2(t*.15,5.)));c*=mix(vec3(.90,.90,.93),vec3(1.09,1.04,.95),g);float bk=fb(vec2(u.x*2.+t*.06,u.y*2.+t*.04));c*=mix(1.,.76+.48*bk,B);c+=vec3(1.,.74,.38)*lam(u,vec2(.0,.0),.75)*(.08+.10*g);
#elif AY==9
vec2 p=(u-vec2(-.06,-.10))*vec2(en,1.);float a=atan(p.y,p.x),r=length(p);float is=(smoothstep(.40,.80,n(vec2(a*10.+t*.06,2.)))*.7+smoothstep(.45,.85,n(vec2(a*23.-t*.09,8.)))*.4)*smoothstep(1.9,.25,r)*smoothstep(.0,.35,r);
float bu=smoothstep(.30,.60,fb(vec2(u.x*2.-t*.05,u.y*3.2)));c*=mix(vec3(.84,.85,.92),vec3(1.09,1.04,.96),bu);c+=vec3(1.,.74,.38)*is*(.20+.10*sin(t*.35));
#elif AY==10
float bu=smoothstep(.30,.58,fb(vec2(u.x*2.-t*.07,u.y*3.)));c*=mix(vec3(.82,.84,.92),vec3(1.09,1.04,.96),bu);c+=vec3(1.,.70,.36)*lam(u,vec2(1.05,.25),.7)*(.10+.05*sin(t*.4));
vec4 q=vec4(c,.85);q=yap(q,u,1.,9.5,.013,.0045);q=yap(q,u,2.,8.4,.016,.005);q=yap(q,u,3.,7.6,.018,.006);q=yap(q,u,6.,8.9,.014,.005);q=yap(q,u,8.,8.1,.017,.006);q.a=.8;q=yap(q,v,4.,6.3,.030,.014);q=yap(q,v,9.,5.9,.034,.018);q.a=.6;q=yap(q,v,5.,5.2,.056,.038);c=q.rgb;
#elif AY==11
float s=fb(vec2(u.x*1.7-t*.09,u.y*4.2+.1*sin(t*.2))),s2=fb(vec2(u.x*3.1-t*.16,u.y*7.-t*.02)+5.);float a=smoothstep(.10,.75,d)*(.14+.50*smoothstep(.22,.80,s))+.10*smoothstep(.35,.85,s2)*smoothstep(.0,.25,d);c=mix(c,vec3(.80,.82,.83),clamp(a,0.,.78));
vec4 q=vec4(c,.55);q=yap(q,u,1.,10.5,.013,.005);q=yap(q,u,7.,9.2,.016,.006);q.a=.42;q=yap(q,v,4.,7.,.032,.020);c=mix(q.rgb,vec3(ls(q.rgb)),.15);
#elif AY==12
float la=.94+.05*n(vec2(t*1.3,1.))+.03*n(vec2(t*7.,4.));c*=mix(1.,la*1.07,B);c+=vec3(1.,.62,.28)*(lam(u,vec2(.512,.49),.16)+lam(u,vec2(.73,.49),.16))*.07*la;
float dis=smoothstep(.45,.6,d),a=kar(u,30.,3.4,.12,.10,1.)*.55*dis+kar(u,18.,2.8,.11,.09,2.)*.75*dis;float on=max(smoothstep(.16,.11,v.x),smoothstep(.10,.02,v.y))*.75+.25;a=max(a,kar(v,9.,2.,.10,.09,3.)*.75*on);a=max(a,kar(v,4.2,1.3,.085,.12,4.)*.42*on);c=mix(c,mix(vec3(.74,.81,.95),vec3(1.,.84,.66),clamp(lam(u,vec2(.62,.5),.5)*.8,0.,1.)),a);
#endif
gl_FragColor=vec4(mix(F,clamp(c,0.,1.),smoothstep(0.,1.,k)),1.);}`;
var cv,gl,iz,pr={},dk={},buf,yok=false,su=null,sec=-1,son=0,t=0,kk=0,rf=0,ol=1,sayac=0,top=0;
function kur(){if(cv||yok)return !yok;cv=document.createElement('canvas');gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl){yok=true;cv=null;return false}
 iz=document.createElement('canvas');iz.className='iz';
 cv.addEventListener('webglcontextlost',function(){cancelAnimationFrame(rf);rf=0;cv.remove();cv=gl=null;pr={};dk={};su=null;kk=0},{once:true});
 buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);return true}
function prog(i){if(pr[i])return pr[i];var S=function(a,s){var x=gl.createShader(a);gl.shaderSource(x,s);gl.compileShader(x);return x},p=gl.createProgram();gl.attachShader(p,S(gl.VERTEX_SHADER,VS));gl.attachShader(p,S(gl.FRAGMENT_SHADER,'#define AY '+(i+1)+'\n'+FS));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS)){if(!gl.isContextLost()){console.warn('takvim-foto',i+1,gl.getProgramInfoLog(p));yok=true}return null}gl.useProgram(p);gl.uniform1i(gl.getUniformLocation(p,'f'),0);gl.uniform1i(gl.getUniformLocation(p,'m'),1);return pr[i]={p:p,t:gl.getUniformLocation(p,'t'),k:gl.getUniformLocation(p,'k')}}
function doku(x){var a=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,a);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,x);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(function(b){gl.texParameteri(gl.TEXTURE_2D,b[0],b[1])});return a}
var mk={};function yukle(i,son){var im=li[i].querySelector('.tf img'),a=mk[i];im.loading='eager';if(!a){a=mk[i]=new Image();a.src=yol+iki(i)+'-m.jpg'}var bak=function(){if(im.complete&&im.naturalWidth&&a.complete&&a.naturalWidth)son(im,a)};if(im.complete&&a.complete)bak();else{if(!im.complete)im.addEventListener('load',bak,{once:true});if(!a.complete)a.addEventListener('load',bak,{once:true})}}
function boy(){var r=li[su].querySelector('.tf'),d=Math.max(1,Math.min(devicePixelRatio||1,1.75)*1.1*ol),w=Math.round(r.clientWidth*d),h=Math.round(r.clientHeight*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}}
function bas(){var p=prog(su);if(!p)return false;gl.useProgram(p.p);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,dk[su][0]);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,dk[su][1]);gl.viewport(0,0,cv.width,cv.height);gl.uniform1f(p.t,t);gl.uniform1f(p.k,kk*kk*(3-2*kk));gl.drawArrays(gl.TRIANGLES,0,3);return true}
/* tuval yeni karta geçerken eski kartta son kare yumuşakça söner */
function tasi(i,im,a){if(su!==null&&kk>.02&&bas()){iz.width=cv.width;iz.height=cv.height;iz.getContext('2d').drawImage(cv,0,0);iz.style.transition='none';iz.style.opacity=1;li[su].querySelector('.tf img').after(iz);iz.offsetWidth;iz.style.transition='';iz.style.opacity=0}
 su=i;kk=0;t=0;try{if(!dk[i])dk[i]=[doku(im),doku(a)]}catch(e){yok=true;su=null;return}boy();if(!bas()){su=null;return}li[i].querySelector('.tf img').after(cv)}
function ciz(z){rf=0;if(!gl||su===null)return;var g=z-son,dt=Math.min(.05,Math.max(0,g/1000));son=z;
 if(g<200){sayac++;top+=g;if(sayac===45){if(top/45>24&&ol>.55){ol*=.75;boy()}sayac=top=0}}
 var h=sec===su;kk=Math.max(0,Math.min(1,kk+(h?dt/1.1:-dt/.7)));t+=dt;if(!h&&kk===0){cv.remove();su=null;return}
 if(bas())rf=requestAnimationFrame(ciz)}
function oyna(i){if(i===sec)return;sec=i;if(i<0||yok)return;if(i===su){uyan();return}
 yukle(i,function(im,a){if(sec!==i||su===i&&rf||!kur())return;if(su!==i)tasi(i,im,a);uyan()})}
function uyan(){if(su!==null&&!rf){son=performance.now();rf=requestAnimationFrame(ciz)}}
/* fare: üzerine gelince. Dokunmatik ya da dar ekran: ortadaki (akt) kart görünürken */
var uz=-1,dok=matchMedia('(hover:none),(max-width:700px)'),gor=li.map(function(){return false});
function karar(){var a=uz;if(a<0&&dok.matches){a=li.findIndex(function(x){return x.classList.contains('akt')});if(a>=0&&!gor[a])a=-1}oyna(document.hidden?-1:a)}
li.forEach(function(x,i){x.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){uz=i;karar()}});x.addEventListener('pointerleave',function(){if(uz===i){uz=-1;karar()}})});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){e.forEach(function(a){gor[li.indexOf(a.target.parentNode)]=a.intersectionRatio>.6});karar()},{threshold:[0,.6,.61]});li.forEach(function(x){io.observe(x.querySelector('.tf'))});
 var mo=new MutationObserver(karar);li.forEach(function(x){mo.observe(x,{attributes:true,attributeFilter:['class']})})}
document.addEventListener('visibilitychange',karar);dok.addEventListener&&dok.addEventListener('change',karar);
})();

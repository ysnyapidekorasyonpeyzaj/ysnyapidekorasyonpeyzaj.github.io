/* "Bahçeme ne uyar?" testi v2. Bitki bilgileri: NC State Extension Gardener Plant Toolbox; evcil hayvan bilgisi: ASPCA ve NC State.
   s: güneş (3 tam, 2 yarı, 1 az) | z: dayandığı en soğuk USDA kuşağı | b: boy | r: rol (on, orta, arka, tirman) | p: evcil hayvan */
(function(){
var kok=document.getElementById('bahcem');if(!kok)return;var WA='905374995599';
var P=[
{n:'İngiliz Lavantası',g:'lavanta',s:[3,2],z:5,b:'30–60 cm',boy:.6,r:'on',a:{renk:1,koku:1,ari:1,yesil:1},saksi:1,su:1,bakim:1,hiz:2,kil:0,p:'dikkat',ip:'Su tutan ağır toprağı sevmez. Yılda bir kez budanması yeterli.'},
{n:'Zeytin Ağacı',g:'zeytin',s:[3],z:8,b:'6–9 m',boy:7,r:'arka',a:{agac:1,yesil:1},saksi:1,su:1,bakim:2,hiz:1,kil:0,p:'yok',ip:'Yavaş büyür. Hemen etki istiyorsanız yetişkin ağaç dikilmeli.'},
{n:'Biberiye',g:'biberiye',s:[3],z:8,b:'1,2–1,5 m',boy:1.3,r:'on',a:{koku:1,ari:1,yesil:1,renk:.4},saksi:1,su:1,bakim:2,hiz:2,kil:0,p:'guvenli',ip:'En sık hata fazla sulamadır. Toprak kurumadan sulamayın.'},
{n:'Oya Ağacı',g:'oya-agaci',s:[3],z:6,b:'2–9 m (çeşide göre)',boy:5,r:'arka',a:{renk:1,agac:1,cit:.5,ari:1},saksi:.4,su:1,bakim:2,hiz:3,kil:0,p:'guvenli',ip:'Kışın yaprağını döker. Temmuz–eylül arası çiçeklidir.'},
{n:'Alev Çalısı',g:'alev-calisi',s:[3,2],z:7,b:'3–6 m',boy:4,r:'arka',a:{cit:1,renk:.7,yesil:1},saksi:0,su:1,bakim:2,hiz:3,kil:0,p:'yok',ip:'Beyaz çiçeklerinin kokusu birçok kişiye ağır gelir. Kırmızı sürgünler için geç ilkbaharda budanır.'},
{n:'Zakkum',g:'zakkum',s:[3,2],z:8,b:'1,5–6 m',boy:3,r:'orta',a:{renk:1,cit:.8,koku:.5,ari:.5,yesil:1},saksi:.8,su:1,bakim:1,hiz:3,kil:0,p:'zehir',ip:'Bütün parçaları yüksek derecede zehirlidir; yutulursa ölümcül olabilir.'},
{n:'Limon Servi',g:'limon-servi',s:[3,2],z:7,b:'sütun formlu',boy:4,r:'orta',a:{cit:.8,koku:.7,yesil:1},saksi:0,su:1,bakim:2,hiz:3,kil:1,p:'yok',ip:'Yazı çok sıcak geçen yerlerde zorlanabilir. Öğle güneşinden korunan bir köşe seçin.'},
{n:'Taflan',g:'taflan',s:[3,2,1],z:6,b:'3–4,5 m',boy:3,r:'orta',a:{cit:1,yesil:1},saksi:0,su:1,bakim:1,hiz:2,kil:1,p:'dikkat',ip:'Sert budamaya dayanır. Sıcak bölgede öğleden sonra gölge ister. Çok miktarda yenirse zehirleyebilir.'},
{n:'Peyzaj Gülü',g:'gul',s:[3],z:0,b:'0,3–2,4 m (çeşide göre)',boy:1.1,r:'orta',a:{renk:1,koku:.7,cit:.3},saksi:.4,su:0,bakim:3,hiz:2,kil:0,p:'guvenli',ip:'Kış sonunda budanır, solan çiçekleri alınır. Dikenlidir.'},
{n:'Yıldız Yasemin',g:'yildiz-yasemin',s:[3,2],z:8,b:'1–6 m (sarılıcı)',boy:3,r:'tirman',a:{koku:1,ari:1,cit:.6,yesil:1,renk:.4},saksi:1,su:1,bakim:2,hiz:3,kil:0,p:'guvenli',ip:'Tırmanması için tel ya da pergola gerekir. Çiçekten sonra budanır.'}];
var E={bahce:'🏡',saksi:'🪴',duvar:'🧱',g3:'☀️',g2:'⛅',g1:'🌥️',k8:'🌤️',k7:'❄️',k5:'🧊',q:'🤷',iyi:'💧',kotu:'🌧️',cit:'🌳',renk:'🌸',koku:'👃',agac:'🌲',ari:'🐝',yesil:'🍃',b1:'😌',b2:'🙂',b3:'🧑‍🌾',hizli:'🚀',fark:'🐢',var_:'🐾',yok:'👍'};
var Q=[
{k:'yer',q:'Bitkileri nereye dikeceksiniz?',o:[['bahce','Bahçeye, toprağa'],['saksi','Balkon ya da terasa, saksıya'],['duvar','Duvar, çit ya da pergola dibine']]},
{k:'gunes',q:'O alan günde kaç saat doğrudan güneş alıyor?',o:[['3','6 saatten fazla','g3'],['2','2 ile 6 saat arası','g2'],['1','2 saatten az','g1']]},
{k:'kis',q:'Kışın en soğuk geceler nasıl geçer?',i:'Kahramanmaraş merkez ile yaylası arasında bile fark olur.',o:[['8','−10 °C altına pek inmez','k8'],['7','−10 ile −17 °C arası','k7'],['5','−17 °C altına iner','k5'],['0','Bilmiyorum','q']]},
{k:'toprak',q:'Yağmurdan sonra su ne oluyor?',atla:function(a){return a.yer==='saksi'},o:[['iyi','Hemen çekiliyor'],['kotu','Göllenip bekliyor'],['bilmem','Dikkat etmedim','q']]},
{k:'amac',q:'En çok ne istiyorsunuz?',i:'En fazla 3 seçim yapabilirsiniz.',cok:3,o:[['cit','Mahremiyet'],['renk','Renkli çiçek'],['koku','Güzel koku'],['agac','Gölge ya da gösterişli ağaç'],['ari','Arı ve kelebek'],['yesil','Kışın da yeşil kalsın']]},
{k:'bakim',q:'Bahçeye ne kadar vakit ayırırsınız?',o:[['1','Çok az, kendi hâline kalsın','b1'],['2','Ara sıra ilgilenirim','b2'],['3','Budamayı, uğraşmayı severim','b3']]},
{k:'hiz',q:'Sonucu ne kadar çabuk görmek istersiniz?',o:[['hizli','Bir an önce dolsun'],['fark','Acelem yok, yavaş büyüsün']]},
{k:'can',q:'Alana küçük çocuk ya da evcil hayvan giriyor mu?',o:[['var','Evet','var_'],['yok','Hayır']]}];
var A={},i=0,ek={},sahne,bar;
function sorular(){return Q.filter(function(q){return !(q.atla&&q.atla(A))})}
function el(h){sahne.innerHTML=h}
function goster(yon){var S=sorular();if(i>=S.length)return sonuc();var q=S[i];bar.style.width=(i/S.length*100)+'%';
 var h='<div class="bn-s '+(yon<0?'geri':'')+'"><small>Soru '+(i+1)+' / '+S.length+'</small><h3 tabindex="-1">'+q.q+'</h3>'+(q.i?'<p class="bn-i">'+q.i+'</p>':'')+'<div class="bn-o">'+q.o.map(function(o){var on=q.cok?(A[q.k]||[]).indexOf(o[0])>=0:A[q.k]===o[0];return '<button type="button" aria-pressed="'+on+'" data-v="'+o[0]+'"><i aria-hidden="true">'+(E[o[2]||o[0]]||'')+'</i>'+o[1]+'</button>'}).join('')+'</div><div class="bn-a">'+(i?'<button type="button" class="bn-g">‹ Geri</button>':'<span></span>')+(q.cok?'<button type="button" class="bn-d">Devam ›</button>':'')+'</div></div>';el(h);
 var D=sahne.querySelector('.bn-d');if(D)D.disabled=!(A[q.k]||[]).length;
 sahne.querySelectorAll('.bn-o button').forEach(function(b){b.onclick=function(){var v=b.dataset.v;
  if(q.cok){var l=A[q.k]=A[q.k]||[],x=l.indexOf(v);if(x>=0)l.splice(x,1);else if(l.length<q.cok)l.push(v);b.setAttribute('aria-pressed',l.indexOf(v)>=0);D.disabled=!l.length}
  else{A[q.k]=v;i++;goster(1)}}});
 if(D)D.onclick=function(){i++;goster(1)};var G=sahne.querySelector('.bn-g');if(G)G.onclick=function(){i--;goster(-1)};
 if(yon)sahne.querySelector('h3').focus({preventScroll:true})}
var AD={cit:'mahremiyet sağlar',renk:'renkli görünür',koku:'güzel kokar',agac:'ağaç formundadır',ari:'arı ve kelebek çeker',yesil:'kışın da yeşil kalır'};
function puan(p){var w=[],d=[],t=0,m=0,gun=+A.gunes,kis=+A.kis;
 if(A.can==='var'&&p.p==='zehir')return{ele:'zehirli olduğu için'};
 if(p.s.indexOf(gun)<0)return{ele:gun===1?'gölgede zayıf kaldığı için':'daha çok güneş istediği için'};
 if(kis&&p.z>kis)return{ele:'bu kadar soğuğa dayanmadığı için'};
 if(A.yer==='saksi'&&!p.saksi)return{ele:'saksıya uygun olduğunu doğrulayamadığımız için'};
 m+=A.amac.length*3;A.amac.forEach(function(k){var v=p.a[k]||0;t+=v*3;if(v>=.7)w.push(AD[k])});
 m+=2;if(gun===3||p.s.length>1){t+=2;w.push(gun===3?'güneşli yerinizi sever':gun===2?'yarım gün güneşle yetinir':'az ışıkta da yaşar')}
 m+=2;if(p.bakim<=+A.bakim){t+=2;if(p.bakim===1)w.push('az bakım ister')}else{t+=p.bakim-A.bakim===1?1:0;d.push('Ayırdığınız vakitten biraz fazla bakım ister.')}
 m+=1;if(A.hiz==='fark'||p.hiz===3){t+=1;if(A.hiz==='hizli')w.push('hızlı büyür')}else if(p.hiz===2)t+=.5;
 if(A.yer==='saksi'){m+=2;t+=p.saksi*2;if(p.saksi<.5)d.push('Saksı için bodur ya da minyatür çeşidi seçilmeli.')}
 if(A.yer==='duvar'){m+=3;if(p.r==='tirman'){t+=3;w.push('duvarı ve pergolayı sarar')}else if(p.a.cit>=.8)t+=1.5}
 if(A.toprak==='kotu'&&A.yer!=='saksi'){m+=1;if(p.kil){t+=1;w.push('ağır toprağa uyar')}}
 if(kis&&p.z&&p.z<kis)w.push('kışınıza rahat dayanır');
 if(kis&&!p.z)d.push('Soğuğa dayanımı çeşide göre değişir.');
 if(p.su&&+A.bakim===1)w.push('yerleşince kuraklığa dayanır');
 if(A.can==='var'){if(p.p==='guvenli')w.push('kedi ve köpek için zehirsiz listesinde');if(p.p==='dikkat')d.push('Yenirse çocukta ya da evcil hayvanda rahatsızlık yapabilir.');if(p.p==='yok')d.push('Evcil hayvan güvenliği için doğrulanmış bilgi bulamadık.')}
 else if(p.p==='zehir')d.push('Zehirlidir; misafir çocuk ve hayvanlara dikkat edin.');
 return{y:Math.max(35,Math.round(t/m*100)),w:w.slice(0,4),d:d}}
function kombin(L){var al=function(f){return L.filter(function(x){return f(x.p)&&!x._k})[0]},R=[];
 [['Arkada',function(p){return p.r==='arka'||p.r==='tirman'}],['Ortada',function(p){return p.r==='orta'}],['Önde',function(p){return p.r==='on'}]].forEach(function(r){var x=al(r[1]);if(x){x._k=1;R.push([r[0],x.p])}});return R.length>1?R:[]}
function etiket(k){var q=Q.filter(function(x){return x.k===k})[0],v=A[k];if(v===undefined)return'';return q.o.filter(function(o){return q.cok?v.indexOf(o[0])>=0:o[0]===v}).map(function(o){return o[1]}).join(', ')}
function sonuc(){bar.style.width='100%';var L=[],X=[];P.forEach(function(p){var r=puan(p);if(r.ele)X.push([p.n,r.ele]);else L.push({p:p,y:r.y,w:r.w,d:r.d})});L.sort(function(a,b){return b.y-a.y});var U=L.slice(0,4),K=A.yer==='saksi'?[]:kombin(L);
 var h='<div class="bn-s"><small>Sonuç</small><h3 tabindex="-1">'+(U.length?'Size en uygun bitki: '+U[0].p.n:'Katalogdaki bitkiler bu koşullara uymadı')+'</h3>';
 if(!U.length)h+='<p>Alanınız özel bir seçim istiyor. Cevaplarınızı bize gönderin, size uygun bitkileri birlikte bulalım.</p>';
 h+='<div class="bn-r">'+U.map(function(x,n){var p=x.p;return '<article style="--n:'+n+'"><div class="bn-f"><img src="img/k/bitki-'+p.g+'-1-genel.jpg" alt="" loading="lazy"><span class="bn-y" style="--y:'+x.y+'"><b>%'+x.y+'</b></span></div><div class="bn-t"><h4>'+(n+1)+'. '+p.n+'</h4><p class="bn-b">Boyu: '+p.b+'</p><ul>'+x.w.map(function(t){return '<li>'+t.charAt(0).toLocaleUpperCase('tr')+t.slice(1)+'</li>'}).join('')+'</ul><p class="bn-p"><b>Bilmeniz gereken:</b> '+p.ip+'</p>'+x.d.map(function(t){return '<p class="bn-u">⚠ '+t+'</p>'}).join('')+(window.bitkiAcAd?'<button type="button" class="bn-c" data-n="'+p.g+'">Fotoğraflarını aç</button>':'')+'</div></article>'}).join('')+'</div>';
 if(K.length){h+='<div class="bn-k"><h4>Birlikte nasıl dizilir?</h4><div class="bn-z">'+K.map(function(r,n){return '<figure style="--h:'+(r[1].r==='on'?46:r[1].r==='orta'?72:100)+'%;--n:'+n+'"><img src="img/k/bitki-'+r[1].g+'-1-genel.jpg" alt=""><figcaption><small>'+r[0]+'</small>'+r[1].n+'</figcaption></figure>'}).join('')+'</div><p>Uzun olan arkada, kısa olan önde durursa hepsi görünür.</p></div>'}
 if(A.toprak==='kotu')h+='<p class="bn-n"><b>Önce drenaj:</b> Suyun beklediği yerde bu bitkilerin çoğunun kökü çürür. Dikimden önce toprağın süzülmesi sağlanmalı.</p>';
 if(X.length)h+='<details class="bn-x"><summary>Neden diğerleri önerilmedi? ('+X.length+')</summary><ul>'+X.map(function(x){return '<li><b>'+x[0]+':</b> '+x[1]+'</li>'}).join('')+'</ul></details>';
 h+='<div class="bn-w"><label>Yaklaşık alan (m²)<input id="bnM" inputmode="numeric" maxlength="6" placeholder="Örnek: 80"></label><label>İl / ilçe<input id="bnI" maxlength="40" placeholder="Örnek: Onikişubat"></label></div><a class="btn bwa bn-wa" target="_blank" rel="noopener noreferrer">Sonucu WhatsApp\'tan gönder</a>';
 h+='<div class="bn-a"><button type="button" class="bn-g">‹ Cevabımı değiştir</button><button type="button" class="bn-t2">Baştan başla</button></div><p class="bn-m">Uyum puanı, cevaplarınızla bitki özelliklerinin karşılaştırılmasıdır; kesin seçim yerinde keşifle yapılır. Cevaplarınız kaydedilmez. Bitki bilgileri: NC State Extension; evcil hayvan bilgisi: ASPCA ve NC State Extension.</p></div>';el(h);
 var W=sahne.querySelector('.bn-wa'),yaz=function(){var s=['Merhaba, sitenizdeki "Bahçeme ne uyar?" testini yaptım.'];sorular().forEach(function(q){s.push('• '+({yer:'Yer',gunes:'Güneş',kis:'Kış',toprak:'Yağmur sonrası su',amac:'İsteğim',bakim:'Bakım',hiz:'Hız',can:'Çocuk/evcil hayvan'})[q.k]+': '+etiket(q.k))});
  if(U.length)s.push('Çıkan bitkiler: '+U.map(function(x){return x.p.n+' (%'+x.y+')'}).join(', '));var m=document.getElementById('bnM').value.trim(),l=document.getElementById('bnI').value.trim();if(m)s.push('Alan: '+m+' m²');if(l)s.push('Yer: '+l);s.push('Keşif ve teklif rica ediyorum.');W.href='https://wa.me/'+WA+'?text='+encodeURIComponent(s.join('\n'))};
 yaz();document.getElementById('bnM').oninput=document.getElementById('bnI').oninput=yaz;
 sahne.querySelector('.bn-g').onclick=function(){i=sorular().length-1;goster(-1)};sahne.querySelector('.bn-t2').onclick=function(){A={};i=0;goster(1);kok.scrollIntoView({block:'start'})};
 sahne.querySelectorAll('.bn-c').forEach(function(b){b.onclick=function(){window.bitkiAcAd(b.dataset.n)}});
 sahne.querySelector('h3').focus({preventScroll:true});var y=kok.querySelector('.bn').getBoundingClientRect().top;if(y<0)kok.querySelector('.bn').scrollIntoView({block:'start'})}
kok.querySelector('.bn').innerHTML='<div class="bn-l"><i></i></div><div class="bn-h"></div>';bar=kok.querySelector('.bn-l i');sahne=kok.querySelector('.bn-h');goster(0);
})();

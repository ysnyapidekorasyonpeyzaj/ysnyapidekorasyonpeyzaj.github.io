# Sürüm Notları

Her sürümün kayıt (commit) numarası yazılıdır. Eski bir sürüme bakmak için: depo sayfası → "Commits" → numaraya tıklayın.

## v3.3 — 02.01.2027
- Zakkum katalogdan ve "Bahçeme ne uyar?" testinden kaldırıldı
- Yönetim paneline "Ana ekran" bölümü: başlık, alt satır, küçük yazı ve kapak fotoğrafı değiştirilebilir
- Bulut, kuş, çiçek ve nilüfer sahneleri yumuşatıldı; galeride yaprak gölgesi kaldırıldı; güven şeridi hizalandı

## v3.2 — 02.01.2027
- Bitki bilgileri: zakkum, lavanta ve taflan zehir uyarıları; limon servi değerleri; testte su biriken toprak ve sert kış uyarısı; takvimde budama ve sulama düzeltmeleri
- Hizmet bölgesi Kahramanmaraş ili; vaatler yumuşatıldı; kapakta ön fiyat satırı, kartlarda "Bu iş için fiyat sor" (formda hizmeti seçer)
- WhatsApp düğmeleri azaltıldı; "Haftanın Bitkisi" balonu küçültülüp sağ alta alındı, açılış bilgi kartı kaldırıldı; telefonda teklif düğmesi ilk ekranda

## v3.1 — 24.12.2026
- Yeni fon müziği: "Zeytin Gölgesi" (Gemini ile üretildi, 1:45); ses seviyesi fon için düşürüldü, sondaki sessizlik kesildi

## v3.0 — 23.12.2026
- Hizmet kartları: anime kaldırıldı; 9 fotoğraf gerçekçi ışık, rüzgâr, su ve kamera hareketiyle canlanıyor, fareyi izliyor
- Bakım takvimi: çizimler yerine her aya özel gerçek bahçe fotoğrafı ve hava durumu (js/takvim-foto.js, img/t/)
- Hizmetler ve Hakkımızda arka planları yenilendi; yazının içinden geçen çizgiler kalktı
- İletişim formu sunucunun gerçek yanıtını gösteriyor; telefon ve boş alan kontrolü, 20 sn zaman aşımı
- Yazı tipleri siteden yükleniyor (Google'a istek yok); fotoğraflar küçültüldü; paylaşım görseli, 404 sayfası, "içeriğe geç" bağlantısı
- Bilgi kartı küçüldü ve sağ alta alındı; sayfa sonunda balon gizleniyor; altın rengi yazılar okunaklı tona çekildi
- Yönetim paneli: anahtar varsayılan olarak sekme kapanınca siliniyor, güvenlik kuralı (CSP), eksik bitki yayınlanamıyor, fotoğraf üzerine yazmadan önce soruyor
- KVKK metnine toplama yöntemi ve yurt dışı sunucu bilgisi, künyeye galeri görsellerinin temsili olduğu eklendi

## v2.8 — 23.12.2026
- "Bahçeme ne uyar?" sonucunda bitkinin üzerine gelince (telefonda dokununca) fotoğrafı büyür, genel → bahçede → yakından geçer, çevresine çiçek ve yaprak saçılır
- 16 yeni bitkinin bilgileri hazır (NC State Extension, ASPCA); fotoğrafları eklenince testte kendiliğinden görünür

## v2.7 — 23.12.2026
- 9 hizmet kartının tamamında (peyzaj + dekorasyon) anime animasyonu: fotoğraf fırça darbesiyle anime çizimine dönüyor ve canlanıyor (js/canli-foto.js, çizimler img/a/, maskeler img/m/)
- Bölümlere konusuna uygun hareketli arka planlar (js/arka-plan.js, js/arka-plan.css)
- Sağ altta "yukarı çık" oku

## v2.6 — 23.12.2026
- Peyzaj kartlarındaki çizimler kaldırıldı; artık fotoğrafların kendisi hareketleniyor (js/canli-foto.js, maskeler img/m/): tasarımda rüzgâr ve bulut gölgesi, uygulamada akşam olup ışıkların yanması, bakımda akan su ve sallanan bitkiler

## v2.5 — 23.12.2026
- Çiçek animasyonu yavaşlatıldı (1,8 sn → 3,8 sn); aynı anda yalnızca bir bitki oynar, üst üste binmez
- Fareyle hızlı geçişte tetiklenmez, bitkinin üzerinde kısa süre durunca başlar

## v2.4 — 23.12.2026
- "Bahçeme ne uyar?" testi eklendi: 8 soru, uyum puanı, nedenler, uyarılar, birlikte dizilim, WhatsApp'a hazır sonuç (js/bahcem.js, js/bahcem.css)
- Bakım takvimi: kart belirgin büyüyor, sahne açılıyor, karttan o aya özel kar, yaprak, çiçek, damla çıkıyor

## v2.3 — 23.12.2026
- Çalışma süreci bölümünde 4 adıma özel animasyon: konum ve ölçü, yazılan teklif, boya ve dikim, teslim ve sulama. Bilgisayarda sırayla, telefonda ortadaki kutu oynar.
- Haftanın Bitkisi bilgi kartı yalnızca sayfanın başında açılır, aşağı inince kapanır.

## v2.2 — 23.12.2026
- Bahçe bakım takvimi hareketli: her ayın kendi sahnesi var; bilgisayarda üzerine gelince büyüyüp oynar, telefonda yana kaydırılır ve ortaya gelen ay büyüyüp oynar (bulunulan aydan açılır)
- Haftanın Bitkisi balonu takvim ekrandayken gizlenir

## v2.1 — 23.12.2026
- Bitki kataloğu hilal biçiminde: üzerine gelinen bitki büyüyüp çiçek açar, ortada büyük fotoğrafı ve adı görünür
- Peyzaj kartlarında animasyon: tasarımda plan çizimi, uygulamada filizlenen çiçekler, bakımda çimen ve sulama (telefonda kart ekrana gelince)
- Arama görünürlüğü: başlık, açıklama, ana başlık ve SSS'ye Kahramanmaraş eklendi

## v2.0 — 23.12.2026
- Çiçek animasyonu: çiçek açılıyor, ardından bitkinin gerçek fotoğrafı büyüyerek geri geliyor; çizimler daha büyük
- Hata düzeltmesi: animasyondan sonra balonlardaki fotoğrafın beyaz kalması
- Taflan animasyonu Japon taflanına (Euonymus japonicus) göre düzeltildi: alacalı yapraklar
- "Yaprak arası güneş" arka planı: bitki kataloğu ve bakım takvimi (deneme; ekranda değilken durur)
- Telefonda bitki penceresi ve bilgi kartı küçültüldü

## v1.9 — 23.12.2026
- Çiçek animasyonu düzeltmeleri: telefonda dokununca önce çiçek açılıyor, bitki penceresi ~0,85 sn sonra açılıyor (önceden pencere animasyonu kapatıyordu)
- Ortadaki "Haftanın Bitkisi" balonunda da çiçek animasyonu; sayfa açıldıktan kısa süre sonra bir kez kendiliğinden açılıyor, üzerine gelince tekrar
- Bitki kataloğu ekrana gelince balonlar sırayla bir kez kendiliğinden çiçek açıyor (fark edilsin diye)
- Bilgi kartı, katalog ekrandayken açılmıyor (balonların üstünü kapatmasın)

## v1.8 — 23.12.2026 (performans ve düzeltmeler)
- Galeri ve bitki küçük resimleri artık gerçekten "ihtiyaç olunca" yükleniyor (açılışta ~1,2 MB daha az)
- Öncesi/Sonrası görselleri ekrana gelince yükleniyor (~680 KB daha az)
- Yatay logolar ve favicon küçültüldü (~150 KB daha az)
- Yerel görsel yüklenemezse artık internetten stok fotoğraf gösterilmiyor (işletme adı altında başkasının fotoğrafı görünmesin)
- robots.txt düzeltildi, site haritası tarihi güncellendi, kullanılmayan CSS silindi

## v1.7 — 23.12.2026
- Bitki kataloğu balonlarında çiçek açma animasyonu: fareyle üzerine gelince / telefonda dokununca her bitkinin kendi çiçeği açılıyor (lavanta başak, gül katmanlı taç, zakkum ve yıldız yasemin fırıldak, oya ağacı kıvrımlı salkım, taflan beyaz salkım, biberiye mavi çiçek ve iğne yaprak, zeytin küçük krem çiçek kümesi). Gösterişli çiçeği olmayan bitkilerde dürüst alternatif: alev çalısında kırmızı genç yapraklar açılıyor, limon servide altın sarısı yapraklar parlıyor.
- Hafif: kütüphane yok, ~2,6 KB; animasyon yalnızca ilk dokunuşta oluşturulur; "hareketi azalt" ayarında sadece yumuşak geçiş.

## v1.6 — 23.12.2026
- Fon müziği (audio/fon-muzigi.mp3, 60 sn kesintisiz döngü): kendiliğinden çalmaz; sol alttaki "Müzik" düğmesiyle yumuşak açılır/kapanır (ses %40), sekme arka plana geçince durur. Dosya yalnızca düğmeye basılınca yüklenir.
- Search Console doğrulama etiketi

## v1.5 — 23.12.2026
- Haftanın Bitkisi balonu sayfanın alt ortasına alındı, %50 büyütüldü; bilgi kartı 3 saniyede açılıyor
- Künye ve yasal uyarı penceresi (alt bilgide "Künye · KVKK Bilgilendirmesi"); künye bilgileri panelden doldurulur, boş alanlar görünmez
- Yönetim paneli: tam ekran fotoğraf önizleme, büyük Önceki/Sonraki/Kapat düğmeleri, resmin sağına/soluna dokunarak ve kaydırarak geçiş; Search Console ve İşletme Profili kısayolları; İletişim sekmesine künye alanları

## v1.4 — 23.12.2026
- Haftanın Bitkisi balonu: bitkinin adı balonda yazıyor (telefonda da), dikkat çeken kısa nabız efekti
- 5 saniye sonra açılan bilgi kartı (bitki adı, güneş/su, kısa bilgi, "Fotoğraflarını incele"); oturum başına bir kez
- Balon, bitki kataloğu ve iletişim bölümündeyken gizleniyor (formun önünü kapatmıyor)
- Menüye "Bitkiler" bağlantısı
- Yönetim paneli: fotoğrafa tıklayınca büyük önizleme (oklarla gezilebilir)

## v1.3 — 16.12.2026
- Yazı tipi: başlıklar Fraunces, metinler DM Sans
- Öncesi/Sonrası: kaydırma çizgili karşılaştırma (şu an "Örnek tasarım" etiketli temsili görsel)
- Haftanın Bitkisi: yatay balon şeridi + her bitki için 3 fotoğraflı kaydırmalı pencere (10 bitki, 30 fotoğraf)
- Hizmet kartlarına 4 yeni görsel; hizmetler artık data/site-data.json'dan yönetilebilir
- Müşteri yorumları bölümü (yayında yorum olunca kendiliğinden görünür)
- İletişim bilgileri ve çalışma saatleri panelden değiştirilebilir
- Yönetim paneli yenilendi: hizmetler, yorumlar, iletişim, kısayollar, çoklu fotoğraflı bitki editörü, öncesi/sonrası, galeri, fotoğraf yükleme (otomatik küçültme), yedek indirme
- Görseller web için küçültüldü (36 fotoğraf ≈ 7 MB)

## v1.1 — 16.12.2026
- Ay ay bahçe bakım takvimi bölümü (bulunulan ay otomatik işaretlenir)

## v1.0 — 16.12.2026 · kayıt `ae46a2a`
- Depo düzeni: fotoğraflar `img/`, logolar `logo/`, içerik verisi `data/site-data.json`
- İletişim: YouTube kanalı eklendi
- Galeri 3×2 eşit ızgara (kırpma sorunu giderildi)
- robots.txt ve sitemap.xml
- Teklif formu: e-posta + Google E-Tablolar kaydı (Google Apps Script) ve WhatsApp seçeneği; KVKK bilgilendirmesi
- Hizmet bölgesi: Türkiye geneli (SSS ve arama motoru bilgisi)
- SSS'ye 2 yeni soru
- "Haftanın Bitkisi" balonu (10 bitki; fotoğraflar eklenene kadar yaprak simgesi görünür)
- Yönetim paneli: `admin.html` (Haftanın Bitkisi, galeri, fotoğraf yükleme)

# YSN Yapı Dekorasyon ve Peyzaj — Web Sitesi

Peyzaj tasarım ve uygulama, bahçe bakımı, alçı, alçıpan, asma tavan, iç cephe, dış cephe mantolama, boya ve tadilat hizmetleri.

🌐 **Site:** https://ysnyapidekorasyonpeyzaj.github.io
📞 0537 499 55 99 · ✉️ ysnyapidekorasyonpeyzaj@gmail.com · 📷 [@ysnyapidekorasyonpeyzaj](https://www.instagram.com/ysnyapidekorasyonpeyzaj/) · ▶️ [YouTube](https://www.youtube.com/@ysnyapidekorasyonpeyzaj)

## Klasör yapısı

| Yol | İçerik |
|---|---|
| `index.html` | Ana sayfa (yayındaki tasarım) |
| `alternatif.html` | Alternatif tasarım önizlemesi (Google'da listelenmez) |
| `img/` | Sitedeki fotoğraflar |
| `logo/` | Logo dosyaları ve site simgesi (favicon) |

## Fotoğraf değiştirme

Yeni fotoğrafı `img/` klasörüne **aynı dosya adıyla** yükleyin; site otomatik güncellenir.

| Dosya | Sitedeki yeri |
|---|---|
| `ana.jpg` | Bahçe bakımı kartı, alternatif tasarımın giriş fotoğrafı |
| `asma-tavan.jpg`, `mantolama.jpg` | Giriş bölümündeki iki fotoğraf ve ilgili hizmet kartları |
| `alci.jpg`, `alcipan.jpg`, `ic-cephe.jpg`, `boya-tadilat.jpg` | Dekorasyon hizmet kartları |
| `galeri-1.jpg` … `galeri-6.jpg` | Galeri, Hakkımızda ve peyzaj kartları |

Logo değiştirmek için `logo/` klasörüne `logo-dikey.png`, `logo-yatay.png`, `logo-yatay-beyaz.png` adlarıyla yükleyin.

## Yönetim paneli
`https://ysnyapidekorasyonpeyzaj.github.io/admin.html` — Haftanın Bitkisi, hizmet kartları, öncesi/sonrası, müşteri yorumları, galeri, iletişim bilgileri ve fotoğraf yükleme. Giriş için yalnızca bu depoya yetkili bir GitHub anahtarı (fine-grained token, "Contents: Read and write") gerekir. Anahtarı kimseyle paylaşmayın.

İçerik verisi: `data/site-data.json` · Sürüm notları: `SURUMLER.md`

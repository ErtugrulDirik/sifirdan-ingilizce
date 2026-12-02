# 0'dan İngilizce

Alfabeden C2'ye, Türkçe anlatımla İngilizce: dilbilgisi, kelime, dinleme, okuma, yazma, konuşma ve telaffuz. Her ders 10–20 soruluk bir sınavla, her faz 40–60 soruluk bir faz sınavıyla biter.

**Siteyi oku:** deponun sağ üst köşesindeki *About* bölümünde yer alan bağlantı.

Bu depo serinin kaynağıdır. Dersler `src/content/docs/` klasöründe Markdown olarak durur; site bu dosyalardan [Starlight](https://starlight.astro.build) ile otomatik üretilir.

## Depo yapısı

```
astro.config.mjs                    Site ayarları ve menü
src/site.mjs                        GitHub kullanıcı adı ve depo adı (sadece burada)
src/fazlar.mjs                      Fazlar, seviyeler, kelime hedefleri, duraklar (ana sayfa buradan okur)
src/content/docs/index.mdx          Ana sayfa: seri hakkında ve proje yapısı
src/content/docs/faz-NN/            Her fazın dersleri (MM-ders-adi.md)
src/eklentiler/ingilizce-bloklar.mjs  ```dinle, ```kelime, ```yaz blokları ve - [x] sınav soruları
src/eklentiler/site-baglantilari.mjs  "/" ile başlayan bağlantılara site yolunu ekler
src/scripts/etkilesim.js            Seslendirme, sınav puanı, boşluk denetimi (tarayıcıda çalışır)
src/components/                     Seviye kutusu, proje yapısı, etkileşim yükleyici
src/assets/                         Logo ve görseller
src/styles/ozel.css                 Renkler, dinleme oynatıcısı, sınav ve tablo görünümü
public/ses/faz-NN/                  (İsteğe bağlı) gerçek ses kayıtları
DERS-SABLONU.md                     Yeni ders için başlangıç şablonu (bütün blokların örneği)
ROAD_MAP.md                         Müfredat: 13 faz, 180 ders (depoya gönderilmez)
.github/workflows/                  Otomatik yayın ayarı
```

## Yeni ders eklemek

1. `DERS-SABLONU.md` dosyasını `src/content/docs/faz-NN/MM-ders-adi.md` olarak kopyala (ör. `faz-01/03-sayilar.md`).
2. En üstteki `title` satırına dersin adını yaz (ör. `"1.3 Sayılar, yaş ve telefon numarası"`), `beceriler` satırını düzenle.
3. Dersi şablondaki bloklarla yaz:
   - ` ```dinle ` — dinleme oynatıcısı (konuşmacılar, Türkçesi, aksan, hız, metni gizle).
   - ` ```kelime ` — okunuşu, anlamı ve seslendirilen örnek cümlesiyle kelime tablosu.
   - ` ```yaz ` — boşluk doldurma; ` ```yaz dinle ` dikte.
   - `- [x]` / `- [ ]` — çoktan seçmeli soru; ardından gelen `>` alıntısı açıklama.
4. GitHub'a gönder. Menü ve ana sayfadaki proje yapısı kendiliğinden güncellenir; yeni bir fazın ilk dersiyse faz da menüde belirir.

## Seslendirme

Bütün İngilizce cümleler tarayıcının kendi sesleriyle (Web Speech API) seslendirilir; ses dosyası gerekmez. Okuyucu Amerikan ya da İngiliz aksanı ve üç hız arasında seçim yapar, seçimi bütün sayfalarda hatırlanır. En doğal sesler Chrome, Edge ve Safari'de; Linux'ta Firefox'un sesleri daha robotiktir.

Gerçek bir ses kaydı eklemek için dosyayı `public/ses/faz-NN/` altına koy ve bloğa yaz: ` ```dinle ses="/ses/faz-01/01-tanisma.mp3" `. O blokta seslendirme yerine kayıt çalınır, metin ve Türkçesi yine gösterilir.

## Bilgisayarında önizleme

1. [Node.js](https://nodejs.org) 22 veya üstünü kur.
2. Depo klasöründe bir kez `npm install`, sonra `npm run dev` çalıştır.
3. Terminaldeki adresi (http://localhost:4321/sifirdan-ingilizce/) aç. Dosyaları kaydettikçe sayfa kendiliğinden yenilenir.
4. `src/eklentiler/` altındaki bir eklentiyi değiştirdiysen Astro'nun içerik önbelleğini sil (`rm -rf .astro node_modules/.astro`); yoksa eski çıktı kullanılır.

## Yayına almak

1. GitHub'da `sifirdan-ingilizce` adında bir depo aç. Kullanıcı adın ya da depo adın farklıysa `src/site.mjs`'teki iki satırı değiştir.
2. Depoyu gönder: `git remote add origin https://github.com/<kullanıcı>/sifirdan-ingilizce.git` ve `git push -u origin main`.
3. Deponun **Settings → Pages** bölümünde **Source** olarak **GitHub Actions**'ı seç.
4. Bundan sonra `main`'e yapılan her gönderim siteyi derleyip yayınlar (`.github/workflows/yayinla.yml`).

## Katkı

Bir hata, yazım yanlışı ya da anlaşılmayan bir yer gördüysen her sayfanın altındaki "Sayfayı düzenle" bağlantısından değişiklik önerebilir ya da bir "issue" açabilirsin.

## Lisans

[Lisans seçimini buraya yaz. Öneri: ders metinleri için CC BY-SA 4.0, kodlar için MIT.]

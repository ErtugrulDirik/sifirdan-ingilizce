---
title: "N.M Dersin adı"
description: "Arama motorlarında görünecek bir cümlelik özet."
beceriler: [dilbilgisi, kelime, dinleme, sinav]
---

<!--
  Bu dosyayı src/content/docs/faz-NN/MM-ders-adi.md olarak kopyala.
  - Dosya adının başındaki MM (01, 02, ...) menüdeki sırayı belirler.
  - Menüdeki ad yukarıdaki "title" satırından gelir; sayfada ayrıca "# Başlık" yazma.
  - Faz klasörüne ilk dersi eklediğin anda faz menüde ve ana sayfadaki proje yapısında "yayında" olarak belirir.
  - beceriler: dilbilgisi, kelime, dinleme, okuma, yazma, konusma, telaffuz, sinav (başlığın altında rozet olur).
  - sure: 40 yazarsan "≈ 40 dk" görünür; yazmazsan metin uzunluğundan hesaplanır.
  - Bütün İngilizce bloklar aşağıda. Bir bloğu kullanmıyorsan sil.
-->

## Kavram

Türkçe anlatım. Yapının ne işe yaradığı, Türkçede nasıl söylendiği.

## Yapı

| Özne | Fiil | Örnek |
| --- | --- | --- |
| I | am | I am a student. |

## Örnekler

<!-- Her satır bir cümle. "|" sonrası Türkçesi (isteğe bağlı). "Ad:" ile başlarsa konuşmacı olur.
     Nitelikler: baslik="..."  aksan="en-GB" ya da "en-US" (yazılmazsa okuyucunun seçimi)
                 gizli (metin kapalı başlar: dinleme alıştırması için)
                 ses="/ses/faz-01/01.mp3" (gerçek ses kaydı varsa; public/ klasörüne koy)
     **kalın** ve *eğik* çalışır. -->

```dinle baslik="Örnek cümleler"
I **am** a student. | Ben bir öğrenciyim.
She **is** from Turkey. | O Türkiye'den.
```

```dinle baslik="Diyalog" gizli aksan="en-GB"
Anna: Hi, I'm Anna. | Selam, ben Anna.
Ben: Nice to meet you, Anna. | Tanıştığıma memnun oldum Anna.
```

:::caution[Türkçe tuzağı]
~~I student.~~ → **I am a student.** İngilizcede fiilsiz cümle olmaz.
:::

## Kelime

<!-- kelime | /okunuş/ | anlam | örnek cümle | örneğin Türkçesi
     "#" ile başlayan satır grup başlığı olur.
     Derslerdeki bütün ```kelime blokları derleme sırasında toplanır (src/kelimeler.mjs) ve
     "Kelime listesi ve Anki" sayfasında listelenir, Anki/CSV olarak indirilebilir.
     Kelimenin listeye girmesi için mutlaka bir ```kelime bloğunda olması gerekir (düz tablo sayılmaz). -->

```kelime
# Meslekler
teacher | /ˈtiː.tʃər/ | öğretmen | She is a teacher. | O bir öğretmen.
doctor | /ˈdɒk.tər/ | doktor | My father is a doctor. | Babam doktor.
```

## Alıştırma

<!-- Boşluk: {{doğru cevap|başka doğru cevap}}. " // " sonrası ipucu.
     "dinle" yazarsan her satırın başına 🔊 gelir: dikte için. -->

```yaz baslik="Boşlukları doldur"
I {{am|'m}} a student. // am / is / are
They {{are}} from Izmir.
```

```yaz baslik="Dikte: dinle ve yaz" dinle
She {{is}} a {{doctor}}.
```

Açık uçlu görevlerde (yazma, çeviri) cevap kapalı kutuda durur:

<details>
<summary>Model cevap</summary>

Cevap metni. (Cevabın içinde Markdown kullanabilmek için summary'den sonra bir boş satır bırak.)

</details>

## Sınav

<!-- Soru metni, ardından görev listesi: doğru seçenek [x], diğerleri [ ].
     Listenin hemen ardından gelen "> ..." alıntısı açıklamadır; cevap seçilince açılır.
     Sayfadaki her soru ve her boşluk sağ alttaki puan çubuğuna sayılır. -->

**1.** She ___ a teacher.

- [ ] am
- [x] is
- [ ] are

> *She* üçüncü tekil kişidir: *is*.

**2.** ___ you from Ankara?

- [ ] Is
- [ ] Am
- [x] Are

> *you* her zaman *are* alır, tekil de olsa çoğul da olsa.

:::tip[İpucu]
Kutular: note, tip, caution, danger. Köşeli parantez içi kutunun başlığıdır.
:::

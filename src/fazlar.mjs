// Fazlar ve duraklar. Hem menü (astro.config.mjs) hem ana sayfadaki proje yapısı buradan okur.
// ROAD_MAP.md ile aynı tutulmalı: bir fazın başlığı ya da ders sayısı değişirse burada da değiştir.
//
// - ad: menüde ve ana sayfada görünen faz adı
// - seviye: CEFR seviyesi (A1, A2, B1, B2, C1, C2)
// - hedef: faz bittiğinde öğrencinin yapabildiği şey (tek cümle, "-ebilirsin" ile)
// - dilbilgisi: fazın ana dilbilgisi konuları (kısa adlar)
// - kelime: faz sonunda ulaşılan toplam aktif kelime hedefi
// - konular: kelime ve dinleme temaları
// - ders: ROAD_MAP'te planlanan ders sayısı
export const FAZLAR = {
	0: {
		ad: 'Başlarken: sesler, alfabe ve yöntem',
		seviye: 'Ön A1',
		hedef: 'İngilizcenin seslerini tanır, harfleri heceler, IPA ile bir kelimenin okunuşunu sözlükten çözebilirsin.',
		dilbilgisi: ['Alfabe ve heceleme', 'IPA', 'Kelime vurgusu', 'Zayıf sesler ve bağlantı'],
		kelime: 100,
		konular: ['Sınıf dili', 'Hayatta kalma kalıpları', 'Selamlaşma'],
		ders: 6,
	},
	1: {
		ad: 'İlk adımlar',
		seviye: 'A1',
		hedef: 'Kendini ve aileni tanıtır, basit sorular sorup cevaplayabilirsin.',
		dilbilgisi: ['to be', 'Özne zamirleri', 'a / an', 'Çoğul isimler', 'this / that', 'İyelik sıfatları', "'s", 'Soru kelimeleri'],
		kelime: 400,
		konular: ['Sayılar', 'Ülkeler ve milliyetler', 'Aile', 'Meslekler', 'Renkler'],
		ders: 12,
	},
	2: {
		ad: 'Günlük hayat',
		seviye: 'A1',
		hedef: 'Günlük rutinini, evini ve sevdiklerini anlatır; markette ve kafede işini görebilirsin.',
		dilbilgisi: ['Present Simple', 'do / does', 'Sıklık zarfları', 'there is / are', 'some / any', 'Yer edatları', 'have got', 'can', 'Emir kipi', 'Sayılabilen / sayılamayan'],
		kelime: 800,
		konular: ['Saat ve günler', 'Rutinler', 'Ev', 'Yiyecek ve içecek', 'Alışveriş'],
		ders: 14,
	},
	3: {
		ad: 'Geçmiş ve şimdi',
		seviye: 'A2',
		hedef: 'Geçmişte olanları anlatır, şu an olanı betimler, kısa bir hikâye yazabilirsin.',
		dilbilgisi: ['was / were', 'Past Simple', 'Düzensiz fiiller', 'Present Continuous', 'Simple ve Continuous farkı', 'Nesne zamirleri', 'much / many / a few / a little'],
		kelime: 1200,
		konular: ['Hava durumu', 'Kıyafetler', 'Hafta sonu', 'Biyografiler', 'Duygular'],
		ders: 14,
	},
	4: {
		ad: 'Planlar, karşılaştırmalar, deneyimler',
		seviye: 'A2',
		hedef: 'Planlarını ve tahminlerini anlatır, şeyleri karşılaştırır, seyahatte yolunu bulabilirsin.',
		dilbilgisi: ['Comparative / Superlative', 'going to', 'will', 'Gelecek için Continuous', 'Present Perfect giriş', 'should / must / have to', '-ing ve to + fiil', 'Durum zarfları'],
		kelime: 1600,
		konular: ['Seyahat', 'Şehir ve ulaşım', 'Sağlık', 'Telefonda konuşmak', 'Davetler'],
		ders: 14,
	},
	5: {
		ad: 'Deneyimler ve hikâyeler',
		seviye: 'B1',
		hedef: 'Deneyimlerini ayrıntılı anlatır, fikrini gerekçesiyle savunur, radyo ve podcast takip edebilirsin.',
		dilbilgisi: ['Present Perfect (just, yet, for, since)', 'Present Perfect Continuous', 'Past Continuous', 'used to', 'Past Perfect', 'Zero ve First Conditional', 'Zaman bağlaçları'],
		kelime: 2100,
		konular: ['İş ve çalışma', 'Eğitim', '-ed / -ing sıfatlar', 'Phrasal verbs 1', 'Haberler'],
		ders: 16,
	},
	6: {
		ad: 'Koşullar, edilgen yapı ve aktarım',
		seviye: 'B1',
		hedef: 'Varsayımlar kurar, olayları edilgen yapıyla anlatır, birinin söylediğini aktarabilirsin.',
		dilbilgisi: ['Second Conditional', 'Çıkarım modalları', 'Passive (şimdi ve geçmiş)', 'Relative clauses', 'Reported Speech giriş', 'Question tags', 'Dolaylı sorular', 'too / enough', 'Artikeller'],
		kelime: 2700,
		konular: ['Medya', 'Teknoloji', 'Çevre', 'make / do', 'Kalıp eşleşmeler'],
		ders: 16,
	},
	7: {
		ad: 'Zamanların derinliği',
		seviye: 'B2',
		hedef: 'Bütün zamanları birbirine karıştırmadan kullanır, uzun bir makaleyi ve dersi anlayıp not alabilirsin.',
		dilbilgisi: ['Narrative tenses', 'Future Continuous / Perfect', 'Third ve Mixed Conditional', 'wish / if only', 'Bütün zamanlarda Passive', 'have something done', 'Reporting verbs', 'Participle clauses'],
		kelime: 3400,
		konular: ['Kelime türetme', 'Phrasal verbs 2', 'Deyimler 1', 'Bilim', 'Toplum'],
		ders: 18,
	},
	8: {
		ad: 'Akıcılık ve bağlantı',
		seviye: 'B2',
		hedef: 'Doğal hızda konuşmayı anlar, metinlerini bağlaçlarla akıcı kurar, resmî bir şikâyet ya da öneri yazabilirsin.',
		dilbilgisi: ['Geçmiş modallar (should have…)', 'Alışkanlık: would, keep', 'Bağlaçlar ve söylem belirleyicileri', 'İleri niceleyiciler', 'the more… the more', 'Vurgu yapıları'],
		kelime: 4000,
		konular: ['İş İngilizcesi', 'Para', 'Suç ve hukuk', 'Sağlık sistemi', 'Tonlama'],
		ders: 16,
	},
	9: {
		ad: 'Nüans ve üslup',
		seviye: 'C1',
		hedef: 'Aynı fikri farklı üsluplarla söyler, devrik ve vurgulu yapılarla metne ağırlık katabilirsin.',
		dilbilgisi: ['Inversion', 'Cleft sentences', 'İleri Passive (It is said…)', 'Ad yapma (nominalisation)', 'Eksiltme ve yerine koyma', 'İleri koşullar (Were I to…)', 'Subjunctive', 'Hedging'],
		kelime: 5000,
		konular: ['Akademik kelime listesi', 'Resmî / gündelik üslup', 'Deyimler 2', 'Çağrışım', 'Farklı aksanlar'],
		ders: 16,
	},
	10: {
		ad: 'Akademik ve profesyonel İngilizce',
		seviye: 'C1',
		hedef: 'Akademik makale okur ve yazar, sunum yapar, toplantıda ve iş görüşmesinde kendini savunabilirsin.',
		dilbilgisi: ['Akademik cümle yapıları', 'Alıntı ve atıf dili', 'Sunum dili', 'Müzakere dili', 'Resmî yazışma'],
		kelime: 6000,
		konular: ['Akademik kelime listesi 2', 'CV ve ön yazı', 'İş görüşmesi', 'Toplantılar', 'Ders dinleme ve not alma'],
		ders: 14,
	},
	11: {
		ad: 'Ustalık',
		seviye: 'C2',
		hedef: 'Dizi, film ve edebiyatı ince anlamlarıyla anlar; ironiyi, mizahı ve üslup farklarını yakalayabilirsin.',
		dilbilgisi: ['Mecaz ve deyimsel dil', 'İleri phrasal verbs', 'Yakın anlamlılar', 'Üslup bilimi', 'Çeviride nüans'],
		kelime: 8000,
		konular: ['Edebiyat', 'Şiir ve ritim', 'Argo', 'Mizah ve ironi', 'İngilizcenin çeşitleri'],
		ders: 14,
	},
	12: {
		ad: 'Sınavlar ve bitirme',
		seviye: 'C2',
		hedef: 'YDS, YÖKDİL, IELTS, TOEFL ve Cambridge sınavlarının formatını bilir, tam uzunlukta deneme sınavlarını çözebilirsin.',
		dilbilgisi: ['Sınav stratejileri', 'Zaman yönetimi', 'Soru tipleri'],
		kelime: 8000,
		konular: ['YDS / YÖKDİL', 'IELTS', 'TOEFL iBT', 'Cambridge', 'Bitirme projesi'],
		ders: 10,
	},
};

export const DURAKLAR = [
	{ ad: 'Temel', seviye: 'A1', fazlar: [0, 2], ozet: 'Kendini tanıtır, günlük işini görürsün.' },
	{ ad: 'Temel üstü', seviye: 'A2', fazlar: [3, 4], ozet: 'Geçmişi, planları ve deneyimleri anlatırsın.' },
	{ ad: 'Orta', seviye: 'B1', fazlar: [5, 6], ozet: 'Fikrini savunur, podcast takip edersin.' },
	{ ad: 'Orta üstü', seviye: 'B2', fazlar: [7, 8], ozet: 'Doğal hızda konuşmayı anlar, akıcı yazarsın.' },
	{ ad: 'İleri', seviye: 'C1', fazlar: [9, 10], ozet: 'Akademik ve profesyonel ortamda rahat edersin.' },
	{ ad: 'Ustalık', seviye: 'C2', fazlar: [11, 12], ozet: 'Dilin ince ayarlarına hâkim olursun.' },
];

export const TOPLAM_DERS = Object.values(FAZLAR).reduce((t, f) => t + f.ders, 0);

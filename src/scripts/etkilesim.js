// Derslerdeki etkileşimli öğeler: dinleme oynatıcısı, 🔊 butonları, çoktan seçmeli sorular,
// boşluk doldurma ve sayfanın puan çubuğu. Öğeler src/eklentiler/ingilizce-bloklar.mjs ile üretilir.
//
// Seslendirme tarayıcının kendi sesleriyle yapılır (Web Speech API); internet ve ses dosyası gerekmez.
// Aksan ve hız seçimi localStorage'da saklanır, bütün sayfalarda geçerlidir.

const AYAR = 'sifirdan-ingilizce:ses';
const ayarlar = { aksan: 'en-US', hiz: 1, ...JSON.parse(localStorage.getItem(AYAR) ?? '{}') };
const ayarKaydet = () => localStorage.setItem(AYAR, JSON.stringify(ayarlar));

// ── Seslendirme ─────────────────────────────────────────────────────────────

const konusabilir = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
let sesler = [];

function sesleriYukle() {
	sesler = konusabilir ? speechSynthesis.getVoices().filter((s) => /^en[-_]/i.test(s.lang)) : [];
}
if (konusabilir) {
	sesleriYukle();
	speechSynthesis.addEventListener?.('voiceschanged', sesleriYukle);
}

// Bir aksan için kullanılabilecek sesler; doğal/kaliteli sesler öne alınır.
function aksanSesleri(aksan) {
	const norm = (l) => l.replace('_', '-').toLowerCase();
	let liste = sesler.filter((s) => norm(s.lang) === aksan.toLowerCase());
	if (!liste.length) liste = sesler;
	const puan = (s) => (/(natural|neural|premium|enhanced|google|siri)/i.test(s.name) ? 0 : 1) + (s.localService ? 0 : 0.5);
	return [...liste].sort((a, b) => puan(a) - puan(b));
}

// konusmaciNo: diyalogda kaçıncı konuşmacı olduğu; farklı konuşmacılara farklı ses verilir.
function konus(metin, { aksan = ayarlar.aksan, hiz = ayarlar.hiz, konusmaciNo = 0 } = {}) {
	return new Promise((coz) => {
		if (!konusabilir) return coz();
		const s = new SpeechSynthesisUtterance(metin);
		const uygun = aksanSesleri(aksan);
		s.lang = aksan;
		s.rate = hiz;
		if (uygun.length) s.voice = uygun[konusmaciNo % uygun.length];
		// Tek ses varsa konuşmacıları perdeyle ayır.
		if (uygun.length < 2 && konusmaciNo % 2 === 1) s.pitch = 0.75;
		s.onend = s.onerror = () => coz();
		speechSynthesis.speak(s);
	});
}

function sustur() {
	if (konusabilir) speechSynthesis.cancel();
}

// ── 🔊 butonları ────────────────────────────────────────────────────────────

document.addEventListener('click', (olay) => {
	const buton = olay.target.closest?.('.seslendir');
	if (!buton) return;
	const kutu = buton.closest('.dinle');
	const aksan = kutu?.querySelector('.dinle-aksan')?.value ?? ayarlar.aksan;
	const hiz = Number(kutu?.querySelector('.dinle-hiz')?.value ?? ayarlar.hiz);
	sustur();
	konus(buton.dataset.metin, { aksan, hiz });
});

if (!konusabilir) {
	for (const b of document.querySelectorAll('.seslendir, .dinle-cal')) {
		b.disabled = true;
		b.title = 'Tarayıcın seslendirmeyi desteklemiyor';
	}
}

// ── Dinleme oynatıcısı ──────────────────────────────────────────────────────

for (const kutu of document.querySelectorAll('.dinle')) {
	const cal = kutu.querySelector('.dinle-cal');
	const dur = kutu.querySelector('.dinle-dur');
	const aksanSec = kutu.querySelector('.dinle-aksan');
	const hizSec = kutu.querySelector('.dinle-hiz');
	const metin = kutu.querySelector('.dinle-metin');
	const metinAc = kutu.querySelector('.dinle-metin-ac');
	const ceviriAc = kutu.querySelector('.dinle-ceviri-ac');
	const replikler = [...kutu.querySelectorAll('.dinle-metin > li')];
	let calisiyor = false;

	// Blokta aksan yazılmadıysa okuyucunun son seçimi geçerli.
	if (aksanSec) aksanSec.value = kutu.dataset.aksan ?? ayarlar.aksan;
	if (hizSec) hizSec.value = String(ayarlar.hiz);
	aksanSec?.addEventListener('change', () => {
		ayarlar.aksan = aksanSec.value;
		ayarKaydet();
	});
	hizSec?.addEventListener('change', () => {
		ayarlar.hiz = Number(hizSec.value);
		ayarKaydet();
	});

	const konusmacilar = [...new Set(replikler.map((r) => r.dataset.kim))];

	function bitir() {
		calisiyor = false;
		cal.hidden = false;
		dur.hidden = true;
		for (const r of replikler) r.classList.remove('konusuyor');
	}

	cal?.addEventListener('click', async () => {
		sustur();
		calisiyor = true;
		cal.hidden = true;
		dur.hidden = false;
		for (const r of replikler) {
			if (!calisiyor) break;
			r.classList.add('konusuyor');
			await konus(r.dataset.metin, {
				aksan: aksanSec.value,
				hiz: Number(hizSec.value),
				konusmaciNo: konusmacilar.indexOf(r.dataset.kim),
			});
			r.classList.remove('konusuyor');
			if (calisiyor) await new Promise((t) => setTimeout(t, 350));
		}
		bitir();
	});

	dur?.addEventListener('click', () => {
		calisiyor = false;
		sustur();
		bitir();
	});

	metinAc?.addEventListener('click', () => {
		metin.hidden = !metin.hidden;
		metinAc.textContent = metin.hidden ? 'Metni göster' : 'Metni gizle';
		metinAc.setAttribute('aria-expanded', String(!metin.hidden));
	});

	ceviriAc?.addEventListener('click', () => {
		const acik = ceviriAc.getAttribute('aria-expanded') === 'true';
		for (const tr of kutu.querySelectorAll('.dinle-tr')) tr.hidden = acik;
		if (!acik && metin.hidden) metinAc.click();
		ceviriAc.textContent = acik ? 'Türkçesini göster' : 'Türkçesini gizle';
		ceviriAc.setAttribute('aria-expanded', String(!acik));
	});
}

// ── Puan çubuğu ─────────────────────────────────────────────────────────────
// Sayfadaki her soru ve her boşluk bir puan. Durum: undefined (cevaplanmadı), true, false.

const durum = new Map();
const sorular = [...document.querySelectorAll('.soru-secenekler')];
const girdiler = [...document.querySelectorAll('.yaz-girdi')];
const toplam = sorular.length + girdiler.length;
let cubuk = null;

function puanGuncelle() {
	if (!cubuk) return;
	const degerler = [...durum.values()];
	const dogru = degerler.filter((d) => d === true).length;
	const cevaplanan = degerler.length;
	cubuk.querySelector('.puan-dogru').textContent = `${dogru} / ${toplam}`;
	cubuk.querySelector('.puan-alt').textContent =
		cevaplanan === toplam ? `Bitti · %${Math.round((100 * dogru) / toplam)}` : `${cevaplanan} cevaplandı`;
	cubuk.classList.toggle('puan-bitti', cevaplanan === toplam);
}

if (toplam > 0) {
	cubuk = document.createElement('div');
	cubuk.className = 'puan';
	cubuk.setAttribute('role', 'status');
	cubuk.innerHTML =
		'<span class="puan-etiket">Doğru</span><strong class="puan-dogru"></strong><span class="puan-alt"></span>' +
		'<button type="button" class="puan-sifirla" title="Bu sayfadaki bütün cevapları sil">Sıfırla</button>';
	document.body.append(cubuk);
	cubuk.querySelector('.puan-sifirla').addEventListener('click', sifirla);
	puanGuncelle();
}

// ── Çoktan seçmeli sorular ──────────────────────────────────────────────────

for (const soru of sorular) {
	const aciklama = soru.nextElementSibling?.classList.contains('soru-aciklama') ? soru.nextElementSibling : null;
	if (aciklama) aciklama.hidden = true;
	for (const li of soru.children) {
		li.tabIndex = 0;
		li.setAttribute('role', 'button');
		const sec = () => {
			if (durum.has(soru)) return;
			const dogruMu = li.dataset.dogru === 'evet';
			durum.set(soru, dogruMu);
			soru.classList.add('cevaplandi');
			li.classList.add(dogruMu ? 'dogru' : 'yanlis');
			for (const s of soru.children) if (s.dataset.dogru === 'evet') s.classList.add('dogru');
			if (aciklama) aciklama.hidden = false;
			puanGuncelle();
		};
		li.addEventListener('click', (olay) => {
			if (olay.target.closest('a, button')) return;
			sec();
		});
		li.addEventListener('keydown', (olay) => {
			if (olay.key === 'Enter' || olay.key === ' ') {
				olay.preventDefault();
				sec();
			}
		});
	}
}

// ── Boşluk doldurma ─────────────────────────────────────────────────────────

const normal = (s) =>
	s
		.toLowerCase()
		.replace(/[’‘`´]/g, "'")
		.replace(/,/g, ' ')
		.replace(/\s+/g, ' ')
		.trim()
		.replace(/[.!?;:]+$/g, '')
		.trim();

for (const kutu of document.querySelectorAll('.yaz')) {
	const kutuGirdileri = [...kutu.querySelectorAll('.yaz-girdi')];
	const sonuc = kutu.querySelector('.yaz-sonuc');

	function denetle() {
		let dogru = 0;
		for (const g of kutuGirdileri) {
			if (!g.value.trim()) {
				g.classList.remove('dogru', 'yanlis');
				continue;
			}
			const dogruMu = g.dataset.cevap.split('|').some((c) => normal(c) === normal(g.value));
			g.classList.toggle('dogru', dogruMu);
			g.classList.toggle('yanlis', !dogruMu);
			durum.set(g, dogruMu);
			if (dogruMu) dogru++;
		}
		sonuc.textContent = `${dogru} / ${kutuGirdileri.length} doğru`;
		puanGuncelle();
	}

	kutu.querySelector('.yaz-denetle').addEventListener('click', denetle);
	for (const g of kutuGirdileri) {
		g.addEventListener('keydown', (olay) => {
			if (olay.key === 'Enter') denetle();
		});
		g.addEventListener('input', () => g.classList.remove('dogru', 'yanlis'));
	}

	kutu.querySelector('.yaz-goster').addEventListener('click', () => {
		for (const g of kutuGirdileri) {
			// Gösterilen cevap puan getirmez; daha önce cevaplanmadıysa yanlış sayılır.
			if (durum.get(g) !== true) durum.set(g, false);
			g.value = g.dataset.cevap.split('|')[0];
			g.classList.remove('yanlis');
			g.classList.add('gosterildi');
		}
		sonuc.textContent = 'Cevaplar gösterildi';
		puanGuncelle();
	});
}

// ── Sıfırla ─────────────────────────────────────────────────────────────────

function sifirla() {
	durum.clear();
	for (const soru of sorular) {
		soru.classList.remove('cevaplandi');
		for (const li of soru.children) li.classList.remove('dogru', 'yanlis');
		const aciklama = soru.nextElementSibling;
		if (aciklama?.classList.contains('soru-aciklama')) aciklama.hidden = true;
	}
	for (const g of girdiler) {
		g.value = '';
		g.classList.remove('dogru', 'yanlis', 'gosterildi');
	}
	for (const s of document.querySelectorAll('.yaz-sonuc')) s.textContent = '';
	puanGuncelle();
}

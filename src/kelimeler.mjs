// Bütün derslerdeki ```kelime bloklarını derleme sırasında toplar.
// Kelime listesi sayfası (src/content/docs/kelime-listesi.mdx) ve kelimeler.json uç noktası buradan okur.
// Ayrıştırma kuralları src/eklentiler/ingilizce-bloklar.mjs içindeki kelime() ile aynıdır:
//   kelime | /okunuş/ | anlam | örnek cümle | örneğin Türkçesi
//   # Grup başlığı
import { BASE } from './site.mjs';

const dosyalar = import.meta.glob('/src/content/docs/faz-*/*.{md,mdx}', {
	query: '?raw',
	import: 'default',
	eager: true,
});

// **kalın** ve *eğik* işaretlerini kaldırır.
const duz = (metin) => metin.replace(/\*\*(.+?)\*\*|\*(.+?)\*/g, '$1$2').trim();

function baslikOku(icerik) {
	const m = /^title:\s*(?:"((?:[^"\\]|\\.)*)"|'([^']*)'|(.+))\s*$/m.exec(icerik);
	return (m?.[1] ?? m?.[2] ?? m?.[3] ?? '').replace(/\\"/g, '"').trim();
}

function dersKelimeleri(icerik) {
	const satirlar = icerik.split('\n');
	const sonuc = [];
	let blokta = false;
	let grup = '';
	for (const ham of satirlar) {
		const satir = ham.trim();
		if (!blokta) {
			if (/^```kelime\b/.test(satir)) {
				blokta = true;
				grup = '';
			}
			continue;
		}
		if (/^```\s*$/.test(satir)) {
			blokta = false;
			continue;
		}
		if (!satir) continue;
		if (satir.startsWith('#')) {
			grup = satir.replace(/^#+\s*/, '');
			continue;
		}
		const [soz = '', okunus = '', anlam = '', ornek = '', ceviri = ''] = satir.split('|').map((s) => s.trim());
		if (!soz) continue;
		sonuc.push({ k: duz(soz), o: okunus, a: duz(anlam), e: duz(ornek), t: duz(ceviri), g: grup });
	}
	return sonuc;
}

let onbellek;

// Her kelime: { k: kelime, o: okunuş, a: anlam, e: örnek, t: örneğin Türkçesi, g: grup,
//               f: faz no, d: ders no ("7.3"), b: ders başlığı, s: ders kimliği, u: ders adresi }
export function kelimeleriTopla() {
	if (onbellek) return onbellek;
	const kelimeler = [];
	const dersler = [];
	const anahtarlar = Object.keys(dosyalar).sort();
	for (const yol of anahtarlar) {
		const m = /\/docs\/(faz-(\d{2})\/([^/]+))\.mdx?$/.exec(yol);
		if (!m) continue;
		const [, kimlik, fazNo, dosyaAdi] = m;
		if (dosyaAdi.startsWith('_')) continue;
		const icerik = dosyalar[yol];
		const baslik = baslikOku(icerik);
		const dersNo = /^(\d+\.\d+)/.exec(baslik)?.[1] ?? '';
		const liste = dersKelimeleri(icerik);
		if (!liste.length) continue;
		const ders = {
			f: Number(fazNo),
			d: dersNo,
			b: baslik,
			s: kimlik,
			u: `${BASE}/${kimlik}/`,
		};
		dersler.push({ ...ders, n: liste.length });
		for (const k of liste) kelimeler.push({ ...k, ...ders });
	}
	onbellek = { kelimeler, dersler };
	return onbellek;
}

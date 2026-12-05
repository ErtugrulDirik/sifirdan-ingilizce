// Ders metinlerindeki İngilizceye özel blokları sayfa öğelerine çevirir.
// Kullanımı DERS-SABLONU.md'de; tıklama, seslendirme ve puanlama src/scripts/etkilesim.js'te.
//
//   ```dinle baslik="Kafede" aksan="en-GB" gizli      → dinleme oynatıcısı (konuşmacı: metin | Türkçesi)
//   ```kelime                                         → seslendirilebilir kelime tablosu
//   ```yaz dinle                                      → boşluk doldurma / dikte ({{cevap|diğer cevap}})
//   - [ ] yanlış  - [x] doğru                         → çoktan seçmeli sınav sorusu (ardından gelen > alıntı açıklamadır)
//
// Öğeler hast olarak üretilir (ham HTML değil); bu sayede hem .md hem .mdx dosyalarında çalışır.
import { BASE } from '../site.mjs';

// ── Küçük yardımcılar ───────────────────────────────────────────────────────

function h(tagName, properties = {}, ...cocuklar) {
	const children = cocuklar.flat(Infinity).filter((c) => c !== null && c !== undefined && c !== false);
	return {
		type: 'element',
		tagName,
		properties,
		children: children.map((c) => (typeof c === 'string' ? { type: 'text', value: c } : c)),
	};
}

// Satır içi: **kalın** ve *eğik*. Başka Markdown işlenmez.
function bicim(metin) {
	const parcalar = [];
	const desen = /\*\*(.+?)\*\*|\*(.+?)\*/g;
	let son = 0;
	for (const m of metin.matchAll(desen)) {
		if (m.index > son) parcalar.push(metin.slice(son, m.index));
		parcalar.push(m[1] !== undefined ? h('strong', {}, m[1]) : h('em', {}, m[2]));
		son = m.index + m[0].length;
	}
	if (son < metin.length) parcalar.push(metin.slice(son));
	return parcalar;
}

const duz = (metin) => metin.replace(/\*\*(.+?)\*\*|\*(.+?)\*/g, '$1$2');

// ```dinle baslik="Kafede sipariş" aksan="en-GB" gizli
function nitelikler(meta) {
	const sonuc = {};
	for (const m of (meta ?? '').matchAll(/([A-Za-z_-]+)(?:=(?:"([^"]*)"|(\S+)))?/g)) {
		sonuc[m[1]] = m[2] ?? m[3] ?? true;
	}
	return sonuc;
}

function satirlar(deger) {
	return deger
		.split('\n')
		.map((s) => s.trim())
		.filter(Boolean);
}

// Hoparlör simgesi (emoji yerine SVG: her sistemde aynı görünür).
const hoparlor = () =>
	h(
		'svg',
		{ viewBox: '0 0 24 24', width: 15, height: 15, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', ariaHidden: 'true' },
		h('path', { d: 'M11 5 6 9H2v6h4l5 4z', fill: 'currentColor' }),
		h('path', { d: 'M15.5 8.5a5 5 0 0 1 0 7' }),
		h('path', { d: 'M19 5a10 10 0 0 1 0 14' }),
	);

const sesButonu = (metin, etiket = 'Dinle') =>
	h('button', { type: 'button', className: ['seslendir'], dataMetin: duz(metin), ariaLabel: `${etiket}: ${duz(metin)}`, title: etiket }, hoparlor());

function kokYolu(yol) {
	return typeof yol === 'string' && yol.startsWith('/') && !yol.startsWith(BASE + '/') ? BASE + yol : yol;
}

// ── ```dinle ────────────────────────────────────────────────────────────────

function dinle(dugum) {
	const n = nitelikler(dugum.meta);
	// aksan yazılmazsa okuyucunun son seçtiği aksan kullanılır (etkilesim.js).
	const sabitAksan = n.aksan === 'en-GB' || n.aksan === 'en-US' ? n.aksan : undefined;
	const aksan = sabitAksan ?? 'en-US';
	const replikler = satirlar(dugum.value).map((satir) => {
		const [en, tr] = satir.split(/\s+\|\s+/);
		const m = /^([^:\d]{1,24}):\s+(.+)$/.exec(en);
		return m ? { kim: m[1].trim(), en: m[2], tr } : { kim: '', en, tr };
	});
	const ceviriVar = replikler.some((r) => r.tr);
	const gizli = n.gizli === true;
	const ses = n.ses ? kokYolu(n.ses) : null;

	const secim = (sinif, etiket, secenekler, secili) =>
		h(
			'label',
			{ className: ['dinle-secim'] },
			etiket,
			h(
				'select',
				{ className: [sinif] },
				secenekler.map(([deger, ad]) => h('option', { value: deger, selected: deger === secili }, ad)),
			),
		);

	return h(
		'figure',
		{ className: ['dinle'], dataAksan: sabitAksan },
		h('figcaption', { className: ['dinle-baslik'] }, h('span', { ariaHidden: 'true' }, '🎧'), ' ', n.baslik ?? 'Dinle'),
		ses && h('audio', { controls: true, preload: 'none', src: ses, className: ['dinle-dosya'] }),
		h(
			'div',
			{ className: ['dinle-kontrol'] },
			!ses && h('button', { type: 'button', className: ['dinle-cal'] }, '▶ Dinle'),
			!ses && h('button', { type: 'button', className: ['dinle-dur'], hidden: true }, '■ Durdur'),
			!ses && secim('dinle-aksan', 'Aksan', [['en-US', 'Amerikan'], ['en-GB', 'İngiliz']], aksan),
			!ses && secim('dinle-hiz', 'Hız', [['0.7', 'Yavaş'], ['0.85', 'Orta'], ['1', 'Normal']], '1'),
			h('button', { type: 'button', className: ['dinle-metin-ac'], ariaExpanded: String(!gizli) }, gizli ? 'Metni göster' : 'Metni gizle'),
			ceviriVar && h('button', { type: 'button', className: ['dinle-ceviri-ac'], ariaExpanded: 'false' }, 'Türkçesini göster'),
		),
		h(
			'ol',
			{ className: ['dinle-metin'], hidden: gizli },
			replikler.map((r) =>
				h(
					'li',
					{ dataKim: r.kim, dataMetin: duz(r.en) },
					r.kim && h('b', { className: ['dinle-kim'] }, r.kim),
					h(
						'span',
						{ className: ['dinle-satir'] },
						h('span', { className: ['dinle-en'], lang: 'en' }, bicim(r.en)),
						r.tr && h('span', { className: ['dinle-tr'], hidden: true }, bicim(r.tr)),
					),
					!ses && sesButonu(r.en, 'Bu cümleyi dinle'),
				),
			),
		),
	);
}

// ── ```kelime ───────────────────────────────────────────────────────────────
// kelime | /okunuş/ | anlam | örnek cümle | örneğin Türkçesi
// # Grup başlığı

function kelime(dugum, kimlik) {
	const n = nitelikler(dugum.meta);
	const govde = satirlar(dugum.value).map((satir) => {
		if (satir.startsWith('#')) {
			return h('tr', { className: ['kelime-grup'] }, h('th', { colSpan: 4, scope: 'colgroup' }, satir.replace(/^#+\s*/, '')));
		}
		const [soz = '', okunus = '', anlam = '', ornek = '', ceviri = ''] = satir.split('|').map((s) => s.trim());
		return h(
			'tr',
			{},
			h('td', { className: ['kelime-soz'] }, h('span', { lang: 'en' }, bicim(soz)), ' ', sesButonu(soz)),
			h('td', { className: ['kelime-okunus'] }, okunus),
			h('td', { className: ['kelime-anlam'] }, bicim(anlam)),
			h(
				'td',
				{ className: ['kelime-ornek'] },
				ornek && [h('span', { lang: 'en' }, bicim(ornek)), ' ', sesButonu(ornek)],
				ceviri && h('small', {}, bicim(ceviri)),
			),
		);
	});
	return h(
		'div',
		{ className: ['kelime-kutusu'] },
		n.baslik && h('p', { className: ['kelime-baslik'] }, n.baslik),
		h(
			'table',
			{ className: ['kelime-tablosu'] },
			h('thead', {}, h('tr', {}, ['Kelime', 'Okunuş', 'Anlam', 'Örnek'].map((b) => h('th', { scope: 'col' }, b)))),
			h('tbody', {}, govde),
		),
		// Ders sayfalarında: bu dersin kelimelerini kelime listesi sayfasında seçili açan bağlantı.
		kimlik &&
			h(
				'p',
				{ className: ['kelime-anki'] },
				h('a', { href: `${BASE}/kelime-listesi/?ders=${kimlik}` }, "Bu dersin kelimelerini listele ve Anki'ye aktar →"),
			),
	);
}

// ── ```yaz ──────────────────────────────────────────────────────────────────
// She {{is}} a teacher. // ipucu
// Ben öğrenciyim. → {{I am a student.|I'm a student.}}

function yaz(dugum) {
	const n = nitelikler(dugum.meta);
	const sorular = satirlar(dugum.value).map((satir) => {
		const [govde, ipucu] = satir.split(/\s+\/\/\s+/);
		const parcalar = [];
		let son = 0;
		let tam = '';
		for (const m of govde.matchAll(/\{\{(.+?)\}\}/g)) {
			const onceki = govde.slice(son, m.index);
			const cevaplar = m[1].split('|').map((c) => c.trim());
			parcalar.push(...bicim(onceki));
			parcalar.push(
				h('input', {
					type: 'text',
					className: ['yaz-girdi'],
					dataCevap: cevaplar.join('|'),
					size: Math.max(4, Math.max(...cevaplar.map((c) => c.length)) + 1),
					autoComplete: 'off',
					autoCapitalize: 'off',
					spellCheck: 'false',
					ariaLabel: 'Boşluğa yaz',
				}),
			);
			tam += duz(onceki) + cevaplar[0];
			son = m.index + m[0].length;
		}
		parcalar.push(...bicim(govde.slice(son)));
		tam += duz(govde.slice(son));
		return h(
			'li',
			{},
			n.dinle && sesButonu(tam.replace(/^.*?(→|=>)\s*/, ''), 'Cümleyi dinle'),
			h('span', { className: ['yaz-cumle'] }, parcalar),
			ipucu && h('small', { className: ['yaz-ipucu'] }, bicim(ipucu)),
		);
	});
	return h(
		'div',
		{ className: ['yaz'], dataDikte: n.dinle ? 'evet' : undefined },
		n.baslik && h('p', { className: ['yaz-baslik'] }, n.baslik),
		h('ol', {}, sorular),
		h(
			'div',
			{ className: ['yaz-kontrol'] },
			h('button', { type: 'button', className: ['yaz-denetle'] }, 'Kontrol et'),
			h('button', { type: 'button', className: ['yaz-goster'] }, 'Cevapları göster'),
			h('span', { className: ['yaz-sonuc'], ariaLive: 'polite' }),
		),
	);
}

const BLOKLAR = { dinle, kelime, yaz };

// ── - [x] sınav soruları ────────────────────────────────────────────────────

function hOzellik(dugum, ek) {
	dugum.data = dugum.data ?? {};
	dugum.data.hProperties = { ...(dugum.data.hProperties ?? {}), ...ek };
}

function sinavListesi(liste) {
	return (
		liste.type === 'list' &&
		liste.children.length > 1 &&
		liste.children.every((li) => typeof li.checked === 'boolean') &&
		liste.children.some((li) => li.checked)
	);
}

function gez(dugum, kimlik) {
	const cocuklar = dugum.children;
	if (!cocuklar) return;
	for (let i = 0; i < cocuklar.length; i++) {
		const c = cocuklar[i];
		if (c.type === 'code' && BLOKLAR[c.lang]) {
			const hast = BLOKLAR[c.lang](c, kimlik);
			cocuklar[i] = { type: 'paragraph', children: [], data: { hName: hast.tagName, hProperties: hast.properties, hChildren: hast.children } };
		} else if (sinavListesi(c)) {
			hOzellik(c, { className: ['soru-secenekler'] });
			for (const li of c.children) {
				hOzellik(li, { dataDogru: li.checked ? 'evet' : 'hayir' });
				li.checked = null;
			}
			const sonraki = cocuklar[i + 1];
			if (sonraki?.type === 'blockquote') hOzellik(sonraki, { className: ['soru-aciklama'] });
		} else {
			gez(c, kimlik);
		}
	}
}

// Ders dosyasının yolundan kimliğini çıkarır: .../docs/faz-07/03-ders.md → faz-07/03-ders
function dersKimligi(dosya) {
	const yol = (dosya?.path ?? dosya?.history?.[0] ?? '').replace(/\\/g, '/');
	return /\/docs\/(faz-\d{2}\/[^/]+)\.mdx?$/.exec(yol)?.[1];
}

export default function ingilizceBloklar() {
	return (agac, dosya) => gez(agac, dersKimligi(dosya));
}

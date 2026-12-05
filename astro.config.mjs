// @ts-check
import { readdirSync, existsSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import { FAZLAR } from './src/fazlar.mjs';
import { SITE, BASE, DEPO_URL } from './src/site.mjs';
import siteBaglantilari from './src/eklentiler/site-baglantilari.mjs';
import ingilizceBloklar from './src/eklentiler/ingilizce-bloklar.mjs';

// GitHub kullanıcı adı ve depo adı src/site.mjs dosyasında.

// src/content/docs/faz-NN klasörlerini tarar; içinde ders olan her faz menüye eklenir.
// Fazın içindeki dersler dosya adına göre (01-, 02-, ...) sıralanır ve kendiliğinden listelenir.
function fazMenusu() {
	const kok = new URL('./src/content/docs/', import.meta.url);
	if (!existsSync(kok)) return [];
	return readdirSync(kok, { withFileTypes: true })
		.filter((g) => g.isDirectory() && /^faz-\d{2}$/.test(g.name))
		.filter((g) =>
			readdirSync(new URL(`${g.name}/`, kok)).some((f) => /^[^_].*\.mdx?$/.test(f)),
		)
		.sort((a, b) => a.name.localeCompare(b.name))
		.map((g) => {
			const no = Number(g.name.slice(4));
			const faz = FAZLAR[no];
			return {
				label: faz ? `Faz ${no} — ${faz.ad}` : `Faz ${no}`,
				badge: faz ? { text: faz.seviye, variant: 'tip' } : undefined,
				collapsed: no > 0,
				items: [{ autogenerate: { directory: g.name } }],
			};
		});
}

export default defineConfig({
	site: SITE,
	base: BASE,
	markdown: {
		// ingilizceBloklar: ```dinle, ```kelime, ```yaz blokları ve - [x] sınav soruları (bkz. DERS-SABLONU.md)
		processor: unified({ remarkPlugins: [siteBaglantilari, ingilizceBloklar] }),
	},
	integrations: [
		starlight({
			title: "0'dan İngilizce",
			description: 'Türkçe anlatımla, sıfırdan C2 seviyesine İngilizce: dilbilgisi, kelime, dinleme, okuma, yazma ve konuşma.',
			logo: { src: './src/assets/logo.svg' },
			favicon: '/favicon.svg',
			defaultLocale: 'root',
			locales: { root: { label: 'Türkçe', lang: 'tr' } },
			social: [{ icon: 'github', label: 'GitHub', href: DEPO_URL }],
			editLink: { baseUrl: `${DEPO_URL}/edit/main/` },
			lastUpdated: true,
			routeMiddleware: './src/eklentiler/rota-ara-katmani.mjs',
			customCss: ['./src/styles/ozel.css'],
			// Derslerin başlığının altına seviye kutusunu ve etkileşim betiğini (dinleme, sınav) ekler.
			components: { PageTitle: './src/components/SayfaBasligi.astro' },
			sidebar: [
				{ label: 'Bu seri hakkında', link: '/' },
				{ label: 'Kelime listesi ve Anki', link: '/kelime-listesi/' },
				...fazMenusu(),
			],
		}),
	],
});

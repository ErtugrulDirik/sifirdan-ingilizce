// Bütün derslerin kelimeleri tek bir JSON dosyası olarak: /kelimeler.json
// Kelime listesi sayfası bu dosyayı tarayıcıda yükler (bkz. src/components/KelimeListesi.astro).
import { kelimeleriTopla } from '../kelimeler.mjs';

export function GET() {
	return new Response(JSON.stringify(kelimeleriTopla()), {
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	});
}

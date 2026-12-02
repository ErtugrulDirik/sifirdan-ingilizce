import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

// Dersin hangi becerileri çalıştırdığı. Başlığın altındaki kutuda rozet olarak görünür.
export const BECERILER = [
	'dilbilgisi',
	'kelime',
	'dinleme',
	'okuma',
	'yazma',
	'konusma',
	'telaffuz',
	'sinav',
] as const;

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: z.object({
				beceriler: z.array(z.enum(BECERILER)).optional(),
				// Dersin tahmini çalışma süresi (dakika). Yazılmazsa metin uzunluğundan hesaplanır.
				sure: z.number().optional(),
			}),
		}),
	}),
};

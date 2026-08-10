import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const stories = defineCollection({
	loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/stories' }),
	schema: z.object({
		title: z.string(),
		source: z.string(),
		url: z.string(),
		why_read: z.string().optional(),
		authors: z.array(z.string()).default([]),
		image: z.string().optional(),
		interest_score: z.number().optional(),
		comments: z.string().optional(),
		section: z.string().optional(),
		depth_score: z.number().optional(),
		novelty_score: z.number().optional(),
		utility_score: z.number().optional(),
	}),
});

export const collections = { stories };

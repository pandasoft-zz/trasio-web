import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Guide pages: src/content/guide/<lang>/<slug>.md. The same slug in every
// language is the same page.
const guide = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guide' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
  }),
});

// Feature pages: src/content/features/<lang>/<slug>.md, one page per thing
// Trasio does (why and what). The guide says how. `hero` is the big image
// at the top; a file named cut-*.png is a cut-out with no frame.
const features = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/features' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      eyebrow: z.string(),
      description: z.string(),
      order: z.number(),
      // The group on the list of features.
      group: z.enum(['plan', 'transport', 'trip', 'share']),
      hero: image(),
      heroAlt: z.string(),
      // A short looping clip for the top: public/clips/<clip>.mp4 and .jpg
      // (scripts/clips/). `phone` is a portrait clip of the Android app.
      clip: z.string().optional(),
      clipPhone: z.boolean().default(false),
      // Slug of the guide page with the steps.
      guide: z.string(),
    }),
});

// Legal texts: src/content/legal/<lang>/<doc>/<valid-from>.md, one file per
// version (ADR 002). A published version never changes; a change is a new
// file. `changes` says in a few points what is new against the version
// before.
const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    validFrom: z.coerce.date(),
    draft: z.boolean().default(false),
    changes: z.array(z.string()).min(1),
  }),
});

export const collections = { guide, features, legal };

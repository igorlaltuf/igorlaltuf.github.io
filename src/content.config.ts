import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Texto nos dois idiomas, lado a lado. Quando o texto não muda entre os
// idiomas (título de artigo, nome de evento), basta uma string.
const bilingual = z.object({ pt: z.string(), en: z.string() });
const text = z.union([z.string(), bilingual]);
// Aceita endereço completo ou caminho interno do site (começando com /).
const links = z
  .array(z.object({ label: text, url: z.union([z.url(), z.string().startsWith('/')]) }))
  .default([]);

const projects = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/projects' }),
  schema: z.object({
    // Grupo em que o card aparece na página de projetos.
    group: z.enum(['r-package', 'app']),
    title: bilingual,
    summary: bilingual,
    role: bilingual,
    context: bilingual,
    // Logo hexagonal do pacote, em public/img/hex/.
    logo: z.string().optional(),
    period: z.string(),
    stack: z.array(z.string()).default([]),
    links,
    order: z.number(),
  }),
});

const publications = defineCollection({
  loader: file('./src/content/publications.yaml'),
  schema: z.object({
    type: z.enum(['article', 'chapter', 'thesis', 'working-paper', 'report', 'media']),
    year: z.number(),
    authors: z.string(),
    title: z.string(),
    venue: text,
    note: bilingual.optional(),
    // Resumo curto e palavras-chave, mostrados na página de publicações.
    summary: bilingual.optional(),
    keywords: z.object({ pt: z.array(z.string()), en: z.array(z.string()) }).optional(),
    links,
  }),
});

const events = defineCollection({
  loader: file('./src/content/events.yaml'),
  schema: z.object({
    year: z.number(),
    order: z.number().default(0),
    title: z.string(),
    event: text,
    place: text.optional(),
    kind: bilingual,
    // Foto ou cartaz do evento: caminho em public/, por exemplo /img/events/nome.webp.
    image: z.string().startsWith('/').optional(),
    links,
  }),
});

export const collections = { projects, publications, events };

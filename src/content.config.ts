import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import {
  explorationSchema,
  knowledgeSchema,
  logSchema,
  portfolioSchema,
  projectSchema,
} from './lib/content/schema';

// Wiki links depend on other entries. Resolve them when rendering the page,
// even when the referring Markdown file has the same content digest.
const indexedMarkdown = { pattern: '**/*.(md|mdx)', retainBody: true, deferRender: true };

export const collections = {
  knowledge: defineCollection({
    loader: glob({ ...indexedMarkdown, base: './content/knowledge' }),
    schema: knowledgeSchema,
  }),
  explorations: defineCollection({
    loader: glob({ ...indexedMarkdown, base: './content/explorations' }),
    schema: explorationSchema,
  }),
  projects: defineCollection({
    loader: glob({ ...indexedMarkdown, base: './content/projects' }),
    schema: projectSchema,
  }),
  logs: defineCollection({
    loader: glob({ ...indexedMarkdown, base: './content/logs' }),
    schema: logSchema,
  }),
  portfolio: defineCollection({
    loader: glob({ pattern: '**/*.(md|mdx)', base: './content/portfolio', retainBody: true }),
    schema: portfolioSchema,
  }),
};

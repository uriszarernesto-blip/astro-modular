import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Helper para procesar imágenes (acepta string, array de Obsidian, o null)
const imageSchema = z.any().nullable().optional().transform((val) => {
  if (Array.isArray(val)) return val[0] || null;
  if (typeof val === 'string') return val;
  return null;
});

// === POSTS ===
const postsCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    // Identificación
    title: z.string().default('Untitled Post'),
    slug: z.string().optional(),
    description: z.string().nullable().optional().default(''),
    type: z.literal('post').default('post'),
    lang: z.string().default('es-ES'),
    
    // Autores y fechas
    authors: z.array(z.string()).default(['Ernesto Uriszar']),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    
    // Clasificación
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    
    // Visibilidad y control
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    allowComments: z.boolean().default(true),
    share: z.boolean().default(true),
    
    // Imagen
    image: imageSchema,
    imageAlt: z.string().nullable().optional(),
    
    // SEO
    canonicalUrl: z.string().nullable().optional(),
    
    // Control de visualización
    aliases: z.array(z.string()).default([]),
    noIndex: z.boolean().default(false),
    hideTOC: z.boolean().default(false),
    showTOC: z.boolean().default(false),
    hideCoverImage: z.boolean().default(false),
  }),
});

// === DOCS ===
const docsCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/docs' }),
  schema: z.object({
    // Identificación
    title: z.string().default('Untitled Documentation'),
    slug: z.string().optional(),
    description: z.string().nullable().optional().default(''),
    type: z.literal('doc').default('doc'),
    lang: z.string().default('es-ES'),
    
    // Autores y fechas
    authors: z.array(z.string()).default(['Ernesto Uriszar']),
    pubDate: z.coerce.date().optional(),
    updatedDate: z.coerce.date().optional(),
    
    // Clasificación y orden
    categories: z.array(z.string()).default([]),
    order: z.number().default(0),
    version: z.string().nullable().optional(),
    
    // Visibilidad
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    
    // Imagen
    image: imageSchema,
    imageAlt: z.string().nullable().optional(),
    
    // Control
    aliases: z.array(z.string()).default([]),
    noIndex: z.boolean().default(false),
    hideTOC: z.boolean().default(false),
    showTOC: z.boolean().default(false),
    hideCoverImage: z.boolean().default(false),
  }),
});

// === PROJECTS ===
const projectsCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    // Identificación
    title: z.string().default('Untitled Project'),
    slug: z.string().optional(),
    description: z.string().nullable().optional().default(''),
    type: z.literal('project').default('project'),
    lang: z.string().default('es-ES'),
    
    // Autores y fechas
    authors: z.array(z.string()).default(['Ernesto Uriszar']),
    pubDate: z.coerce.date().optional(),
    updatedDate: z.coerce.date().optional(),
    
    // Clasificación
    categories: z.array(z.string()).default([]),
    
    // URLs del proyecto
    repositoryUrl: z.string().nullable().optional(),
    projectUrl: z.string().nullable().optional(),
    demoUrl: z.string().nullable().optional(),
    status: z.string().nullable().optional(),
    
    // Visibilidad
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    
    // Imagen
    image: imageSchema,
    imageAlt: z.string().nullable().optional(),
    
    // Control
    aliases: z.array(z.string()).default([]),
    noIndex: z.boolean().default(false),
    hideTOC: z.boolean().default(false),
    showTOC: z.boolean().default(false),
    hideCoverImage: z.boolean().default(false),
  }),
});

// === PAGES ===
const pagesCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    // Identificación
    title: z.string().default('Untitled Page'),
    slug: z.string().optional(),
    description: z.string().nullable().optional().default(''),
    type: z.literal('page').default('page'),
    lang: z.string().default('es-ES'),
    
    // Visibilidad
    draft: z.boolean().default(false),
    
    // Imagen (opcional)
    image: imageSchema,
    imageAlt: z.string().nullable().optional(),
    
    // Control
    aliases: z.array(z.string()).default([]),
    noIndex: z.boolean().default(false),
    hideTOC: z.boolean().default(false),
    showTOC: z.boolean().default(false),
    hideCoverImage: z.boolean().default(false),
  }),
});

// === SPECIAL ===
const specialCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/special' }),
  schema: z.object({
    title: z.string().default('Untitled Page'),
    description: z.string().nullable().optional().default(''),
    type: z.literal('special').default('special'),
    lang: z.string().default('es-ES'),
    hideTOC: z.boolean().default(false),
  }),
});

// Export collections
export const collections = {
  posts: postsCollection,
  docs: docsCollection,
  projects: projectsCollection,
  pages: pagesCollection,
  special: specialCollection,
};

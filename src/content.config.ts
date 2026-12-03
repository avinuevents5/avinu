import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Lenient schemas — title required, everything else optional — so content entries
// converted from the old WordPress site never fail the build on a missing field.

const venues = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/venues' }),
  schema: z.object({
    title: z.string(),
    address: z.string().optional(),
    phone: z.string().optional(),
    website: z.string().optional(),
    capacity: z.string().optional(),
    price: z.string().optional(),
    kosher: z.string().optional(),
    summary: z.string().optional(),
    connectNote: z.string().optional(),
    // `image` is cropped to the grid card's 4:3; `heroImage` is the uncropped
    // original for the detail page's full-bleed hero band.
    image: z.string().optional(),
    heroImage: z.string().optional(),
    // Where `image` was sourced from, for attribution and re-fetching.
    imageSource: z.string().optional(),
    gallery: z.array(z.string()).optional(),
    originalUrl: z.string().optional(),
    order: z.number().optional(),
    // false = fuera del listado /venues/ y de "More venues" (la página sigue existiendo).
    listed: z.boolean().optional(),
    // Filtros de /venues/ (fila de categorías + ventana "Filters").
    venueType: z.enum(['hotel', 'ballroom', 'synagogue', 'garden', 'unique', 'club']).optional(),
    maxGuests: z.number().optional(),
    area: z.enum(['Miami-Dade', 'Broward', 'Palm Beach']).optional(),
    kosherLevel: z.enum(['kitchen', 'catering']).optional(),
    kosherLabel: z.string().optional(),
    features: z.array(z.enum(['waterfront', 'historic'])).optional(),
  }),
});

const djs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/djs' }),
  schema: z.object({
    title: z.string(),
    role: z.string().optional(),
    specialties: z.array(z.string()).optional(),
    languages: z.array(z.string()).optional(),
    photo: z.string().optional(),
    heroPhoto: z.string().optional(), // retrato de la portada (si falta: photo)
    heroSource: z.string().optional(), // la misma foto en gallery: no se repite en la galería
    heroFocus: z.string().optional(), // encuadre de la portada (object-position), si una foto lo necesita
    gallery: z.array(z.string()).optional(),
    videos: z.array(z.string()).optional(),
    audio: z.array(z.string()).optional(),
    summary: z.string().optional(),
    connectNote: z.string().optional(),
    originalUrl: z.string().optional(),
    order: z.number().optional(),
    // "In Distinguished Company": recognized artists the DJ has worked with.
    // An entry only goes live when `confirmed` is true (Mark confirmed the work),
    // it has a `photo` and `photoRights` says why we may use it (own photo /
    // license). Until then it shows only in the local preview, as a placeholder.
    companyIntro: z.string().optional(),
    company: z.array(z.object({
      name: z.string(),
      note: z.string().optional(),
      photo: z.string().optional(),
      photoRights: z.string().optional(),
      confirmed: z.boolean().optional(),
    })).optional(),
  }),
});

const singers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/singers' }),
  schema: z.object({
    title: z.string(),
    role: z.string().optional(),
    // false = page <title> is the bare name, without the " — Avinu Events" suffix.
    titleSuffix: z.boolean().optional(),
    specialties: z.array(z.string()).optional(),
    languages: z.array(z.string()).optional(),
    photo: z.string().optional(),
    gallery: z.array(z.string()).optional(),
    videos: z.array(z.string()).optional(),
    audio: z.array(z.string()).optional(),
    summary: z.string().optional(),
    connectNote: z.string().optional(),
    originalUrl: z.string().optional(),
    order: z.number().optional(),
  }),
});

export const collections = { venues, djs, singers };

import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

/**
 * Keeps the file path, without the extension, as the entry id.
 * The default id generator turns the path into a slug, which changes URLs that contain
 * characters such as curly quotes. The old site used the file name as it is.
 */
const idFromFilePath = ({ entry }: { entry: string }) => entry.replace(/\.mdx?$/, '')

const optionalText = z.coerce.string().optional()

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './data/_articles', generateId: idFromFilePath }),
  schema: z.object({
    title: z.coerce.string(),
    date: z.coerce.date(),
    draft: z.boolean().optional().default(false),
    tags: z
      .array(z.coerce.string())
      .nullish()
      .transform((tags) => tags ?? []),
    summary: z.string().nullish(),
  }),
})

const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './data/_pages', generateId: idFromFilePath }),
  schema: z.object({
    title: z.coerce.string(),
    header: z.string().optional(),
    order: z.number().optional(),
    category: optionalText,
    start_date_time: optionalText,
    distance: optionalText,
    organiser: optionalText,
    entry: optionalText,
    strava_url: optionalText,
  }),
})

/**
 * Content collections. The Netlify CMS writes these files, so they stay in the `data` folder.
 */
export const collections = { articles, pages }

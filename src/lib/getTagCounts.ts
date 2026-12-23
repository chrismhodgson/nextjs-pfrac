import type { CollectionEntry } from 'astro:content'
import { kebabCase } from './kebabCase'

/**
 * Counts how many articles use each tag. The keys are tag slugs, for example "fell-running".
 */
export function getTagCounts(articles: CollectionEntry<'articles'>[]) {
  const tagCounts: Record<string, number> = {}
  for (const article of articles) {
    for (const tag of article.data.tags) {
      const tagSlug = kebabCase(tag)
      tagCounts[tagSlug] = (tagCounts[tagSlug] ?? 0) + 1
    }
  }
  return tagCounts
}

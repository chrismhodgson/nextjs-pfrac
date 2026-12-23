import rss from '@astrojs/rss'
import type { CollectionEntry } from 'astro:content'
import { siteMetadata } from '@/data/siteMetadata'

/**
 * Builds an RSS feed response for a list of articles.
 */
export function buildArticleFeed(articles: CollectionEntry<'articles'>[], title: string) {
  return rss({
    title,
    description: siteMetadata.description,
    site: siteMetadata.siteUrl,
    trailingSlash: false,
    customData: `<language>${siteMetadata.language}</language>`,
    items: articles.map((article) => ({
      title: article.data.title,
      link: `/news/${article.id}`,
      pubDate: article.data.date,
      description: article.data.summary ?? undefined,
      categories: article.data.tags,
    })),
  })
}

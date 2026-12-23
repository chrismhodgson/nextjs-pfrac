import { getPublishedArticles } from '@/lib/getPublishedArticles'
import { buildArticleFeed } from '@/lib/buildArticleFeed'
import { siteMetadata } from '@/data/siteMetadata'

/**
 * RSS feed of all news articles.
 */
export async function GET() {
  return buildArticleFeed(await getPublishedArticles(), siteMetadata.title)
}

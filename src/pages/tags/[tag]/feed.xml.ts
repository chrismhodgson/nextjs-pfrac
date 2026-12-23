import type { APIContext } from 'astro'
import { getPublishedArticles } from '@/lib/getPublishedArticles'
import { getTagCounts } from '@/lib/getTagCounts'
import { kebabCase } from '@/lib/kebabCase'
import { buildArticleFeed } from '@/lib/buildArticleFeed'
import { siteMetadata } from '@/data/siteMetadata'

export async function getStaticPaths() {
  const articles = await getPublishedArticles()
  return Object.keys(getTagCounts(articles)).map((tag) => ({ params: { tag } }))
}

/**
 * RSS feed of the articles with one tag.
 */
export async function GET({ params }: APIContext) {
  const tag = params.tag ?? ''
  const articles = await getPublishedArticles()
  const taggedArticles = articles.filter((article) =>
    article.data.tags.map((articleTag) => kebabCase(articleTag)).includes(tag)
  )
  return buildArticleFeed(taggedArticles, `${siteMetadata.title} - ${tag}`)
}

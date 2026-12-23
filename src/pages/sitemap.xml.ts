import { getCollection } from 'astro:content'
import { getPublishedArticles } from '@/lib/getPublishedArticles'
import { getTagCounts } from '@/lib/getTagCounts'
import { siteMetadata } from '@/data/siteMetadata'
import { ARTICLES_PER_PAGE } from '@/data/articlesPerPage'

const escapeXml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * XML sitemap of every page on the site, for search engines.
 */
export async function GET() {
  const pages = await getCollection('pages')
  const articles = await getPublishedArticles()
  const totalNewsPages = Math.ceil(articles.length / ARTICLES_PER_PAGE)
  const paths = [
    '',
    '/news',
    '/calendar',
    '/tags',
    '/sitemap',
    ...pages.map((page) => `/${page.id}`),
    ...Array.from({ length: totalNewsPages - 1 }, (_, pageIndex) => `/news/page/${pageIndex + 2}`),
    ...articles.map((article) => `/news/${article.id}`),
    ...Object.keys(getTagCounts(articles)).map((tag) => `/tags/${tag}`),
  ]
  const urls = paths
    .map((path) => `  <url><loc>${escapeXml(encodeURI(siteMetadata.siteUrl + path))}</loc></url>`)
    .join('\n')
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } })
}

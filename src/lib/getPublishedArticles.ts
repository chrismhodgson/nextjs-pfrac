import { getCollection } from 'astro:content'

/**
 * Returns the news articles that are not drafts, newest first.
 * Articles with the same date stay in file name order.
 */
export async function getPublishedArticles() {
  const articles = await getCollection('articles', (article) => !article.data.draft)
  return articles
    .sort((firstArticle, secondArticle) => firstArticle.id.localeCompare(secondArticle.id))
    .sort(
      (firstArticle, secondArticle) =>
        secondArticle.data.date.getTime() - firstArticle.data.date.getTime()
    )
}

import type { CollectionEntry } from 'astro:content'

/**
 * Item in a section menu.
 */
export interface SectionMenuItem {
  /**
   * Page id, which is also its path without the leading slash, for example "about/training".
   */
  id: string
  title: string
}

/**
 * Returns the pages in the same section as the page with `pageId`, sorted by their `order` field.
 * The section is the first part of the id, for example "races". The section's own page is left out.
 */
export function getSectionMenu(
  pages: CollectionEntry<'pages'>[],
  pageId: string
): SectionMenuItem[] {
  const section = pageId.split('/')[0]
  return pages
    .filter((page) => page.id.startsWith(`${section}/`))
    .sort(
      (firstPage, secondPage) =>
        (firstPage.data.order ?? Number.MAX_SAFE_INTEGER) -
        (secondPage.data.order ?? Number.MAX_SAFE_INTEGER)
    )
    .map((page) => ({ id: page.id, title: page.data.title }))
}

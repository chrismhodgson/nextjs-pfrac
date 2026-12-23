import { slug } from 'github-slugger'

/**
 * Turns text into a URL slug, for example "Fell Running" becomes "fell-running".
 */
export function kebabCase(text: string) {
  return slug(text)
}

import { defineConfig } from 'astro/config'

/**
 * Astro configuration for the PFRAC website.
 * Pages build to files such as `about/club-kit.html`, so the URLs stay the same as the old Next.js export.
 */
export default defineConfig({
  site: 'https://pfrac.co.uk',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
})

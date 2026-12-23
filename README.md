# PFRAC website

The website for Penistone Footpath Runners & AC, at https://pfrac.co.uk. It is built with [Astro](https://astro.build) and Tailwind CSS, and Netlify hosts it.

## Development

You need Node.js 24. If you use nvm, run `nvm use` in the project folder.

1. Run `npm install`.
2. Run `npm run dev`.
3. Open http://localhost:4321.

Run `npm run build` to type-check the project and build the site into `dist`.

## Content

Club members edit the content in Netlify CMS at `/pfrac-admin`. The CMS writes Markdown files to these folders:

- `data/_articles`: news articles. The file name, without `.md`, is the URL under `/news/`.
- `data/_pages`: pages. The file path, without `.md`, is the URL. For example, `data/_pages/about/training.md` is `/about/training`.

Pages in `about`, `competitions` and `races` show a section menu. The `order` field in the front matter sets the menu order.

## Code layout

- `src/content.config.ts`: the content collections and their front matter fields.
- `src/pages`: the routes, the RSS feeds (`feed.xml`) and the XML sitemap.
- `src/layouts` and `src/components`: page templates.
- `src/data`: site settings, navigation links and the featured races on the homepage.
- `public/static`: images, results files and other files served as they are.

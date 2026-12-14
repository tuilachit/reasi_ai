// Runs after `vite build`. Renders every route to its own HTML file, so search engines and link
// previews get the full page without running JavaScript, then writes the sitemap and a real 404.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'
import { build } from 'vite'
import { NOT_FOUND, ROUTES, SITE_URL } from '../src/lib/routes.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssr = path.join(root, '.ssr')

const escape = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Reasi',
      alternateName: 'Reasi AI',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logos/Logo.png`,
      email: 'support@reasiai.com',
      areaServed: 'AU',
      sameAs: ['https://www.instagram.com/reasi_ai/', 'https://github.com/tuilachit/reasi_ai'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Reasi',
      alternateName: 'Reasi AI',
      url: `${SITE_URL}/`,
      inLanguage: 'en-AU',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
}

function head(route) {
  const url = SITE_URL + route.path
  const title = escape(route.title)
  const description = escape(route.description)
  const tags = [`<title>${title}</title>`, `<meta name="description" content="${description}" />`]
  if (route === NOT_FOUND) return [...tags, '<meta name="robots" content="noindex" />'].join('\n    ')
  tags.push(
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Reasi" />',
    '<meta property="og:locale" content="en_AU" />',
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${SITE_URL}/og.png" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
  )
  if (route.path === '/') {
    tags.push(`<script type="application/ld+json">${JSON.stringify(structuredData)}</script>`)
  }
  return tags.join('\n    ')
}

await build({
  root,
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.jsx', outDir: ssr, emptyOutDir: true, copyPublicDir: false },
})
const { render } = await import(pathToFileURL(path.join(ssr, 'entry-server.js')))
const template = await readFile(path.join(dist, 'index.html'), 'utf8')

for (const marker of ['<!--head-->', '<!--app-->']) {
  if (!template.includes(marker)) throw new Error(`index.html is missing ${marker}`)
}

for (const route of [...ROUTES, NOT_FOUND]) {
  const body = render(route.path)
  if ((body.match(/<h1/g) || []).length !== 1) throw new Error(`${route.path} needs exactly one h1`)
  const html = template.replace('<!--head-->', () => head(route)).replace('<!--app-->', () => body)
  const file = route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`
  await writeFile(path.join(dist, file), html)
  console.log(`prerendered ${file} (${Math.round(html.length / 1024)} KB)`)
}

const urls = ROUTES.map((r) => `  <url><loc>${SITE_URL}${r.path}</loc></url>`).join('\n')
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
await rm(ssr, { recursive: true, force: true })

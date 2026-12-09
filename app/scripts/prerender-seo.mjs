import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { projects } from '../src/data/projects.js'
import { SITE_URL, getHomeSeo, getProjectSeo } from '../src/data/seo.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const templatePath = path.join(dist, 'index.html')
const template = await readFile(templatePath, 'utf8')

function escapeAttribute(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
}

function upsertMeta(html, attribute, key, content) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const expression = new RegExp(`<meta\\s+${attribute}="${escapedKey}"[^>]*>`)
  const tag = `<meta ${attribute}="${key}" content="${escapeAttribute(content)}" />`
  return expression.test(html) ? html.replace(expression, tag) : html.replace('</head>', `    ${tag}\n  </head>`)
}

function applySeo(html, seo) {
  let result = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttribute(seo.title)}</title>`)
  result = upsertMeta(result, 'name', 'description', seo.description)
  result = upsertMeta(result, 'property', 'og:title', seo.title)
  result = upsertMeta(result, 'property', 'og:description', seo.description)
  result = upsertMeta(result, 'property', 'og:url', seo.canonical)
  result = upsertMeta(result, 'property', 'og:type', seo.type)
  result = upsertMeta(result, 'property', 'og:image', seo.image)
  result = upsertMeta(result, 'name', 'twitter:title', seo.title)
  result = upsertMeta(result, 'name', 'twitter:description', seo.description)
  result = upsertMeta(result, 'name', 'twitter:image', seo.image)

  const canonical = `<link rel="canonical" href="${escapeAttribute(seo.canonical)}" />`
  const canonicalExpression = /<link\s+rel="canonical"[^>]*>/
  result = canonicalExpression.test(result)
    ? result.replace(canonicalExpression, canonical)
    : result.replace('</head>', `    ${canonical}\n  </head>`)

  const json = JSON.stringify(seo.structuredData).replace(/</g, '\\u003c')
  const jsonExpression = /<script id="structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/
  const jsonTag = `<script id="structured-data" type="application/ld+json">${json}</script>`
  result = jsonExpression.test(result)
    ? result.replace(jsonExpression, jsonTag)
    : result.replace('</head>', `    ${jsonTag}\n  </head>`)

  return result
}

await writeFile(templatePath, applySeo(template, getHomeSeo()))

for (const project of projects) {
  const directory = path.join(dist, 'projects', project.slug)
  await mkdir(directory, { recursive: true })
  await writeFile(path.join(directory, 'index.html'), applySeo(template, getProjectSeo(project)))
}

const urls = [
  `${SITE_URL}/`,
  ...projects.map((project) => `${SITE_URL}/projects/${encodeURIComponent(project.slug)}/`),
]
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
  .map((url) => `  <url><loc>${url}</loc></url>`)
  .join('\n')}\n</urlset>\n`
await writeFile(path.join(dist, 'sitemap.xml'), sitemap)

console.log(`Generated SEO pages and sitemap for ${projects.length} projects.`)

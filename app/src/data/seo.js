import { site } from './site.js'

export const SITE_URL = 'https://devbhahadaji.github.io'

const personId = `${SITE_URL}/#person`

function personSchema() {
  return {
    '@type': 'Person',
    '@id': personId,
    name: site.name,
    jobTitle: 'Full Stack Developer & Product Builder',
    url: `${SITE_URL}/`,
    image: `${SITE_URL}${site.profileImage}`,
    email: `mailto:${site.contact.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.location.city,
      addressRegion: site.location.state,
      addressCountry: 'IN',
    },
    sameAs: site.social.map((item) => item.url),
  }
}

export function getHomeSeo() {
  const person = personSchema()
  return {
    title: 'Shubham Bhahada | Full Stack Developer & App Developer in Jaipur',
    description:
      'Shubham Bhahada is a Jaipur-based full stack developer building Laravel, React, Node.js, and Flutter products, including live Android apps on Google Play.',
    canonical: `${SITE_URL}/`,
    image: `${SITE_URL}${site.profileImage}`,
    type: 'profile',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        person,
        {
          '@type': 'ProfilePage',
          '@id': `${SITE_URL}/#profile`,
          url: `${SITE_URL}/`,
          name: 'Shubham Bhahada — Full Stack Developer & Product Builder',
          mainEntity: { '@id': personId },
        },
      ],
    },
  }
}

export function getProjectSeo(project) {
  const canonical = `${SITE_URL}/projects/${encodeURIComponent(project.slug)}/`
  const app = Boolean(project.playStoreUrl)
  const projectSchema = {
    '@type': app ? 'MobileApplication' : 'CreativeWork',
    '@id': `${canonical}#project`,
    name: project.title,
    description: project.description,
    url: canonical,
    image: project.image ? `${SITE_URL}${project.image}` : `${SITE_URL}${site.profileImage}`,
    creator: { '@id': personId },
    keywords: project.technologies.join(', '),
    sameAs: project.playStoreUrl ? [project.playStoreUrl] : undefined,
  }

  if (app) {
    projectSchema.applicationCategory = project.category
    projectSchema.operatingSystem = 'Android'
    projectSchema.downloadUrl = project.playStoreUrl
  }

  return {
    title: `${project.title} | ${project.category} — Shubham Bhahada`,
    description: project.description,
    canonical,
    image: project.image ? `${SITE_URL}${project.image}` : `${SITE_URL}${site.profileImage}`,
    type: app ? 'website' : 'article',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [personSchema(), projectSchema],
    },
  }
}

function updateMeta(selector, attribute, value) {
  let tag = document.head.querySelector(selector)
  if (!tag) {
    tag = document.createElement('meta')
    const [key, name] = selector.match(/\[(name|property)="([^"]+)"\]/).slice(1)
    tag.setAttribute(key, name)
    document.head.append(tag)
  }
  tag.setAttribute(attribute, value)
}

export function applyPageSeo(seo) {
  document.title = seo.title
  updateMeta('meta[name="description"]', 'content', seo.description)
  updateMeta('meta[property="og:title"]', 'content', seo.title)
  updateMeta('meta[property="og:description"]', 'content', seo.description)
  updateMeta('meta[property="og:url"]', 'content', seo.canonical)
  updateMeta('meta[property="og:type"]', 'content', seo.type)
  updateMeta('meta[property="og:image"]', 'content', seo.image)
  updateMeta('meta[name="twitter:title"]', 'content', seo.title)
  updateMeta('meta[name="twitter:description"]', 'content', seo.description)
  updateMeta('meta[name="twitter:image"]', 'content', seo.image)

  let canonical = document.head.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.append(canonical)
  }
  canonical.href = seo.canonical

  const structuredData = document.getElementById('structured-data')
  if (structuredData) {
    structuredData.textContent = JSON.stringify(seo.structuredData).replace(/</g, '\\u003c')
  }
}

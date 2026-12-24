import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { contact, education, profile, skills } from './src/data/content.js'

/**
 * SEO extras generated from src/data/content.js:
 * - JSON-LD Person structured data in <head>
 * - canonical link, robots.txt and sitemap.xml (absolute URLs need VITE_SITE_URL)
 */
function seo(siteUrl) {
  const url = siteUrl ? `${siteUrl}/` : undefined
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.headline,
    description: profile.summary,
    email: `mailto:${contact.email}`,
    ...(url && { url, image: `${siteUrl}/og-image.png` }),
    address: { '@type': 'PostalAddress', addressLocality: 'Karachi', addressCountry: 'PK' },
    affiliation: education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.school })),
    knowsAbout: skills.groups.flatMap((g) => g.items),
    sameAs: [contact.linkedin, contact.github],
  }

  return {
    name: 'portfolio-seo',
    transformIndexHtml(html) {
      const tags = [
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(person).replace(/</g, '\\u003c'),
          injectTo: 'head',
        },
      ]
      if (url) tags.push({ tag: 'link', attrs: { rel: 'canonical', href: url }, injectTo: 'head' })
      return { html: html.replaceAll('__SITE_URL__', siteUrl), tags }
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', ...(url ? ['', `Sitemap: ${siteUrl}/sitemap.xml`] : [])]
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots.join('\n') + '\n' })
      if (url) {
        const today = new Date().toISOString().slice(0, 10)
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${url}</loc><lastmod>${today}</lastmod></url>
</urlset>
`,
        })
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // Your own VITE_SITE_URL wins; otherwise fall back to Vercel's production domain at build time.
  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const siteUrl = (env.VITE_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : '')).replace(/\/+$/, '')
  return {
    plugins: [react(), tailwindcss(), seo(siteUrl)],
  }
})

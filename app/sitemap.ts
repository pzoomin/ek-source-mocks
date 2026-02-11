import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'
  
  const routes = [
    '',
    '/anchor-links',
    '/external-links',
    '/inter-article-links/article-1',
    '/inter-article-links/article-2',
    '/inter-article-links/article-3',
    '/pdf',
    '/plain-text',
    '/special-characters',
    '/standalone-image',
    '/text-with-image',
    '/dynamic-content',
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }))
}



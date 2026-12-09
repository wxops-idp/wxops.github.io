import type { MetadataRoute } from 'next'
import { site } from '@/data/site'
import { getPosts } from '@/lib/posts'
import { getProjects } from '@/lib/projects'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: 'weekly', priority: 1 },
    { url: `${site.url}/blog/`, changeFrequency: 'weekly', priority: 0.7 },
    ...getProjects().map((p) => ({
      url: `${site.url}/projects/${p.slug}/`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...getPosts().map((p) => ({
      url: `${site.url}/blog/${p.slug}/`,
      lastModified: p.date,
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    })),
  ]
}

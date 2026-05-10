import { MetadataRoute } from 'next'
import { createClient } from '@/lib/supabase/server'
import type { NewsRow, ProjectRow } from '@/lib/supabase/database.types'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const supabase = await createClient()

  const [nq, pq] = await Promise.all([
    supabase.from('news').select('slug, updated_at').eq('published', true),
    supabase.from('projects').select('slug, updated_at'),
  ])
  const news     = nq.data as Pick<NewsRow,    'slug' | 'updated_at'>[] | null
  const projects = pq.data as Pick<ProjectRow, 'slug' | 'updated_at'>[] | null

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl,                   lastModified: new Date(), changeFrequency: 'daily',   priority: 1 },
    { url: `${siteUrl}/about`,        lastModified: new Date(), changeFrequency: 'monthly',  priority: 0.8 },
    { url: `${siteUrl}/projects`,     lastModified: new Date(), changeFrequency: 'weekly',   priority: 0.9 },
    { url: `${siteUrl}/publications`, lastModified: new Date(), changeFrequency: 'monthly',  priority: 0.8 },
    { url: `${siteUrl}/experience`,   lastModified: new Date(), changeFrequency: 'monthly',  priority: 0.7 },
    { url: `${siteUrl}/news`,         lastModified: new Date(), changeFrequency: 'daily',    priority: 0.8 },
    { url: `${siteUrl}/contact`,      lastModified: new Date(), changeFrequency: 'yearly',   priority: 0.6 },
  ]

  const newsRoutes: MetadataRoute.Sitemap = news?.map(n => ({
    url: `${siteUrl}/news/${n.slug}`,
    lastModified: new Date(n.updated_at),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  })) ?? []

  const projectRoutes: MetadataRoute.Sitemap = projects?.map(p => ({
    url: `${siteUrl}/projects/${p.slug}`,
    lastModified: new Date(p.updated_at),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  })) ?? []

  return [...staticRoutes, ...newsRoutes, ...projectRoutes]
}

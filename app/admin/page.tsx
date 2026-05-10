import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'
import type { NewsRow } from '@/lib/supabase/database.types'

export default async function AdminDashboard() {
  const supabase = await createClient()

  const [
    { count: newsCount },
    { count: projectCount },
    { count: pubCount },
    { data: latestNews },
  ] = await Promise.all([
    supabase.from('news').select('*', { count: 'exact', head: true }),
    supabase.from('projects').select('*', { count: 'exact', head: true }),
    supabase.from('publications').select('*', { count: 'exact', head: true }),
    supabase.from('news').select('title, published_at, published').order('published_at', { ascending: false }).limit(5) as unknown as Promise<{ data: Pick<NewsRow, 'title' | 'published_at' | 'published'>[] | null }>,
  ])

  const stats = [
    { label: 'News Items',    value: newsCount ?? 0,   href: '/admin/news' },
    { label: 'Projects',      value: projectCount ?? 0, href: '/admin/projects' },
    { label: 'Publications',  value: pubCount ?? 0,     href: '/admin/publications' },
  ]

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="font-mono text-xs text-soviet uppercase tracking-widest mb-1">// CONTROL PANEL</p>
          <h1 className="font-russo text-3xl uppercase text-[var(--fg)]">DASHBOARD</h1>
        </div>
        <Link
          href="/admin/news/new"
          className="bg-soviet text-paper font-russo text-sm uppercase tracking-widest px-5 py-2.5 hover:bg-glow transition-colors"
        >
          + NEW POST
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        {stats.map(({ label, value, href }) => (
          <Link key={label} href={href} className="bg-[var(--card-bg)] border border-[var(--border-color)] p-5 hover:border-soviet transition-colors">
            <p className="font-russo text-4xl text-soviet mb-1">{value}</p>
            <p className="font-mono text-xs text-ash uppercase tracking-wider">{label}</p>
          </Link>
        ))}
      </div>

      {/* Latest news */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-russo text-lg uppercase tracking-wider text-[var(--fg)]">Recent News</h2>
          <Link href="/admin/news/new" className="font-mono text-xs text-soviet hover:text-glow">
            COMPOSE WITH AI →
          </Link>
        </div>
        <div className="border border-[var(--border-color)] divide-y divide-[var(--border-color)]">
          {latestNews?.map(item => (
            <div key={item.title} className="flex items-center justify-between p-4">
              <div>
                <p className="font-inter text-sm text-[var(--fg)]">{item.title}</p>
                <p className="font-mono text-xs text-ash mt-0.5">{formatDate(item.published_at)}</p>
              </div>
              <span className={`font-mono text-xs px-2 py-0.5 ${item.published ? 'bg-gold/10 text-gold' : 'bg-soviet/10 text-soviet'}`}>
                {item.published ? 'LIVE' : 'DRAFT'}
              </span>
            </div>
          ))}
          {(!latestNews || latestNews.length === 0) && (
            <div className="p-6 text-center">
              <p className="font-mono text-xs text-ash">No news items yet.</p>
              <Link href="/admin/news/new" className="font-mono text-xs text-soviet mt-2 block">
                Create your first post with the AI composer →
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Quick links */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          { href: '/admin/news/new',     label: 'AI News Composer',    desc: 'Draft with chatbot' },
          { href: '/admin/projects',     label: 'Manage Projects',     desc: 'Edit project cards' },
          { href: '/admin/publications', label: 'Manage Publications', desc: 'Update research list' },
        ].map(({ href, label, desc }) => (
          <Link key={href} href={href} className="border border-[var(--border-color)] p-4 hover:border-soviet transition-colors">
            <p className="font-mono text-xs text-soviet uppercase tracking-wider mb-1">{label}</p>
            <p className="font-inter text-xs text-ash">{desc}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

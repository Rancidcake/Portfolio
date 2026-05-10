import { createClient } from '@/lib/supabase/server'
import NewsCard from '@/components/public/NewsCard'
import type { NewsRow } from '@/lib/supabase/database.types'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'News',
  description: 'Latest updates from Mayank Hete — research milestones, professional developments, and project launches.',
}

export const revalidate = 3600

export default async function NewsPage() {
  const supabase = await createClient()
  const nq = await supabase
    .from('news')
    .select('*')
    .eq('published', true)
    .order('published_at', { ascending: false })
  const news = nq.data as NewsRow[] | null

  const academic     = news?.filter(n => n.category === 'academic')     ?? []
  const professional = news?.filter(n => n.category === 'professional') ?? []

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="flex items-start justify-between mb-8">
        <div>
          <p className="font-mono text-xs text-soviet uppercase tracking-widest mb-4">// NEWS & UPDATES</p>
          <h1 className="font-russo text-5xl uppercase tracking-tight text-[var(--fg)]">
            LATEST <span className="text-soviet">UPDATES</span>
          </h1>
        </div>
        <a
          href="/news/rss.xml"
          className="font-mono text-xs border border-[var(--border-color)] px-3 py-1.5 text-ash hover:border-soviet hover:text-soviet transition-colors mt-2"
        >
          RSS ↗
        </a>
      </div>

      {news && news.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
          <div>
            <h2 className="font-mono text-xs text-soviet uppercase tracking-widest mb-6 border-b border-[var(--border-color)] pb-3">
              Academic ({academic.length})
            </h2>
            <div className="space-y-8">
              {academic.map(item => <NewsCard key={item.id} item={item} />)}
              {academic.length === 0 && <p className="font-mono text-xs text-ash">No academic updates yet.</p>}
            </div>
          </div>
          <div>
            <h2 className="font-mono text-xs text-gold uppercase tracking-widest mb-6 border-b border-[var(--border-color)] pb-3">
              Professional ({professional.length})
            </h2>
            <div className="space-y-8">
              {professional.map(item => <NewsCard key={item.id} item={item} />)}
              {professional.length === 0 && <p className="font-mono text-xs text-ash">No professional updates yet.</p>}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-12 border border-[var(--border-color)] p-10 text-center">
          <p className="font-mono text-sm text-ash">No updates published yet. Check back soon.</p>
        </div>
      )}
    </div>
  )
}

import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'
import Badge from '@/components/ui/Badge'
import DeleteButton from '@/components/admin/DeleteButton'
import type { NewsRow } from '@/lib/supabase/database.types'

export default async function AdminNewsPage() {
  const supabase = await createClient()
  const nq = await supabase.from('news').select('*').order('published_at', { ascending: false })
  const news = nq.data as NewsRow[] | null

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-russo text-2xl uppercase text-[var(--fg)]">NEWS</h1>
        <Link
          href="/admin/news/new"
          className="bg-soviet text-paper font-russo text-xs uppercase tracking-widest px-4 py-2 hover:bg-glow transition-colors"
        >
          + NEW WITH AI
        </Link>
      </div>

      <div className="border border-[var(--border-color)] divide-y divide-[var(--border-color)]">
        {news?.map(item => (
          <div key={item.id} className="flex items-center justify-between p-4 hover:bg-[var(--card-bg)] transition-colors">
            <div className="flex-1 min-w-0 mr-4">
              <p className="font-inter text-sm text-[var(--fg)] truncate">{item.title}</p>
              <div className="flex items-center gap-3 mt-1">
                <time className="font-mono text-xs text-ash">{formatDate(item.published_at)}</time>
                <Badge variant={item.category === 'academic' ? 'soviet' : 'gold'}>{item.category}</Badge>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className={`font-mono text-xs px-2 py-0.5 ${item.published ? 'bg-gold/10 text-gold' : 'bg-soviet/10 text-soviet'}`}>
                {item.published ? 'LIVE' : 'DRAFT'}
              </span>
              <Link
                href={`/admin/news/${item.id}/edit`}
                className="font-mono text-xs text-ash hover:text-soviet"
              >
                EDIT
              </Link>
              <DeleteButton table="news" id={item.id} />
            </div>
          </div>
        ))}
        {(!news || news.length === 0) && (
          <div className="p-8 text-center">
            <p className="font-mono text-xs text-ash mb-3">No news items yet.</p>
            <Link href="/admin/news/new" className="font-mono text-xs text-soviet">Create with AI →</Link>
          </div>
        )}
      </div>
    </div>
  )
}

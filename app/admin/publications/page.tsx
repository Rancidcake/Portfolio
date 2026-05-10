import { createClient } from '@/lib/supabase/server'
import { formatDate } from '@/lib/utils'
import DeleteButton from '@/components/admin/DeleteButton'
import type { PublicationRow } from '@/lib/supabase/database.types'

export default async function AdminPublicationsPage() {
  const supabase = await createClient()
  const pq = await supabase.from('publications').select('*').order('published_date', { ascending: false })
  const pubs = pq.data as PublicationRow[] | null

  return (
    <div className="max-w-4xl">
      <h1 className="font-russo text-2xl uppercase text-[var(--fg)] mb-6">PUBLICATIONS</h1>

      <div className="border border-[var(--border-color)] divide-y divide-[var(--border-color)]">
        {pubs?.map(p => (
          <div key={p.id} className="flex items-start justify-between p-4 hover:bg-[var(--card-bg)] transition-colors">
            <div className="flex-1 min-w-0 mr-4">
              <p className="font-inter text-sm text-[var(--fg)]">{p.title}</p>
              <p className="font-mono text-xs text-ash mt-0.5">{p.venue} · {formatDate(p.published_date)}</p>
            </div>
            <DeleteButton table="publications" id={p.id} />
          </div>
        ))}
        {(!pubs || pubs.length === 0) && (
          <div className="p-8 text-center">
            <p className="font-mono text-xs text-ash">No publications. Run seed.sql to populate.</p>
          </div>
        )}
      </div>
    </div>
  )
}

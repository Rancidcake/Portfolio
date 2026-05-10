import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import Badge from '@/components/ui/Badge'
import DeleteButton from '@/components/admin/DeleteButton'
import type { ProjectRow } from '@/lib/supabase/database.types'

export default async function AdminProjectsPage() {
  const supabase = await createClient()
  const pq = await supabase.from('projects').select('*').order('display_order')
  const projects = pq.data as ProjectRow[] | null

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-russo text-2xl uppercase text-[var(--fg)]">PROJECTS</h1>
      </div>

      <div className="border border-[var(--border-color)] divide-y divide-[var(--border-color)]">
        {projects?.map(p => (
          <div key={p.id} className="flex items-center justify-between p-4 hover:bg-[var(--card-bg)] transition-colors">
            <div className="flex-1 min-w-0 mr-4">
              <p className="font-inter text-sm text-[var(--fg)]">{p.title}</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {p.tags?.map((t: string) => <Badge key={t} variant="ghost">{t}</Badge>)}
                {p.featured && <Badge variant="gold">FEATURED</Badge>}
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <DeleteButton table="projects" id={p.id} />
            </div>
          </div>
        ))}
        {(!projects || projects.length === 0) && (
          <div className="p-8 text-center">
            <p className="font-mono text-xs text-ash">No projects. Add via Supabase or seed file.</p>
          </div>
        )}
      </div>
    </div>
  )
}

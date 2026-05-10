import { createClient } from '@/lib/supabase/server'
import ProjectCard from '@/components/public/ProjectCard'
import type { ProjectRow } from '@/lib/supabase/database.types'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Mayank Hete\'s projects — PIZDA, PQC-TLS, NyayaAI, Finveritas and more. AI governance, post-quantum cryptography, multi-agent legal intelligence.',
}

export const revalidate = 3600

export default async function ProjectsPage() {
  const supabase = await createClient()
  const pq = await supabase.from('projects').select('*').order('display_order')
  const projects = pq.data as ProjectRow[] | null

  const tags = Array.from(new Set(projects?.flatMap(p => p.tags ?? []) ?? []))

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <p className="font-mono text-xs text-soviet uppercase tracking-widest mb-4">// PROJECTS</p>
      <h1 className="font-russo text-5xl uppercase tracking-tight text-[var(--fg)] mb-3">
        WORK &amp; <span className="text-soviet">BUILDS</span>
      </h1>
      <p className="font-cormorant italic text-xl text-gold mb-10">
        From AI governance control planes to quantum-resistant auth systems
      </p>

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-10">
          <span className="font-mono text-xs text-ash self-center">Filter:</span>
          {tags.map(tag => (
            <span key={tag} className="font-mono text-xs border border-[var(--border-color)] px-3 py-1 text-ash cursor-pointer hover:border-soviet hover:text-soviet transition-colors">
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects?.map(p => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>

      {(!projects || projects.length === 0) && (
        <p className="font-mono text-sm text-ash">Projects loading from database…</p>
      )}
    </div>
  )
}

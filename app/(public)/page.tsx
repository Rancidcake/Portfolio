import Link from 'next/link'
import Hero from '@/components/public/Hero'
import NewsCard from '@/components/public/NewsCard'
import ProjectCard from '@/components/public/ProjectCard'
import { createClient } from '@/lib/supabase/server'
import type { NewsRow, ProjectRow } from '@/lib/supabase/database.types'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mayank Hete — Agentic AI & Post-Quantum Cryptography',
  description: 'Final-year CS engineer at SIT Pune. 3× SCI-indexed researcher building at the intersection of Agentic AI, PQC, and ML governance.',
}

export const revalidate = 3600

export default async function HomePage() {
  const supabase = await createClient()

  const [nq, pq] = await Promise.all([
    supabase.from('news').select('*').eq('published', true).order('published_at', { ascending: false }).limit(3),
    supabase.from('projects').select('*').eq('featured', true).order('display_order').limit(3),
  ])
  const news     = nq.data as NewsRow[]    | null
  const projects = pq.data as ProjectRow[] | null

  return (
    <>
      <Hero />

      {/* Latest News */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex items-center justify-between mb-10">
          <h2 className="section-heading font-russo text-2xl uppercase tracking-widest">
            Latest Updates
          </h2>
          <Link href="/news" className="font-mono text-xs text-soviet hover:text-glow uppercase tracking-widest">
            ALL NEWS →
          </Link>
        </div>
        <div className="space-y-8">
          {news && news.length > 0 ? (
            news.map(item => <NewsCard key={item.id} item={item} />)
          ) : (
            <p className="font-mono text-sm text-ash">No updates yet. Check back soon.</p>
          )}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="bg-[var(--surface)] border-y border-[var(--border-color)] py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <h2 className="section-heading font-russo text-2xl uppercase tracking-widest">
              Featured Projects
            </h2>
            <Link href="/projects" className="font-mono text-xs text-soviet hover:text-glow uppercase tracking-widest">
              ALL PROJECTS →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects && projects.length > 0 ? (
              projects.map(p => <ProjectCard key={p.id} project={p} />)
            ) : (
              <p className="font-mono text-sm text-ash">Projects loading…</p>
            )}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="border border-soviet p-10 relative overflow-hidden">
          <div className="absolute inset-y-0 right-0 w-24 opacity-10"
            style={{ background: 'repeating-linear-gradient(-45deg, transparent, transparent 8px, #C1121F 8px, #C1121F 10px)' }}
          />
          <p className="font-mono text-xs text-soviet uppercase tracking-widest mb-2">// OPEN TO OPPORTUNITIES</p>
          <h2 className="font-russo text-3xl md:text-4xl uppercase text-[var(--fg)] mb-4">
            Let&apos;s Build Something<br />
            <span className="text-soviet">Quantum-Resistant</span>
          </h2>
          <p className="font-inter text-base text-ash max-w-lg mb-6">
            Seeking research internships and AI/ML engineering roles in security-focused or LLM-driven product teams.
          </p>
          <Link
            href="/contact"
            className="bg-soviet text-paper font-russo text-sm uppercase tracking-widest px-8 py-4 hover:bg-glow transition-colors inline-block"
          >
            GET IN TOUCH
          </Link>
        </div>
      </section>
    </>
  )
}

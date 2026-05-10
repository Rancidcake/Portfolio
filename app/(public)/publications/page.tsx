import { createClient } from '@/lib/supabase/server'
import Image from 'next/image'
import Badge from '@/components/ui/Badge'
import { formatDateLong } from '@/lib/utils'
import type { PublicationRow } from '@/lib/supabase/database.types'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Publications',
  description: 'Mayank Hete\'s research publications — SCI-indexed papers on adaptive PQC, LLM courtroom simulation, and GANs in urban digital twins.',
}

export const revalidate = 3600

export default async function PublicationsPage() {
  const supabase = await createClient()
  const pq = await supabase.from('publications').select('*').order('published_date', { ascending: false })
  const pubs = pq.data as PublicationRow[] | null

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <p className="font-mono text-xs text-soviet uppercase tracking-widest mb-4">// RESEARCH</p>
      <h1 className="font-russo text-5xl uppercase tracking-tight text-[var(--fg)] mb-3">
        PUBLICATIONS
      </h1>
      <p className="font-cormorant italic text-xl text-gold mb-4">
        3 SCI-indexed papers · SCI 2026 · Swinburne University, Vietnam
      </p>

      {/* Conference photos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-12">
        {[
          { src: '/images/sci-2026-presentation.jpg', alt: 'Mayank presenting at SCI 2026, Hanoi' },
          { src: '/images/sci-2026-group.jpg',        alt: 'SCI 2026 team — SCI & QASS 2026 conference banner' },
          { src: '/images/sci-2026-certificates.jpg', alt: 'SCI 2026 Certificates of Appreciation' },
        ].map(({ src, alt }) => (
          <div key={src} className="relative h-44 overflow-hidden border border-[var(--border-color)]">
            <Image src={src} alt={alt} fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent" />
            <div className="absolute bottom-2 left-3">
              <p className="font-mono text-xs text-soviet/90">{alt}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-8">
        {pubs?.map((pub, i) => (
          <article key={pub.id} className="border border-[var(--border-color)] p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-soviet" />
            <div className="pl-4">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <Badge variant="soviet">SCI-INDEXED</Badge>
                <time className="font-mono text-xs text-ash mono-date">
                  {formatDateLong(pub.published_date)}
                </time>
                <Badge variant="ghost">Paper {i + 1}</Badge>
              </div>
              <h2 className="font-russo text-xl uppercase tracking-wide text-[var(--fg)] mb-2 leading-snug">
                {pub.title}
              </h2>
              <p className="font-cormorant italic text-gold text-base mb-1">{pub.venue}</p>
              <p className="font-mono text-xs text-ash mb-4">{pub.authors}</p>
              {pub.abstract && (
                <p className="font-inter text-sm text-[var(--ink-light)] leading-relaxed mb-4">{pub.abstract}</p>
              )}
              <div className="flex flex-wrap gap-4">
                {pub.pdf_url && (
                  <a href={pub.pdf_url} target="_blank" rel="noopener noreferrer"
                    className="font-mono text-xs text-soviet hover:text-glow uppercase tracking-widest">
                    PDF ↗
                  </a>
                )}
                {pub.bibtex && (
                  <details className="cursor-pointer">
                    <summary className="font-mono text-xs text-ash hover:text-[var(--fg)] uppercase tracking-widest select-none">
                      BIBTEX
                    </summary>
                    <pre className="mt-3 bg-[var(--card-bg)] border border-[var(--border-color)] p-4 font-mono text-xs text-gold overflow-x-auto whitespace-pre-wrap">
                      {pub.bibtex}
                    </pre>
                  </details>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {(!pubs || pubs.length === 0) && (
        <p className="font-mono text-sm text-ash">Publications loading from database…</p>
      )}
    </div>
  )
}

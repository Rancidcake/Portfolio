import { createClient } from '@/lib/supabase/server'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Badge from '@/components/ui/Badge'
import { formatDate } from '@/lib/utils'
import type { ExperienceRow } from '@/lib/supabase/database.types'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Experience',
  description: 'Mayank Hete\'s professional experience — software engineering internship at RatibPal and leadership roles.',
}

export const revalidate = 3600

export default async function ExperiencePage() {
  const supabase = await createClient()
  const { data: experience } = await supabase
    .from('experience')
    .select('*')
    .order('start_date', { ascending: false }) as { data: ExperienceRow[] | null }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <p className="font-mono text-xs text-soviet uppercase tracking-widest mb-4">// EXPERIENCE</p>
      <h1 className="font-russo text-5xl uppercase tracking-tight text-[var(--fg)] mb-3">
        PROFESSIONAL <span className="text-soviet">EXPERIENCE</span>
      </h1>
      <p className="font-cormorant italic text-xl text-gold mb-12">
        Building production systems and leading technical initiatives
      </p>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-soviet/30" />

        <div className="space-y-12 pl-10">
          {experience?.map((exp) => (
            <article key={exp.id} className="relative">
              {/* Timeline dot */}
              <div className="absolute -left-[2.35rem] top-1 w-3 h-3 bg-soviet" />

              <div className="border border-[var(--border-color)] p-6 bg-[var(--card-bg)]">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h2 className="font-russo text-xl uppercase tracking-wide text-[var(--fg)]">{exp.role}</h2>
                    <p className="font-cormorant italic text-gold text-lg">{exp.organization}</p>
                    {exp.location && (
                      <p className="font-mono text-xs text-ash">{exp.location}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-xs text-soviet">
                      {formatDate(exp.start_date)} — {exp.end_date ? formatDate(exp.end_date) : 'Present'}
                    </p>
                    {!exp.end_date && <Badge variant="soviet" className="mt-1">CURRENT</Badge>}
                  </div>
                </div>

                <div className="prose prose-sm max-w-none dark:prose-invert
                  prose-headings:font-russo prose-headings:uppercase
                  prose-a:text-soviet prose-li:text-[var(--ink-light)] prose-p:text-[var(--ink-light)]
                  prose-strong:text-[var(--fg)] prose-ul:pl-4">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {exp.description_md}
                  </ReactMarkdown>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {(!experience || experience.length === 0) && (
        <p className="font-mono text-sm text-ash">Experience loading…</p>
      )}
    </div>
  )
}

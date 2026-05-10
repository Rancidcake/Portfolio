import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Badge from '@/components/ui/Badge'
import Link from 'next/link'
import type { ProjectRow } from '@/lib/supabase/database.types'
import type { Metadata } from 'next'

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createClient()
  const q = await supabase.from('projects').select('title, tagline').eq('slug', slug).single()
  const data = q.data as Pick<ProjectRow, 'title' | 'tagline'> | null
  if (!data) return { title: 'Project Not Found' }
  return {
    title: data.title,
    description: data.tagline ?? undefined,
  }
}

export const revalidate = 3600

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()
  const pq = await supabase.from('projects').select('*').eq('slug', slug).single()
  const project = pq.data as ProjectRow | null
  if (!project) notFound()

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <Link href="/projects" className="font-mono text-xs text-ash hover:text-soviet mb-8 inline-block">
        ← BACK TO PROJECTS
      </Link>

      <div className="border-b border-[var(--border-color)] pb-8 mb-10">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags?.map((t: string) => <Badge key={t} variant="ghost">{t}</Badge>)}
          {project.featured && <Badge variant="gold">FEATURED</Badge>}
        </div>
        <h1 className="font-russo text-4xl md:text-5xl uppercase tracking-tight text-[var(--fg)] mb-3">
          {project.title}
        </h1>
        {project.tagline && (
          <p className="font-cormorant italic text-xl text-gold">{project.tagline}</p>
        )}
        <div className="flex flex-wrap gap-2 mt-4">
          {project.tech_stack?.map((t: string) => (
            <span key={t} className="font-mono text-xs text-gold/70 border border-gold/20 px-2 py-0.5">{t}</span>
          ))}
        </div>

        <div className="flex gap-4 mt-6">
          {project.repo_url && (
            <a href={project.repo_url} target="_blank" rel="noopener noreferrer"
              className="font-mono text-sm text-soviet hover:text-glow uppercase tracking-widest">
              REPOSITORY ↗
            </a>
          )}
          {project.demo_url && (
            <a href={project.demo_url} target="_blank" rel="noopener noreferrer"
              className="font-mono text-sm text-gold hover:brightness-110 uppercase tracking-widest">
              LIVE DEMO ↗
            </a>
          )}
        </div>
      </div>

      <div className="prose prose-sm md:prose-base max-w-none dark:prose-invert prose-dark
        prose-headings:font-russo prose-headings:uppercase prose-headings:tracking-wider
        prose-a:text-soviet prose-a:no-underline hover:prose-a:underline
        prose-code:text-gold prose-code:bg-[var(--card-bg)] prose-code:px-1
        prose-pre:bg-[var(--card-bg)] prose-pre:border prose-pre:border-[var(--border-color)]
        prose-strong:text-[var(--fg)]">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {project.body_md}
        </ReactMarkdown>
      </div>
    </div>
  )
}

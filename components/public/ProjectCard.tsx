import Link from 'next/link'
import Badge from '@/components/ui/Badge'
import type { ProjectRow } from '@/lib/supabase/database.types'

export default function ProjectCard({ project }: { project: ProjectRow }) {
  return (
    <div className="card-3d-wrap h-full">
      <div className="card-3d bg-[var(--card-bg)] border border-[var(--border-color)] p-6 h-full flex flex-col relative overflow-hidden group">
        {/* Top accent */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-soviet group-hover:bg-gold transition-colors" />

        {/* Featured indicator */}
        {project.featured && (
          <div className="absolute top-3 right-3">
            <Badge variant="gold">FEATURED</Badge>
          </div>
        )}

        <div className="flex-1">
          <div className="flex flex-wrap gap-2 mb-3">
            {project.tags?.map(t => (
              <Badge key={t} variant="ghost">{t}</Badge>
            ))}
          </div>

          <Link href={`/projects/${project.slug}`}>
            <h3 className="font-russo text-lg uppercase tracking-wide text-[var(--fg)] group-hover:text-soviet transition-colors mb-2">
              {project.title}
            </h3>
          </Link>

          {project.tagline && (
            <p className="font-cormorant italic text-base text-gold mb-3">{project.tagline}</p>
          )}

          <p className="font-inter text-sm text-ash leading-relaxed mb-4">
            {project.body_md.replace(/[#*`[\]\n]/g, ' ').trim().slice(0, 200)}…
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech_stack?.slice(0, 6).map(t => (
              <span key={t} className="font-mono text-xs text-gold/70 border border-gold/20 px-1.5 py-0.5">{t}</span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 pt-4 border-t border-[var(--border-color)]">
          <Link href={`/projects/${project.slug}`} className="font-mono text-xs text-soviet hover:text-glow">
            DETAILS →
          </Link>
          {project.repo_url && (
            <a href={project.repo_url} target="_blank" rel="noopener noreferrer"
              className="font-mono text-xs text-ash hover:text-[var(--fg)]">
              REPO ↗
            </a>
          )}
          {project.demo_url && (
            <a href={project.demo_url} target="_blank" rel="noopener noreferrer"
              className="font-mono text-xs text-ash hover:text-gold">
              DEMO ↗
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Badge from '@/components/ui/Badge'
import Link from 'next/link'
import { formatDateLong } from '@/lib/utils'
import type { NewsRow } from '@/lib/supabase/database.types'
import type { Metadata } from 'next'

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createClient()
  const { data } = await supabase.from('news').select('title, body_md').eq('slug', slug).eq('published', true).single() as { data: Pick<NewsRow, 'title' | 'body_md'> | null }
  if (!data) return { title: 'Update Not Found' }
  return {
    title: data.title,
    description: data.body_md.replace(/[#*`[\]\n]/g, ' ').slice(0, 160),
  }
}

export const revalidate = 3600

export default async function NewsItemPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()
  const query = await supabase
    .from('news')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .single()
  const item = query.data as NewsRow | null
  if (!item) notFound()

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <Link href="/news" className="font-mono text-xs text-ash hover:text-soviet mb-8 inline-block">
        ← BACK TO NEWS
      </Link>

      <div className="border-b border-[var(--border-color)] pb-8 mb-10">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <time className="font-mono text-xs text-soviet mono-date">
            {formatDateLong(item.published_at)}
          </time>
          <Badge variant={item.category === 'academic' ? 'soviet' : 'gold'}>
            {item.category}
          </Badge>
          {item.tags?.map((t: string) => <Badge key={t} variant="ghost">{t}</Badge>)}
        </div>
        <h1 className="font-russo text-3xl md:text-4xl uppercase tracking-wide text-[var(--fg)] leading-snug">
          {item.title}
        </h1>
      </div>

      <div className="prose prose-sm md:prose-base max-w-none dark:prose-invert
        prose-headings:font-russo prose-headings:uppercase prose-headings:tracking-wider
        prose-a:text-soviet prose-a:no-underline hover:prose-a:underline
        prose-code:text-gold prose-code:bg-[var(--card-bg)] prose-code:px-1
        prose-pre:bg-[var(--card-bg)] prose-pre:border prose-pre:border-[var(--border-color)]
        prose-strong:text-[var(--fg)] prose-p:text-[var(--ink-light)]">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {item.body_md}
        </ReactMarkdown>
      </div>
    </div>
  )
}

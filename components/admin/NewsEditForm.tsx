'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { NewsRow } from '@/lib/supabase/database.types'

export default function NewsEditForm({ item }: { item: NewsRow }) {
  const router = useRouter()
  const [title, setTitle] = useState(item.title)
  const [category, setCategory] = useState<'academic' | 'professional'>(item.category)
  const [tags, setTags] = useState(item.tags?.join(', ') ?? '')
  const [bodyMd, setBodyMd] = useState(item.body_md)
  const [published, setPublished] = useState(item.published)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function save() {
    setSaving(true)
    setError('')
    const supabase = createClient()
    type NewsUpdate = { title: string; category: string; tags: string[]; body_md: string; published: boolean; updated_at: string }
    const updateClient = supabase.from('news') as unknown as { update: (v: NewsUpdate) => { eq: (col: string, val: string) => Promise<{ error: { message: string } | null }> } }
    const { error: err } = await updateClient.update({
      title,
      category,
      tags: tags.split(',').map((t: string) => t.trim()).filter(Boolean),
      body_md: bodyMd,
      published,
      updated_at: new Date().toISOString(),
    }).eq('id', item.id)
    if (err) { setError(err.message); setSaving(false); return }
    router.push('/admin/news')
    router.refresh()
  }

  const field = 'flex flex-col gap-1'
  const label = 'font-mono text-xs uppercase tracking-wider text-ash'
  const input = 'bg-[var(--card-bg)] border border-[var(--border-color)] text-[var(--fg)] px-3 py-2 font-inter text-sm focus:outline-none focus:border-soviet'

  return (
    <div className="space-y-5">
      <div className={field}>
        <label className={label}>Title</label>
        <input value={title} onChange={e => setTitle(e.target.value)} className={input} />
      </div>
      <div className={field}>
        <label className={label}>Category</label>
        <select value={category} onChange={e => setCategory(e.target.value as 'academic' | 'professional')}
          className={input}>
          <option value="academic">Academic</option>
          <option value="professional">Professional</option>
        </select>
      </div>
      <div className={field}>
        <label className={label}>Tags (comma-separated)</label>
        <input value={tags} onChange={e => setTags(e.target.value)} className={input} />
      </div>
      <div className={field}>
        <label className={label}>Body (Markdown)</label>
        <textarea value={bodyMd} onChange={e => setBodyMd(e.target.value)}
          rows={12} className={`${input} resize-y font-mono text-xs`} />
      </div>
      <label className="flex items-center gap-3 cursor-pointer">
        <input type="checkbox" checked={published} onChange={e => setPublished(e.target.checked)}
          className="accent-soviet w-4 h-4" />
        <span className="font-mono text-xs uppercase tracking-wider text-ash">Published</span>
      </label>
      {error && <p className="font-mono text-xs text-soviet">{error}</p>}
      <div className="flex gap-3">
        <button onClick={save} disabled={saving}
          className="bg-soviet text-paper font-russo text-sm uppercase tracking-widest px-6 py-2.5 hover:bg-glow transition-colors disabled:opacity-50">
          {saving ? 'SAVING…' : 'SAVE'}
        </button>
        <button onClick={() => router.back()}
          className="border border-[var(--border-color)] text-ash font-mono text-xs uppercase tracking-widest px-4 py-2.5 hover:border-soviet hover:text-soviet transition-colors">
          CANCEL
        </button>
      </div>
    </div>
  )
}

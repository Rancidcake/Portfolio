import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import NewsEditForm from '@/components/admin/NewsEditForm'

interface Props { params: Promise<{ id: string }> }

export default async function EditNewsPage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()
  const { data: item } = await supabase.from('news').select('*').eq('id', id).single()
  if (!item) notFound()

  return (
    <div className="max-w-3xl">
      <h1 className="font-russo text-2xl uppercase text-[var(--fg)] mb-6">EDIT NEWS</h1>
      <NewsEditForm item={item} />
    </div>
  )
}

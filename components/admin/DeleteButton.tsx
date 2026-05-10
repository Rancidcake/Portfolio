'use client'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

interface Props {
  table: 'news' | 'projects' | 'publications'
  id: string
}

export default function DeleteButton({ table, id }: Props) {
  const router = useRouter()
  async function handleDelete() {
    if (!confirm('Delete this item?')) return
    const supabase = createClient()
    await supabase.from(table).delete().eq('id', id)
    router.refresh()
  }
  return (
    <button
      onClick={handleDelete}
      className="font-mono text-xs text-soviet/50 hover:text-soviet transition-colors"
    >
      DEL
    </button>
  )
}

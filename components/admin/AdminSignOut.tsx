'use client'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function AdminSignOut() {
  const router = useRouter()
  async function signOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/admin/login')
  }
  return (
    <button
      onClick={signOut}
      className="font-mono text-xs text-ash hover:text-soviet uppercase tracking-wider w-full text-left"
    >
      SIGN OUT
    </button>
  )
}

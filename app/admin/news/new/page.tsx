import ChatComposer from '@/components/admin/ChatComposer'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'New Post — AI Composer' }

export default function NewNewsPage() {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-4">
        <p className="font-mono text-xs text-soviet uppercase tracking-widest">// AI COMPOSER</p>
        <h1 className="font-russo text-2xl uppercase text-[var(--fg)]">New News Entry</h1>
        <p className="font-inter text-xs text-ash mt-1">
          Describe your update in plain English. The AI will structure it into a publishable post.
        </p>
      </div>
      <ChatComposer />
    </div>
  )
}

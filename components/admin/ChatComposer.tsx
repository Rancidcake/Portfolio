'use client'
import { useRef, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import Badge from '@/components/ui/Badge'
import { formatDate } from '@/lib/utils'
import type { NewsDraft } from '@/lib/schemas'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const EMPTY_DRAFT: NewsDraft = {
  title: null,
  category: null,
  tags: null,
  slug: null,
  body_md: null,
  assistant_message: '',
}

const HOUR_MS = 3600_000
const RATE_LIMIT = 30

function getRateLimitCount(): number {
  const raw = sessionStorage.getItem('compose_calls')
  if (!raw) return 0
  const { count, ts } = JSON.parse(raw)
  if (Date.now() - ts > HOUR_MS) return 0
  return count
}

function incrementRateLimit() {
  const raw = sessionStorage.getItem('compose_calls')
  const existing = raw ? JSON.parse(raw) : null
  const ts = existing && Date.now() - existing.ts < HOUR_MS ? existing.ts : Date.now()
  const count = existing && Date.now() - existing.ts < HOUR_MS ? existing.count + 1 : 1
  sessionStorage.setItem('compose_calls', JSON.stringify({ count, ts }))
}

export default function ChatComposer() {
  const [messages, setMessages] = useState<Message[]>([{
    role: 'assistant',
    content: "Hey Mayank! Tell me about your update and I'll structure it into a news entry. For example: \"Got an SCI paper accepted on adaptive PQC over multipath QUIC. Academic. Tag it pqc and quic.\"",
  }])
  const [input, setInput] = useState('')
  const [draft, setDraft] = useState<NewsDraft>(EMPTY_DRAFT)
  const [loading, setLoading] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const [published, setPublished] = useState(false)
  const [error, setError] = useState('')
  const [editMode, setEditMode] = useState(false)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const chatBottomRef = useRef<HTMLDivElement>(null)

  async function sendMessage(text: string) {
    if (!text.trim() || loading) return
    if (getRateLimitCount() >= RATE_LIMIT) {
      setError('Rate limit reached (30 requests/hour). Try again later.')
      return
    }

    const userMsg: Message = { role: 'user', content: text.trim() }
    const nextMessages = [...messages, userMsg]
    setMessages(nextMessages)
    setInput('')
    setLoading(true)
    setError('')

    try {
      incrementRateLimit()
      const res = await fetch('/api/admin/news/compose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages, current_draft: draft }),
      })

      if (res.status === 401) { setError('Session expired. Please log in again.'); setLoading(false); return }
      if (!res.ok) {
        const data = await res.json()
        setError(data.error || 'Compose failed.')
        setLoading(false)
        return
      }

      const { draft: newDraft, assistant_message } = await res.json()
      setDraft(newDraft)
      setMessages(prev => [...prev, { role: 'assistant', content: assistant_message }])
      setTimeout(() => chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50)
    } catch {
      setError('Network error. Check your connection.')
    } finally {
      setLoading(false)
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  async function publish() {
    if (!draft.title || !draft.category || !draft.slug || !draft.body_md) {
      setError('Draft is incomplete. Ask the AI to fill in missing fields.')
      return
    }
    setPublishing(true)
    setError('')
    try {
      const res = await fetch('/api/admin/news/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(draft),
      })
      if (!res.ok) {
        const data = await res.json()
        setError(data.error || 'Publish failed.')
      } else {
        setPublished(true)
      }
    } catch {
      setError('Network error.')
    } finally {
      setPublishing(false)
    }
  }

  if (published) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center border border-gold p-10">
          <p className="font-russo text-3xl text-gold uppercase mb-2">PUBLISHED</p>
          <p className="font-inter text-sm text-ash mb-6">Your news entry is now live.</p>
          <a href="/news" target="_blank" className="font-mono text-xs text-soviet hover:text-glow mr-6">VIEW ON SITE →</a>
          <button onClick={() => { setPublished(false); setDraft(EMPTY_DRAFT); setMessages([{ role: 'assistant', content: 'What\'s your next update?' }]) }}
            className="font-mono text-xs text-ash hover:text-[var(--fg)]">
            NEW POST
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-0">
      {/* Left: Chat */}
      <div className="flex flex-col border border-[var(--border-color)] min-h-[500px]">
        <div className="border-b border-[var(--border-color)] px-4 py-2">
          <p className="font-mono text-xs text-soviet uppercase tracking-wider">CHAT</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] px-4 py-3 text-sm ${
                msg.role === 'user'
                  ? 'bg-soviet text-paper font-inter'
                  : 'bg-[var(--card-bg)] border border-[var(--border-color)] font-inter text-[var(--fg)]'
              }`}>
                {msg.role === 'assistant' && (
                  <span className="font-mono text-xs text-soviet mr-1">&gt;</span>
                )}
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-[var(--card-bg)] border border-[var(--border-color)] px-4 py-3">
                <span className="font-mono text-xs text-ash animate-pulse">&gt; thinking…</span>
              </div>
            </div>
          )}
          <div ref={chatBottomRef} />
        </div>

        {error && (
          <div className="mx-4 mb-2 border border-soviet bg-soviet/5 px-3 py-2">
            <p className="font-mono text-xs text-soviet">{error}</p>
          </div>
        )}

        <div className="border-t border-[var(--border-color)] p-3">
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tell me about the news… (Enter to send, Shift+Enter for newline)"
            rows={3}
            disabled={loading}
            className="w-full bg-transparent font-inter text-sm text-[var(--fg)] placeholder:text-ash resize-none focus:outline-none"
          />
          <div className="flex items-center justify-between mt-2">
            <p className="font-mono text-xs text-ash">{input.length}/1000</p>
            <button
              onClick={() => sendMessage(input)}
              disabled={loading || !input.trim()}
              className="bg-soviet text-paper font-mono text-xs uppercase tracking-wider px-4 py-1.5 hover:bg-glow transition-colors disabled:opacity-40"
            >
              {loading ? 'THINKING…' : 'SEND →'}
            </button>
          </div>
        </div>
      </div>

      {/* Right: Preview + actions */}
      <div className="flex flex-col gap-4">
        <div className="border border-[var(--border-color)] flex-1 flex flex-col">
          <div className="border-b border-[var(--border-color)] px-4 py-2 flex items-center justify-between">
            <p className="font-mono text-xs text-soviet uppercase tracking-wider">DRAFT PREVIEW</p>
            {draft.title && <Badge variant="gold">READY</Badge>}
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            {!draft.title && !draft.body_md ? (
              <p className="font-mono text-xs text-ash mt-4">Draft will appear here as you chat…</p>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <time className="font-mono text-xs text-soviet mono-date">
                    {formatDate(new Date().toISOString())}
                  </time>
                  {draft.category && (
                    <Badge variant={draft.category === 'academic' ? 'soviet' : 'gold'}>
                      {draft.category}
                    </Badge>
                  )}
                  {draft.tags?.map(t => <Badge key={t} variant="ghost">{t}</Badge>)}
                </div>

                {draft.title && (
                  editMode ? (
                    <input
                      value={draft.title}
                      onChange={e => setDraft(d => ({ ...d, title: e.target.value }))}
                      className="w-full bg-transparent font-russo text-xl uppercase text-[var(--fg)] border-b border-soviet focus:outline-none"
                    />
                  ) : (
                    <h2 className="font-russo text-xl uppercase text-[var(--fg)]">{draft.title}</h2>
                  )
                )}

                {draft.body_md && (
                  editMode ? (
                    <textarea
                      value={draft.body_md}
                      onChange={e => setDraft(d => ({ ...d, body_md: e.target.value }))}
                      rows={8}
                      className="w-full bg-[var(--card-bg)] border border-[var(--border-color)] font-mono text-xs text-[var(--fg)] p-3 focus:outline-none focus:border-soviet resize-y"
                    />
                  ) : (
                    <div className="prose prose-sm max-w-none dark:prose-invert prose-p:text-ash prose-strong:text-[var(--fg)]">
                      <ReactMarkdown>{draft.body_md}</ReactMarkdown>
                    </div>
                  )
                )}

                {draft.slug && (
                  <p className="font-mono text-xs text-ash">Slug: <span className="text-gold">/news/{draft.slug}</span></p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Action buttons */}
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setEditMode(!editMode)}
            className="border border-[var(--border-color)] font-mono text-xs uppercase tracking-wider py-2.5 text-ash hover:border-gold hover:text-gold transition-colors"
          >
            {editMode ? 'PREVIEW' : 'EDIT MANUALLY'}
          </button>
          <button
            onClick={() => sendMessage('Regenerate the draft with better writing.')}
            disabled={loading || !draft.title}
            className="border border-[var(--border-color)] font-mono text-xs uppercase tracking-wider py-2.5 text-ash hover:border-soviet hover:text-soviet transition-colors disabled:opacity-40"
          >
            REGENERATE
          </button>
          <button
            onClick={() => { setDraft(EMPTY_DRAFT); setMessages([{ role: 'assistant', content: 'Discarded. What\'s your next update?' }]) }}
            className="border border-[var(--border-color)] font-mono text-xs uppercase tracking-wider py-2.5 text-ash hover:border-soviet hover:text-soviet transition-colors"
          >
            DISCARD
          </button>
          <button
            onClick={publish}
            disabled={publishing || !draft.title || !draft.category || !draft.slug || !draft.body_md}
            className="bg-soviet text-paper font-russo text-sm uppercase tracking-widest py-2.5 hover:bg-glow transition-colors disabled:opacity-40"
          >
            {publishing ? 'PUBLISHING…' : 'PUBLISH'}
          </button>
        </div>
      </div>
    </div>
  )
}

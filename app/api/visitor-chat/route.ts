import { NextRequest, NextResponse } from 'next/server'
import { readFileSync, existsSync } from 'fs'
import { join } from 'path'
import { groq, GROQ_MODEL, VISITOR_SYSTEM_PROMPT } from '@/lib/groq'
import { VisitorChatRequestSchema } from '@/lib/schemas'

const RATE_LIMIT_WINDOW_MS = 3600_000
const RATE_LIMIT_MAX = 10

const ipCounts = new Map<string, { count: number; ts: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const entry = ipCounts.get(ip)
  if (!entry || now - entry.ts > RATE_LIMIT_WINDOW_MS) {
    ipCounts.set(ip, { count: 1, ts: now })
    return true
  }
  if (entry.count >= RATE_LIMIT_MAX) return false
  entry.count++
  return true
}

function getContext(): string {
  const contextPath = join(process.cwd(), 'data', 'context.md')
  if (existsSync(contextPath)) {
    return readFileSync(contextPath, 'utf-8')
  }
  return `Mayank Hete is a final-year B.Tech Computer Science student at Symbiosis Institute of Technology, Pune (CGPA: 7.89/10).
He specializes in Agentic AI, Post-Quantum Cryptography (PQC), and ML governance.
He has 3 SCI-indexed papers published at SCI 2026 (Swinburne University, Vietnam, April 2026):
1. Adaptive PQC Key-Encapsulation for High-Reliability Multipath QUIC Telemetry
2. LLM-Based Courtroom Simulation for Indian Civil Law Cases
3. GANs in Urban Digital Twins: Systematic Review and Architecture for Policy Simulation
He built PIZDA (AI governance control plane), PQC-TLS Authentication System, NyayaAI (16-agent legal pipeline), and Finveritas (explainable financial analytics).
He interned at RatibPal as a Software Engineering Intern (June 2025 – December 2025).
Contact: mayankrajeshhete@gmail.com | linkedin.com/in/mayankhete | github.com/Rancidcake`
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] ?? 'unknown'

  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: 'Rate limit exceeded. Try again in an hour.' }, { status: 429 })
  }

  const body = await req.json()
  const result = VisitorChatRequestSchema.safeParse(body)

  if (!result.success) {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  const { messages } = result.data
  const context = getContext()

  try {
    const completion = await groq.chat.completions.create({
      model: GROQ_MODEL,
      messages: [
        { role: 'system', content: VISITOR_SYSTEM_PROMPT(context) },
        ...messages,
      ],
      max_tokens: 400,
      temperature: 0.3,
    })

    const reply = completion.choices[0].message.content ?? "I'm not sure about that. Email Mayank at mayankrajeshhete@gmail.com."
    return NextResponse.json({ reply })
  } catch {
    return NextResponse.json({ error: 'AI service temporarily unavailable.' }, { status: 500 })
  }
}

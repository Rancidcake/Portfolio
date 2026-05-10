import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { groq, GROQ_MODEL, COMPOSE_SYSTEM_PROMPT } from '@/lib/groq'
import { NewsDraftSchema } from '@/lib/schemas'

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  if (user.email !== process.env.ADMIN_EMAIL) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const { messages, current_draft } = await req.json()

  const serviceClient = await createClient()

  async function attemptCompose(extraContext = '') {
    const completion = await groq.chat.completions.create({
      model: GROQ_MODEL,
      messages: [
        { role: 'system', content: COMPOSE_SYSTEM_PROMPT + extraContext },
        ...messages.map((m: { role: string; content: string }) => ({
          role: m.role,
          content: m.content,
        })),
        ...(current_draft?.title ? [{
          role: 'assistant' as const,
          content: JSON.stringify(current_draft),
        }] : []),
      ],
      response_format: { type: 'json_object' },
      max_tokens: 800,
      temperature: 0.4,
    })
    return completion
  }

  let completion
  let inputTokens = 0
  let outputTokens = 0
  let success = false
  let parseError = ''

  try {
    completion = await attemptCompose()
    inputTokens  = completion.usage?.prompt_tokens     ?? 0
    outputTokens = completion.usage?.completion_tokens ?? 0

    const raw = completion.choices[0].message.content || '{}'
    const parsed = JSON.parse(raw)
    const result = NewsDraftSchema.safeParse(parsed)

    if (!result.success) {
      parseError = result.error.message
      // retry once
      completion = await attemptCompose(`\n\nPrevious attempt failed validation: ${parseError}. Please fix and try again.`)
      inputTokens  += completion.usage?.prompt_tokens     ?? 0
      outputTokens += completion.usage?.completion_tokens ?? 0

      const raw2 = completion.choices[0].message.content || '{}'
      const parsed2 = JSON.parse(raw2)
      const result2 = NewsDraftSchema.safeParse(parsed2)

      if (!result2.success) {
        await logAudit(serviceClient, user.email ?? '', 'compose', inputTokens, outputTokens, false, result2.error.message)
        return NextResponse.json({ error: 'AI returned invalid format. Try rephrasing.' }, { status: 422 })
      }

      success = true
      await logAudit(serviceClient, user.email ?? '', 'compose', inputTokens, outputTokens, true, null)
      const { assistant_message, ...draftFields } = result2.data
      return NextResponse.json({ draft: draftFields, assistant_message })
    }

    success = true
    await logAudit(serviceClient, user.email ?? '', 'compose', inputTokens, outputTokens, true, null)
    const { assistant_message, ...draftFields } = result.data
    return NextResponse.json({ draft: draftFields, assistant_message })

  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unknown error'
    await logAudit(serviceClient, user.email ?? '', 'compose', inputTokens, outputTokens, false, msg)
    return NextResponse.json({ error: 'AI service error. Try again.' }, { status: 500 })
  }
}

async function logAudit(
  supabase: Awaited<ReturnType<typeof createClient>>,
  email: string,
  endpoint: string,
  inputTokens: number,
  outputTokens: number,
  success: boolean,
  error: string | null
) {
  // Type cast needed: Supabase TS inference doesn't resolve chatbot_audit insert type
  await (supabase.from('chatbot_audit') as unknown as { insert: (v: object) => Promise<void> }).insert({
    user_email: email,
    endpoint,
    input_tokens: inputTokens,
    output_tokens: outputTokens,
    success,
    error,
  })
}

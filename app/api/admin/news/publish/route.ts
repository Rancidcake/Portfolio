import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { NewsPublishSchema } from '@/lib/schemas'
import { revalidatePath } from 'next/cache'

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  if (user.email !== process.env.ADMIN_EMAIL) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const body = await req.json()
  const result = NewsPublishSchema.safeParse(body)

  if (!result.success) {
    return NextResponse.json({ error: result.error.message }, { status: 422 })
  }

  // Cast needed: Supabase TS can't infer schema for insert+select chain
  type NewsInsert = { title: string; slug: string; category: string; body_md: string; tags: string[]; published: boolean; published_at: string; updated_at: string }
  const insertClient = supabase.from('news') as unknown as { insert: (v: NewsInsert) => { select: () => { single: () => Promise<{ data: unknown; error: { code: string; message: string } | null }> } } }
  const { data, error } = await insertClient.insert({
    ...result.data,
    published_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }).select().single()

  if (error) {
    if (error.code === '23505') {
      return NextResponse.json({ error: 'A post with this slug already exists.' }, { status: 409 })
    }
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  revalidatePath('/news')
  revalidatePath('/')

  await (supabase.from('chatbot_audit') as unknown as { insert: (v: object) => Promise<void> }).insert({
    user_email: user.email ?? '',
    endpoint: 'publish',
    input_tokens: 0,
    output_tokens: 0,
    success: true,
    error: null,
  })

  return NextResponse.json(data, { status: 201 })
}

import { createClient } from '@/lib/supabase/server'
import type { NewsRow } from '@/lib/supabase/database.types'

export async function GET() {
  const supabase = await createClient()
  const rq = await supabase
    .from('news')
    .select('*')
    .eq('published', true)
    .order('published_at', { ascending: false })
    .limit(50)
  const items = rq.data as NewsRow[] | null

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Mayank Hete — News &amp; Updates</title>
    <link>${siteUrl}/news</link>
    <description>Research milestones, professional updates, and project launches from Mayank Hete.</description>
    <language>en-us</language>
    <atom:link href="${siteUrl}/news/rss.xml" rel="self" type="application/rss+xml"/>
    ${items?.map(item => `
    <item>
      <title><![CDATA[${item.title}]]></title>
      <link>${siteUrl}/news/${item.slug}</link>
      <guid>${siteUrl}/news/${item.slug}</guid>
      <pubDate>${new Date(item.published_at).toUTCString()}</pubDate>
      <category>${item.category}</category>
      <description><![CDATA[${item.body_md.slice(0, 500)}]]></description>
    </item>`).join('') ?? ''}
  </channel>
</rss>`

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}

// app/c/[slug]/opengraph-image.tsx
import { ImageResponse } from 'next/og'
import { db }            from '@/server/db'
import { confessions }   from '@/server/db/schema'
import { eq }            from 'drizzle-orm'
import { getTheme }      from '@/lib/themes'

export const runtime = 'edge'
export const size    = { width: 1200, height: 630 }

export default async function OGImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const confession = await db.query.confessions.findFirst({
    where: eq(confessions.slug, slug),
  })
  if (!confession) return new Response('Not found', { status: 404 })

  const theme   = getTheme(confession.theme)
  const preview = confession.message.length > 180
    ? confession.message.slice(0, 177) + '…'
    : confession.message

  return new ImageResponse(
    (
    <div
      style={{
        width:          '100%',
        height:         '100%',
        display:        'flex',
        flexDirection:  'column',
        alignItems:     'center',
        justifyContent: 'center',
        padding:        '80px',
        background:     theme.background,
      }}
    >
      <div style={{ fontSize: 28, color: theme.textColor, opacity: 0.6, marginBottom: 24, display: 'flex' }}>
        💌 A confession for you
      </div>
      <div
        style={{
          fontSize:   42,
          color:      theme.textColor,
          textAlign:  'center',
          lineHeight: 1.5,
          maxWidth:   900,
          display:    'flex',
        }}
      >
        "{preview}"
      </div>
      {confession.senderName && (
        <div style={{ fontSize: 26, color: theme.textColor, opacity: 0.7, marginTop: 32, display: 'flex' }}>
          — {confession.senderName}
        </div>
      )}
    </div>
    ),
    { ...size },
  )
}

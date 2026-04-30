import { trpcServer } from '@/lib/trpc/server'
import { getTheme } from '@/lib/themes'
import ConfessionCard from '@/components/confession-card/ConfessionCard'
import ReactionBar from '@/components/reaction-bar/ReactionBar'
import ViewRecorder from '@/components/confession-card/ViewRecorder'
import { Metadata } from 'next'
import Link from 'next/link'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const trpc = await trpcServer()
  try {
    const confession = await trpc.confession.getBySlug({ slug })
    const preview = confession.message.length > 100 
      ? confession.message.slice(0, 97) + '...' 
      : confession.message

    return {
      title: 'A whisper for you',
      description: preview,
      openGraph: {
        title: 'A whisper for you',
        description: preview,
        type: 'website',
      },
    }
  } catch {
    return { title: 'Whisper Not Found' }
  }
}

export default async function ConfessionViewPage({ params }: PageProps) {
  const { slug } = await params
  const trpc = await trpcServer()
  
  let confession
  try {
    confession = await trpc.confession.getBySlug({ slug })
  } catch (err) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-8 text-center">
        <h1 className="text-9xl font-black text-primary/20 tracking-tighter">404</h1>
        <div className="max-w-md space-y-6 -mt-12 relative z-10">
          <h2 className="text-3xl font-black text-foreground tracking-tight">Lost in the void</h2>
          <p className="text-foreground/50 font-medium tracking-wide leading-relaxed">
            This whisper might have expired, been deleted, or never existed in the first place.
          </p>
          <Link href="/create" className="inline-block px-10 py-4 bg-primary text-white rounded-pill font-black hover:scale-105 transition-all shadow-pulse tracking-wide">
            Write your own
          </Link>
        </div>
      </div>
    )
  }


  const theme = getTheme(confession.theme)
  
  // Aggregate reactions for initial state
  const reactionCounts = confession.reactions.reduce((acc: { type: string; count: number }[], r: { type: string }) => {
    const existing = acc.find(x => x.type === r.type)
    if (existing) existing.count++
    else acc.push({ type: r.type, count: 1 })
    return acc
  }, [])

  return (
    <div className="relative flex min-h-screen flex-col">
      <ViewRecorder slug={slug} />
      
      <div className="flex-1 flex items-center justify-center overflow-hidden">
        <ConfessionCard
          message={confession.message}
          senderName={confession.senderName}
          theme={theme}
          fontFamily={confession.fontFamily}
          animate={true}
        />

      </div>

      <div className="absolute bottom-0 w-full pb-10 sm:pb-16 pointer-events-none">
        <div className="pointer-events-auto max-w-2xl mx-auto px-6">
          <ReactionBar
            confessionId={confession.id}
            initialReactions={reactionCounts}
          />
        </div>
      </div>
    </div>
  )
}


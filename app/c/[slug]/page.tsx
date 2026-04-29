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
      title: 'A confession for you',
      description: preview,
      openGraph: {
        title: 'A confession for you',
        description: preview,
        type: 'website',
      },
    }
  } catch {
    return { title: 'Confession Not Found' }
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
      <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-zinc-50 dark:bg-zinc-950 text-center">
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100">404</h1>
        <p className="mt-4 text-zinc-500 dark:text-zinc-400 max-w-md">
          This confession might have expired, been deleted, or never existed in the first place.
        </p>
        <Link href="/create" className="mt-8 px-6 py-2 bg-rose-600 text-white rounded-full font-medium hover:bg-rose-500 transition-all">
          Write your own
        </Link>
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
    <div className="relative flex min-h-screen flex-col bg-zinc-950">
      <ViewRecorder slug={slug} />
      
      <div className="flex-1 flex items-center justify-center">
        <ConfessionCard
          message={confession.message}
          senderName={confession.senderName}
          theme={theme}
          fontFamily={confession.fontFamily}
          animate={true}
        />
      </div>

      <div className="absolute bottom-0 w-full pb-8 sm:pb-12 pointer-events-none">
        <div className="pointer-events-auto max-w-xl mx-auto">
          <ReactionBar
            confessionId={confession.id}
            initialReactions={reactionCounts}
          />
        </div>
      </div>
    </div>
  )
}

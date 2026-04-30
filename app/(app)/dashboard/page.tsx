import { trpcServer } from '@/lib/trpc/server'
import { getTheme } from '@/lib/themes'
import Link from 'next/link'
import DashboardActions from '@/components/dashboard/DashboardActions'

export default async function DashboardPage() {
  const trpc = await trpcServer()
  const confessions = await trpc.confession.myConfessions()

  if (confessions.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center p-8">
        <div className="text-center space-y-8">
          <div className="text-8xl animate-bounce">💌</div>
          <h1 className="text-4xl font-black text-white tracking-tight">No whispers yet</h1>
          <p className="text-white/50 max-w-sm mx-auto font-medium tracking-wide leading-relaxed">
            You haven't written any whispers yet. Why not start now?
          </p>
          <Link
            href="/create"
            className="inline-block bg-primary text-white font-black px-10 py-4 rounded-pill hover:scale-105 transition-all shadow-pulse hover:shadow-pulseMedium tracking-wide"
          >
            Write your first whisper
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-6 sm:p-10 md:p-16">
      <div className="max-w-6xl mx-auto space-y-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/5 pb-10">
          <div>
            <h1 className="text-5xl font-black text-white tracking-tight">My Whispers</h1>
            <p className="mt-4 text-white/40 font-medium tracking-widest uppercase text-sm">Tracking your messages of love</p>
          </div>
          <Link
            href="/create"
            className="bg-primary text-white font-black px-8 py-3 rounded-pill hover:scale-105 transition-all shadow-pulse tracking-wide"
          >
            + New Whisper
          </Link>
        </div>


        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {confessions.map((c: any) => {
            const theme = getTheme(c.theme)
            const reactionCounts = c.reactions.reduce((acc: Record<string, number>, r: { type: string }) => {
              acc[r.type] = (acc[r.type] || 0) + 1
              return acc
            }, {})

            const emojiMap: Record<string, string> = {
                heart: '❤️', smile: '😊', cry: '🥹', wow: '😲', blush: '🥰'
            }

            return (
              <div
                key={c.id}
                className={`group flex flex-col bg-surface/50 backdrop-blur-xl rounded-organic-lg overflow-hidden border border-white/10 shadow-sm hover:shadow-pulseMedium hover:-translate-y-2 transition-all duration-500`}
              >
                <div 
                  className={`h-40 p-6 flex items-center justify-center text-center ${theme.className || ''}`}
                  style={{ background: theme.background.includes('var') ? undefined : theme.background }}
                >
                  <p 
                    className="text-lg line-clamp-3 font-black tracking-tight"
                    style={{ color: theme.textColor.includes('var') ? undefined : theme.textColor }}
                  >
                    "{c.message}"
                  </p>
                </div>
                
                <div className="flex-1 p-8 space-y-6 bg-white/5">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-white/40 font-bold uppercase tracking-widest">
                      {new Date(c.createdAt).toLocaleDateString()}
                    </span>
                    <span className="bg-white/10 px-3 py-1 rounded-pill text-xs font-black text-primary uppercase tracking-widest">
                      {c.viewCount} views
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {Object.entries(reactionCounts).map(([type, count]) => (
                      <span key={type} className="text-sm bg-white/5 px-3 py-1 rounded-pill border border-white/10 font-black text-white/70">
                        {emojiMap[type] || type} {count as React.ReactNode}
                      </span>
                    ))}
                    {Object.keys(reactionCounts).length === 0 && (
                      <span className="text-xs text-white/30 font-medium tracking-wide italic">No reactions yet</span>
                    )}
                  </div>

                  <div className="pt-6 border-t border-white/5">
                    <DashboardActions confessionId={c.id} slug={c.slug} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}


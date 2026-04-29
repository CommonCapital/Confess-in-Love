import { trpcServer } from '@/lib/trpc/server'
import { getTheme } from '@/lib/themes'
import Link from 'next/link'
import DashboardActions from '@/components/dashboard/DashboardActions'

export default async function DashboardPage() {
  const trpc = await trpcServer()
  const confessions = await trpc.confession.myConfessions()

  if (confessions.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center p-8 bg-zinc-50 dark:bg-zinc-950">
        <div className="text-center space-y-6">
          <div className="text-6xl">💌</div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">No confessions yet</h1>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto">
            You haven't written any confessions yet. Why not start now?
          </p>
          <Link
            href="/create"
            className="inline-block bg-rose-600 text-white font-bold px-8 py-3 rounded-full hover:bg-rose-500 transition-all shadow-lg shadow-rose-500/20"
          >
            Write your first confession
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 p-6 sm:p-8 md:p-12">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">My Confessions</h1>
            <p className="mt-2 text-zinc-500 dark:text-zinc-400">Tracking your messages of love</p>
          </div>
          <Link
            href="/create"
            className="bg-rose-600 text-white font-bold px-6 py-2 rounded-full hover:bg-rose-500 transition-all"
          >
            + New Confession
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                className="group flex flex-col bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-32 p-4" style={{ background: theme.background }}>
                  <p 
                    className="text-sm line-clamp-3 font-medium"
                    style={{ color: theme.textColor }}
                  >
                    "{c.message}"
                  </p>
                </div>
                
                <div className="flex-1 p-6 space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-zinc-500 dark:text-zinc-400">
                      {new Date(c.createdAt).toLocaleDateString()}
                    </span>
                    <span className="bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded text-xs font-bold text-zinc-600 dark:text-zinc-400">
                      {c.viewCount} views
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {Object.entries(reactionCounts).map(([type, count]) => (
                      <span key={type} className="text-xs bg-zinc-50 dark:bg-zinc-800 px-2 py-1 rounded-full border border-zinc-200 dark:border-zinc-700">
                        {emojiMap[type] || type} {count as React.ReactNode}
                      </span>
                    ))}
                    {Object.keys(reactionCounts).length === 0 && (
                      <span className="text-xs text-zinc-400 italic">No reactions yet</span>
                    )}
                  </div>

                  <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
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

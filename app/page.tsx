import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 bg-zinc-50 dark:bg-zinc-950 text-center">
      <div className="max-w-3xl space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl sm:text-7xl font-black tracking-tight text-zinc-900 dark:text-white">
            Tell them how you <span className="text-rose-600">feel</span>.
          </h1>
          <p className="text-xl sm:text-2xl text-zinc-600 dark:text-zinc-400 font-medium">
            Create a beautiful, private confession link. One person. One message. One moment.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Link
            href="/create"
            className="px-10 py-4 bg-rose-600 text-white text-xl font-bold rounded-2xl hover:bg-rose-500 transition-all shadow-xl shadow-rose-500/20 active:scale-95"
          >
            Start Writing
          </Link>
          <Link
            href="/dashboard"
            className="px-10 py-4 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white text-xl font-bold rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all active:scale-95"
          >
            My Dashboard
          </Link>
        </div>

        <div className="pt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-left">
          <div className="space-y-2">
            <div className="text-2xl">✨</div>
            <h3 className="font-bold text-zinc-900 dark:text-white">Beautiful Themes</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Dress your words in animated backgrounds that match your mood.</p>
          </div>
          <div className="space-y-2">
            <div className="text-2xl">🔒</div>
            <h3 className="font-bold text-zinc-900 dark:text-white">Private & Simple</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">No accounts to read. No followers. Just a link for that one person.</p>
          </div>
          <div className="space-y-2">
            <div className="text-2xl">⚡</div>
            <h3 className="font-bold text-zinc-900 dark:text-white">Instant Sharing</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Write it at 11pm when the feeling hits. Share it instantly.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

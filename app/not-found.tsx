import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-zinc-50 dark:bg-zinc-950 text-center">
      <div className="text-6xl mb-6">🥀</div>
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Nothing here</h1>
      <p className="mt-4 text-zinc-500 dark:text-zinc-400 max-w-md">
        This path doesn't lead to any confessions. Maybe it was moved, or perhaps it's just a dream.
      </p>
      <Link href="/" className="mt-8 px-8 py-3 bg-rose-600 text-white rounded-full font-bold hover:bg-rose-500 transition-all shadow-lg shadow-rose-500/20">
        Go Home
      </Link>
    </div>
  )
}

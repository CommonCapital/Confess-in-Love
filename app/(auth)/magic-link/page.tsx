'use client'

import { useState } from 'react'
import { authClient } from '@/lib/auth-client'

export default function MagicLinkPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await authClient.signIn.magicLink({
      email,
      callbackURL: '/dashboard',
    }, {
        onSuccess: () => {
            setSent(true)
        },
        onError: (ctx: { error: { message: string } }) => {
            alert(ctx.error.message)
        }
    })
    setLoading(false)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-4">
      <div className="w-full max-w-md space-y-8 bg-white dark:bg-zinc-900 p-8 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Magic Link</h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">Sign in without a password</p>
        </div>

        {sent ? (
          <div className="mt-8 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 p-4 text-center text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            Check your email for the magic link!
          </div>
        ) : (
          <form onSubmit={handleMagicLink} className="mt-8 space-y-6">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Email Address</label>
              <input
                type="email"
                required
                className="mt-1 block w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-zinc-900 dark:text-zinc-100 shadow-sm focus:border-rose-500 focus:outline-none focus:ring-1 focus:ring-rose-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-rose-600 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-rose-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send Magic Link'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

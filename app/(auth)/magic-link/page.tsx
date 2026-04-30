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
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-md space-y-10 bg-surface/50 backdrop-blur-3xl p-8 sm:p-12 rounded-organic-lg shadow-pulseStrong border border-foreground/10">
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-black tracking-tight text-foreground">Magic Link</h1>
          <p className="text-foreground/40 font-medium tracking-wide">Sign in without a password</p>
        </div>

        {sent ? (
          <div className="rounded-organic bg-emerald-500/10 p-6 text-center text-emerald-500 border border-emerald-500/20 font-black tracking-wide">
            Check your email for the magic link!
          </div>
        ) : (
          <form onSubmit={handleMagicLink} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-foreground/70 uppercase tracking-widest px-1">Email Address</label>
              <input
                type="email"
                required
                className="w-full rounded-pill border border-foreground/10 bg-foreground/5 px-5 py-3 text-foreground placeholder:text-foreground/20 focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all font-medium"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-pill bg-primary py-4 text-lg font-black text-white shadow-pulse hover:shadow-pulseMedium transition-all active:scale-95 tracking-wide disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send Magic Link'}
            </button>
          </form>
        )}
      </div>
    </div>

  )
}

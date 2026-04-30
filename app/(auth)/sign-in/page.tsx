'use client'

import { useState } from 'react'
import { authClient } from '@/lib/auth-client'
import { api } from '@/lib/trpc/client'
import { useRouter } from 'next/navigation'
import { getCookie } from '@/lib/utils'
import Link from 'next/link'

export default function SignInPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const claimMutation = api.confession.claimGuestConfessions.useMutation()

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await authClient.signIn.email({
      email,
      password,
      callbackURL: '/dashboard',
    }, {
        onError: (ctx: { error: { message: string } }) => {
            alert(ctx.error.message)
        },
        onSuccess: async () => {
            const guestToken = getCookie('confession_guest_token') || localStorage.getItem('confession_guest_token')
            if (guestToken) {
              await claimMutation.mutateAsync({ guestToken })
              localStorage.removeItem('confession_guest_token')
              document.cookie = "confession_guest_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"
            }
            router.push('/dashboard')
        }
    })
    setLoading(false)
  }

  const handleSocialSignIn = async (provider: 'google') => {
    await authClient.signIn.social({
      provider,
      callbackURL: '/dashboard',
    })
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-md space-y-10 bg-surface/50 backdrop-blur-3xl p-8 sm:p-12 rounded-organic-lg shadow-pulseStrong border border-foreground/10">
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-black tracking-tight text-foreground">Welcome Back</h1>
          <p className="text-foreground/40 font-medium tracking-wide">Sign in to manage your whispers</p>
        </div>

        <form onSubmit={handleSignIn} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-black text-foreground/70 uppercase tracking-widest px-1">Email</label>
              <input
                type="email"
                required
                className="w-full rounded-pill border border-foreground/10 bg-foreground/5 px-5 py-3 text-foreground placeholder:text-foreground/20 focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all font-medium"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black text-foreground/70 uppercase tracking-widest px-1">Password</label>
              <input
                type="password"
                required
                className="w-full rounded-pill border border-foreground/10 bg-foreground/5 px-5 py-3 text-foreground placeholder:text-foreground/20 focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all font-medium"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-pill bg-primary py-4 text-lg font-black text-white shadow-pulse hover:shadow-pulseMedium transition-all active:scale-95 tracking-wide disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-foreground/5" />
          </div>
          <div className="relative flex justify-center text-xs uppercase tracking-widest font-black">
            <span className="bg-surface px-4 text-foreground/30">Or continue with</span>
          </div>
        </div>

        <button
          onClick={() => handleSocialSignIn('google')}
          className="flex w-full items-center justify-center gap-3 rounded-pill border border-foreground/10 bg-foreground/5 px-5 py-4 text-sm font-black text-foreground hover:bg-foreground/10 transition-all active:scale-95 tracking-widest"
        >
          GOOGLE
        </button>

        <p className="text-center text-sm text-foreground/40 font-medium tracking-wide">
          Don't have an account?{' '}
          <Link href="/sign-up" className="font-black text-primary hover:text-primary/80 transition-colors uppercase tracking-widest">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  )
}


'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { api } from '@/lib/trpc/client'
import { THEMES, getTheme } from '@/lib/themes'
import ConfessionCard from '@/components/confession-card/ConfessionCard'
import { nanoid } from 'nanoid'
import { authClient } from '@/lib/auth-client'

export default function CreateConfessionPage() {
  const [message, setMessage] = useState('')
  const [senderName, setSenderName] = useState('')
  const [themeId, setThemeId] = useState<string>(THEMES[0].id)
  const [fontFamily, setFontFamily] = useState('serif')
  const [expiresAt, setExpiresAt] = useState<Date | undefined>(undefined)
  const [isExpiring, setIsExpiring] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [showShareModal, setShowShareModal] = useState(false)
  const [createdSlug, setCreatedSlug] = useState('')

  const router = useRouter()
  const { data: session } = authClient.useSession()

  const createMutation = api.confession.create.useMutation({
    onSuccess: (data: { slug: string }) => {
      setCreatedSlug(data.slug)
      setShowShareModal(true)
    },
    onError: (err: { message: string }) => {
      alert(err.message)
    }
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    let guestToken = undefined
    if (!session?.user) {
      guestToken = localStorage.getItem('confession_guest_token')
      if (!guestToken) {
        guestToken = nanoid()
        localStorage.setItem('confession_guest_token', guestToken)
        // Also set a cookie as per prompt Step 10
        document.cookie = `confession_guest_token=${guestToken}; path=/; max-age=${60*60*24*30}; SameSite=Lax`
      }
    }

    createMutation.mutate({
      message,
      senderName: senderName || undefined,
      theme: themeId,
      fontFamily,
      expiresAt,
      guestToken: guestToken || undefined,
    })
    setSubmitting(false)
  }

  const selectedTheme = getTheme(themeId)

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      {/* Editor Panel */}
      <div className="w-full lg:w-1/3 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-y-auto p-6 sm:p-8">
        <div className="max-w-md mx-auto space-y-10">
          <div>
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Write your confession</h1>
            <p className="mt-2 text-zinc-500 dark:text-zinc-400 text-sm">Pour your heart out. We'll make it beautiful.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Message */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Your Message</label>
                <span className={`text-xs ${message.length > 1000 ? 'text-rose-500' : 'text-zinc-400'}`}>
                  {message.length}/1000
                </span>
              </div>
              <textarea
                required
                minLength={10}
                maxLength={1000}
                className="w-full h-40 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 p-4 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-rose-500 focus:outline-none resize-none transition-all"
                placeholder="What's on your mind?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            {/* Sender Name */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">From (Optional)</label>
              <input
                type="text"
                maxLength={50}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 p-4 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-rose-500 focus:outline-none transition-all"
                placeholder="Anonymous"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
              />
            </div>

            {/* Theme Picker */}
            <div className="space-y-4">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Choose a Theme</label>
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setThemeId(t.id)}
                    className={`flex-shrink-0 w-16 h-16 rounded-full border-2 transition-all ${
                      themeId === t.id ? 'border-rose-500 scale-110' : 'border-transparent'
                    }`}
                    style={{ background: t.background }}
                    title={t.name}
                  />
                ))}
              </div>
            </div>

            {/* Font Picker */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Typography</label>
              <select
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 p-4 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-rose-500 focus:outline-none transition-all"
                value={fontFamily}
                onChange={(e) => setFontFamily(e.target.value)}
              >
                <option value="default">Theme Default</option>
                <option value="serif">Storybook Serif</option>
                <option value="elegant">Luxury Garamond</option>
                <option value="sans">Bold Brutalist</option>
                <option value="mono">Terminal Mono</option>
              </select>
            </div>

            {/* Expiry */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="expiry"
                  className="w-5 h-5 rounded border-zinc-300 text-rose-600 focus:ring-rose-500"
                  checked={isExpiring}
                  onChange={(e) => setIsExpiring(e.target.checked)}
                />
                <label htmlFor="expiry" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Set an expiry date</label>
              </div>
              {isExpiring && (
                <input
                  type="datetime-local"
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 p-4 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-rose-500 focus:outline-none transition-all"
                  onChange={(e) => setExpiresAt(e.target.value ? new Date(e.target.value) : undefined)}
                />
              )}
            </div>

            <button
              type="submit"
              disabled={submitting || message.length < 10}
              className="w-full rounded-2xl bg-rose-600 py-4 text-lg font-bold text-white shadow-lg shadow-rose-500/20 hover:bg-rose-500 disabled:opacity-50 disabled:shadow-none transition-all active:scale-[0.98]"
            >
              {submitting ? 'Creating...' : 'Create & Share'}
            </button>
          </form>
        </div>
      </div>

      {/* Preview Panel */}
      <div className="flex-1 h-[60vh] lg:h-screen sticky top-0 bg-zinc-100 dark:bg-zinc-950">
        <ConfessionCard
          message={message}
          senderName={senderName}
          theme={selectedTheme}
          fontFamily={fontFamily}
        />
        <div className="absolute top-4 left-4 lg:hidden">
          <span className="bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            Live Preview
          </span>
        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-3xl p-8 shadow-2xl border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">It's ready!</h2>
            <p className="mt-2 text-zinc-500 dark:text-zinc-400">Your confession has been styled and is ready to be shared.</p>
            
            <div className="mt-8 p-4 bg-zinc-50 dark:bg-zinc-800 rounded-2xl border border-zinc-200 dark:border-zinc-700 break-all text-sm font-mono text-rose-600 dark:text-rose-400">
              {`${window.location.origin}/c/${createdSlug}`}
            </div>

            <div className="mt-8 flex gap-4">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(`${window.location.origin}/c/${createdSlug}`)
                  alert('Link copied to clipboard!')
                }}
                className="flex-1 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold py-3 rounded-xl hover:opacity-90 transition-all"
              >
                Copy Link
              </button>
              <button
                onClick={() => router.push('/dashboard')}
                className="flex-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white font-bold py-3 rounded-xl hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all"
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { api } from '@/lib/trpc/client'
import { themes, getTheme } from '@/lib/themes'
import ConfessionCard from '@/components/confession-card/ConfessionCard'
import { nanoid } from 'nanoid'
import { authClient } from '@/lib/auth-client'

const FONTS = [
  { id: 'serif', name: 'Instrument Serif', className: 'font-serif' },
  { id: 'playfair', name: 'Playfair Display', className: 'font-serif-playfair' },
  { id: 'garamond', name: 'EB Garamond', className: 'font-serif-garamond' },
  { id: 'lora', name: 'Lora', className: 'font-serif-lora' },
  { id: 'sans', name: 'Modern Sans', className: 'font-sans' },
]

export default function CreateConfessionPage() {
  const [message, setMessage] = useState('')
  const [senderName, setSenderName] = useState('')
  const [themeId, setThemeId] = useState<string>(themes[0].id)
  const [fontFamily, setFontFamily] = useState<string>('serif')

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
    <div className={`flex min-h-screen flex-col lg:flex-row bg-background transition-colors duration-700 ${selectedTheme.className || ''}`}>
      {/* Preview Panel (Top on Mobile, Right on Desktop) */}
      <div className="order-1 lg:order-2 flex-1 h-[40vh] lg:h-screen sticky top-0 overflow-hidden border-b lg:border-b-0 lg:border-l border-foreground/10">
        <ConfessionCard
          message={message}
          senderName={senderName}
          theme={selectedTheme}
          fontFamily={fontFamily}
        />
        <div className="absolute top-6 left-6 lg:left-10 lg:top-10">
          <span className="bg-foreground/10 backdrop-blur-xl text-foreground px-5 py-2 rounded-pill text-xs font-black uppercase tracking-widest border border-foreground/20">
            Live Preview
          </span>
        </div>
      </div>

      {/* Editor Panel */}
      <div className="order-2 lg:order-1 w-full lg:w-1/3 bg-background/80 backdrop-blur-3xl overflow-y-auto p-6 sm:p-10 border-r border-foreground/10">
        <div className="max-w-md mx-auto space-y-12">
          <div>
            <h1 className="text-3xl font-black text-foreground tracking-tight">Write your whisper</h1>
            <p className="mt-3 text-foreground/50 text-sm font-medium tracking-wide leading-relaxed">Pour your heart out. We'll make it beautiful.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Message */}
            <div className="space-y-3">
              <div className="flex justify-between items-center px-1">
                <label className="text-sm font-black text-foreground/70 uppercase tracking-widest">Your Message</label>
                <span className={`text-xs font-bold ${message.length > 1000 ? 'text-primary' : 'text-foreground/30'}`}>
                  {message.length}/1000
                </span>
              </div>
              <textarea
                required
                minLength={10}
                maxLength={1000}
                className="w-full h-48 rounded-organic border border-foreground/20 bg-foreground/[0.03] p-6 text-foreground placeholder:text-foreground/20 focus:ring-2 focus:ring-primary/50 focus:outline-none resize-none transition-all text-lg font-medium"
                placeholder="What's on your mind?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            {/* Sender Name */}
            <div className="space-y-3">
              <label className="text-sm font-black text-foreground/70 uppercase tracking-widest px-1">From (Optional)</label>
              <input
                type="text"
                maxLength={50}
                className="w-full rounded-pill border border-foreground/20 bg-foreground/[0.03] p-5 text-foreground placeholder:text-foreground/20 focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all font-medium"
                placeholder="Anonymous"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
              />
            </div>

            {/* Font Selection Dropdown */}
            <div className="space-y-4">
              <label className="text-sm font-black text-foreground/70 uppercase tracking-widest px-1">Typography Style</label>
              <select
                value={fontFamily}
                onChange={(e) => setFontFamily(e.target.value)}
                className="w-full rounded-pill border border-foreground/20 bg-foreground/[0.03] p-5 text-foreground focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all font-medium appearance-none cursor-pointer"
              >
                {FONTS.map(font => (
                  <option key={font.id} value={font.id} className="text-black">{font.name}</option>
                ))}
              </select>
            </div>

            {/* Theme Picker */}
            <div className="space-y-4">
              <label className="text-sm font-black text-foreground/70 uppercase tracking-widest px-1">Visual Theme</label>
              <div className="grid grid-cols-6 gap-3 pb-4">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setThemeId(t.id)}
                    className={`flex-shrink-0 w-full aspect-square rounded-full border-2 transition-all hover:scale-110 active:scale-95 ${
                      themeId === t.id ? 'border-primary shadow-pulse' : 'border-foreground/10'
                    } ${t.className || ''}`}
                    style={{ background: t.background.includes('var') ? undefined : t.background }}
                    title={t.name}
                  />
                ))}
              </div>
            </div>

            {/* Expiry */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <input
                  type="checkbox"
                  id="expiry"
                  className="w-6 h-6 rounded-md border-foreground/20 bg-foreground/[0.03] text-primary focus:ring-primary/50"
                  checked={isExpiring}
                  onChange={(e) => setIsExpiring(e.target.checked)}
                />
                <label htmlFor="expiry" className="text-sm font-black text-foreground/70 uppercase tracking-widest">Set an expiry date</label>
              </div>
              {isExpiring && (
                <input
                  type="datetime-local"
                  className="w-full rounded-pill border border-foreground/20 bg-foreground/[0.03] p-5 text-foreground focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all font-medium"
                  onChange={(e) => setExpiresAt(e.target.value ? new Date(e.target.value) : undefined)}
                />
              )}
            </div>

            <button
              type="submit"
              disabled={submitting || message.length < 10}
              className="w-full rounded-pill bg-primary py-5 text-xl font-black text-white shadow-pulse hover:shadow-pulseMedium hover:scale-[1.02] disabled:opacity-50 disabled:shadow-none transition-all active:scale-[0.98] tracking-wide"
            >
              {submitting ? 'Creating...' : 'Create & Share'}
            </button>
          </form>
        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-background rounded-organic-lg p-10 shadow-pulseStrong border border-foreground/10">
            <h2 className="text-3xl font-black text-foreground tracking-tight">It's ready!</h2>
            <p className="mt-3 text-foreground/50 font-medium tracking-wide leading-relaxed">Your whisper has been styled and is ready to be shared.</p>
            
            <div className="mt-10 p-6 bg-foreground/5 rounded-organic border border-foreground/10 break-all text-sm font-black text-primary tracking-wider uppercase">
              {`${window.location.origin}/c/${createdSlug}`}
            </div>

            <div className="mt-10 flex flex-col gap-4">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(`${window.location.origin}/c/${createdSlug}`)
                  alert('Link copied to clipboard!')
                }}
                className="w-full bg-primary text-white font-black py-5 rounded-pill shadow-pulse hover:shadow-pulseMedium hover:scale-105 transition-all tracking-wide"
              >
                Copy Link
              </button>
              <button
                onClick={() => router.push('/dashboard')}
                className="w-full bg-foreground/5 text-foreground font-black py-5 rounded-pill border border-foreground/10 hover:bg-foreground/10 transition-all tracking-wide"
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

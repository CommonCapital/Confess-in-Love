'use client'

import { api } from '@/lib/trpc/client'
import { useRouter } from 'next/navigation'

export default function DashboardActions({ confessionId, slug }: { confessionId: string, slug: string }) {
  const router = useRouter()
  const deleteMutation = api.confession.delete.useMutation({
    onSuccess: () => {
      router.refresh()
    },
    onError: (err: { message: string }) => {
      alert(err.message)
    }
  })

  const handleCopy = () => {
    const url = `${window.location.origin}/c/${slug}`
    navigator.clipboard.writeText(url)
    alert('Link copied to clipboard!')
  }

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this confession? This cannot be undone.')) {
      deleteMutation.mutate({ id: confessionId })
    }
  }

  return (
    <div className="flex gap-3">
      <button
        onClick={handleCopy}
        className="flex-1 text-sm font-black bg-primary text-white py-3 rounded-pill hover:scale-105 transition-all shadow-pulse hover:shadow-pulseMedium active:scale-95 tracking-wide"
      >
        Copy Link
      </button>
      <button
        onClick={handleDelete}
        disabled={deleteMutation.isPending}
        className="px-6 text-sm font-black bg-white/5 text-primary/80 border border-primary/20 py-3 rounded-pill hover:bg-white/10 transition-all active:scale-95 tracking-wide"
      >
        {deleteMutation.isPending ? '...' : 'Delete'}
      </button>
    </div>
  )
}


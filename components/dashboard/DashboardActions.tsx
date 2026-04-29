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
    <div className="flex gap-2">
      <button
        onClick={handleCopy}
        className="flex-1 text-sm font-bold bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 py-2 rounded-lg hover:opacity-90 transition-all"
      >
        Copy Link
      </button>
      <button
        onClick={handleDelete}
        disabled={deleteMutation.isPending}
        className="px-4 text-sm font-bold bg-zinc-100 dark:bg-zinc-800 text-rose-600 dark:text-rose-400 py-2 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-all"
      >
        {deleteMutation.isPending ? '...' : 'Delete'}
      </button>
    </div>
  )
}

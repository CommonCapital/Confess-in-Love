'use client'

import { useEffect, useRef } from 'react'
import { api } from '@/lib/trpc/client'

export default function ViewRecorder({ slug }: { slug: string }) {
  const recorded = useRef(false)
  const mutation = api.confession.recordView.useMutation()

  useEffect(() => {
    if (recorded.current) return
    recorded.current = true
    mutation.mutate({ slug })
  }, [slug])

  return null
}

'use client'

import { useState } from 'react'
import { api } from '@/lib/trpc/client'

interface ReactionBarProps {
  confessionId: string
  initialReactions: { type: string; count: number }[]
  userReaction?: string
}

const REACTION_TYPES = [
  { type: 'heart', emoji: '❤️' },
  { type: 'smile', emoji: '😊' },
  { type: 'cry', emoji: '🥹' },
  { type: 'wow', emoji: '😲' },
  { type: 'blush', emoji: '🥰' },
] as const

export default function ReactionBar({
  confessionId,
  initialReactions,
  userReaction: initialUserReaction,
}: ReactionBarProps) {
  const [userReaction, setUserReaction] = useState(initialUserReaction)
  
  // Group initial reactions by type
  const countsMap = new Map(initialReactions.map(r => [r.type, r.count]))
  const [counts, setCounts] = useState(countsMap)

  const mutation = api.reaction.add.useMutation({
    onMutate: async (newReaction: { type: string }) => {
        // Optimistic update
        const prevReaction = userReaction
        const newCounts = new Map(counts)
        
        if (prevReaction) {
            newCounts.set(prevReaction, (newCounts.get(prevReaction) || 1) - 1)
        }
        newCounts.set(newReaction.type, (newCounts.get(newReaction.type) || 0) + 1)
        
        setCounts(newCounts)
        setUserReaction(newReaction.type)
        return { prevReaction, prevCounts: counts }
    },
    onError: (err: { message: string }, newReaction: { type: string }, context: any) => {
        if (context) {
            setCounts(context.prevCounts)
            setUserReaction(context.prevReaction)
        }
        alert(err.message)
    }
  })

  const handleReaction = (type: typeof REACTION_TYPES[number]['type']) => {
    if (userReaction === type) return
    mutation.mutate({ confessionId, type })
  }

  return (
    <div className="flex flex-wrap justify-center gap-4 mt-12 mb-8 px-4">
      {REACTION_TYPES.map(({ type, emoji }) => {
        const count = counts.get(type) || 0
        const isActive = userReaction === type
        
        return (
          <button
            key={type}
            onClick={() => handleReaction(type)}
            className={`group relative flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md transition-all active:scale-95 ${
              isActive 
                ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20 scale-110' 
                : 'bg-white/10 text-zinc-900 dark:text-white border border-white/20 hover:bg-white/20'
            }`}
          >
            <span className="text-xl sm:text-2xl group-hover:animate-bounce">{emoji}</span>
            {count > 0 && (
              <span className={`text-sm font-bold ${isActive ? 'text-white' : 'opacity-70'}`}>
                {count}
              </span>
            )}
            
            {isActive && (
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

import { router } from '../trpc'
import { confessionRouter } from './confession'
import { reactionRouter } from './reaction'

export const appRouter = router({
  confession: confessionRouter,
  reaction: reactionRouter,
})

export type AppRouter = typeof appRouter

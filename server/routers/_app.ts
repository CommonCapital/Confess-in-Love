import { initTRPC, TRPCError } from '@trpc/server'
import { auth } from '@/server/auth'
import { db } from '@/server/db'
import type { FetchCreateContextFnOptions } from '@trpc/server/adapters/fetch'

export const createTRPCContext = async (opts: FetchCreateContextFnOptions) => {
  const session = await auth.api.getSession({ headers: opts.req.headers })
  return { db, session, req: opts.req }
}

const t = initTRPC.context<typeof createTRPCContext>().create()

export const router = t.router
export const publicProcedure = t.procedure
export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.session?.user) throw new TRPCError({ code: 'UNAUTHORIZED' })
  return next({ ctx: { ...ctx, user: ctx.session.user } })
})

// Will append routers here later or import them
import { confessionRouter } from './confession'
import { reactionRouter } from './reaction'

export const appRouter = router({
  confession: confessionRouter,
  reaction: reactionRouter,
})

export type AppRouter = typeof appRouter

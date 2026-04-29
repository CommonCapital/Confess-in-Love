import { z } from 'zod'
import { nanoid } from 'nanoid'
import { and, eq } from 'drizzle-orm'
import { router, publicProcedure } from '../trpc'
import { reactions } from '@/server/db/schema'
import { hashIp } from '@/lib/utils'
import { rateLimit } from '@/lib/rate-limit'
import { TRPCError } from '@trpc/server'

export const reactionRouter = router({

  add: publicProcedure
    .input(z.object({
      confessionId: z.string(),
      type: z.enum(['heart', 'smile', 'cry', 'wow', 'blush']),
    }))
    .mutation(async ({ ctx, input }) => {
      const ip   = ctx.req.headers.get('x-forwarded-for') ?? 'unknown'
      
      const isAllowed = rateLimit(ip, 5, 60 * 1000) // 5 per minute
      if (!isAllowed) {
        throw new TRPCError({
          code: 'TOO_MANY_REQUESTS',
          message: 'You are reacting too fast. Please wait a moment.'
        })
      }

      const hash = await hashIp(ip)

      // One reaction per IP per confession — idempotent upsert
      const existing = await ctx.db.query.reactions.findFirst({
        where: and(
          eq(reactions.confessionId, input.confessionId),
          eq(reactions.viewerIpHash, hash),
        ),
      })
      if (existing) {
        await ctx.db
          .update(reactions)
          .set({ type: input.type })
          .where(eq(reactions.id, existing.id))
        return { updated: true }
      }
      await ctx.db.insert(reactions).values({
        id:           nanoid(),
        confessionId: input.confessionId,
        type:         input.type,
        viewerIpHash: hash,
      })
      return { created: true }
    }),
})

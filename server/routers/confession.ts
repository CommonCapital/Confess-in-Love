import { z } from 'zod'
import { nanoid } from 'nanoid'
import { eq, desc } from 'drizzle-orm'
import { TRPCError } from '@trpc/server'
import { router, publicProcedure, protectedProcedure } from '../trpc'
import { confessions, views } from '@/server/db/schema'
import { hashIp } from '@/lib/utils'
import { rateLimit } from '@/lib/rate-limit'

export const confessionRouter = router({

  create: publicProcedure
    .input(z.object({
      message:          z.string().min(10).max(1000),
      senderName:       z.string().max(50).optional(),
      theme:            z.string(),
      fontFamily:       z.string().optional(),
      backgroundConfig: z.string().optional(),
      guestToken:       z.string().optional(),
      expiresAt:        z.date().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const ip = ctx.req.headers.get('x-forwarded-for') ?? 'unknown'
      const isAllowed = rateLimit(ip, 10, 60 * 60 * 1000) // 10 per hour
      if (!isAllowed) {
        throw new TRPCError({ 
          code: 'TOO_MANY_REQUESTS', 
          message: 'Slow down. You can only create 10 confessions per hour.' 
        })
      }

      const [confession] = await ctx.db
        .insert(confessions)
        .values({
          id:               nanoid(),
          slug:             nanoid(10),
          userId:           ctx.session?.user?.id ?? null,
          guestToken:       input.guestToken ?? null,
          message:          input.message,
          senderName:       input.senderName ?? null,
          theme:            input.theme,
          fontFamily:       input.fontFamily ?? 'jakarta',
          backgroundConfig: input.backgroundConfig ?? null,
          expiresAt:        input.expiresAt ?? null,
        })

        .returning()
      return confession
    }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ ctx, input }) => {
      const confession = await ctx.db.query.confessions.findFirst({
        where: eq(confessions.slug, input.slug),
        with:  { reactions: true },
      })
      if (!confession)
        throw new TRPCError({ code: 'NOT_FOUND' })
      if (confession.expiresAt && confession.expiresAt < new Date())
        throw new TRPCError({ code: 'NOT_FOUND', message: 'This confession has expired.' })
      return confession
    }),

  recordView: publicProcedure
    .input(z.object({ slug: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const confession = await ctx.db.query.confessions.findFirst({
        where: eq(confessions.slug, input.slug),
      })
      if (!confession) return
      const ip = ctx.req.headers.get('x-forwarded-for') ?? 'unknown'
      await ctx.db.insert(views).values({
        id:           nanoid(),
        confessionId: confession.id,
        viewerIpHash: await hashIp(ip),
        userAgent:    ctx.req.headers.get('user-agent') ?? null,
      })
      await ctx.db
        .update(confessions)
        .set({ viewCount: confession.viewCount + 1 })
        .where(eq(confessions.id, confession.id))
    }),

  myConfessions: protectedProcedure
    .query(async ({ ctx }) => {
      return ctx.db.query.confessions.findMany({
        where:   eq(confessions.userId, ctx.user.id),
        with:    { reactions: true, views: true },
        orderBy: [desc(confessions.createdAt)],
      })
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const confession = await ctx.db.query.confessions.findFirst({
        where: eq(confessions.id, input.id),
      })
      if (!confession || confession.userId !== ctx.user.id)
        throw new TRPCError({ code: 'FORBIDDEN' })
      await ctx.db.delete(confessions).where(eq(confessions.id, input.id))
      return { success: true }
    }),

  claimGuestConfessions: protectedProcedure
    .input(z.object({ guestToken: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(confessions)
        .set({ userId: ctx.user.id, guestToken: null })
        .where(eq(confessions.guestToken, input.guestToken))
      return { success: true }
    }),
})

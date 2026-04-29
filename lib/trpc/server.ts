import { appRouter } from '@/server/routers/_app'
import { createTRPCContext } from '@/server/trpc'
import { headers } from 'next/headers'

export const trpcServer = async () => {
    const context = await createTRPCContext({ req: new Request('http://localhost', { headers: await headers() }) } as any)
    const caller = appRouter.createCaller(context)
    return caller
}


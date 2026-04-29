import { appRouter } from '@/server/routers/_app'
import { createTRPCContext } from '@/server/routers/_app'

export const trpcServer = async () => {
    const context = await createTRPCContext({ req: new Request('http://localhost') } as any)
    return appRouter.createCaller(context)
}


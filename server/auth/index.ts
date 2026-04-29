import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { magicLink } from 'better-auth/plugins'
import { db } from '@/server/db'
import * as schema from '@/server/db/schema'

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: 'pg', schema }),
  emailAndPassword: { enabled: true },
  socialProviders: {
    google: {
      clientId:     process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
    github: {
      clientId:     process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
  },
  plugins: [
    magicLink({
      sendMagicLink: async (data, request) => {
        console.log(`Magic link to ${data.email}: ${data.url}`)
      },
    }),
  ],
  session: {
    expiresIn:    60 * 60 * 24 * 30,  // 30 days
    cookieCache:  { enabled: true, maxAge: 60 * 5 },
  },
})

export type Session = typeof auth.$Infer.Session
export type User    = typeof auth.$Infer.Session['user']

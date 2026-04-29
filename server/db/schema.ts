import {
  pgTable, pgEnum, text, integer,
  boolean, timestamp
} from 'drizzle-orm/pg-core'
import { relations } from 'drizzle-orm'

// Enum for reaction types
export const reactionTypeEnum = pgEnum('reaction_type', [
  'heart', 'smile', 'cry', 'wow', 'blush'
])

// Managed by better-auth — do not add extra columns here
export const user = pgTable('users', {
  id:            text('id').primaryKey(),
  name:          text('name'),
  email:         text('email').notNull().unique(),
  emailVerified: boolean('email_verified').default(false),
  image:         text('image'),
  createdAt:     timestamp('created_at').defaultNow().notNull(),
  updatedAt:     timestamp('updated_at').defaultNow().notNull(),
})

export const session = pgTable('sessions', {
  id:          text('id').primaryKey(),
  userId:      text('user_id').references(() => user.id, { onDelete: 'cascade' }),
  token:       text('token').notNull().unique(),
  expiresAt:   timestamp('expires_at').notNull(),
  ipAddress:   text('ip_address'),
  userAgent:   text('user_agent'),
  createdAt:   timestamp('created_at').defaultNow().notNull(),
  updatedAt:   timestamp('updated_at').defaultNow().notNull(),
})

export const account = pgTable('accounts', {
  id:           text('id').primaryKey(),
  userId:       text('user_id').references(() => user.id, { onDelete: 'cascade' }).notNull(),
  providerId:   text('provider_id').notNull(),
  accountId:    text('account_id').notNull(),
  accessToken:  text('access_token'),
  refreshToken: text('refresh_token'),
  idToken:      text('id_token'),
  expiresAt:    timestamp('expires_at'),
  password:     text('password'),
  createdAt:    timestamp('created_at').defaultNow().notNull(),
  updatedAt:    timestamp('updated_at').defaultNow().notNull(),
})

export const verification = pgTable('verifications', {
  id:         text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value:      text('value').notNull(),
  expiresAt:  timestamp('expires_at').notNull(),
  createdAt:  timestamp('created_at').defaultNow().notNull(),
  updatedAt:  timestamp('updated_at').defaultNow().notNull(),
})

export const confessions = pgTable('confessions', {
  id:               text('id').primaryKey(),
  slug:             text('slug').notNull().unique(),       // nanoid(10) short URL key
  userId:           text('user_id').references(() => user.id, { onDelete: 'set null' }),
  guestToken:       text('guest_token'),                   // cookie token for anonymous authors
  message:          text('message').notNull(),
  senderName:       text('sender_name'),                   // optional "From: ..."
  theme:            text('theme').notNull().default('rose-petals'),
  fontFamily:       text('font_family').notNull().default('serif'),
  backgroundConfig: text('background_config'),             // JSON: gradient stops, particles
  viewCount:        integer('view_count').notNull().default(0),
  isPublic:         boolean('is_public').notNull().default(true),
  expiresAt:        timestamp('expires_at'),               // optional self-destruct
  createdAt:        timestamp('created_at').defaultNow().notNull(),
  updatedAt:        timestamp('updated_at').defaultNow().notNull(),
})

export const reactions = pgTable('reactions', {
  id:             text('id').primaryKey(),
  confessionId:   text('confession_id')
                    .references(() => confessions.id, { onDelete: 'cascade' }).notNull(),
  type:           reactionTypeEnum('type').notNull(),
  viewerIpHash:   text('viewer_ip_hash'),   // SHA-256 of IP — never store raw IPs
  createdAt:      timestamp('created_at').defaultNow().notNull(),
})

export const views = pgTable('views', {
  id:           text('id').primaryKey(),
  confessionId: text('confession_id')
                  .references(() => confessions.id, { onDelete: 'cascade' }).notNull(),
  viewerIpHash: text('viewer_ip_hash'),
  userAgent:    text('user_agent'),
  createdAt:    timestamp('created_at').defaultNow().notNull(),
})

// Relations
export const confessionsRelations = relations(confessions, ({ one, many }) => ({
  author:    one(user, { fields: [confessions.userId], references: [user.id] }),
  reactions: many(reactions),
  views:     many(views),
}))

export const userRelations = relations(user, ({ many }) => ({
  confessions: many(confessions),
}))

export const reactionsRelations = relations(reactions, ({ one }) => ({
  confession: one(confessions, { fields: [reactions.confessionId], references: [confessions.id] }),
}))

export const viewsRelations = relations(views, ({ one }) => ({
  confession: one(confessions, { fields: [views.confessionId], references: [confessions.id] }),
}))


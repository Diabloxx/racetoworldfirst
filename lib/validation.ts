import { z } from 'zod'

export const guildRegistrationSchema = z.object({
  name: z.string().min(2).max(64),
  region: z.enum(['EU', 'US', 'OC', 'KR', 'TW']),
  realm: z.string().min(2).max(64),
  faction: z.enum(['Horde', 'Alliance']).optional(),
  primaryContact: z.string().email().or(z.string().min(2)).optional(),
  discord: z.string().url().or(z.string().min(2)).optional(),
  website: z.string().url().optional(),
  contacts: z.array(z.object({ type: z.string(), value: z.string() })).optional(),
  stream_urls: z.array(z.string().url()).optional(),
  external_ids: z
    .object({ raider_io: z.string().optional(), wcl_guild_id: z.string().optional() })
    .optional(),
  verification_method: z.string().optional()
})

export type GuildRegistrationInput = z.infer<typeof guildRegistrationSchema>

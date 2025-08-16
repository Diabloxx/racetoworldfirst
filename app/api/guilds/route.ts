import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { guildRegistrationSchema } from '@/lib/validation'

export async function POST(req: Request) {
  const json = await req.json()
  const parsed = guildRegistrationSchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }
  const data = parsed.data
  const guild = await prisma.guild.create({
    data: {
      name: data.name,
      region: data.region,
      realm: data.realm,
      faction: data.faction,
      status: 'pending',
      primaryContact: data.primaryContact,
      discord: data.discord,
      website: data.website,
      externalIds: data.external_ids ? data.external_ids : undefined
    }
  })
  return NextResponse.json(guild, { status: 201 })
}

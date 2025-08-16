import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

type Params = { params: { id: string } }

export async function GET(_req: Request, { params }: Params) {
  const guild = await prisma.guild.findUnique({ where: { id: params.id }, include: { streams: true, roster: true, progress: true } })
  if (!guild) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(guild)
}

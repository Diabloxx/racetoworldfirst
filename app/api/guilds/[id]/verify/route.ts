import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

type Params = { params: { id: string } }

export async function POST(req: Request, { params }: Params) {
  const body = await req.json()
  // TODO: verify via Raider.IO profile token or OAuth chaining
  await prisma.guild.update({ where: { id: params.id }, data: { status: 'pending' } })
  return NextResponse.json({ ok: true, method: body?.verification_method || 'unknown' })
}

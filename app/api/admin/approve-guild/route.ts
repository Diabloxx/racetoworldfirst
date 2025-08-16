import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { requireRole } from '@/lib/secure'

export async function POST(req: Request) {
  await requireRole(['admin', 'moderator'])
  const { id, note } = await req.json()
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })
  const guild = await prisma.guild.update({ where: { id }, data: { status: 'approved' } })
  await prisma.auditLog.create({ data: { action: 'approve_guild', entity: 'Guild', entityId: id, meta: { note } } as any })
  return NextResponse.json({ ok: true, guild })
}

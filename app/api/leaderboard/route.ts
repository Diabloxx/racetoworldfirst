import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const difficulty = searchParams.get('difficulty') || process.env.RWF_DEFAULT_DIFFICULTY || 'Mythic'
  const region = searchParams.get('region')
  const bossId = searchParams.get('bossId')

  // Compute basic leaderboard: most bosses killed (killed=true) at difficulty
  const where: any = { killed: true, difficulty: difficulty.startsWith('M') ? 'M' : difficulty.startsWith('H') ? 'H' : 'N' }
  if (bossId) where.bossId = bossId

  const progress = await prisma.progress.findMany({ where })
  const guildKills = new Map<string, number>()
  for (const p of progress) {
    guildKills.set(p.guildId, (guildKills.get(p.guildId) || 0) + 1)
  }
  // Fetch guilds and sort
  const guildIds = [...guildKills.keys()]
  const guilds = guildIds.length
    ? await prisma.guild.findMany({ where: { id: { in: guildIds }, ...(region ? { region } : {}) } })
    : []
  const rows = guilds
    .map((g: any) => ({ guild: g, kills: guildKills.get(g.id) || 0 }))
    .sort((a: any, b: any) => b.kills - a.kills)

  return NextResponse.json({ difficulty, region, bossId, rows })
}

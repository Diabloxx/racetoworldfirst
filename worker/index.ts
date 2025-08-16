import { initWorker } from '@/lib/queue'
import { prisma } from '@/lib/db'
import { wclFetch } from '@/lib/wcl'

initWorker(async (data) => {
  // Placeholder: poll guild progress for approved guilds
  const zoneId = Number(process.env.RWF_ACTIVE_RAID_WCL_ZONE_ID || 0)
  const guilds = await prisma.guild.findMany({ where: { status: 'approved' } })
  for (const g of guilds) {
    // TODO: call WCL GraphQL and upsert Progress
    void g
    void zoneId
  }
})

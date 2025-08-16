import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const slug = process.env.RWF_ACTIVE_RAID_SLUG || 'manaforge-omega'
  const zoneId = Number(process.env.RWF_ACTIVE_RAID_WCL_ZONE_ID || 0)
  await prisma.raid.upsert({
    where: { slug },
    update: { wclZoneId: zoneId },
    create: { slug, wclZoneId: zoneId, name: 'Manaforge Omega', startAt: new Date() }
  })
}

main().then(() => prisma.$disconnect())
  .catch(async (e) => { console.error(e); await prisma.$disconnect(); process.exit(1) })

import { prisma } from '@/lib/db'

export default async function AdminPage() {
  const pending = await prisma.guild.findMany({ where: { status: 'pending' } })
  async function approve(formData: FormData) {
    'use server'
    const id = formData.get('id') as string
    await fetch(`${process.env.NEXT_PUBLIC_SITE_URL || ''}/api/admin/approve-guild`, { method: 'POST', body: JSON.stringify({ id }), headers: { 'Content-Type': 'application/json' } })
  }
  return (
    <main className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-4">Admin Approvals</h2>
      <div className="space-y-3">
        {pending.map((g: any) => (
          <form key={g.id} action={approve} className="flex items-center justify-between bg-neutral-900 rounded-xl p-3">
            <div>
              <div className="font-medium">{g.name}</div>
              <div className="text-xs text-neutral-400">{g.region} / {g.realm}</div>
            </div>
            <input type="hidden" name="id" value={g.id} />
            <button className="bg-white text-black px-3 py-1 rounded-xl" type="submit">Approve</button>
          </form>
        ))}
      </div>
    </main>
  )
}

type Props = { params: { id: string } }
export default function BossPage({ params }: Props) {
  return (
    <main className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-4">Boss: {params.id}</h2>
      <p className="text-neutral-400">Global kills, firsts timeline, and attempts heatmap to come.</p>
    </main>
  )
}

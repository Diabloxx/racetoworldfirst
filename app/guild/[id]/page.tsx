type Props = { params: { id: string } }
export default function GuildPage({ params }: Props) {
  return (
    <main className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-4">Guild: {params.id}</h2>
      <p className="text-neutral-400">Crest, streams, roster, and progress timeline will render here.</p>
    </main>
  )
}

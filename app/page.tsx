import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="container mx-auto px-4 py-10">
      <section className="text-center space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold">Race to World First – Manaforge Omega</h1>
        <p className="text-neutral-300">Track live progress, leaderboards, and join the race.</p>
        <div className="flex justify-center gap-3">
          <Link className="bg-white text-black px-4 py-2 rounded-xl" href="/register">Enter the Race</Link>
          <Link className="bg-neutral-800 px-4 py-2 rounded-xl" href="/leaderboard">View Leaderboard</Link>
        </div>
      </section>
    </main>
  )
}

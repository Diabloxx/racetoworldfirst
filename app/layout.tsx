import './globals.css'
import { ReactNode } from 'react'
import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Race to World First – Manaforge Omega',
  description: 'Live RWF tracker with leaderboard, guilds, bosses, and Hall of Fame.'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen antialiased">
        <header className="navbar">
          <div className="container navbar__inner">
            <Link href="/" className="navbar__brand text-xl">RWF – Manaforge Omega</Link>
            <nav className="ml-auto row gap-4 text-sm">
              <Link href="/leaderboard" className="text-muted hover:accent transition-base">Leaderboard</Link>
              <Link href="/hof" className="text-muted hover:accent transition-base">Hall of Fame</Link>
              <Link href="/register" className="btn btn--secondary">Enter the Race</Link>
            </nav>
          </div>
        </header>

        {children}

        <footer className="container pad-6 text-muted" aria-label="Site footer">
          <div className="row between wrap gap-4">
            <div>© {new Date().getFullYear()} Manaforge Omega</div>
            <div className="row gap-4">
              <Link href="/leaderboard" className="hover:accent">Leaderboard</Link>
              <Link href="/hof" className="hover:accent">Hall of Fame</Link>
              <Link href="/register" className="hover:accent">Register</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}

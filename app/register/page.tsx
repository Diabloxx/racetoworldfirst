"use client"
import { useState } from 'react'

export default function RegisterPage() {
  const [status, setStatus] = useState<string | null>(null)
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const payload = Object.fromEntries(fd.entries())
    const res = await fetch('/api/guilds', { method: 'POST', body: JSON.stringify(payload), headers: { 'Content-Type': 'application/json' } })
    setStatus(res.ok ? 'Submitted for review' : 'Failed to submit')
  }
  return (
    <main className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-4">Register Guild</h2>
      <form className="grid gap-3 max-w-xl" onSubmit={submit}>
        <input name="name" placeholder="Guild Name" className="bg-neutral-900 rounded-xl p-3" required />
        <div className="grid grid-cols-3 gap-3">
          <input name="region" placeholder="Region (EU/US/OC/KR/TW)" className="bg-neutral-900 rounded-xl p-3 col-span-1" required />
          <input name="realm" placeholder="Realm" className="bg-neutral-900 rounded-xl p-3 col-span-2" required />
        </div>
        <input name="primaryContact" placeholder="Primary Contact (email or discord)" className="bg-neutral-900 rounded-xl p-3" />
        <input name="discord" placeholder="Discord URL" className="bg-neutral-900 rounded-xl p-3" />
        <input name="website" placeholder="Website" className="bg-neutral-900 rounded-xl p-3" />
        <button className="bg-white text-black px-4 py-2 rounded-xl" type="submit">Submit</button>
      </form>
      {status && <p className="mt-4 text-sm text-neutral-400">{status}</p>}
    </main>
  )
}

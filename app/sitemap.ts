export default async function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  return [
    { url: `${base}/`, changeFrequency: 'hourly', priority: 1.0 },
    { url: `${base}/leaderboard`, changeFrequency: 'hourly', priority: 0.9 },
    { url: `${base}/hof`, changeFrequency: 'weekly', priority: 0.6 }
  ]
}

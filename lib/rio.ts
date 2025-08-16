export async function rioGuildLookup(region: string, realm: string, name: string) {
  const url = new URL('https://raider.io/api/v1/guilds/profile')
  url.searchParams.set('region', region.toLowerCase())
  url.searchParams.set('realm', realm.toLowerCase())
  url.searchParams.set('name', name)
  url.searchParams.set('fields', 'raid_progression,raid_rankings,guild_profile')
  const res = await fetch(url.toString())
  if (!res.ok) throw new Error('Raider.IO error')
  return res.json()
}

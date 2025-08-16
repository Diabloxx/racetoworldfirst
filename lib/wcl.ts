export async function wclFetch<T>(query: string, variables?: Record<string, any>): Promise<T> {
  const token = await getWclToken()
  const res = await fetch('https://www.warcraftlogs.com/api/v2/client', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ query, variables })
  })
  if (!res.ok) throw new Error(`WCL error ${res.status}`)
  const json = await res.json()
  if (json.errors) throw new Error(JSON.stringify(json.errors))
  return json.data
}

let cachedToken: { token: string; exp: number } | null = null
async function getWclToken(): Promise<string> {
  if (cachedToken && cachedToken.exp > Date.now() + 30_000) return cachedToken.token
  const params = new URLSearchParams()
  params.set('grant_type', 'client_credentials')
  params.set('client_id', process.env.WCL_CLIENT_ID || '')
  params.set('client_secret', process.env.WCL_CLIENT_SECRET || '')
  const res = await fetch('https://www.warcraftlogs.com/oauth/token', { method: 'POST', body: params })
  if (!res.ok) throw new Error('WCL token fetch failed')
  const json = await res.json()
  cachedToken = { token: json.access_token, exp: Date.now() + (json.expires_in || 300) * 1000 }
  return cachedToken.token
}

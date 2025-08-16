import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export async function GET() {
  return new ImageResponse(
    (
      <div style={{ display: 'flex', height: '100%', width: '100%', background: 'black', color: 'white', alignItems: 'center', justifyContent: 'center', fontSize: 64 }}>
        RWF – Manaforge Omega
      </div>
    ),
    { width: 1200, height: 630 }
  )
}

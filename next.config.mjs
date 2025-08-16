/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: { bodySizeLimit: '2mb' }
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.raider.io' },
      { protocol: 'https', hostname: '**.warcraftlogs.com' },
      { protocol: 'https', hostname: 'static-cdn.jtvnw.net' }
    ]
  }
}
export default nextConfig

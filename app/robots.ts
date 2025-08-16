export default function robots() {
  return {
    rules: [{ userAgent: '*' }],
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/sitemap.xml`
  }
}

const cloudFrontExport = process.env.CLOUDFRONT_EXPORT === '1'

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(cloudFrontExport ? { output: 'export', trailingSlash: true } : {}),
  images: {
    unoptimized: cloudFrontExport,
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  ...(!cloudFrontExport ? {
    async headers() {
      return [
        {
          source: '/(.*)',
          headers: [
            {
              key: 'Content-Security-Policy',
              value: "default-src 'self'; img-src 'self' data: https://images.unsplash.com https://*.tile.openstreetmap.org https://*.tile.openstreetmap.fr https://unpkg.com; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; connect-src 'self' https://*.tile.openstreetmap.org https://*.tile.openstreetmap.fr https://nominatim.openstreetmap.org;",
            },
          ],
        },
      ]
    },
  } : {}),
}

module.exports = nextConfig

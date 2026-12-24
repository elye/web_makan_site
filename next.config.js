/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'upload.wikimedia.org' },
      { protocol: 'http',  hostname: 'mamak.com.au' },
      { protocol: 'https', hostname: 'www.laksaking.com.au' },
      { protocol: 'https', hostname: 'rotibar.com.au' },
      { protocol: 'https', hostname: 'static.wixstatic.com' },
      { protocol: 'https', hostname: 'klbungaraya.com.au' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
      { protocol: 'https', hostname: 'static.wixstatic.com' },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; img-src 'self' data: https://images.unsplash.com https://*.tile.openstreetmap.org https://*.tile.openstreetmap.fr https://unpkg.com http://mamak.com.au https://www.laksaking.com.au https://rotibar.com.au https://static.wixstatic.com https://klbungaraya.com.au https://lh3.googleusercontent.com; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; connect-src 'self' https://*.tile.openstreetmap.org https://*.tile.openstreetmap.fr https://nominatim.openstreetmap.org;",
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig

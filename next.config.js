/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'painel.bvx.my.srv.br',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  env: {
    SITE_NAME: 'Saúde Vital',
    SITE_URL: 'https://final-test.com.br',
    API_URL: process.env.VITE_API_URL || 'https://painel.bvx.my.srv.br',
  },
}

module.exports = nextConfig

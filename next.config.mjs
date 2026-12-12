/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // Connect et Media sont des sections de l'accueil (une seule app, un seul compte), plus des pages à part.
  async redirects() {
    return [
      { source: '/connect', destination: '/#connect', permanent: false },
      { source: '/media', destination: '/#media', permanent: false },
      { source: '/diag', destination: '/#media', permanent: false },
    ]
  },
}

export default nextConfig

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // Un layout racine par langue (app/(fr), app/(en), app/(ar)) : la page 404 est app/global-not-found.tsx.
  experimental: {
    globalNotFound: true,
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

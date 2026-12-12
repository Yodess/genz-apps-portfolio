import { RootDocument } from '@/components/root-document'
import { siteMetadata, siteViewport } from '@/lib/site-metadata'

// Layout racine pour le français : accueil, /services, /blog, /jointheproject, /admin.
export const metadata = siteMetadata
export const viewport = siteViewport

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument lang="fr">{children}</RootDocument>
}

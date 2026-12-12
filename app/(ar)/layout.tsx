import { RootDocument } from '@/components/root-document'
import { siteMetadata, siteViewport } from '@/lib/site-metadata'

// Layout racine pour l'arabe, de droite à gauche : /ar.
export const metadata = siteMetadata
export const viewport = siteViewport

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument lang="ar" dir="rtl">{children}</RootDocument>
}

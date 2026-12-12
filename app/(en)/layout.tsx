import { RootDocument } from '@/components/root-document'
import { siteMetadata, siteViewport } from '@/lib/site-metadata'

// Layout racine pour l'anglais : /en.
export const metadata = siteMetadata
export const viewport = siteViewport

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootDocument lang="en">{children}</RootDocument>
}

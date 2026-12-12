import type { Metadata } from 'next'
import { RootDocument } from '@/components/root-document'
import { siteMetadata, siteViewport } from '@/lib/site-metadata'

// Page 404 de tout le site. Avec un layout racine par langue, Next n'a plus de layout unique pour
// l'habiller : ce fichier rend le document entier (voir experimental.globalNotFound dans next.config.mjs).
export const metadata: Metadata = {
  ...siteMetadata,
  title: 'Page introuvable',
  alternates: undefined,
  robots: { index: false, follow: true },
}
export const viewport = siteViewport

export default function GlobalNotFound() {
  return (
    <RootDocument lang="fr">
      <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-sm text-muted-foreground">Erreur 404</p>
        <h1 className="text-2xl font-semibold">Page introuvable</h1>
        <p className="text-muted-foreground">Cette adresse ne mène nulle part.</p>
        <a href="/" className="underline underline-offset-4">Retour à l'accueil</a>
      </main>
    </RootDocument>
  )
}

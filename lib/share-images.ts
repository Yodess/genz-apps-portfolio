// Images de partage (Open Graph, Twitter) : une image par page d'entrée, servie par un fichier
// opengraph-image.tsx resté HORS des dossiers entre parenthèses, pour garder des adresses stables
// (/opengraph-image, /en/opengraph-image, /ar/opengraph-image, /services/opengraph-image).
// Depuis qu'il y a un layout racine par langue, Next ne rattache plus ces fichiers aux pages tout seul :
// chaque page déclare son image ici, dans ses métadonnées.
export const SHARE_IMAGE_ALT = {
  fr: 'Genz : apprends, recommande, fais vendre. Un seul compte.',
  en: 'Genz: learn, recommend, sell. One account.',
  ar: 'Genz: learn, recommend, sell. One account.',
  services: 'GenZ Apps — Applications Web, PWA & Agents IA sur mesure',
} as const

export type ShareImageKey = keyof typeof SHARE_IMAGE_ALT

const PATHS: Record<ShareImageKey, string> = {
  fr: '/opengraph-image',
  en: '/en/opengraph-image',
  ar: '/ar/opengraph-image',
  services: '/services/opengraph-image',
}

// Chemin relatif : résolu par metadataBase (lib/site-metadata.ts).
export function shareImage(key: ShareImageKey) {
  return { url: PATHS[key], width: 1200, height: 630, alt: SHARE_IMAGE_ALT[key], type: 'image/png' }
}

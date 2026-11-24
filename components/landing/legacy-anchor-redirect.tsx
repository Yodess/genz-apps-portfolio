'use client'

import { useEffect } from 'react'

// Anciennes ancres de l'accueil (portfolio), encore citées par le blog et les liens externes
// (ex. genz-apps.com/#devis) : on les renvoie vers la même section sur /services.
const LEGACY_ANCHORS = new Set(['#projets', '#services', '#processus', '#devis'])

export function LegacyAnchorRedirect({ target }: { target: string }) {
  useEffect(() => {
    const { hash } = window.location
    if (LEGACY_ANCHORS.has(hash)) window.location.replace(`${target}${hash}`)
  }, [target])

  return null
}

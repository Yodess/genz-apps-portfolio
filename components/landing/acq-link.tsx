'use client'

import { useCallback, useSyncExternalStore, type ReactNode } from 'react'
import { subscribeAcq, withAcq } from '@/lib/pixels'

type AcqLinkProps = {
  href: string
  className?: string
  onClick?: () => void
  children: ReactNode
}

// Lien vers la connexion Genz-brain : côté serveur, l'adresse nue ; dans le navigateur, l'adresse enrichie
// des paramètres de campagne gardés (utm_*, ref), pour que l'app les retrouve sur son propre domaine.
export function AcqLink({ href, className, onClick, children }: AcqLinkProps) {
  const getSnapshot = useCallback(() => withAcq(href), [href])
  const getServerSnapshot = useCallback(() => href, [href])
  const finalHref = useSyncExternalStore(subscribeAcq, getSnapshot, getServerSnapshot)
  return (
    <a href={finalHref} className={className} onClick={onClick}>
      {children}
    </a>
  )
}

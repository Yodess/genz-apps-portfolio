'use client'

import { useEffect, useRef, type ReactNode } from 'react'

type RevealSectionProps = {
  id: string
  className: string
  labelledBy?: string
  threshold?: number
  children: ReactNode
}

// Section dont les éléments .lp-reveal apparaissent au défilement (IntersectionObserver + classe).
// Sans JS (ou sans IntersectionObserver), rien n'est masqué. Le contenu reste rendu côté serveur.
export function RevealSection({ id, className, labelledBy, threshold = 0.15, children }: RevealSectionProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root || !('IntersectionObserver' in window)) return

    root.dataset.reveal = 'ready'
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    )
    root.querySelectorAll('.lp-reveal').forEach((element) => observer.observe(element))

    return () => {
      observer.disconnect()
      delete root.dataset.reveal
    }
  }, [threshold])

  return (
    <section ref={ref} id={id} className={className} aria-labelledby={labelledBy}>
      {children}
    </section>
  )
}

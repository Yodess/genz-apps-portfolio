'use client'

import { useEffect } from 'react'
import type { LandingLang } from '@/content/landing.types'

export const LANG_STORAGE_KEY = 'genz.lang'

// <html lang> vient du layout racine (unique) : on le corrige au montage pour la langue de la page,
// et on le rend tel quel en quittant la page. Le conteneur de la landing porte déjà lang et dir dans le HTML prérendu.
export function DocumentLang({ lang, dir }: { lang: LandingLang; dir: 'ltr' | 'rtl' }) {
  useEffect(() => {
    const root = document.documentElement
    const previous = { lang: root.lang, dir: root.dir }
    root.lang = lang
    root.dir = dir
    // Fond sombre et défilement doux de la landing (voir html.lp-html dans landing.css).
    root.classList.add('lp-html')

    // Sauts d'ancre et content-visibility : on rend toutes les sections le temps du défilement, pour que la cible
    // soit mesurée à sa vraie hauteur (sinon les hauteurs estimées décalent l'atterrissage), puis on relâche.
    let timer: number | undefined
    const renderAll = () => {
      root.classList.add('lp-render-all')
      window.clearTimeout(timer)
      timer = window.setTimeout(() => root.classList.remove('lp-render-all'), 1500)
    }
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href*="#"]')
      if (!(link instanceof HTMLAnchorElement)) return
      const url = new URL(link.href, window.location.href)
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return
      renderAll()
    }
    document.addEventListener('click', onClick, true)
    window.addEventListener('hashchange', renderAll)
    // Arrivée directe sur une ancre : le navigateur a sauté avant le rendu des sections ; on corrige une fois.
    if (window.location.hash) {
      renderAll()
      const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)))
      if (target) window.requestAnimationFrame(() => target.scrollIntoView({ block: 'start', behavior: 'auto' }))
    }

    return () => {
      root.lang = previous.lang
      root.dir = previous.dir
      root.classList.remove('lp-html', 'lp-render-all')
      document.removeEventListener('click', onClick, true)
      window.removeEventListener('hashchange', renderAll)
      window.clearTimeout(timer)
    }
  }, [lang, dir])
  return null
}

function storedLang(): string | null {
  try {
    return window.localStorage.getItem(LANG_STORAGE_KEY)
  } catch {
    return null
  }
}

export function rememberLang(lang: LandingLang) {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang)
  } catch {
    /* navigation privée */
  }
}

// Sur « / » seulement : si l'anglais ou l'arabe a été choisi auparavant, on y renvoie une fois, côté client.
// Pas de boucle : rien si le chemin n'est pas « / », ni si l'adresse vise une ancre (ancienne ancre, lien interne).
// Choisir FR dans le sélecteur mémorise « fr » avant de partir : aucune redirection au retour.
export function LanguageRedirect({ targets }: { targets: Partial<Record<LandingLang, string>> }) {
  useEffect(() => {
    if (window.location.pathname !== '/' || window.location.hash) return
    const lang = storedLang()
    const target = lang === 'en' || lang === 'ar' ? targets[lang] : undefined
    if (target && target !== '/') window.location.replace(`${target}${window.location.search}`)
  }, [targets])
  return null
}

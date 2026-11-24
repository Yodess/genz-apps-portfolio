'use client'

import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import type { LandingContent, LandingLang } from '@/content/landing.types'
import { AcqLink } from './acq-link'
import { rememberLang } from './document-lang'

type LandingNavProps = {
  nav: LandingContent['nav']
  a11y: LandingContent['a11y']
  languages: LandingContent['languages']
  lang: LandingLang
  homeHref: string
}

const MENU_ID = 'lp-nav-menu'
const FOCUSABLE = 'a[href], button:not([disabled])'

function LanguageSwitch({ languages, lang, label, onPick }: {
  languages: LandingContent['languages']
  lang: LandingLang
  label: string
  onPick?: () => void
}) {
  return (
    <ul className="lp-lang" aria-label={label}>
      {languages.map((item) => (
        <li key={item.lang}>
          <a
            href={item.href}
            hrefLang={item.lang}
            lang={item.lang}
            aria-label={item.name}
            aria-current={item.lang === lang ? 'page' : undefined}
            className="lp-lang__link"
            onClick={() => {
              rememberLang(item.lang)
              onPick?.()
            }}
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  )
}

export function LandingNav({ nav, a11y, languages, lang, homeHref }: LandingNavProps) {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  // Menu mobile ouvert : focus sur le premier lien, focus piégé entre le bouton et le menu, Échap referme.
  useEffect(() => {
    if (!open) return
    const toggle = toggleRef.current
    const menu = menuRef.current
    if (!toggle || !menu) return
    const focusables = () => [toggle, ...Array.from(menu.querySelectorAll<HTMLElement>(FOCUSABLE))]
    focusables()[1]?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.focus()
        return
      }
      if (event.key !== 'Tab') return
      const items = focusables()
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      } else if (!items.includes(document.activeElement as HTMLElement)) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="lp-nav">
      <div className="lp-container">
        <nav aria-label={a11y.mainNav}>
          <div className="lp-nav__bar">
            <a href={homeHref} className="lp-nav__brand" aria-label={a11y.homeLink}>
              <span className="lp-nav__mark" aria-hidden="true" />
              {nav.brand}
            </a>

            <ul className="lp-nav__links">
              {nav.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="lp-nav__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="lp-nav__end">
              <div className="lp-nav__lang">
                <LanguageSwitch languages={languages} lang={lang} label={a11y.languageNav} />
              </div>
              <AcqLink href={nav.cta.href} className="lp-btn lp-btn--primary lp-btn--sm lp-nav__cta">
                {nav.cta.label}
              </AcqLink>
              <button
                ref={toggleRef}
                type="button"
                className="lp-nav__toggle"
                aria-expanded={open}
                aria-controls={MENU_ID}
                aria-label={open ? a11y.closeMenu : a11y.openMenu}
                onClick={() => setOpen((value) => !value)}
              >
                {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
              </button>
            </div>
          </div>

          <div ref={menuRef} id={MENU_ID} className="lp-nav__menu" hidden={!open}>
            <ul>
              {nav.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="lp-nav__link" onClick={close}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <LanguageSwitch languages={languages} lang={lang} label={a11y.languageNav} onPick={close} />
            <AcqLink href={nav.cta.href} className="lp-btn lp-btn--primary" onClick={close}>
              {nav.cta.label}
            </AcqLink>
          </div>
        </nav>
      </div>
    </header>
  )
}

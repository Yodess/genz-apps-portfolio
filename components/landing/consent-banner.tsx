'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import type { LandingContent } from '@/content/landing.types'
import {
  CONSENT_OPEN_EVENT,
  captureAcq,
  getConsent,
  hasPixels,
  loadPixels,
  setConsent,
  subscribeConsent,
  type Consent,
} from '@/lib/pixels'

type ConsentBannerProps = {
  content: LandingContent['consent']
}

const getServerConsent = (): Consent | 'pending' => 'pending'

// Bandeau de consentement aux pixels, et capture de l'acquisition à l'arrivée.
// Sans identifiant de pixel configuré : aucun bandeau, rien chargé. Sans « Accepter » : aucun script externe.
export function ConsentBanner({ content }: ConsentBannerProps) {
  const consent = useSyncExternalStore<Consent | 'pending'>(subscribeConsent, getConsent, getServerConsent)
  const [reopened, setReopened] = useState(false)

  useEffect(() => {
    captureAcq()
    loadPixels()
    const reopen = () => setReopened(true)
    window.addEventListener(CONSENT_OPEN_EVENT, reopen)
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen)
  }, [])

  if (!hasPixels() || (consent !== null && !reopened)) return null

  const choose = (value: 'yes' | 'no') => {
    setConsent(value)
    setReopened(false)
  }

  return (
    <div className="lp-consent" role="region" aria-label={content.label}>
      <p className="lp-consent__text">
        {content.text}{' '}
        <a href={content.more.href} className="lp-consent__more" target="_blank" rel="noopener noreferrer">
          {content.more.label}
        </a>
      </p>
      <div className="lp-consent__actions">
        <button type="button" className="lp-btn lp-btn--ghost lp-btn--sm" onClick={() => choose('no')}>
          {content.refuse}
        </button>
        <button type="button" className="lp-btn lp-btn--primary lp-btn--sm" onClick={() => choose('yes')}>
          {content.accept}
        </button>
      </div>
    </div>
  )
}

// Bouton du pied de page qui rouvre le bandeau ; absent si aucun pixel n'est configuré.
export function ConsentResetButton({ label }: { label: string }) {
  if (!hasPixels()) return null
  return (
    <button
      type="button"
      className="lp-footer__link lp-footer__button"
      onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
    >
      {label}
    </button>
  )
}

'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { LandingContent, LandingLang, LandingPlanId } from '@/content/landing.types'
import { BRAIN_WAITLIST_URL } from '@/lib/brain'
import { getAcq, track } from '@/lib/pixels'

// Événement émis par les boutons « Me prévenir » des cartes de tarifs : présélectionne l'offre.
const WAITLIST_PLAN_EVENT = 'genz:waitlist-plan'

type PlanOption = { id: LandingPlanId; name: string }

type WaitlistFormProps = {
  content: LandingContent['waitlist']
  plans: PlanOption[]
  lang: LandingLang
}

type Status = 'idle' | 'sending' | 'ok' | 'error'

// Liste d'attente : POST JSON vers /api/waitlist de Genz-brain (CORS, sans cookie).
export function WaitlistForm({ content, plans, lang }: WaitlistFormProps) {
  const [plan, setPlan] = useState<LandingPlanId>(content.defaultPlan)
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')
  const emailRef = useRef<HTMLInputElement>(null)
  const titleId = `${content.id}-titre`

  useEffect(() => {
    const select = (event: Event) => {
      const chosen = (event as CustomEvent<LandingPlanId>).detail
      if (!plans.some((option) => option.id === chosen)) return
      setPlan(chosen)
      emailRef.current?.focus({ preventScroll: true })
    }
    window.addEventListener(WAITLIST_PLAN_EVENT, select)
    return () => window.removeEventListener(WAITLIST_PLAN_EVENT, select)
  }, [plans])

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const email = emailRef.current?.value.trim() ?? ''
    setStatus('sending')
    setMessage('')
    try {
      const response = await fetch(BRAIN_WAITLIST_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        credentials: 'omit',
        body: JSON.stringify({ email, plan, lang, acq: getAcq() }),
      })
      const data = (await response.json().catch(() => ({}))) as { ok?: boolean; code?: string; error?: string }
      if (response.ok && data.ok) {
        setStatus('ok')
        setMessage(content.success)
        track('Lead', { content_name: 'waitlist' })
        return
      }
      let reason: string
      if (response.status === 400 && data.code === 'bad_email') reason = content.errors.badEmail
      else if (response.status === 429) reason = content.errors.tooMany
      else reason = (data.error || `HTTP ${response.status}`).slice(0, 120)
      setStatus('error')
      setMessage(content.errorPrefix + reason)
    } catch {
      // Réseau coupé, CORS refusé, serveur injoignable.
      setStatus('error')
      setMessage(content.errorPrefix + content.errors.network)
    }
  }

  return (
    <div id={content.id} className="lp-waitlist" role="group" aria-labelledby={titleId}>
      <h3 id={titleId} className="lp-h3">
        {content.title}
      </h3>
      <p className="lp-waitlist__text">{content.text}</p>
      <form className="lp-waitlist__form" onSubmit={onSubmit}>
        <label className="lp-field">
          <span className="lp-field__label">{content.emailLabel}</span>
          <input
            ref={emailRef}
            type="email"
            name="email"
            required
            autoComplete="email"
            inputMode="email"
            placeholder={content.emailPlaceholder}
            className="lp-input"
          />
        </label>
        <label className="lp-field lp-field--plan">
          <span className="lp-field__label">{content.planLabel}</span>
          <select
            name="plan"
            value={plan}
            onChange={(event) => setPlan(event.target.value as LandingPlanId)}
            className="lp-input lp-select"
          >
            {plans.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className="lp-btn lp-btn--primary lp-waitlist__submit" disabled={status === 'sending'}>
          {content.submit}
        </button>
      </form>
      <p className={`lp-waitlist__message lp-waitlist__message--${status}`} aria-live="polite">
        {message}
      </p>
    </div>
  )
}

// Bouton « Me prévenir » d'une carte : défile vers le formulaire (ancre) et présélectionne l'offre.
export function NotifyLink({ plan, href, label }: { plan: LandingPlanId; href: string; label: string }) {
  return (
    <a
      href={href}
      className="lp-btn lp-btn--ghost lp-plan__cta"
      onClick={() => window.dispatchEvent(new CustomEvent<LandingPlanId>(WAITLIST_PLAN_EVENT, { detail: plan }))}
    >
      {label}
    </a>
  )
}

// Pixels publicitaires (Meta, TikTok) et paramètres de campagne, côté navigateur.
// Portage de genz brain/public/pixels.js :
// - rien n'est chargé sans consentement (localStorage « genz.consent » = « yes ») ;
// - identifiants dans NEXT_PUBLIC_META_PIXEL_ID et NEXT_PUBLIC_TIKTOK_PIXEL_ID (vides : pas de bandeau, rien chargé) ;
// - acquisition (premier contact : utm_*, ref, page d'arrivée) gardée dans localStorage « genz.acq » ;
//   les identifiants de clic (fbclid, ttclid) ne sont gardés et transmis qu'avec le consentement.
// Toutes les fonctions sont sans effet côté serveur.

import { BRAIN_LOGIN_URL } from './brain'

const CONSENT_KEY = 'genz.consent'
const ACQ_KEY = 'genz.acq'
const CAMPAIGN_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'ref'] as const
const CLICK_IDS = ['fbclid', 'ttclid'] as const
const TIKTOK_EVENTS: Record<string, string> = { Lead: 'SubmitForm', CompleteRegistration: 'CompleteRegistration' }

export const CONSENT_OPEN_EVENT = 'genz:consent-open'
const CONSENT_CHANGE_EVENT = 'genz:consent-change'
const ACQ_CHANGE_EVENT = 'genz:acq-change'

const PIXEL_IDS = {
  meta: process.env.NEXT_PUBLIC_META_PIXEL_ID || '',
  tiktok: process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID || '',
}

export type Consent = 'yes' | 'no' | null
export type Acquisition = Partial<Record<(typeof CAMPAIGN_KEYS)[number] | (typeof CLICK_IDS)[number] | 'landing' | 'at', string>>

type Callable = (...args: unknown[]) => void
type FbqStub = Callable & { callMethod?: Callable; queue: unknown[][]; push: unknown; loaded: boolean; version: string }
interface TtqStub extends Array<unknown> {
  methods: string[]
  load: (id: string) => void
  page: Callable
  track: Callable
  _i?: Record<string, unknown[] & { _u?: string }>
  _t?: Record<string, number>
  _o?: Record<string, unknown>
  [method: string]: unknown
}

declare global {
  interface Window {
    fbq?: FbqStub
    _fbq?: FbqStub
    ttq?: TtqStub
    TiktokAnalyticsObject?: string
  }
}

const isBrowser = () => typeof window !== 'undefined'

// localStorage peut être absent ou interdit (navigation privée, données bloquées) : toujours dans un try/catch.
function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}
function write(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    /* navigation privée */
  }
}

export const hasPixels = () => Boolean(PIXEL_IDS.meta || PIXEL_IDS.tiktok)

export function getConsent(): Consent {
  if (!isBrowser()) return null
  const value = read(CONSENT_KEY)
  return value === 'yes' || value === 'no' ? value : null
}

export function subscribeConsent(onChange: () => void): () => void {
  window.addEventListener(CONSENT_CHANGE_EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}

export function openConsent() {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))
}

let loaded = false

function injectScript(src: string) {
  const script = document.createElement('script')
  script.async = true
  script.src = src
  document.head.appendChild(script)
}

function loadMeta(id: string) {
  if (window.fbq) return
  // Extrait officiel du pixel Meta, réduit.
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args)
    else fbq.queue.push(args)
  } as FbqStub
  fbq.push = fbq
  fbq.loaded = true
  fbq.version = '2.0'
  fbq.queue = []
  window.fbq = fbq
  window._fbq = fbq
  injectScript('https://connect.facebook.net/en_US/fbevents.js')
  fbq('init', id)
  fbq('track', 'PageView')
}

function loadTikTok(id: string) {
  if (window.ttq) return
  // Extrait officiel du pixel TikTok, réduit.
  window.TiktokAnalyticsObject = 'ttq'
  const ttq = [] as unknown as TtqStub
  ttq.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie']
  for (const method of ttq.methods) {
    ttq[method] = (...args: unknown[]) => {
      ttq.push([method, ...args])
    }
  }
  ttq.load = (sdkId: string) => {
    const url = 'https://analytics.tiktok.com/i18n/pixel/events.js'
    ttq._i = ttq._i || {}
    ttq._i[sdkId] = []
    ttq._i[sdkId]._u = url
    ttq._t = ttq._t || {}
    ttq._t[sdkId] = Date.now()
    ttq._o = ttq._o || {}
    injectScript(`${url}?sdkid=${encodeURIComponent(sdkId)}&lib=ttq`)
  }
  window.ttq = ttq
  ttq.load(id)
  ttq.page()
}

/** Charge les pixels si (et seulement si) des identifiants existent et que le consentement est « yes ». PageView inclus. */
export function loadPixels() {
  if (!isBrowser() || loaded || getConsent() !== 'yes' || !hasPixels()) return
  loaded = true
  if (PIXEL_IDS.meta) loadMeta(PIXEL_IDS.meta)
  if (PIXEL_IDS.tiktok) loadTikTok(PIXEL_IDS.tiktok)
}

/** Événement du tunnel (Lead…), seulement si les pixels sont chargés avec consentement. */
export function track(event: string, data: Record<string, unknown> = {}) {
  if (!isBrowser() || !loaded || getConsent() !== 'yes') return
  try {
    if (PIXEL_IDS.meta && window.fbq) window.fbq('track', event, data)
  } catch {
    /* pixel bloqué */
  }
  try {
    if (PIXEL_IDS.tiktok && window.ttq) window.ttq.track(TIKTOK_EVENTS[event] || event, data)
  } catch {
    /* pixel bloqué */
  }
}

export function setConsent(value: 'yes' | 'no') {
  write(CONSENT_KEY, value)
  if (value === 'yes') loadPixels()
  else {
    // Refus : on oublie les identifiants de clic ; les scripts déjà chargés s'arrêtent avec la page.
    const acq = getAcq()
    if (acq) write(ACQ_KEY, JSON.stringify(acq))
    if (loaded) window.location.reload()
  }
  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT))
}

/** Acquisition transmise : sans fbclid ni ttclid tant que le consentement n'est pas « yes ». */
export function getAcq(): Acquisition | null {
  if (!isBrowser()) return null
  let acq: Acquisition | null = null
  try {
    acq = JSON.parse(read(ACQ_KEY) || 'null') as Acquisition | null
  } catch {
    return null
  }
  if (!acq || typeof acq !== 'object') return null
  if (getConsent() !== 'yes') for (const key of CLICK_IDS) delete acq[key]
  return acq
}

/** Premier contact : gardé tant qu'il existe ; une visite suivante (autre campagne ou directe) ne l'écrase pas. */
export function captureAcq(): Acquisition | null {
  if (!isBrowser()) return null
  const existing = getAcq()
  if (existing) return existing
  const query = new URLSearchParams(window.location.search)
  const acq: Acquisition = {}
  for (const key of CAMPAIGN_KEYS) {
    const value = query.get(key)
    if (value) acq[key] = value.slice(0, 200)
  }
  if (getConsent() === 'yes') {
    for (const key of CLICK_IDS) {
      const value = query.get(key)
      if (value) acq[key] = value.slice(0, 200)
    }
  }
  if (!Object.keys(acq).length) return null
  acq.landing = window.location.pathname.slice(0, 100)
  acq.at = new Date().toISOString().slice(0, 10)
  write(ACQ_KEY, JSON.stringify(acq))
  window.dispatchEvent(new Event(ACQ_CHANGE_EVENT))
  return acq
}

export function subscribeAcq(onChange: () => void): () => void {
  window.addEventListener(ACQ_CHANGE_EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(ACQ_CHANGE_EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}

/** Lien vers la connexion Genz-brain, enrichi de l'acquisition (utm_* et ref seulement) pour que l'app la retrouve. */
export function withAcq(href: string): string {
  if (!isBrowser() || !href.startsWith(BRAIN_LOGIN_URL)) return href
  const acq = getAcq()
  if (!acq) return href
  const url = new URL(href)
  for (const key of CAMPAIGN_KEYS) {
    const value = acq[key]
    if (value && !url.searchParams.has(key)) url.searchParams.set(key, value)
  }
  return url.toString()
}

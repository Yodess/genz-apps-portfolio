import type { LandingStatus } from '@/content/landing.types'

// Connect et Media vivent dans la même app que Brain (un seul compte). Tant que cette version de l'app n'est pas
// en ligne, la landing les annonce « En route ». Le jour où elle l'est : NEXT_PUBLIC_SUITE_LIVE=1 au build.
export const SUITE_LIVE = process.env.NEXT_PUBLIC_SUITE_LIVE === '1'
export const SUITE_STATUS: LandingStatus = SUITE_LIVE ? 'available' : 'soon'

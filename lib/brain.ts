// Adresse de l'app Genz-brain (surchargeable pour tester contre une instance locale).
// NEXT_PUBLIC_* : valeur inscrite dans le bundle au moment du build.
export const BRAIN_URL = (process.env.NEXT_PUBLIC_BRAIN_URL || 'https://brain.genz-apps.com').replace(/\/+$/, '')
export const BRAIN_LOGIN_URL = `${BRAIN_URL}/login`
export const BRAIN_LEGAL_URL = `${BRAIN_URL}/legal`
export const BRAIN_WAITLIST_URL = `${BRAIN_URL}/api/waitlist`

import { Bricolage_Grotesque, Source_Sans_3 } from 'next/font/google'

// Polices de la landing Genz-brain (/ et /en ; /ar utilise Readex Pro). Variables posées sur le conteneur [data-theme='brain'].
// preload: false : Turbopack met en commun les préchargements de polices entre routes (elles étaient préchargées sur /ar,
// qui ne les utilise pas). Sans préchargement, le navigateur les demande dès la lecture de la CSS bloquante, et /ar ne les
// télécharge plus du tout. display: swap + métriques de repli ajustées (next/font) : pas d'attente ni de saut de mise en page.
const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', display: 'swap', preload: false })
const sourceSans = Source_Sans_3({ subsets: ['latin'], variable: '--font-source-sans', display: 'swap', preload: false })

export const LANDING_FONT_CLASSES = `${bricolage.variable} ${sourceSans.variable}`

import { Orbitron, Rajdhani, Amiri, Fira_Code } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import '@/app/globals.css'

// Fonts SaaS Quest chargées GLOBALEMENT (réutilisées par toute la app + /jointheproject).
// preload: false : elles restent chargées là où elles servent (blog, /services, /jointheproject), sans être
// préchargées sur la landing Genz-brain, qui a ses propres polices (components/landing/landing-fonts.ts).
const orbitron = Orbitron({ subsets: ['latin'], weight: ['500', '700', '900'], variable: '--font-orbitron', display: 'swap', preload: false })
const rajdhani = Rajdhani({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-rajdhani', display: 'swap', preload: false })
const amiri = Amiri({ subsets: ['arabic'], weight: ['400', '700'], variable: '--font-amiri', display: 'swap', preload: false })
const firaCode = Fira_Code({ subsets: ['latin'], variable: '--font-fira-code', display: 'swap', preload: false })

// Enveloppe <html> commune aux trois layouts racines : app/(fr), app/(en) et app/(ar).
// Un layout racine par langue, pour que le HTML servi déclare la bonne langue (et le bon sens d'écriture)
// dès la première réponse, sans attendre le navigateur. Les adresses ne changent pas : les dossiers entre
// parenthèses ne comptent pas dans l'URL.
export function RootDocument({
  lang,
  dir = 'ltr',
  children,
}: Readonly<{
  lang: 'fr' | 'en' | 'ar'
  dir?: 'ltr' | 'rtl'
  children: React.ReactNode
}>) {
  return (
    <html lang={lang} dir={dir} className={`${orbitron.variable} ${rajdhani.variable} ${amiri.variable} ${firaCode.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  )
}

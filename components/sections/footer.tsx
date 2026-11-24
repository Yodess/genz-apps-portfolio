'use client'

import { Github, MessageCircle, Send } from 'lucide-react'
import Image from 'next/image'
import { Separator } from '@/components/ui/separator'
import { WHATSAPP_URL } from '@/lib/contact'

// Le portfolio vit sur /services depuis que l'accueil est la landing Genz-brain.
const SERVICES_PATH = '/services'

const quickLinks = [
  { label: 'Projets', href: '#projets' },
  { label: 'Services', href: '#services' },
  { label: 'Processus', href: '#processus' },
  { label: 'Devis', href: '#devis' },
  { label: 'Blog', href: '/blog' },
  { label: 'Rejoindre le projet', href: '/jointheproject' },
]

const socialLinks = [
  { icon: Github, href: 'https://github.com/Yodess', label: 'GitHub' },
  { icon: MessageCircle, href: WHATSAPP_URL, label: 'WhatsApp' },
  { icon: Send, href: 'https://t.me/Genz_apps', label: 'Telegram' },
]

export function Footer() {
  const goTo = (href: string) => {
    if (href.startsWith('#')) {
      if (window.location.pathname === SERVICES_PATH) {
        document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.location.assign(`${SERVICES_PATH}${href}`)
      }
      return
    }
    window.location.assign(href)
  }

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/images/genz-apps-logo.png"
                alt="Genz Apps"
                width={140}
                height={40}
                className="h-8 w-auto invert"
              />
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Développeur full-stack spécialisé dans la création d&apos;applications web
              modernes et performantes. PWA, applications métier, agents IA, solutions sur mesure.
            </p>
            <p className="text-muted-foreground text-sm mt-3">Tipaza, Algérie</p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => goTo(link.href)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold mb-4">Réseaux</h3>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
                  aria-label={social.label}
                  title={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Genz Apps. Tous droits réservés.</p>
          <p>Conçu et développé en Algérie</p>
        </div>
      </div>
    </footer>
  )
}

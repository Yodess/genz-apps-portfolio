'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

// Le portfolio vit sur /services depuis que l'accueil est la landing Genz-brain.
const SERVICES_PATH = '/services'

const navLinks = [
  { label: 'Projets', href: '#projets' },
  { label: 'Services', href: '#services' },
  { label: 'Processus', href: '#processus' },
  { label: 'Blog', href: '/blog', external: true },
  // Libellé modifiable ici en une ligne :
  { label: 'Rejoindre le projet', href: '/jointheproject', external: true },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false)
    if (href.startsWith('#')) {
      // Ancre de section : scroll si on est sur /services, sinon on renvoie vers /services#ancre
      // (les sections Projets/Services/Processus/Devis n'existent que sur /services).
      if (window.location.pathname === SERVICES_PATH) {
        document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.location.assign(`${SERVICES_PATH}${href}`)
      }
      return
    }
    // Chemin absolu (/blog, /jointheproject)
    window.location.assign(href)
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled 
          ? 'bg-background/80 backdrop-blur-lg border-b shadow-sm' 
          : 'bg-transparent'
      )}
    >
      <nav className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => {
              if (window.location.pathname === SERVICES_PATH) window.scrollTo({ top: 0, behavior: 'smooth' })
              else window.location.assign(SERVICES_PATH)
            }}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <Image
              src="/images/genz-apps-logo.png"
              alt="Genz Apps"
              width={140}
              height={40}
              className="h-8 w-auto invert"
            />
          </button>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Button onClick={() => scrollToSection('#devis')}>
              Demander un devis
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 -mr-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="text-left px-2 py-3 text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <Button 
                className="mt-2" 
                onClick={() => scrollToSection('#devis')}
              >
                Demander un devis
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

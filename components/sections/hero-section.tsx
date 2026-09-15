'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { WHATSAPP_URL } from '@/lib/contact'

const stats = [
  { value: '4', label: 'Apps en production' },
  { value: '2', label: 'Agents IA déployés' },
  { value: '6 sem.', label: "De l'idée à la prod" },
  { value: '24h', label: 'Délai de réponse' },
]

export function HeroSection() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-secondary/50 border border-border mb-8">
            <Image
              src="/images/genz-apps-logo.png"
              alt="Genz Apps"
              width={80}
              height={24}
              className="h-5 w-auto invert"
              priority
            />
            <span className="text-sm text-muted-foreground">
              Développeur Full-Stack · Apps &amp; agents IA
            </span>
          </div>

          {/* Main heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance mb-6">
            Des applications web et des agents IA{' '}
            <span className="text-primary">livrés en production</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-4">
            PWA, applications métier sur mesure et automatisation par IA auto-hébergée
          </p>

          {/* Description */}
          <p className="text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            De la première maquette au déploiement, je construis des outils qui résolvent
            de vrais problèmes business : artisans, commerces et agences en Algérie.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="text-base px-8 py-6"
              onClick={() => scrollToSection('devis')}
            >
              Demander un devis gratuit
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-base px-8 py-6"
              onClick={() => scrollToSection('projets')}
            >
              Voir mes projets
            </Button>
          </div>

          {/* Contact direct, basse friction */}
          <div className="mt-5">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              ou discutez directement sur WhatsApp
            </a>
          </div>

          {/* Nouveauté : mise en avant IA */}
          <div className="mt-10">
            <button
              type="button"
              onClick={() => scrollToSection('projets')}
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/10 text-sm text-accent hover:bg-accent/15 transition-colors text-left"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>Nouveau : RJ360, une plateforme de diagnostic pilotée par deux agents IA</span>
              <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-12 pt-8 border-t border-border max-w-2xl mx-auto">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-bold text-primary">{s.value}</div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

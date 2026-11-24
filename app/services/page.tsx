import type { Metadata } from 'next'
import { Navbar } from '@/components/sections/navbar'
import { HeroSection } from '@/components/sections/hero-section'
import { ProjectsSection } from '@/components/sections/projects-section'
import { ServicesSection } from '@/components/sections/services-section'
import { ProcessSection } from '@/components/sections/process-section'
import { ContactSection } from '@/components/sections/contact-section'
import { Footer } from '@/components/sections/footer'

// Ancien portfolio GenZ Apps (ex-page d'accueil), déplacé ici quand genz-apps.com
// est devenu la landing Genz-brain. Titre, description et Open Graph : ceux du layout.
export const metadata: Metadata = {
  alternates: {
    canonical: 'https://www.genz-apps.com/services',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'GenZ Apps',
  url: 'https://www.genz-apps.com/services',
  description: 'Développeur full-stack spécialisé en applications web, PWA et agents IA sur mesure pour les entreprises, commerces et agences.',
  areaServed: {
    '@type': 'Country',
    name: 'Algeria',
  },
  knowsAbout: ['Next.js', 'React', 'PWA', 'TypeScript', 'PostgreSQL', 'Applications métier', 'Agents IA', 'Ollama', 'Automatisation'],
  offers: {
    '@type': 'Offer',
    description: 'Développement d\'applications web, PWA et agents IA sur mesure',
    areaServed: 'Algeria',
  },
}

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection />
        <ServicesSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

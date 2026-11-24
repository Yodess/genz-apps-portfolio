import { ChevronDown } from 'lucide-react'
import type { LandingContent } from '@/content/landing.types'
import { RevealSection } from './reveal-section'

type FaqProps = {
  content: LandingContent['faq']
}

// Section 8 : trois engagements de confidentialité, puis la FAQ en accordéon natif (<details>/<summary>).
// Données structurées FAQPage (JSON-LD) tirées des mêmes textes.
export function Faq({ content }: FaqProps) {
  const titleId = `${content.id}-titre`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.questions.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }
  return (
    <RevealSection id={content.id} className="lp-section lp-faq" labelledBy={titleId}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <div className="lp-container">
        <h2 id={titleId} className="lp-h2 lp-reveal">
          {content.title}
        </h2>

        <ul className="lp-cards lp-cards--three">
          {content.privacy.map((block, index) => (
            <li key={block.title} className={`lp-card lp-reveal lp-reveal--delay-${Math.min(index, 2)}`}>
              <h3 className="lp-h3">{block.title}</h3>
              <p className="lp-card__text">{block.text}</p>
            </li>
          ))}
        </ul>

        <div className="lp-faq__list lp-reveal">
          {content.questions.map(({ question, answer }) => (
            <details key={question} className="lp-faq__item">
              <summary className="lp-faq__question">
                <span>{question}</span>
                <ChevronDown size={20} aria-hidden="true" className="lp-faq__chevron" />
              </summary>
              <p className="lp-faq__answer">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </RevealSection>
  )
}

import type { LandingContent } from '@/content/landing.types'
import { Badge } from './badge'
import { RevealSection } from './reveal-section'

type SuiteProps = {
  content: LandingContent['suite']
  badges: LandingContent['badges']
}

// Section « La suite GenZ » : trois produits, un badge d'état chacun, un lien vers la page du produit.
// Même verre et mêmes cartes que le reste de la landing ; aucun chiffre, seulement ce que le code fait.
export function Suite({ content, badges }: SuiteProps) {
  const titleId = `${content.id}-titre`
  return (
    <RevealSection id={content.id} className="lp-section lp-suite" labelledBy={titleId}>
      <div className="lp-container">
        <header className="lp-section__head lp-reveal">
          <p className="lp-eyebrow">{content.eyebrow}</p>
          <h2 id={titleId} className="lp-h2">
            {content.title}
          </h2>
          <p className="lp-lead">{content.intro}</p>
        </header>

        <ul className="lp-cards lp-cards--three" aria-label={content.productsLabel}>
          {content.products.map((product, index) => (
            <li
              key={product.key}
              className={`lp-card lp-product lp-product--${product.key} lp-reveal lp-reveal--delay-${Math.min(index, 2)}`}
            >
              <div className="lp-card__head">
                <p className="lp-product__tagline">{product.tagline}</p>
                <Badge variant={product.status} label={badges[product.status]} />
              </div>
              <h3 className="lp-h3 lp-product__name">{product.name}</h3>
              <p className="lp-card__text">{product.text}</p>
              <ul className="lp-product__points">
                {product.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <a href={product.cta.href} className="lp-btn lp-btn--ghost lp-btn--sm lp-product__cta">
                {product.cta.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </RevealSection>
  )
}

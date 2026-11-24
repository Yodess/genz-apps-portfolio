import Image from 'next/image'
import type { ReactNode } from 'react'
import type { LandingImage } from '@/content/landing.types'

type GlassWindowProps = {
  title: string
  label?: string
  className?: string
  children: ReactNode
}

// Cadre de verre façon fenêtre : barre de titre fine à trois points, liseré, reflet.
export function GlassWindow({ title, label, className, children }: GlassWindowProps) {
  return (
    <figure className={`lp-frame${className ? ` ${className}` : ''}`} aria-label={label}>
      <div className="lp-frame__bar" aria-hidden="true">
        <span className="lp-frame__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="lp-frame__title">{title}</span>
      </div>
      {children}
    </figure>
  )
}

type FrameImageProps = {
  image: LandingImage
  sizes: string
  className?: string
}

// Capture réelle de l'app (next/image, chargement différé).
export function FrameImage({ image, sizes, className }: FrameImageProps) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      loading="lazy"
      className={className ?? 'lp-frame__img'}
    />
  )
}

// Cadre de verre façon téléphone, pour la capture mobile.
export function GlassPhone({ image, sizes }: { image: LandingImage; sizes: string }) {
  return (
    <figure className="lp-phone">
      <span className="lp-phone__speaker" aria-hidden="true" />
      <FrameImage image={image} sizes={sizes} className="lp-phone__img" />
    </figure>
  )
}

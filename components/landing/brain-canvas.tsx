'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { BrainFallback } from './brain-fallback'

// three.js n'est chargé que côté navigateur, dans un morceau séparé du bundle (aucun composant serveur ne l'importe).
const BrainScene = dynamic(() => import('./brain-scene'), {
  ssr: false,
  loading: () => <StaticBrain />,
})

function StaticBrain() {
  return (
    <div className="lp-brain">
      <BrainFallback />
    </div>
  )
}

type BrainCanvasProps = {
  heroId: string
  manifestoId: string
}

// La scène n'est demandée qu'une fois la page chargée (événement load, après le LCP), puis après une image
// (requestAnimationFrame) et au premier moment d'inactivité du navigateur. Entre-temps, le repli statique reste.
export function BrainCanvas({ heroId, manifestoId }: BrainCanvasProps) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let frame = 0
    let idle = 0
    let timer = 0
    const start = () => setReady(true)
    const hasIdle = typeof window.requestIdleCallback === 'function'
    const whenIdle = () => {
      if (hasIdle) idle = window.requestIdleCallback(start, { timeout: 3000 })
      else timer = window.setTimeout(start, 300)
    }
    const afterLoad = () => {
      frame = requestAnimationFrame(whenIdle)
    }
    if (document.readyState === 'complete') afterLoad()
    else window.addEventListener('load', afterLoad, { once: true })
    return () => {
      window.removeEventListener('load', afterLoad)
      cancelAnimationFrame(frame)
      if (idle && hasIdle) window.cancelIdleCallback(idle)
      window.clearTimeout(timer)
    }
  }, [])

  return ready ? <BrainScene heroId={heroId} manifestoId={manifestoId} /> : <StaticBrain />
}

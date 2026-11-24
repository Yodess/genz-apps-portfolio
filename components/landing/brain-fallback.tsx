// Repli statique du cerveau : affiché pendant le chargement de three.js,
// et définitivement si WebGL est indisponible (dégradé radial + halo en CSS).
export function BrainFallback() {
  return (
    <div className="lp-brain-fallback" aria-hidden="true">
      <div className="lp-brain-fallback__core" />
    </div>
  )
}

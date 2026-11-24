'use client'

import { useEffect, useRef } from 'react'
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  SRGBColorSpace,
  Scene,
  ShaderMaterial,
  Sprite,
  SpriteMaterial,
  TetrahedronGeometry,
  WebGLRenderer,
} from 'three'
import { BrainFallback } from './brain-fallback'
import {
  SWING_PERIOD,
  VIEW_PITCH,
  VIEW_YAW,
  YAW_SWING,
  clamp,
  generateBrainData,
  mulberry32,
  type BrainData,
  type Outline,
} from './brain-geometry'

/* ===========================================================================
   Cerveau en particules (three.js, sans react-three-fiber).
   - Silhouette : union de surfaces (deux hémisphères aux pôles émoussés,
     lobes temporaux, cervelet) ; un point enfoui dans une autre forme est retiré.
   - Circonvolutions : bandes sinueuses orientées ; dans les sillons, 85 % des
     points sont retirés et le reste est assombri. Fissure centrale de 0,1, vide.
   - Vue trois quarts plongeante (25°) ; le cerveau oscille autour de 35°.
   - Shader : sprite circulaire doux, taille selon la profondeur, pulsation de
     luminosité, mélange additif. Halo cyan → violet derrière le cerveau.
   - Dispersion : progress 0 → 1 entre le bas du hero et le milieu du manifeste,
     interpolé sur le GPU vers une position dispersée propre à chaque point.
   - Performance : la géométrie est générée dans un Web Worker (brain-worker.ts) ;
     rien n'est lancé sans WebGL matériel (rendu logiciel : le repli statique reste) ;
     shaders compilés en asynchrone ; appareils modestes : moitié des points ;
     téléphone et appareils modestes : 30 images par seconde au plus.
   =========================================================================== */

export const POINTS_DESKTOP = 14000
export const POINTS_MOBILE = 6000

const TETRA_COLORS = ['#22d3ee', '#a78bfa']
const FOV = 40
const CAMERA_Z = 6
const DEG = Math.PI / 180
const SEED = 20261011
// Marges de cadrage : au plus 90 % de la largeur de la colonne droite et 70 % de la hauteur du hero.
const FIT_WIDTH = 0.9
const FIT_HEIGHT = 0.7

// Tétraèdres, en fractions de l'écran (x de gauche à droite, y de haut en bas).
// Ordinateur : moitié droite et bords, jamais au-dessus de la colonne de texte (≈ 56 % à gauche).
const TETRAS_DESKTOP = [
  { fx: 0.62, fy: 0.2, z: 0.4 },
  { fx: 0.9, fy: 0.15, z: -0.5 },
  { fx: 0.975, fy: 0.48, z: 0.6 },
  { fx: 0.91, fy: 0.84, z: -0.3 },
  { fx: 0.65, fy: 0.86, z: 0.5 },
  { fx: 0.8, fy: 0.95, z: -0.6 },
]
// Téléphone : trois, sur les côtés de la bande du cerveau.
const TETRAS_MOBILE = [
  { fx: 0.08, fy: 0.17, z: 0 },
  { fx: 0.93, fy: 0.24, z: 0 },
  { fx: 0.88, fy: 0.44, z: 0 },
]

type BrainSceneProps = {
  heroId: string
  manifestoId: string
}

export default function BrainScene({ heroId, manifestoId }: BrainSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    // WebGL absent ou seulement logiciel (SwiftShader, llvmpipe…) : le repli CSS reste affiché, rien de lourd n'est lancé.
    if (!host || !hasHardwareWebGL()) return
    const lowEnd = isLowEndDevice()
    const isSmall = window.matchMedia('(max-width: 767px)').matches
    const base = isSmall ? POINTS_MOBILE : POINTS_DESKTOP
    const count = lowEnd ? Math.round(base / 2) : base
    let dispose: (() => void) | null = null
    let cancelled = false
    const job = requestBrainData(count)
    job.promise.then((data) => {
      if (!cancelled) dispose = mountBrain(host, heroId, manifestoId, data, { lowPower: lowEnd || isSmall, isSmall })
    })
    return () => {
      cancelled = true
      job.cancel()
      dispose?.()
    }
  }, [heroId, manifestoId])

  return (
    <div ref={hostRef} className="lp-brain">
      <BrainFallback />
    </div>
  )
}

/* ---------------------------------------------------------------------------
   Montage impératif de la scène. Renvoie la fonction de nettoyage.
   --------------------------------------------------------------------------- */
type MountOptions = {
  // Téléphone ou appareil modeste : 30 images par seconde au plus.
  lowPower: boolean
  isSmall: boolean
}

function mountBrain(
  host: HTMLDivElement,
  heroId: string,
  manifestoId: string,
  data: BrainData,
  { lowPower, isSmall }: MountOptions,
): (() => void) | null {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const desktopQuery = window.matchMedia('(min-width: 1024px)')
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches

  let renderer: WebGLRenderer
  try {
    renderer = new WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: 'high-performance',
      failIfMajorPerformanceCaveat: true,
    })
  } catch {
    return null
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 2))
  renderer.setClearColor(0x000000, 0)
  const canvas = renderer.domElement
  canvas.className = 'lp-brain__canvas'
  canvas.setAttribute('aria-hidden', 'true')
  host.appendChild(canvas)

  const scene = new Scene()
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 60)
  camera.position.set(0, 0, CAMERA_Z)

  // root : placement selon l'écran ; tilt : parallaxe souris ; brain : vue plongeante + oscillation.
  const root = new Group()
  const tilt = new Group()
  const brain = new Group()
  brain.rotation.set(VIEW_PITCH, VIEW_YAW, 0)
  tilt.add(brain)
  root.add(tilt)
  // Les tétraèdres sont placés en coordonnées d'écran, hors du groupe du cerveau.
  const tetraLayer = new Group()
  scene.add(root, tetraLayer)

  // --- Halo doux derrière le cerveau ------------------------------------------
  const haloTexture = makeRadialTexture(256, [
    [0, 'rgba(34, 211, 238, 0.55)'],
    [0.35, 'rgba(96, 165, 250, 0.22)'],
    [0.62, 'rgba(167, 139, 250, 0.12)'],
    [1, 'rgba(167, 139, 250, 0)'],
  ])
  haloTexture.colorSpace = SRGBColorSpace
  const haloMaterial = new SpriteMaterial({
    map: haloTexture,
    transparent: true,
    opacity: 0.6,
    depthWrite: false,
    blending: AdditiveBlending,
  })
  const halo = new Sprite(haloMaterial)
  halo.scale.set(3.6, 3, 1)
  halo.position.set(0, 0, -1.4)
  halo.renderOrder = -1
  root.add(halo)

  // --- Nuage de points ------------------------------------------------------
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(data.positions, 3))
  geometry.setAttribute('aScatter', new BufferAttribute(data.scatter, 3))
  geometry.setAttribute('aColor', new BufferAttribute(data.colors, 3))
  geometry.setAttribute('aMeta', new BufferAttribute(data.meta, 3))
  geometry.setAttribute('aNormal', new BufferAttribute(data.normals, 3))
  const outline = data.outline
  const spriteTexture = makeRadialTexture(64, [
    [0, 'rgba(255, 255, 255, 1)'],
    [0.3, 'rgba(255, 255, 255, 0.82)'],
    [0.6, 'rgba(255, 255, 255, 0.25)'],
    [1, 'rgba(255, 255, 255, 0)'],
  ])
  const pointsMaterial = new ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uPixelRatio: { value: renderer.getPixelRatio() },
      uSize: { value: 24 },
      uSprite: { value: spriteTexture },
    },
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  })
  const points = new Points(geometry, pointsMaterial)
  // Les points dispersés sortent de la sphère englobante d'origine : pas de culling.
  points.frustumCulled = false
  brain.add(points)

  // --- Tétraèdres de verre (fil de fer + remplissage très léger) -------------
  const tetraGeometry = new TetrahedronGeometry(1)
  const wireOpacity = isSmall ? 0.28 : 0.55
  const fillOpacity = isSmall ? 0.03 : 0.06
  const wireMaterials = TETRA_COLORS.map(
    (color) => new MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: wireOpacity, depthWrite: false }),
  )
  const fillMaterial = new MeshBasicMaterial({
    color: '#a5b4fc',
    transparent: true,
    opacity: fillOpacity,
    side: DoubleSide,
    depthWrite: false,
    blending: AdditiveBlending,
  })
  const tetraRand = mulberry32(7)
  const tetraSlots = isSmall ? TETRAS_MOBILE : TETRAS_DESKTOP
  const tetras = tetraSlots.map((slot, index) => {
    const group = new Group()
    group.add(new Mesh(tetraGeometry, fillMaterial), new Mesh(tetraGeometry, wireMaterials[index % wireMaterials.length]))
    group.scale.setScalar(isSmall ? 0.09 + tetraRand() * 0.05 : 0.12 + tetraRand() * 0.1)
    group.rotation.set(tetraRand() * 6, tetraRand() * 6, tetraRand() * 6)
    tetraLayer.add(group)
    return {
      group,
      slot,
      x: 0,
      y: 0,
      phase: tetraRand() * Math.PI * 2,
      spin: 0.12 + tetraRand() * 0.25,
    }
  })

  // --- Placement selon la taille de l'écran ---------------------------------
  const hero = document.getElementById(heroId)
  const heroTitle = hero?.querySelector('h1') ?? null
  const heroCopy = hero?.querySelector('.lp-hero__copy') ?? null
  const stage = host.closest('.lp-stage')
  let baseX = 0
  let baseY = 0
  const layout = () => {
    const width = host.clientWidth || window.innerWidth
    const height = host.clientHeight || window.innerHeight
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    const visibleHeight = 2 * CAMERA_Z * Math.tan((FOV / 2) * DEG)
    const visibleWidth = visibleHeight * camera.aspect
    const worldPerPx = visibleHeight / height
    const navPx = parseFloat(getComputedStyle(host).getPropertyValue('--lp-nav-h')) || 76

    let targetWidth: number
    let targetHeight: number
    let centerPxX: number
    let centerPxY: number
    const column = desktopQuery.matches ? freeColumn() : null
    if (column) {
      // Ordinateur : dans la colonne libre, à l'opposé du texte (≤ 90 % de sa largeur, ≤ 70 % du hero), centré sur le titre.
      const heroHeight = Math.min(hero?.getBoundingClientRect().height ?? height, height)
      targetWidth = column.width * FIT_WIDTH * worldPerPx
      targetHeight = heroHeight * FIT_HEIGHT * worldPerPx
      centerPxX = column.center
      centerPxY = titleCenterPx() ?? height * 0.45
    } else {
      // Téléphone et tablette : bande de ≈ 38 vh sous la navigation, le texte suit.
      const band = height * 0.38
      targetWidth = (width - 32) * FIT_WIDTH * worldPerPx
      targetHeight = band * 0.9 * worldPerPx
      centerPxX = width / 2
      centerPxY = navPx + band / 2
    }

    const fit = fitOutline(outline, targetWidth, targetHeight)
    // Le cerveau reste entier à l'écran, sous la navigation.
    const halfPx = fit.height / worldPerPx / 2
    centerPxY = clamp(centerPxY, navPx + halfPx + 8, height - halfPx - 8)
    baseX = (centerPxX / width - 0.5) * visibleWidth - fit.centerX
    baseY = (0.5 - centerPxY / height) * visibleHeight - fit.centerY
    root.scale.setScalar(fit.scale)

    // De droite à gauche (arabe), le texte est à droite : les tétraèdres passent en miroir.
    const mirrored = isRtl()
    for (const tetra of tetras) {
      const fx = mirrored ? 1 - tetra.slot.fx : tetra.slot.fx
      tetra.x = (fx - 0.5) * visibleWidth
      tetra.y = (0.5 - tetra.slot.fy) * visibleHeight
    }
  }

  const isRtl = () => getComputedStyle(host).direction === 'rtl'

  // Colonne libre du hero, en pixels de la scène : du bord du texte au bord du conteneur, du côté opposé au texte
  // (à droite en français et en anglais, à gauche en arabe).
  const freeColumn = (): { width: number; center: number } | null => {
    const container = heroCopy?.parentElement
    if (!heroCopy || !container) return null
    const hostLeft = host.getBoundingClientRect().left
    const copy = heroCopy.getBoundingClientRect()
    const box = container.getBoundingClientRect()
    const style = getComputedStyle(container)
    let left: number
    let right: number
    if (isRtl()) {
      left = box.left - hostLeft + (parseFloat(style.paddingLeft) || 0)
      right = copy.left - hostLeft - 24
    } else {
      left = copy.right - hostLeft + 24
      right = box.right - hostLeft - (parseFloat(style.paddingRight) || 0)
    }
    const widthPx = right - left
    return widthPx > 120 ? { width: widthPx, center: left + widthPx / 2 } : null
  }

  // Position verticale du centre du titre, en pixels de la scène (défilement à 0).
  const titleCenterPx = (): number | null => {
    if (!heroTitle || !stage) return null
    const titleRect = heroTitle.getBoundingClientRect()
    return titleRect.top - stage.getBoundingClientRect().top + titleRect.height / 2
  }

  // --- Défilement : progress de dispersion ----------------------------------
  const manifesto = document.getElementById(manifestoId)
  let targetProgress = 0
  let progress = 0
  const readProgress = () => {
    if (!hero || !manifesto) return
    const viewport = window.innerHeight
    const heroBottom = hero.getBoundingClientRect().bottom
    const rect = manifesto.getBoundingClientRect()
    // 0 quand le bas du hero touche le bas de l'écran, 1 quand le milieu du manifeste est au milieu.
    const start = heroBottom - viewport
    const end = rect.top + rect.height / 2 - viewport / 2
    const span = end - start
    targetProgress = span > 0 ? clamp(-start / span, 0, 1) : start <= 0 ? 1 : 0
  }

  // --- Souris (ordinateur seulement) ----------------------------------------
  let pointerX = 0
  let pointerY = 0
  const onPointerMove = (event: PointerEvent) => {
    if (!desktopQuery.matches) return
    pointerX = (event.clientX / window.innerWidth) * 2 - 1
    pointerY = (event.clientY / window.innerHeight) * 2 - 1
  }

  // --- Mise à jour d'une image ----------------------------------------------
  let elapsed = 0
  let parallaxX = 0
  let parallaxY = 0
  const update = (dt: number) => {
    elapsed += dt
    progress += (targetProgress - progress) * (1 - Math.exp(-dt * 5))
    const uniforms = pointsMaterial.uniforms
    uniforms.uTime.value = elapsed
    uniforms.uProgress.value = progress

    // Oscillation lente autour de la vue trois quarts : la fissure et les deux hémisphères restent visibles.
    brain.rotation.y = VIEW_YAW + YAW_SWING * Math.sin((elapsed * Math.PI * 2) / SWING_PERIOD)
    const ease = 1 - Math.exp(-dt * 3)
    tilt.rotation.x += (pointerY * 0.12 - tilt.rotation.x) * ease
    tilt.rotation.y += (pointerX * 0.2 - tilt.rotation.y) * ease
    parallaxX += (pointerX - parallaxX) * ease
    parallaxY += (pointerY - parallaxY) * ease

    root.position.set(baseX * (1 - 0.55 * progress), baseY * (1 - progress), 0)

    // Tétraèdres : dérive lente, parallaxe plus forte que le cerveau (profondeur), écartés par la dispersion.
    const spread = 1 + progress * 0.6
    for (const tetra of tetras) {
      const depth = 1 + tetra.slot.z * 0.5
      tetra.group.position.set(
        tetra.x * spread + parallaxX * 0.18 * depth,
        (tetra.y + Math.sin(elapsed * 0.45 + tetra.phase) * 0.1) * spread - parallaxY * 0.12 * depth,
        tetra.slot.z,
      )
      tetra.group.rotation.x += dt * tetra.spin
      tetra.group.rotation.y += dt * tetra.spin * 0.7
    }
    const fade = 1 - 0.6 * progress
    for (const material of wireMaterials) material.opacity = wireOpacity * fade
    fillMaterial.opacity = fillOpacity * fade
    haloMaterial.opacity = 0.6 * (1 - 0.7 * progress)
  }

  const render = () => renderer.render(scene, camera)
  const markReady = () => {
    host.dataset.ready = 'true'
  }

  // --- Boucle : en pause si l'onglet est caché ou la scène hors écran -------
  let frameId = 0
  let running = false
  let last = 0
  let inView = true
  let disposed = false
  // Téléphone et appareils modestes : une image sur deux (≈ 30 par seconde).
  const minFrameMs = lowPower ? 32 : 0
  let compiled = false
  const frame = (now: number) => {
    frameId = requestAnimationFrame(frame)
    if (now - last < minFrameMs) return
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    update(dt)
    render()
  }
  const start = () => {
    if (running) return
    running = true
    last = performance.now()
    frameId = requestAnimationFrame(frame)
  }
  const stop = () => {
    running = false
    cancelAnimationFrame(frameId)
  }
  const syncLoop = () => {
    if (compiled && !document.hidden && inView) start()
    else stop()
  }
  const relayout = () => {
    if (disposed) return
    layout()
    if (compiled && (reduceMotion || !running)) {
      update(0)
      render()
    }
  }

  layout()
  readProgress()
  progress = targetProgress
  update(0)
  // Shaders compilés sans bloquer le fil principal (KHR_parallel_shader_compile si disponible),
  // puis première image, fondu depuis le repli, et départ de la boucle.
  renderer
    .compileAsync(scene, camera)
    .catch(() => undefined)
    .then(() => {
      if (disposed) return
      compiled = true
      render()
      markReady()
      // Mouvement réduit : cette seule image suffit, pas de boucle.
      if (!reduceMotion) syncLoop()
    })

  // Le titre peut bouger quand les polices finissent de charger : on recale le cerveau.
  document.fonts?.ready.then(relayout).catch(() => undefined)

  const resizeObserver = new ResizeObserver(relayout)
  resizeObserver.observe(host)

  // Mouvement réduit : une seule image (re-rendue au redimensionnement), pas de boucle.
  if (reduceMotion) {
    return () => {
      disposed = true
      resizeObserver.disconnect()
      disposeAll()
    }
  }

  const intersectionObserver = new IntersectionObserver((entries) => {
    inView = entries.some((entry) => entry.isIntersecting)
    syncLoop()
  })
  intersectionObserver.observe(host)

  window.addEventListener('scroll', readProgress, { passive: true })
  window.addEventListener('resize', readProgress)
  document.addEventListener('visibilitychange', syncLoop)
  if (finePointer) window.addEventListener('pointermove', onPointerMove, { passive: true })
  syncLoop()

  return () => {
    disposed = true
    stop()
    intersectionObserver.disconnect()
    resizeObserver.disconnect()
    window.removeEventListener('scroll', readProgress)
    window.removeEventListener('resize', readProgress)
    document.removeEventListener('visibilitychange', syncLoop)
    window.removeEventListener('pointermove', onPointerMove)
    disposeAll()
  }

  function disposeAll() {
    geometry.dispose()
    pointsMaterial.dispose()
    spriteTexture.dispose()
    haloMaterial.dispose()
    haloTexture.dispose()
    tetraGeometry.dispose()
    fillMaterial.dispose()
    for (const material of wireMaterials) material.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
    canvas.remove()
    delete host.dataset.ready
  }
}

/* ---------------------------------------------------------------------------
   Cadrage : encombrement réel à l'écran (perspective comprise) sur toute l'oscillation
   --------------------------------------------------------------------------- */
// Échelle qui fait tenir le cerveau dans targetWidth × targetHeight (unités du plan z = 0), et son centre.
function fitOutline(outline: Outline, targetWidth: number, targetHeight: number) {
  const measure = (scale: number) => {
    let minX = Infinity
    let maxX = -Infinity
    let minY = Infinity
    let maxY = -Infinity
    for (let i = 0; i < outline.length; i += 3) {
      // Projection perspective ramenée au plan z = 0.
      const factor = CAMERA_Z / (CAMERA_Z - outline[i + 2] * scale)
      const x = outline[i] * scale * factor
      const y = outline[i + 1] * scale * factor
      if (x < minX) minX = x
      if (x > maxX) maxX = x
      if (y < minY) minY = y
      if (y > maxY) maxY = y
    }
    return { width: maxX - minX, height: maxY - minY, centerX: (minX + maxX) / 2, centerY: (minY + maxY) / 2 }
  }
  let scale = 1
  let box = measure(scale)
  for (let pass = 0; pass < 3; pass++) {
    scale *= Math.min(targetWidth / box.width, targetHeight / box.height)
    box = measure(scale)
  }
  return { scale, ...box }
}

/* ---------------------------------------------------------------------------
   Shaders
   --------------------------------------------------------------------------- */
const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  uniform float uPixelRatio;
  uniform float uSize;
  attribute vec3 aScatter;
  attribute vec3 aColor;
  attribute vec3 aMeta; // x : taille, y : phase, z : retard de dispersion
  attribute vec3 aNormal; // normale de la surface au point
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    // Chaque point part avec un léger retard, puis glisse en douceur (smoothstep).
    float t = clamp((uProgress - aMeta.z * 0.35) / 0.65, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    vec3 p = mix(position, aScatter, t);
    p *= 1.0 + 0.012 * sin(uTime * 0.9);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float depth = max(-mv.z, 0.5);
    gl_PointSize = min(uSize * aMeta.x * uPixelRatio / depth, 26.0 * uPixelRatio);

    // Faces arrière et rasantes atténuées : la coquille se lit comme une surface éclairée de face,
    // sillons et fissure compris (sinon les bords, vus en enfilade, brillent plus que le centre).
    float facing = dot(normalize(normalMatrix * aNormal), normalize(-mv.xyz));
    float front = mix(0.08, 1.0, smoothstep(-0.05, 0.75, facing));

    // Légère pulsation de luminosité, opacité ≈ 0,9.
    float pulse = 0.82 + 0.18 * sin(uTime * 1.6 + aMeta.y);
    vColor = aColor;
    vAlpha = 0.9 * pulse * mix(front, 1.0, t) * (1.0 - 0.45 * t);
  }
`

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uSprite;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float a = texture2D(uSprite, gl_PointCoord).a;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`

// Texture de dégradé radial dessinée sur un canvas (sprite des points, halo).
function makeRadialTexture(size: number, stops: Array<[number, string]>): CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const context = canvas.getContext('2d')
  if (context) {
    const half = size / 2
    const gradient = context.createRadialGradient(half, half, 0, half, half, half)
    for (const [offset, color] of stops) gradient.addColorStop(offset, color)
    context.fillStyle = gradient
    context.fillRect(0, 0, size, size)
  }
  return new CanvasTexture(canvas)
}

/* ---------------------------------------------------------------------------
   Capacités de l'appareil et génération hors du fil principal
   --------------------------------------------------------------------------- */

// Vrai seulement si un contexte WebGL accéléré est disponible : avec failIfMajorPerformanceCaveat,
// la création échoue quand le navigateur ne dispose que d'un rendu logiciel.
function hasHardwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas')
    const options = { failIfMajorPerformanceCaveat: true }
    const gl = (probe.getContext('webgl2', options) || probe.getContext('webgl', options)) as WebGLRenderingContext | null
    if (!gl) return false
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

function isLowEndDevice(): boolean {
  const nav = navigator as Navigator & { deviceMemory?: number }
  return (nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory ?? 8) <= 4
}

// Géométrie générée dans un Web Worker ; en repli (worker indisponible ou en erreur), sur le fil principal.
function requestBrainData(count: number): { promise: Promise<BrainData>; cancel: () => void } {
  let worker: Worker | null = null
  let timer = 0
  const promise = new Promise<BrainData>((resolve) => {
    const fallback = () => {
      worker?.terminate()
      worker = null
      timer = window.setTimeout(() => resolve(generateBrainData(count, SEED)), 0)
    }
    try {
      worker = new Worker(new URL('./brain-worker.ts', import.meta.url), { type: 'module' })
      worker.onmessage = (event: MessageEvent<BrainData>) => {
        worker?.terminate()
        worker = null
        resolve(event.data)
      }
      worker.onerror = fallback
      worker.postMessage({ count, seed: SEED })
    } catch {
      fallback()
    }
  })
  return {
    promise,
    cancel: () => {
      worker?.terminate()
      worker = null
      window.clearTimeout(timer)
    },
  }
}

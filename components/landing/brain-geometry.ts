// Génération procédurale du nuage « cerveau » : code pur (sans three.js ni DOM),
// exécuté dans un Web Worker (brain-worker.ts) pour ne pas occuper le fil principal,
// ou sur le fil principal en repli si le worker est indisponible.

export const DEG = Math.PI / 180

// Palette du graphe de l'app : ≈ 60 % cyan/bleu, 20 % violet, 10 % rose, 10 % ambre.
const PALETTE = [
  { hue: 188, weight: 0.38 },
  { hue: 218, weight: 0.22 },
  { hue: 262, weight: 0.2 },
  { hue: 340, weight: 0.1 },
  { hue: 38, weight: 0.1 },
]
// Vue plongeante de 25° ; le cerveau oscille de 5° à 65° autour de son axe vertical, un aller-retour en 40 s.
export const VIEW_PITCH = 25 * DEG
export const VIEW_YAW = 35 * DEG
export const YAW_SWING = 30 * DEG
export const SWING_PERIOD = 40
// Fissure : demi-écart entre les hémisphères (écart total ≈ 0,1).
const FISSURE_HALF_GAP = 0.05
// Formes de base (unités locales). Hémisphère : demi-axes extérieur / intérieur, haut / bas, longueur.
const HEMI = { lateral: 0.62, medial: 0.16, top: 0.66, bottom: 0.42, length: 1 }
const HEMI_OFFSET = HEMI.medial + FISSURE_HALF_GAP
// Lobe temporal : renflement latéral bas, vers l'avant.
const TEMPORAL = { x: 0.5, y: -0.3, z: 0.14, rx: 0.27, ry: 0.24, rz: 0.52 }
// Cervelet : en bas à l'arrière, sous les lobes occipitaux.
const CEREBELLUM = { x: 0, y: -0.43, z: -0.64, rx: 0.52, ry: 0.25, rz: 0.33 }
// Circonvolutions : fréquence du bruit et demi-largeur des sillons (en valeur de bruit).
const GYRI_FREQUENCY = 4.2
const SULCUS_WIDTH = 0.13

// Données du nuage, en tableaux typés transférables (aucune copie entre le worker et la page).
export type BrainData = {
  positions: Float32Array
  scatter: Float32Array
  colors: Float32Array
  meta: Float32Array
  normals: Float32Array
  outline: Float32Array
}

/* ---------------------------------------------------------------------------
   Cadrage : encombrement réel à l'écran sur toute l'oscillation
   --------------------------------------------------------------------------- */
export type Outline = Float32Array

// Un point sur dix, tourné aux angles extrêmes et intermédiaires de l'oscillation (repère du groupe « root »).
export function sampleOutline(positions: Float32Array): Outline {
  const stride = 10
  const angles = 9
  const total = Math.floor(positions.length / 3 / stride)
  const out = new Float32Array(total * angles * 3)
  const cosP = Math.cos(VIEW_PITCH)
  const sinP = Math.sin(VIEW_PITCH)
  let k = 0
  for (let a = 0; a < angles; a++) {
    const yaw = VIEW_YAW - YAW_SWING + (2 * YAW_SWING * a) / (angles - 1)
    const cosY = Math.cos(yaw)
    const sinY = Math.sin(yaw)
    for (let i = 0; i < total; i++) {
      const x = positions[i * stride * 3]
      const y = positions[i * stride * 3 + 1]
      const z = positions[i * stride * 3 + 2]
      // Ry(yaw) puis Rx(pitch), comme brain.rotation (ordre XYZ).
      const x1 = x * cosY + z * sinY
      const z1 = -x * sinY + z * cosY
      out[k++] = x1
      out[k++] = y * cosP - z1 * sinP
      out[k++] = y * sinP + z1 * cosP
    }
  }
  return out
}

/* ---------------------------------------------------------------------------
   Génération du nuage
   --------------------------------------------------------------------------- */
type BrainSample = {
  x: number
  y: number
  z: number
  nx: number
  ny: number
  nz: number
  sulcus: number
  part: 'hemi' | 'temporal' | 'cerebellum'
}

export function generateBrainData(count: number, seed: number): BrainData {
  const rand = mulberry32(seed)
  const positions = new Float32Array(count * 3)
  const scatter = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const meta = new Float32Array(count * 3)
  const palette = PALETTE.map(({ hue }) => hslToRgb(hue, 0.9, 0.62))
  const normals = new Float32Array(count * 3)
  const sample: BrainSample = { x: 0, y: 0, z: 0, nx: 0, ny: 1, nz: 0, sulcus: 0, part: 'hemi' }

  for (let i = 0; i < count; i++) {
    // Tirage jusqu'à un point visible : hors des autres formes, et 85 % des points de sillon retirés.
    for (let attempt = 0; attempt < 24; attempt++) {
      if (!sampleBrainPoint(rand, sample)) continue
      if (sample.sulcus > 0.5 && rand() < 0.85) continue
      break
    }
    const { x, y, z, sulcus } = sample

    positions[i * 3] = x
    positions[i * 3 + 1] = y
    positions[i * 3 + 2] = z
    normals[i * 3] = sample.nx
    normals[i * 3 + 1] = sample.ny
    normals[i * 3 + 2] = sample.nz

    // Position dispersée : direction aléatoire propre à chaque point, étirée en largeur.
    const su = rand() * 2 - 1
    const st = rand() * Math.PI * 2
    const sr = Math.sqrt(1 - su * su)
    const distance = 1.6 + Math.pow(rand(), 0.7) * 4.4
    scatter[i * 3] = x + sr * Math.cos(st) * distance * 1.5
    scatter[i * 3 + 1] = y + sr * Math.sin(st) * distance
    scatter[i * 3 + 2] = z + su * distance * 0.5

    // Couleur tirée de la palette pondérée ; cervelet en bleu et violet ; sillons assombris à 40 %.
    const colorIndex = sample.part === 'cerebellum' ? (rand() < 0.5 ? 1 : 2) : pickWeighted(rand())
    const base = palette[colorIndex]
    const light = (0.85 + 0.3 * rand()) * (sulcus > 0.5 ? 0.4 : 1)
    colors[i * 3] = Math.min(base[0] * light, 1)
    colors[i * 3 + 1] = Math.min(base[1] * light, 1)
    colors[i * 3 + 2] = Math.min(base[2] * light, 1)

    const star = rand() < 0.02
    meta[i * 3] = star ? 1.9 : 0.85 + rand() * rand() * 0.45
    meta[i * 3 + 1] = rand() * Math.PI * 2
    meta[i * 3 + 2] = rand()
  }

  return { positions, scatter, colors, meta, normals, outline: sampleOutline(positions) }
}

// Tire un point sur la surface d'une des formes ; renvoie false s'il est enfoui dans une autre forme.
function sampleBrainPoint(rand: () => number, out: BrainSample): boolean {
  const u = rand() * 2 - 1
  const theta = rand() * Math.PI * 2
  const ring = Math.sqrt(1 - u * u)
  let dx = ring * Math.cos(theta)
  const dy = ring * Math.sin(theta)
  const dz = u
  const thickness = 1 + (rand() * 2 - 1) * 0.04
  const pick = rand()
  const side = rand() < 0.5 ? -1 : 1

  if (pick < 0.12) {
    // Cervelet : lamelles horizontales serrées.
    const c = CEREBELLUM
    let px = dx * c.rx
    let py = dy * c.ry
    let pz = dz * c.rz
    setNormal(out, px / (c.rx * c.rx), py / (c.ry * c.ry), pz / (c.rz * c.rz))
    const folia = Math.sin((py * 34 + noise3(px * 3, py * 3, pz * 3) * 1.4) * Math.PI)
    const sulcus = smoothstep(0.55, 0.85, folia)
    const k = thickness * (1 - 0.06 * sulcus)
    px = px * k + c.x
    py = py * k + c.y
    pz = pz * k + c.z
    if (insideCerebrum(px, py, pz, 0.98)) return false
    out.x = px
    out.y = py
    out.z = pz
    out.sulcus = sulcus
    out.part = 'cerebellum'
    return true
  }

  let px: number
  let py: number
  let pz: number
  let nx: number
  let ny: number
  let nz: number
  let medial = false
  // Décalage de la forme, ajouté après le relief (le rayon du relief reste local).
  let offsetX: number
  let offsetY = 0
  let offsetZ = 0

  if (pick < 0.26) {
    // Lobe temporal : renflement latéral bas, vers l'avant.
    const t = TEMPORAL
    px = dx * t.rx
    py = dy * t.ry
    pz = dz * t.rz
    nx = px / (t.rx * t.rx)
    ny = py / (t.ry * t.ry)
    nz = pz / (t.rz * t.rz)
    offsetX = side * t.x
    offsetY = t.y
    offsetZ = t.z
    out.part = 'temporal'
  } else {
    // Hémisphère : face interne plate (fissure), dessous aplati, pôles avant et arrière émoussés.
    if (dx * side < 0 && rand() < 0.5) dx = -dx
    medial = dx * side < 0
    const ax = medial ? HEMI.medial : HEMI.lateral
    const ay = dy < 0 ? HEMI.bottom : HEMI.top
    const az = HEMI.length
    px = dx * ax
    py = dy * ay
    pz = Math.sign(dz) * Math.pow(Math.abs(dz), 0.82) * az
    nx = px / (ax * ax)
    ny = py / (ay * ay)
    nz = pz / (az * az)
    offsetX = side * HEMI_OFFSET
    out.part = 'hemi'
  }
  const nLength = Math.hypot(nx, ny, nz) || 1
  nx /= nLength
  ny /= nLength
  nz /= nLength
  out.nx = nx
  out.ny = ny
  out.nz = nz

  // Circonvolutions : lignes de niveau zéro d'un bruit lisse (une octave), déformé par un bruit lent.
  // On obtient des sillons sinueux en labyrinthe, de largeur régulière sur toute la surface (≈ 20 %).
  const sulcus = sulcusAt(px + offsetX, py + offsetY, pz + offsetZ)
  const radius = Math.hypot(px, py, pz)
  const raw = (0.035 - 0.105 * sulcus) * radius
  // Face interne : seulement des sillons (rentrés), sinon les gyri combleraient la fissure.
  const displacement = medial ? Math.min(0, raw) : raw
  px = (px + nx * displacement) * thickness + offsetX
  py = (py + ny * displacement) * thickness + offsetY
  pz = (pz + nz * displacement) * thickness + offsetZ

  if (out.part === 'temporal' && insideHemisphere(px, py, pz, side, 0.97)) return false
  if (out.part === 'hemi' && insideTemporal(px, py, pz, side, 0.97)) return false
  out.x = px
  out.y = py
  out.z = pz
  out.sulcus = sulcus
  return true
}

// Sillon (1) ou gyrus (0) en un point de la surface.
function sulcusAt(x: number, y: number, z: number): number {
  const wx = noise3(x * 1.6 + 3.1, y * 1.6, z * 1.6)
  const wy = noise3(x * 1.6, y * 1.6 + 7.7, z * 1.6)
  const wz = noise3(x * 1.6, y * 1.6, z * 1.6 + 1.9)
  const n = noise3(x * GYRI_FREQUENCY + wx * 1.3, y * GYRI_FREQUENCY + wy * 1.3, z * GYRI_FREQUENCY + wz * 1.3)
  return 1 - smoothstep(SULCUS_WIDTH * 0.45, SULCUS_WIDTH, Math.abs(n))
}

function setNormal(out: BrainSample, x: number, y: number, z: number) {
  const length = Math.hypot(x, y, z) || 1
  out.nx = x / length
  out.ny = y / length
  out.nz = z / length
}

function insideHemisphere(x: number, y: number, z: number, side: number, limit: number): boolean {
  const lx = x - side * HEMI_OFFSET
  const ax = lx * side >= 0 ? HEMI.lateral : HEMI.medial
  const ay = y >= 0 ? HEMI.top : HEMI.bottom
  return (lx / ax) ** 2 + (y / ay) ** 2 + (z / HEMI.length) ** 2 < limit
}

function insideTemporal(x: number, y: number, z: number, side: number, limit: number): boolean {
  const t = TEMPORAL
  return ((x - side * t.x) / t.rx) ** 2 + ((y - t.y) / t.ry) ** 2 + ((z - t.z) / t.rz) ** 2 < limit
}

function insideCerebrum(x: number, y: number, z: number, limit: number): boolean {
  return (
    insideHemisphere(x, y, z, -1, limit) ||
    insideHemisphere(x, y, z, 1, limit) ||
    insideTemporal(x, y, z, -1, limit) ||
    insideTemporal(x, y, z, 1, limit)
  )
}

function pickWeighted(value: number): number {
  let cumulative = 0
  for (let index = 0; index < PALETTE.length; index++) {
    cumulative += PALETTE[index].weight
    if (value < cumulative) return index
  }
  return PALETTE.length - 1
}

/* ---------------------------------------------------------------------------
   Outils : hasard déterministe, bruit de valeur 3D, couleurs
   --------------------------------------------------------------------------- */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function hash3(ix: number, iy: number, iz: number): number {
  let h = Math.imul(ix, 0x27d4eb2d) ^ Math.imul(iy, 0x165667b1) ^ Math.imul(iz, 0x1b873593)
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b)
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35)
  h ^= h >>> 16
  return ((h >>> 0) / 4294967295) * 2 - 1
}

// Bruit de valeur 3D lissé, dans [-1, 1].
function noise3(x: number, y: number, z: number): number {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const iz = Math.floor(z)
  const fx = x - ix
  const fy = y - iy
  const fz = z - iz
  const ux = fx * fx * (3 - 2 * fx)
  const uy = fy * fy * (3 - 2 * fy)
  const uz = fz * fz * (3 - 2 * fz)
  const x00 = lerp(hash3(ix, iy, iz), hash3(ix + 1, iy, iz), ux)
  const x10 = lerp(hash3(ix, iy + 1, iz), hash3(ix + 1, iy + 1, iz), ux)
  const x01 = lerp(hash3(ix, iy, iz + 1), hash3(ix + 1, iy, iz + 1), ux)
  const x11 = lerp(hash3(ix, iy + 1, iz + 1), hash3(ix + 1, iy + 1, iz + 1), ux)
  return lerp(lerp(x00, x10, uy), lerp(x01, x11, uy), uz)
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

function smoothstep(edge0: number, edge1: number, value: number): number {
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

// HSL (teinte en degrés) vers RVB dans [0, 1], sans gestion de l'espace colorimétrique :
// le shader écrit ces valeurs telles quelles.
function hslToRgb(hue: number, saturation: number, lightness: number): [number, number, number] {
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation
  const h = hue / 60
  const x = chroma * (1 - Math.abs((h % 2) - 1))
  const m = lightness - chroma / 2
  const [r, g, b] =
    h < 1 ? [chroma, x, 0] : h < 2 ? [x, chroma, 0] : h < 3 ? [0, chroma, x] : h < 4 ? [0, x, chroma] : h < 5 ? [x, 0, chroma] : [chroma, 0, x]
  return [r + m, g + m, b + m]
}

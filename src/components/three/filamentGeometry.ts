import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

/** Deterministic PRNG so the structure is identical on every visit. */
export function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Closed polygon curve: used for the ordered, "engineered" form of each loop. */
class PolygonCurve extends THREE.Curve<THREE.Vector3> {
  private pts: THREE.Vector3[]
  private lens: number[]
  private total: number
  constructor(pts: THREE.Vector3[]) {
    super()
    this.pts = pts
    this.lens = []
    let total = 0
    for (let i = 0; i < pts.length; i++) {
      const l = pts[i]!.distanceTo(pts[(i + 1) % pts.length]!)
      this.lens.push(l)
      total += l
    }
    this.total = total
  }
  getPoint(t: number, target = new THREE.Vector3()) {
    let d = (((t % 1) + 1) % 1) * this.total
    for (let i = 0; i < this.pts.length; i++) {
      const l = this.lens[i]!
      if (d <= l) return target.lerpVectors(this.pts[i]!, this.pts[(i + 1) % this.pts.length]!, d / l)
      d -= l
    }
    return target.copy(this.pts[0]!)
  }
}

export type LoopSpec = {
  organic: THREE.Curve<THREE.Vector3>
  ordered: THREE.Curve<THREE.Vector3>
  seed: number
}

/**
 * The Sch1z0 scribble, re-imagined in 3D: elongated, hand-drawn loops orbiting a
 * shared vertical axis, as in the logo mark. Each loop also has an "ordered" twin
 * (a clean polygonal orbit) so the shader can morph between chaos and structure.
 */
export function buildLoops(count: number, seed = 1337): LoopSpec[] {
  const rnd = mulberry32(seed)
  const loops: LoopSpec[] = []
  const up = new THREE.Vector3(0, 1, 0)
  for (let i = 0; i < count; i++) {
    const a = 0.55 + rnd() * 0.65 // horizontal radius
    const b = 1.45 + rnd() * 0.9 // vertical radius (elongated like the logo)
    const yaw = (i / count) * Math.PI + (rnd() - 0.5) * 0.9
    const tilt = (rnd() - 0.5) * 0.7
    const cx = (rnd() - 0.5) * 0.5
    const cy = (rnd() - 0.5) * 0.45
    const harmonics = [
      { f: 2 + Math.floor(rnd() * 2), amp: 0.06 + rnd() * 0.08, ph: rnd() * Math.PI * 2 },
      { f: 3 + Math.floor(rnd() * 3), amp: 0.03 + rnd() * 0.05, ph: rnd() * Math.PI * 2 },
      { f: 7 + Math.floor(rnd() * 4), amp: 0.008 + rnd() * 0.015, ph: rnd() * Math.PI * 2 },
    ]
    const q = new THREE.Quaternion()
      .setFromAxisAngle(up, yaw)
      .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), tilt))
    const zWob = 0.08 + rnd() * 0.18
    const zPh = rnd() * Math.PI * 2

    const pts: THREE.Vector3[] = []
    const N = 140
    for (let k = 0; k < N; k++) {
      const t = (k / N) * Math.PI * 2
      let r = 1
      for (const h of harmonics) r += h.amp * Math.sin(t * h.f + h.ph)
      const p = new THREE.Vector3(Math.cos(t) * a * r + cx, Math.sin(t) * b * r + cy, Math.sin(t * 2 + zPh) * zWob)
      pts.push(p.applyQuaternion(q))
    }
    const organic = new THREE.CatmullRomCurve3(pts, true, 'centripetal', 0.5)

    // ordered twin: evenly distributed hexagonal orbits
    const oYaw = (i / count) * Math.PI
    const oq = new THREE.Quaternion()
      .setFromAxisAngle(up, oYaw)
      .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), ((i % 3) - 1) * 0.18))
    const sides = 6
    const oa = 0.85 + (i % 3) * 0.12
    const ob = 1.75 + (i % 2) * 0.2
    const poly: THREE.Vector3[] = []
    for (let s = 0; s < sides; s++) {
      const t = (s / sides) * Math.PI * 2 + Math.PI / 2
      poly.push(new THREE.Vector3(Math.cos(t) * oa, Math.sin(t) * ob, 0).applyQuaternion(oq))
    }
    loops.push({ organic, ordered: new PolygonCurve(poly), seed: rnd() })
  }
  return loops
}

/** One merged geometry (single draw call) carrying both forms as attributes. */
export function buildFilamentGeometry(loops: LoopSpec[], tubular: number, radial: number) {
  const parts: THREE.BufferGeometry[] = []
  for (const loop of loops) {
    const radius = 0.009 + loop.seed * 0.013
    const g = new THREE.TubeGeometry(loop.organic, tubular, radius, radial, true)
    const o = new THREE.TubeGeometry(loop.ordered, tubular, radius, radial, true)
    g.setAttribute('aPosB', o.getAttribute('position').clone())
    g.setAttribute('aNormB', o.getAttribute('normal').clone())
    const n = g.getAttribute('position').count
    g.setAttribute('aSeed', new THREE.BufferAttribute(new Float32Array(n).fill(loop.seed), 1))
    o.dispose()
    parts.push(g)
  }
  const merged = mergeGeometries(parts, false)!
  parts.forEach((p) => p.dispose())
  merged.computeBoundingSphere()
  return merged
}

/** Particles hugging the filaments, sampled from both forms so they morph too. */
export function buildFilamentParticles(loops: LoopSpec[], count: number, seed = 7) {
  const rnd = mulberry32(seed)
  const posA = new Float32Array(count * 3)
  const posB = new Float32Array(count * 3)
  const rand = new Float32Array(count)
  const v = new THREE.Vector3()
  for (let i = 0; i < count; i++) {
    const loop = loops[Math.floor(rnd() * loops.length)]!
    const t = rnd()
    const off = new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(0.05 + Math.pow(rnd(), 3) * 0.9)
    loop.organic.getPointAt(t, v)
    posA.set([v.x + off.x, v.y + off.y, v.z + off.z], i * 3)
    loop.ordered.getPoint(t, v)
    posB.set([v.x + off.x, v.y + off.y, v.z + off.z], i * 3)
    rand[i] = rnd()
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(posA, 3))
  g.setAttribute('aPosB', new THREE.BufferAttribute(posB, 3))
  g.setAttribute('aRand', new THREE.BufferAttribute(rand, 1))
  return g
}

export function buildDust(count: number, seed = 99) {
  const rnd = mulberry32(seed)
  const pos = new Float32Array(count * 3)
  const rand = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    pos.set([(rnd() - 0.5) * 22, (rnd() - 0.5) * 14, -rnd() * 10 + 2], i * 3)
    rand[i] = rnd()
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  g.setAttribute('aRand', new THREE.BufferAttribute(rand, 1))
  return g
}

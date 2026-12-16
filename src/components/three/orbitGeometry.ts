import * as THREE from 'three'

/** Deterministic PRNG so the scene is identical on every visit. */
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

/**
 * The three orbits of the logo. Each ring is a flat ribbon in its own plane, tilted ALPHA away from the
 * viewer and turned PSI in the picture plane. The same numbers draw the 2D mark in public/brand.
 */
export const ORBIT = { radius: 1.45, width: 0.17, alpha: (68 * Math.PI) / 180 }
export const RINGS = [
  { psi: -20, phase: 0, speed: 0.34 },
  { psi: 32, phase: 2.2, speed: -0.27 },
  { psi: 95, phase: 4.1, speed: 0.41 },
].map((r) => ({ ...r, psi: (r.psi * Math.PI) / 180 }))

/** The rest pose of ring i: tilt about X, then turn about Z (matches the 2D projection). */
export function ringPose(i: number) {
  return new THREE.Quaternion().setFromEuler(new THREE.Euler(ORBIT.alpha, 0, RINGS[i]!.psi, 'ZYX'))
}

/** A circular ribbon in the XY plane. Its width tapers around the loop, so one side reads heavier. aT runs 0..1 around it. */
export function buildRibbon(phase: number, segments = 360) {
  const R = ORBIT.radius
  const W = R * ORBIT.width
  const pos = new Float32Array((segments + 1) * 2 * 3)
  const nrm = new Float32Array((segments + 1) * 2 * 3)
  const t = new Float32Array((segments + 1) * 2)
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2
    const w = (W * (0.62 + 0.38 * Math.cos(a - phase))) / 2
    const c = Math.cos(a), s = Math.sin(a)
    pos.set([c * (R + w), s * (R + w), 0, c * (R - w), s * (R - w), 0], i * 6)
    nrm.set([0, 0, 1, 0, 0, 1], i * 6)
    t[i * 2] = t[i * 2 + 1] = i / segments
  }
  const idx: number[] = []
  for (let i = 0; i < segments; i++) {
    const o = i * 2
    idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3))
  g.setAttribute('aT', new THREE.BufferAttribute(t, 1))
  g.setIndex(idx)
  g.computeBoundingSphere()
  return g
}

/** Each ring tumbles about its own fixed axis when the orbits come apart. */
export function tumbleAxes(count: number, seed = 1337) {
  const rnd = mulberry32(seed)
  return Array.from({ length: count }, () => new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize())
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

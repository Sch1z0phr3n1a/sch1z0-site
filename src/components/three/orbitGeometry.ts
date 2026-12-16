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

/**
 * A solid band around a circle in the XY plane: the logo's ribbon given thickness.
 * Its cross-section is a rounded rectangle (a superellipse) that is wide in the plane and thin across it,
 * and its width tapers around the loop so one side reads heavier, as in the 2D mark.
 * Vertices wrap around both loops instead of duplicating a seam, so computed normals stay smooth.
 */
export function buildBand(phase: number, segments = 320, profile = 24) {
  const R = ORBIT.radius
  const W = R * ORBIT.width
  const T = W * 0.16 // half thickness
  const n = 5 // superellipse exponent: 2 = ellipse, higher = squarer
  const pos = new Float32Array(segments * profile * 3)
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2
    const w = (W * (0.62 + 0.38 * Math.cos(a - phase))) / 2
    const c = Math.cos(a), s = Math.sin(a)
    for (let j = 0; j < profile; j++) {
      const th = (j / profile) * Math.PI * 2
      const ct = Math.cos(th), st = Math.sin(th)
      const x = w * Math.sign(ct) * Math.abs(ct) ** (2 / n)
      const z = T * Math.sign(st) * Math.abs(st) ** (2 / n)
      pos.set([c * (R + x), s * (R + x), z], (i * profile + j) * 3)
    }
  }
  const idx: number[] = []
  for (let i = 0; i < segments; i++) {
    const i2 = (i + 1) % segments
    for (let j = 0; j < profile; j++) {
      const j2 = (j + 1) % profile
      const a0 = i * profile + j, a1 = i * profile + j2, b0 = i2 * profile + j, b1 = i2 * profile + j2
      idx.push(a0, b0, a1, a1, b0, b1)
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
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

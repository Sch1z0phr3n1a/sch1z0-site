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

/**
 * One cube frame: the logo's square 0 taken into 3D. Twelve square-section bars.
 * X bars run the full length and own the corners; Y and Z bars butt into them, so no faces overlap.
 * Each vertex carries aT (0..1 along its bar) and aBar (a per-bar random) for the travelling pulses.
 */
export function buildFrame(half: number, thick: number, seed: number) {
  const rnd = mulberry32(seed)
  const parts: THREE.BufferGeometry[] = []
  const inner = 2 * half - thick
  const s = [-half, half]
  const add = (g: THREE.BufferGeometry, axis: 0 | 1 | 2, x: number, y: number, z: number) => {
    const pos = g.getAttribute('position')
    const n = pos.count
    const len = [g.boundingBox!.max.x - g.boundingBox!.min.x, g.boundingBox!.max.y - g.boundingBox!.min.y, g.boundingBox!.max.z - g.boundingBox!.min.z][axis]
    const t = new Float32Array(n)
    for (let i = 0; i < n; i++) t[i] = pos.getComponent(i, axis) / len + 0.5
    g.setAttribute('aT', new THREE.BufferAttribute(t, 1))
    g.setAttribute('aBar', new THREE.BufferAttribute(new Float32Array(n).fill(rnd()), 1))
    g.translate(x, y, z)
    parts.push(g)
  }
  const box = (sx: number, sy: number, sz: number) => {
    const g = new THREE.BoxGeometry(sx, sy, sz)
    g.computeBoundingBox()
    return g
  }
  for (const y of s) for (const z of s) add(box(2 * half + thick, thick, thick), 0, 0, y, z)
  for (const x of s) for (const z of s) add(box(thick, inner, thick), 1, x, 0, z)
  for (const x of s) for (const y of s) add(box(thick, thick, inner), 2, x, y, 0)
  const merged = mergeGeometries(parts, false)!
  parts.forEach((p) => p.dispose())
  merged.computeBoundingSphere()
  return merged
}

/** Each frame tumbles about its own fixed axis when the structure is "unsolved". */
export function frameAxes(count: number, seed = 1337) {
  const rnd = mulberry32(seed)
  return Array.from({ length: count }, () =>
    new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(),
  )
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

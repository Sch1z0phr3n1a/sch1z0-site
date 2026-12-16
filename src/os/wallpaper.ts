import type { Wallpaper } from './settings'

/**
 * Original pixel-art wallpapers, painted on a small canvas, then snapped to a short palette
 * with ordered dithering so they read like a 256-colour desktop. Scaled up with crisp pixels.
 */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => v / 16 - 0.5)
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))

function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 2 ** 32
  }
}

function quantize(ctx: CanvasRenderingContext2D, w: number, h: number, palette: string[], spread = 34) {
  const pal = palette.map(hex)
  const img = ctx.getImageData(0, 0, w, h)
  const d = img.data
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4
      const o = BAYER[(y % 4) * 4 + (x % 4)] * spread
      let best = 0
      let bd = Infinity
      for (let p = 0; p < pal.length; p++) {
        const c = pal[p]
        const dr = d[i] + o - c[0]
        const dg = d[i + 1] + o - c[1]
        const db = d[i + 2] + o - c[2]
        const dist = dr * dr * 0.3 + dg * dg * 0.59 + db * db * 0.11
        if (dist < bd) {
          bd = dist
          best = p
        }
      }
      ;[d[i], d[i + 1], d[i + 2]] = pal[best]
    }
  ctx.putImageData(img, 0, 0)
}

/** The three-ring sch1z0 mark, drawn as ellipses. */
function orbit(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string, width: number) {
  ctx.strokeStyle = color
  ctx.lineWidth = width
  for (const a of [-20, 32, 95]) {
    ctx.beginPath()
    ctx.ellipse(cx, cy, r, r * 0.37, (a * Math.PI) / 180, 0, Math.PI * 2)
    ctx.stroke()
  }
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.arc(cx, cy, width * 1.4, 0, Math.PI * 2)
  ctx.fill()
}

function hills(ctx: CanvasRenderingContext2D, w: number, h: number, base: number, amp: number, freq: number, phase: number, fill: string | CanvasGradient) {
  ctx.fillStyle = fill
  ctx.beginPath()
  ctx.moveTo(0, h)
  for (let x = 0; x <= w; x += 2) ctx.lineTo(x, base + Math.sin(x * freq + phase) * amp + Math.sin(x * freq * 2.7 + phase * 3) * amp * 0.3)
  ctx.lineTo(w, h)
  ctx.fill()
}

const cache = new Map<string, string>()

export function wallpaperUrl(kind: Wallpaper, w = 400, h = 225): string {
  const key = `${kind}-${w}`
  if (cache.has(key)) return cache.get(key)!
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  const r = rng(7)

  if (kind === 'night') {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    g.addColorStop(0, '#04050d')
    g.addColorStop(0.55, '#141040')
    g.addColorStop(0.78, '#4a0c18')
    g.addColorStop(1, '#8c110c')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 120; i++) {
      ctx.fillStyle = r() > 0.85 ? '#ececea' : '#8a8aa0'
      // no stars behind the desktop icons, where they read as stray marks
      ctx.fillRect(Math.floor(w * 0.08 + r() * w * 0.92), Math.floor(r() * h * 0.6), 1, 1)
    }
    orbit(ctx, w * 0.72, h * 0.3, h * 0.17, '#ea2a1f', 2)
    hills(ctx, w, h, h * 0.8, 8, 0.02, 1, '#0a0612')
    hills(ctx, w, h, h * 0.88, 6, 0.031, 4, '#000000')
    quantize(ctx, w, h, ['#000000', '#04050d', '#0b0d2a', '#1a1450', '#2a0a2a', '#4a0c18', '#8c110c', '#ea2a1f', '#8a8aa0', '#ececea'])
  } else if (kind === 'day') {
    const g = ctx.createLinearGradient(0, 0, 0, h * 0.7)
    g.addColorStop(0, '#1f55c8')
    g.addColorStop(1, '#a8d0f8')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 9; i++) {
      const cx = r() * w
      const cy = 18 + r() * h * 0.35
      ctx.fillStyle = '#ffffff'
      for (let j = 0; j < 6; j++) {
        ctx.beginPath()
        ctx.ellipse(cx + (j - 3) * 7 + r() * 4, cy + r() * 4, 7 + r() * 7, 4 + r() * 4, 0, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    const hg = ctx.createLinearGradient(0, h * 0.6, 0, h)
    hg.addColorStop(0, '#7ccc3c')
    hg.addColorStop(1, '#1d6a12')
    hills(ctx, w, h, h * 0.7, 10, 0.012, 2, '#3f9a26')
    hills(ctx, w, h, h * 0.78, 12, 0.009, 0.5, hg)
    quantize(ctx, w, h, ['#1f55c8', '#3a76e0', '#6aa2f0', '#a8d0f8', '#ffffff', '#d8e8f8', '#1d6a12', '#3f9a26', '#7ccc3c', '#a8e060'])
  } else if (kind === 'redline') {
    ctx.fillStyle = '#080808'
    ctx.fillRect(0, 0, w, h)
    const g = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.6)
    g.addColorStop(0, '#3a0806')
    g.addColorStop(1, '#080808')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    orbit(ctx, w / 2, h / 2, h * 0.36, '#ea2a1f', 3)
    quantize(ctx, w, h, ['#080808', '#1a0606', '#3a0806', '#8c110c', '#ea2a1f'], 40)
  } else if (kind === 'static') {
    const img = ctx.createImageData(w, h)
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.floor(r() * 120) + 20
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v
      img.data[i + 3] = 255
    }
    ctx.putImageData(img, 0, 0)
  } else {
    ctx.fillStyle = '#008080'
    ctx.fillRect(0, 0, w, h)
  }
  const url = c.toDataURL()
  cache.set(key, url)
  return url
}

export const WALLPAPERS: { id: Wallpaper; name: string }[] = [
  { id: 'night', name: 'Night drop' },
  { id: 'day', name: 'Field day' },
  { id: 'redline', name: 'Red orbit' },
  { id: 'teal', name: 'Teal' },
  { id: 'static', name: 'Static' },
]

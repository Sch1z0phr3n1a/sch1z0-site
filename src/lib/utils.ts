export const cn = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(' ')
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const isExternal = (href: string) => /^https?:\/\//.test(href)
export const initials = (name: string) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((s) => s[0]!.toUpperCase()).join('')

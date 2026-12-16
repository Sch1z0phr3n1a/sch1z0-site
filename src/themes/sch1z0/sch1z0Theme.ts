/**
 * Sch1z0's Astryx theme: the neutral theme, set in the site's own ink, bone and signal crimson.
 * Used by the HQ app screen only; the marketing pages keep their own Tailwind system.
 */
import { defineTheme } from '@astryxdesign/core/theme'
import { neutralTheme } from '@astryxdesign/theme-neutral/built'

export const colorModes = ['dark']

export const sch1z0Theme = defineTheme({
  name: 'sch1z0',
  extends: neutralTheme,
  color: { accent: ['#a81e24', '#e5484a'], neutralStyle: 'neutral' },
  typography: {
    body: { family: 'Inter Variable', fallbacks: 'Inter, system-ui, sans-serif' },
    heading: { family: 'Cormorant Garamond', fallbacks: 'Georgia, serif' },
    code: { family: 'JetBrains Mono Variable', fallbacks: 'JetBrains Mono, ui-monospace, monospace' },
  },
  radius: { base: 8, multiplier: 1 },
  tokens: {
    '--color-background-body': ['#ffffff', '#080808'],
    '--color-background-surface': ['#ffffff', '#0f0f10'],
    '--color-text-primary': ['#111111', '#e9e6df'],
    '--color-text-secondary': ['#555555', '#b9b7b1'],
    '--color-accent': ['#a81e24', '#e5484a'],
    '--color-on-accent': ['#ffffff', '#0b0b0c'],
  },
})

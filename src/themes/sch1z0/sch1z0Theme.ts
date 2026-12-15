/**
 * Sch1z0's Astryx theme: the neutral theme, set in the site's own ink, bone and logo red.
 * Used by the HQ app screen only; the marketing pages keep their own Tailwind system.
 */
import { defineTheme } from '@astryxdesign/core/theme'
import { neutralTheme } from '@astryxdesign/theme-neutral/built'

export const colorModes = ['dark']

export const sch1z0Theme = defineTheme({
  name: 'sch1z0',
  extends: neutralTheme,
  color: { accent: ['#c22a14', '#ff4328'], neutralStyle: 'neutral' },
  typography: {
    body: { family: 'Inter Variable', fallbacks: 'Inter, system-ui, sans-serif' },
    heading: { family: 'Space Grotesk Variable', fallbacks: 'Space Grotesk, system-ui, sans-serif' },
    code: { family: 'JetBrains Mono Variable', fallbacks: 'JetBrains Mono, ui-monospace, monospace' },
  },
  radius: { base: 8, multiplier: 1 },
  tokens: {
    '--color-background-body': ['#ffffff', '#080808'],
    '--color-background-surface': ['#ffffff', '#0f0f10'],
    '--color-text-primary': ['#111111', '#f2f0ea'],
    '--color-text-secondary': ['#555555', '#b9b7b1'],
    '--color-accent': ['#c22a14', '#ff4328'],
    '--color-on-accent': ['#ffffff', '#080808'],
  },
})

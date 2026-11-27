import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Photophobia: a warm taupe page with pure black text (about 11:1), and
// darkened accent hues. The app's fixed tint labels (red, green, blue...) sit on the
// page and fade as it darkens. The app showed tan #d4b894 (labels 3.78:1) and
// refused #ccb18e (3.59:1). This is a gray taupe hue (#a49d90) at the
// brightness of #d4b894, so less orange: labels 3.79:1.
const PAGE = '#c3bbab'
const CARD = '#c6beae'
const PANEL = '#c9c1b1'

// Accent seeds: blue, red, green, amber and purple
const ROLES = { accent: '#3a83f7', danger: '#ba2623', success: '#00a240', warning: '#a86f14', pro: '#924ff7' }

const { theme } = makeColors({
  label: 'Photophobia',
  roles: ROLES,
  only: 'light',
  light: {
    gray: {
      anchors: {
        'surface-0': PAGE,
        'surface-1': CARD,
        'surface-2': PANEL,
        'surface-3': PANEL,
        'text-primary': '#000000',
        'text-secondary': '#140e08',
        'text-muted': '#2a1f14',
      },
    },
  },
})

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map(i => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)]
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

// Darken a color, keeping its hue, until it reaches `want` contrast on `bg`.
function darkenTo(seed: string, bg: string, want: number): string {
  const rgb = [1, 3, 5].map(i => parseInt(seed.slice(i, i + 2), 16))
  let hex = seed
  for (let k = 1; contrast(hex, bg) < want && k > 0; k -= 0.02) {
    hex = '#' + rgb.map(v => Math.round(v * k).toString(16).padStart(2, '0')).join('')
  }
  return hex
}

// The design system sets the accent text and button fills for a white page,
// and on tan they fall under 3:1, which makes the app refuse the whole theme.
// So each role's text and fill are darkened to pass on the lightest surface.
const light = theme.inputs.light as Record<string, string>
for (const [name, seed] of Object.entries(ROLES)) {
  const fill = darkenTo(seed, PANEL, 3.6)
  light[`role-${name}-600`] = darkenTo(seed, PANEL, 5)
  light[`role-${name}-fill`] = fill
  light[`role-${name}-fill-hover`] = darkenTo(fill, PANEL, 4.5)
  light[`role-${name}-on`] = '#efe4d2'
}
for (const git of ['added', 'removed', 'modified', 'merged', 'closed', 'conflicting', 'draft']) {
  const key = `text-git-${git}`
  if (light[key] !== undefined) light[key] = darkenTo(light[key], PANEL, 4.5)
}

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const set = await $.theme.set(LOOK)
    if (!set.isDrawn) $.ui.status(set.reason)

    return next(e)
  })
}

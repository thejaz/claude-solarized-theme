import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Solarized (Ethan Schoonover's palette), light and dark; follows the app's own mode.
const { theme, problems } = makeColors({
  label: 'Solarized',
  roles: { accent: '#268bd2', danger: '#dc322f', success: '#859900', warning: '#b58900', pro: '#6c71c4' },
  codeTheme: { light: 'solarized-light', dark: 'solarized-dark' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#eee8d5',
        'surface-1': '#f6f0dd',
        'surface-2': '#fdf6e3',
        'text-primary': '#073642',
        'text-secondary': '#3b525a',
        'text-muted': '#556a71',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#002b36',
        'surface-1': '#04313d',
        'surface-2': '#073642',
        'surface-3': '#0a3b47',
        'text-primary': '#eee8d5',
        'text-secondary': '#b5bfbd',
        'text-muted': '#93a1a1',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  // Switched off or uninstalled: give the open session back the app's own colors.
  on('session.end', async ($, e, next) => {
    if (e.reason === 'unload') {
      await $.theme.clear()
    }

    return next(e)
  })
}

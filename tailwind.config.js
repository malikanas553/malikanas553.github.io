import { theme as t } from './src/theme.js';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        board: { DEFAULT: t.page, 2: t.surface, 3: t.surface2, line: t.line },
        copper: { DEFAULT: t.copper, dim: t.copperDim, bright: t.copperBright },
        signal: { DEFAULT: t.signal, dim: t.signalDim },
        silk: { DEFAULT: t.text, dim: t.textDim, mute: t.textMute },
        alarm: t.alarm,
        ok: t.ok,
        terminal: t.terminal,
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

import type { Config } from 'tailwindcss'

// Colors are CSS variables (see globals.css) so the light and dark themes share
// every class. Channels are "r g b" so Tailwind's opacity modifiers still work.
const channel = (name: string) => `rgb(var(--${name}) / <alpha-value>)`

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: channel('ink'), // page
        raised: channel('raised'), // cards
        accent: channel('accent'),
        line: 'var(--line)', // hairline borders
        hover: 'var(--hover)', // row / button hover
        code: 'var(--code)', // code background
        // Text scale: slate-50 is the strongest text, slate-400 the muted text.
        slate: {
          50: channel('text-1'),
          100: channel('text-2'),
          200: channel('text-3'),
          300: channel('text-4'),
          400: channel('text-5'),
        },
      },
      fontFamily: {
        sans: [
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config

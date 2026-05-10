import type { Config } from 'tailwindcss'
import typography from '@tailwindcss/typography'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        void:   '#0A0A14',
        paper:  '#F0EBE0',
        soviet: '#C1121F',
        gold:   '#C9A227',
        steel:  '#1B2A45',
        ash:    '#8A8A8A',
        glow:   '#FF2233',
        surface: '#0F0F1E',
        border:  '#1E1E35',
        'ink-light': '#D4CFC8',
      },
      fontFamily: {
        russo:     ['var(--font-russo)', 'sans-serif'],
        cormorant: ['var(--font-cormorant)', 'serif'],
        inter:     ['var(--font-inter)', 'sans-serif'],
        mono:      ['var(--font-jetbrains)', 'monospace'],
      },
      backgroundImage: {
        'constructivist-grid': `
          repeating-linear-gradient(
            0deg,
            transparent,
            transparent 39px,
            rgba(193,18,31,0.06) 39px,
            rgba(193,18,31,0.06) 40px
          ),
          repeating-linear-gradient(
            90deg,
            transparent,
            transparent 39px,
            rgba(193,18,31,0.06) 39px,
            rgba(193,18,31,0.06) 40px
          )
        `,
        'scanline': `repeating-linear-gradient(
          0deg,
          transparent,
          transparent 2px,
          rgba(0,0,0,0.04) 2px,
          rgba(0,0,0,0.04) 3px
        )`,
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'counter': 'counter 2s ease-out forwards',
        'tilt': 'tilt 0.3s ease',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      perspective: {
        '500': '500px',
        '1000': '1000px',
      },
      typography: {
        invert: {
          css: {
            '--tw-prose-body': '#D4CFC8',
            '--tw-prose-headings': '#F0EBE0',
            '--tw-prose-links': '#C1121F',
            '--tw-prose-code': '#C9A227',
            '--tw-prose-pre-bg': '#0F0F1E',
          },
        },
      },
    },
  },
  plugins: [typography],
}

export default config

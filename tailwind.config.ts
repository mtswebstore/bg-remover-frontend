import type { Config } from 'tailwindcss';

// ---------------------------------------------------------------------------
// MTS Design System — token source of truth.
//
// Palette rationale (see design plan):
//  - Base is near-black for cinematic depth, NOT the generic cream/serif
//    or acid-green AI-template defaults.
//  - Accent pulls directly from the supplied MTS logo: indigo brand color
//    + sky-blue accent dot, reinterpreted as a "cut line" / scissor-glint
//    motif rather than decoration.
// ---------------------------------------------------------------------------

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: '#0A0A0D', // page background
          panel: '#131318', // card / glass panel base
          raised: '#1A1A21', // slightly raised surface
        },
        brand: {
          // From the MTS logo mark
          indigo: '#1E2A9E',
          indigoDeep: '#141C6E',
          sky: '#6FCBFA',
          skySoft: '#A9E2FC',
        },
        line: 'rgba(255,255,255,0.08)', // hairline / glass borders
        ink: {
          DEFAULT: '#F2F2F1',
          dim: '#A3A3AC',
          faint: '#6B6B76',
        },
        warn: '#E8B87A',
        danger: '#E8697A',
        success: '#7AD9A6',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 7vw, 6.5rem)', { lineHeight: '0.98', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.25rem, 4.5vw, 4rem)', { lineHeight: '1.02', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(1.5rem, 2.5vw, 2.25rem)', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
        eyebrow: ['0.75rem', { lineHeight: '1', letterSpacing: '0.18em' }],
      },
      backdropBlur: {
        glass: '18px',
      },
      boxShadow: {
        glass: '0 1px 0 0 rgba(255,255,255,0.06) inset, 0 20px 60px -20px rgba(0,0,0,0.6)',
        glow: '0 0 40px -8px rgba(111,203,250,0.45)',
        glowIndigo: '0 0 60px -10px rgba(30,42,158,0.55)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      transitionTimingFunction: {
        cut: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      screens: {
        xs: '420px',
      },
      spacing: {
        section: 'clamp(5rem, 12vw, 10rem)',
      },
    },
  },
  plugins: [],
} satisfies Config;
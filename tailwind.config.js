/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['InterVariable', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains MonoVariable', 'JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        surface: {
          0: '#0a0a0b',
          1: '#0f0f10',
          2: '#141415',
          3: '#1a1a1c',
          4: '#1f1f22',
          5: '#252528',
          6: '#2c2c30',
        },
        border: {
          subtle: '#1e1e21',
          muted:  '#252529',
          DEFAULT: '#2e2e33',
          strong: '#3a3a40',
        },
        text: {
          primary:   '#f2f2f5',
          secondary: '#a0a0ab',
          muted:     '#6b6b76',
          inverse:   '#0a0a0b',
        },
        accent: {
          50:  '#edfff5',
          100: '#d5ffe9',
          200: '#aeffd4',
          300: '#70ffb3',
          400: '#2bff8a',
          500: '#00e86a',
          600: '#00c459',
          700: '#009a47',
          800: '#007839',
          900: '#006230',
          DEFAULT: '#00e86a',
          dim:    '#00c459',
          glow:   'rgba(0,232,106,0.12)',
          subtle: 'rgba(0,232,106,0.06)',
        },
        success: '#00e86a',
        warning: '#f59e0b',
        error:   '#ef4444',
        info:    '#3b82f6',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0,232,106,0.08) 0%, transparent 60%)',
        'card-shine': 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, transparent 50%)',
      },
      boxShadow: {
        'elevation-1': '0 1px 2px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.04)',
        'elevation-2': '0 2px 8px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)',
        'elevation-3': '0 4px 16px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.08)',
        'elevation-4': '0 8px 32px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.1)',
        'accent-glow': '0 0 20px rgba(0,232,106,0.15), 0 0 40px rgba(0,232,106,0.05)',
        'accent-sm':   '0 0 8px rgba(0,232,106,0.2)',
        'card':        '0 1px 3px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)',
      },
      animation: {
        'pulse-slow':  'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
        'blink':       'blink 1.2s step-end infinite',
        'fade-in':     'fadeIn 0.4s ease forwards',
        'slide-up':    'slideUp 0.4s ease forwards',
      },
      keyframes: {
        fadeIn:  { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        blink:   { '0%,100%': { opacity: '1' }, '50%': { opacity: '0' } },
      },
      transitionTimingFunction: {
        'premium': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'smooth':  'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}


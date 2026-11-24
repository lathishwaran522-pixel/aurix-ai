/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        aurix: {
          bg: '#080D18',
          card: '#101827',
          surface: '#0F172A',
          border: 'rgba(22, 119, 255, 0.18)',
          borderHover: 'rgba(0, 217, 255, 0.4)',
          primary: '#1677FF',
          cyan: '#00D9FF',
          sakura: '#FFB7C9',
          sakuraDark: '#FF8DA1',
          sakuraGlow: 'rgba(255, 183, 201, 0.35)',
          white: '#EAF2FF',
          muted: '#94A3B8',
          darkMuted: '#64748B',
          neonGlow: '0 0 20px rgba(0, 217, 255, 0.35)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
        display: ['Cinzel', 'Outfit', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        'sakura-glow': '0 0 25px rgba(255, 183, 201, 0.25)',
        'cyan-glow': '0 0 25px rgba(0, 217, 255, 0.25)',
        'aurix-glow': '0 0 35px rgba(22, 119, 255, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'spin-reverse-slow': 'spinReverse 25s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        spinReverse: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}

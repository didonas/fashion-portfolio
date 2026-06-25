/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        royal: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
          950: '#1e0a3c',
        },
        cream: '#F5F0E8',
        burgundy: '#800020',
        maroon: '#5C1010',
        darkBg: '#0A0806',
        richBg: '#0D0B08',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Cormorant Garamond', 'Garamond', 'serif'],
        display: ['Cinzel', 'serif'],
        body: ['Raleway', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #c6a84b 0%, #f5e07b 40%, #c6a84b 60%, #8b6914 100%)',
        'royal-gradient': 'linear-gradient(135deg, #1e0a3c 0%, #4a1579 50%, #1e0a3c 100%)',
        'luxury-dark': 'linear-gradient(180deg, #0A0806 0%, #1a0f02 50%, #0A0806 100%)',
        'fabric-silk': 'radial-gradient(ellipse at center, #c9a96e 0%, #8b6914 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'fabric-wave': 'fabricWave 4s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'drift': 'drift 8s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        fabricWave: {
          '0%, 100%': { transform: 'skewX(0deg) scaleX(1)' },
          '25%': { transform: 'skewX(2deg) scaleX(1.02)' },
          '75%': { transform: 'skewX(-2deg) scaleX(0.98)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(212, 175, 55, 0.3)' },
          '50%': { boxShadow: '0 0 60px rgba(212, 175, 55, 0.8)' },
        },
        drift: {
          '0%, 100%': { transform: 'translateX(0px) translateY(0px)' },
          '33%': { transform: 'translateX(10px) translateY(-10px)' },
          '66%': { transform: 'translateX(-5px) translateY(5px)' },
        },
      },
      boxShadow: {
        'gold': '0 0 30px rgba(212, 175, 55, 0.4)',
        'gold-lg': '0 0 60px rgba(212, 175, 55, 0.6)',
        'royal': '0 0 30px rgba(107, 33, 168, 0.4)',
        'luxury': '0 25px 50px rgba(0,0,0,0.8)',
        'inner-gold': 'inset 0 0 30px rgba(212, 175, 55, 0.2)',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        brand: {
          50: '#f0f0ff',
          100: '#e4e4ff',
          200: '#ccccff',
          300: '#a8a3ff',
          400: '#8470ff',
          500: '#6c47ff',
          600: '#5e24f5',
          700: '#5018e0',
          800: '#4214bc',
          900: '#381299',
          950: '#220a6b',
        },
        dark: {
          900: '#0a0a0f',
          800: '#111118',
          700: '#16161f',
          600: '#1c1c28',
          500: '#22222f',
          400: '#2d2d3d',
          300: '#3a3a50',
          200: '#4a4a65',
          100: '#6b6b8f',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-mesh': 'radial-gradient(at 40% 20%, hsla(256,100%,70%,0.15) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(218,100%,70%,0.1) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(270,100%,70%,0.1) 0px, transparent 50%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        'glass': '0 4px 24px -1px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)',
        'brand': '0 0 0 1px rgba(108,71,255,0.3), 0 4px 24px rgba(108,71,255,0.2)',
        'glow': '0 0 40px rgba(108,71,255,0.3)',
        'premium': '0 10px 40px -15px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
};

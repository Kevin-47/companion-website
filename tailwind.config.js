/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#05060b',
        'bg-secondary': '#0c0e17',
        'bg-tertiary': '#141726',
        'accent-primary': '#38bdf8',
        'accent-secondary': '#6366f1',
        'accent-emerald': '#10b981',
        'text-primary': '#f4f4f5',
        'text-secondary': '#a1a1aa',
        'border-color': '#23263a',
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.75s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'tab-enter': 'tabEnter 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float': 'float 20s ease-in-out infinite',
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'float-reverse': 'float 25s ease-in-out infinite reverse',
        'shimmer': 'shimmer 3.5s linear infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(26px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        tabEnter: {
          '0%': { opacity: '0', transform: 'translateY(10px) scale(0.99)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(45px, 70px)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
    },
  },
  plugins: [],
}

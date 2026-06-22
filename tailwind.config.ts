import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#F7F3FF',
          100: '#EDE9FE',
          200: '#DDD6FE',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
          800: '#5B21B6',
          900: '#2E1065'
        },
        success: '#22C55E',
        warning: '#F59E0B',
        danger: '#EF4444',
        neutralBg: '#FFFFFF',
        textMain: '#2E1065',
        textSub: '#6B7280'
      },
      borderRadius: {
        'card': '16px',
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(139, 92, 246, 0.05), 0 2px 8px -1px rgba(139, 92, 246, 0.03)',
      }
    },
  },
  plugins: [],
} satisfies Config
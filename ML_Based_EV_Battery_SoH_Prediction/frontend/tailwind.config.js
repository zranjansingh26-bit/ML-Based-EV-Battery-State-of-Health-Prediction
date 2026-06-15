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
        dark: {
          900: '#070B19',
          800: '#0F172A',
          700: '#1E293B',
          600: '#334155',
        },
        neon: {
          cyan: '#06B6D4',
          blue: '#3B82F6',
          purple: '#8B5CF6',
          pink: '#EC4899',
          emerald: '#10B981',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #06B6D4, 0 0 10px #3B82F6' },
          '100%': { boxShadow: '0 0 15px #06B6D4, 0 0 30px #8B5CF6' }
        }
      }
    },
  },
  plugins: [],
}

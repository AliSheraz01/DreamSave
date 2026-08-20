/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#6e3cbc', // Primary DreamSave Purple
          700: '#5b21b6',
          800: '#4c1d95',
          900: '#3b0764',
          950: '#2e1065',
        },
        ivory: {
          50: '#ffffff',
          100: '#fbf9f5', // Core Background
          200: '#f5f2eb', // Surface Card
          300: '#efece5', // Hover Surface
          400: '#e5e0d8', // Border
          500: '#d5cfc5',
          600: '#b5afa3',
          700: '#858076',
          800: '#524f48',
          900: '#262420',
        },
        dark: {
          900: '#121212', // Pure Black Text
          800: '#1e1e1e', // Subtitle Text
          700: '#2d2d2d',
          600: '#4a4a4a',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 12px 0 rgba(0, 0, 0, 0.03), 0 1px 3px 0 rgba(0, 0, 0, 0.02)',
        'card': '0 4px 20px -2px rgba(110, 60, 188, 0.05), 0 2px 6px -1px rgba(0, 0, 0, 0.03)',
        'modal': '0 20px 40px -15px rgba(0, 0, 0, 0.12)',
      }
    },
  },
  plugins: [],
}

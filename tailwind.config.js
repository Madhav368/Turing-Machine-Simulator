/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mocha: {
          DEFAULT: '#3D5F73',
          50: '#eef4f7',
          100: '#d5e3ea',
          200: '#adc7d5',
          300: '#85abc0',
          400: '#5d8faa',
          500: '#3D5F73',
          600: '#324e5f',
          700: '#273d4b',
          800: '#1c2c37',
          900: '#111b23',
        },
        vanilla: {
          DEFAULT: '#F5F0E8',
          50: '#fefdfb',
          100: '#faf8f4',
          200: '#F5F0E8',
          300: '#E8DFD0',
          400: '#D4C8B4',
          500: '#C0B198',
          600: '#A6946F',
          700: '#887756',
          800: '#6A5C40',
          900: '#4C422D',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}

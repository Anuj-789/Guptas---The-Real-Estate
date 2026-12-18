/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f1f6f2',
          100: '#dfeadf',
          200: '#c1d6c2',
          300: '#97b99a',
          400: '#6b976f',
          500: '#4a7950',
          600: '#38613e',
          700: '#2d4d33',
          800: '#263e2b',
          900: '#0f3d2e',
          950: '#08261d'
        },
        ivory: '#F8F5EE',
        gold: {
          light: '#E4D3A8',
          DEFAULT: '#C6A664',
          dark: '#A8873F'
        }
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Lato', 'sans-serif']
      },
      boxShadow: {
        soft: '0 18px 50px -20px rgba(15, 61, 46, 0.25)'
      }
    }
  },
  plugins: []
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f0f7f0',
          100: '#d9eed9',
          200: '#b3ddb3',
          300: '#7dc27d',
          400: '#4ea04e',
          500: '#2d7d2d',
          600: '#1f5f1f',
          700: '#184818',
          800: '#123212',
          900: '#0a1f0a',
        },
        earth: {
          50: '#faf6f0',
          100: '#f0e6d3',
          200: '#e0cba7',
          300: '#c9a872',
          400: '#b38a4a',
          500: '#8c6a32',
          600: '#6b4f24',
          700: '#503a1a',
          800: '#352712',
          900: '#1a130a',
        },
        cream: '#fdf9f3',
        sage: '#8fac8f',
      },
      fontFamily: {
        display: ['Georgia', 'Cambria', 'serif'],
        body: ['Palatino Linotype', 'Book Antiqua', 'Palatino', 'serif'],
        mono: ['Courier New', 'Courier', 'monospace'],
      },
    },
  },
  plugins: [],
}
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFFFFF',
        beige: {
          50: '#FBF7F2',
          100: '#F5EDE1',
          200: '#EADBC6',
          300: '#DCC6A8',
          400: '#C9AD86',
        },
        brown: {
          500: '#6B4A36',
          700: '#4A3224',
          800: '#33221A',
          900: '#2A1B12',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
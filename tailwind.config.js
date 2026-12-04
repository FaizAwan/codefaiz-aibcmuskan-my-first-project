/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFFFFF',
        beige: {
          50: '#FBF7F2',
          100: '#F5EDE3',
          200: '#EADBC8',
          300: '#DCC6AC',
          400: '#C9AD8A',
        },
        brown: {
          600: '#6B4A36',
          700: '#5A3D2C',
          800: '#4A3224',
          900: '#3B2619',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
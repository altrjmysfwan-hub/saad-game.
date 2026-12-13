/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
        amiri: ['Amiri', 'serif'],
      },
      colors: {
        wood: {
          50: '#FDFBF7',
          100: '#F7EFE2',
          200: '#EAD8BE',
          300: '#D4B68C',
          400: '#B88D56',
          500: '#9A6B36',
          600: '#7C5024',
          700: '#5C3A1A',
          800: '#3E2723',
          900: '#2A180C',
        }
      }
    },
  },
  plugins: [],
};

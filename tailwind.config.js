/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF8F3',
        cream: '#F3ECE0',
        taupe: '#8C8478',
        charcoal: {
          DEFAULT: '#211D1A',
          light: '#3A342E',
        },
        gold: {
          DEFAULT: '#AC8A53',
          light: '#C9AD7A',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Jost"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
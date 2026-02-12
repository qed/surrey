
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        spring: {
          primary: '#4A7C59', // lush spring green
          fresh: '#7CB342',   // lighter green highlights
          cream: '#FDFAF6',   // warm white background
          sage: '#E8F0E4',    // light green tint
          sky: '#87CEEB',     // subtle accent
          earth: '#8B7355',   // secondary text
          dark: '#2D3B2D',    // dark forest green for text
          gold: '#D4A843',    // highlight accents
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      backgroundImage: {
        'hero-pattern': "url('https://cdn.magicpatterns.com/uploads/wXztSi3zmUtwrmnvPC3tiX/Hero_Image.jpg')",
      }
    },
  },
  plugins: [],
}

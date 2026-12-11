/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // The new soft palette
        cocoa: '#3A2318',      // Deep warm brown for text/buttons
        seashell: '#FFF9F3',   // Very soft cream for backgrounds
        peach: '#FFD4B8',      // Soft peach for gradients/tags
        vermilion: '#E06A4E',  // Warm terracotta for accents/prices
        lilac: '#F8E7E5',      // Soft blush pink for backgrounds
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        // A soft gradient for the main background
        'lux-gradient': 'linear-gradient(135deg, #FFF9F3 0%, #F8E7E5 50%, #FFD4B8 100%)',
      },
    },
  },
  plugins: [],
}

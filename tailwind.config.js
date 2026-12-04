/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        vermilion: "#FF521C",
        peach: "#FFAB76",
        seashell: "#FFF4E2",
        cocoa: "#5D4037",
        lilac: "#EFC9FF",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        // slow-moving gradient preset (used later in Hero/Newsletter)
        "lux-gradient":
          "linear-gradient(120deg, #FF521C 0%, #FFAB76 25%, #EFC9FF 50%, #FFF4E2 75%, #FF521C 100%)",
      },
      keyframes: {
        "gradient-pan": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      },
      animation: {
        "gradient-pan": "gradient-pan 15s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

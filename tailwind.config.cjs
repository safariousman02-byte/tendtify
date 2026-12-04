/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        vermilion: "#6061B6",
        peach: "#B8A0D6",
        seashell: "#FDF8E3",
        cocoa: "#000B3A",
        lilac: "#B8A0D6",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "lux-gradient":
          "linear-gradient(120deg, #000B3A 0%, #6061B6 25%, #B8A0D6 50%, #FDF8E3 75%, #000B3A 100%)",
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

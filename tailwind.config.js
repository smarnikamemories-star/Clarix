/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#1C1C1E",
          mid: "#2C2C2E",
          soft: "#3A3A3C",
        },
        ivory: {
          DEFAULT: "#FAF8F4",
          dark: "#F0EDE7",
        },
        cream: "#FFFDF9",
        gold: {
          DEFAULT: "#C9A84C",
          light: "#F5EDD4",
          dark: "#A07830",
        },
        sage: {
          DEFAULT: "#4A7C6F",
          light: "#E8F4F0",
        },
        terracotta: {
          DEFAULT: "#C1654A",
          light: "#FAF0EC",
        },
      },
      fontFamily: {
        playfair: ["Playfair Display", "serif"],
        inter: ["Inter", "sans-serif"],
      },
      boxShadow: {
        warm: "0 4px 24px rgba(28,28,30,0.08)",
        gold: "0 4px 20px rgba(201,168,76,0.25)",
        large: "0 12px 48px rgba(28,28,30,0.14)",
      },
    },
  },
  plugins: [],
}

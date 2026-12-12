/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F5F0EB",
        sand: "#EDE4DC",
        peach: "#F3DED4",
        brand: "#9E2B2B",
        gold: "#B88A4E",
        ink: "#1A1A1A",
        charcoal: "#1D1A19",
      },
      fontFamily: { sans: ["var(--font-inter)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};

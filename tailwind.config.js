/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#120a0c",
        ink: "#f5efe6",
        muted: "#8a7e74",
        accent: "#c4392b",
        ember: "#e5612f",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      letterSpacing: {
        eyebrow: "0.32em",
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        maroon: {
          // 200: "#f4e4e4",
          200: "#faf5f5",
          500: "#9b1c21",
        },
        "black-100": "#000000",
        white: {
          100: "#f8fafc",
          200: "#e2e8f0",
          300: "#94a3b8",
        },
      },
    },
  },
  extend: {
    container: {
      center: true,
      padding: "1rem",
    },
  },

  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography")],
};

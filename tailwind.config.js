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
          // Keeps plain `text-white` / `bg-white` working alongside the shades.
          DEFAULT: "#ffffff",
          100: "#f8fafc",
          200: "#e2e8f0",
          300: "#94a3b8",
        },
      },
    },
    container: {
      center: true, // Adds mx-auto
      padding: "1rem", // Default padding, adjustable
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },
    },
  },

  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography")],
};

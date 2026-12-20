const colors = require("tailwindcss/colors");

/**
 * Ruby Interiors design tokens.
 *
 * - brand: the logo maroon (#9b1c21 = brand-700). Use it for every accent:
 *   buttons, links, active states, focus rings. Don't use Tailwind's red.
 * - gray: warm neutrals (Tailwind's stone), matching the cream page
 *   background. Text gray-900/600/500, borders gray-200, surfaces white/gray-50.
 * - semantic colours (primary, muted, border…) are CSS variables in
 *   globals.css, used by the components in src/components/ui.
 *
 * Radii: rounded-md for controls (buttons, inputs, chips), rounded-lg for
 * cards and panels, rounded-full for pills and avatars.
 * Motion: `transition` / `transition-colors` default to 200 ms ease-out;
 * image zooms use duration-500. See globals.css for reduced motion.
 */
const brand = {
  50: "#fdf3f3",
  100: "#fbe5e5",
  200: "#f6cfd0",
  300: "#eeabad",
  400: "#e1787c",
  500: "#cf4a50",
  600: "#b52d33",
  700: "#9b1c21",
  800: "#7f161a",
  900: "#681519",
  950: "#3a080a",
};

const token = (name) => `hsl(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },
    },
    extend: {
      colors: {
        brand,
        gray: colors.stone,

        background: token("background"),
        foreground: token("foreground"),
        border: token("border"),
        input: token("input"),
        ring: token("ring"),
        primary: { DEFAULT: token("primary"), foreground: token("primary-foreground") },
        secondary: { DEFAULT: token("secondary"), foreground: token("secondary-foreground") },
        muted: { DEFAULT: token("muted"), foreground: token("muted-foreground") },
        accent: { DEFAULT: token("accent"), foreground: token("accent-foreground") },
        destructive: { DEFAULT: token("destructive"), foreground: token("destructive-foreground") },
        card: { DEFAULT: token("card"), foreground: token("card-foreground") },
        popover: { DEFAULT: token("popover"), foreground: token("popover-foreground") },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      transitionDuration: { DEFAULT: "200ms" },
      transitionTimingFunction: { DEFAULT: "cubic-bezier(0.2, 0, 0, 1)" },
      keyframes: {
        // Track holds the list twice, so -50% lands exactly on the copy.
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "fade-in": "fade-in 200ms cubic-bezier(0.2, 0, 0, 1) both",
        "fade-up": "fade-up 300ms cubic-bezier(0.2, 0, 0, 1) both",
        "fade-up-slow": "fade-up 700ms cubic-bezier(0.2, 0, 0, 1) both",
        marquee: "marquee var(--marquee-duration, 60s) linear infinite",
        "accordion-down": "accordion-down 200ms ease-out",
        "accordion-up": "accordion-up 200ms ease-out",
      },
    },
  },

  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography")],
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // One family: every colour is the logo purple, a tint of it, or warm cream.
      colors: {
        plum: {
          DEFAULT: "#500870", // sampled from Official Logo.png
          deep: "#38054F",
          mid: "#74409A",
          soft: "#9A6CB8",
        },
        lilac: {
          DEFAULT: "#C9ABDD",
          light: "#DCC8EA",
          pale: "#EBDFF3",
          mist: "#F5EFF9",
        },
        cream: { DEFAULT: "#FBF7F3", deep: "#F4ECE8" },
        ink: { DEFAULT: "#280638", soft: "#65506F" },
      },
      // The phone layout is scaled down in globals.css. These floors keep small
      // text readable and round buttons at least 44px to tap.
      fontSize: {
        xs: ["max(0.75rem, 12px)", "1.3333"],
        sm: ["max(0.875rem, 13px)", "1.4286"],
        base: ["max(1rem, 15px)", "1.5"],
      },
      spacing: { 11: "max(2.75rem, 44px)", 12: "max(3rem, 44px)" },
      fontFamily: {
        sans: ["var(--font-hanken)", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
      borderRadius: {
        card: "1.75rem",
        // The folded-paper silhouette used on cards and pictures
        fold: "42% 1.75rem 34% 1.75rem / 20% 1.75rem 16% 1.75rem",
      },
      boxShadow: {
        paper: "0 18px 40px -22px rgba(56, 5, 79, 0.35)",
        lift: "0 28px 60px -28px rgba(56, 5, 79, 0.5)",
      },
      transitionTimingFunction: {
        fold: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

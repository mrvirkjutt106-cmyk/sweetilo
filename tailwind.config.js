/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Original Sweetilo purple, softened with warm ivory and quiet lavender.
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
        ink: { DEFAULT: "#351D34", soft: "#756773" },
      },
      fontSize: {
        xs: ["0.75rem", "1.5"],
        sm: ["0.875rem", "1.5"],
        base: ["1rem", "1.6"],
      },
      spacing: { 11: "max(2.75rem, 44px)", 12: "max(3rem, 44px)" },
      fontFamily: {
        sans: ["var(--font-hanken)", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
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

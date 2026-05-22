// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ["var(--font-inter)", "sans-serif"],
        space: ["var(--font-space)", "sans-serif"],
      },
      colors: {
        brand: {
          blue:   "#3B5BDB",
          orange: "#F97316",
          dark:   "#1E2438",
        },
      },
      animation: {
        "float-a":   "float-a 5.5s ease-in-out infinite",
        "float-b":   "float-b 7s ease-in-out infinite 1.2s",
        "float-c":   "float-c 5s ease-in-out infinite 0.6s",
        "float-d":   "float-d 6.5s ease-in-out infinite 2s",
        "pulse-dot": "pulse-dot 2.5s ease-in-out infinite",
        "blob":      "blob-drift 9s ease-in-out infinite",
      },
      keyframes: {
        "float-a": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-12px)" },
        },
        "float-b": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-16px)" },
        },
        "float-c": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-9px)" },
        },
        "float-d": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-14px)" },
        },
        "shimmer": {
          "100%": { transform: "translateX(100%)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1",   boxShadow: "0 0 0 0 rgba(249,115,22,0.6)" },
          "50%":      { opacity: "0.7", boxShadow: "0 0 0 6px rgba(249,115,22,0)" },
        },
        "blob-drift": {
          "0%, 100%": { borderRadius: "60% 40% 55% 45% / 50% 60% 40% 50%" },
          "33%":      { borderRadius: "45% 55% 40% 60% / 60% 40% 55% 45%" },
          "66%":      { borderRadius: "55% 45% 60% 40% / 40% 55% 45% 60%" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

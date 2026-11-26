import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        oxblood: {
          DEFAULT: "#8c1d18",
          dark: "#66120e",
          deep: "#540d0a",
          light: "#a8241d",
          vermilion: "#b92b1b",
          card: "#7a1712",
        },
        cream: {
          DEFAULT: "#f5efe6",
          pure: "#ffffff",
          warm: "#fdfbf7",
          muted: "#d8ccba",
          faint: "rgba(245, 239, 230, 0.4)",
          border: "rgba(245, 239, 230, 0.22)",
        },
        amber: {
          DEFAULT: "#f59e0b",
          gold: "#e5a93c",
          glow: "#fbbf24",
        },
      },
      fontFamily: {
        serif: ["Cinzel", "Playfair Display", "Georgia", "serif"],
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Inter",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "SF Mono",
          "Fira Code",
          "Courier New",
          "monospace",
        ],
      },
      letterSpacing: {
        tighter: "-0.04em",
        tightest: "-0.06em",
        widest: "0.2em",
        ultra: "0.28em",
      },
      animation: {
        "pulse-subtle": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "spin-slow": "spin 25s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

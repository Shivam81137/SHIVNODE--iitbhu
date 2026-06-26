import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "arctic-powder": "#F1F6F4",
        forsythia: "#FFC801",
        "nocturnal-expedition": "#114C5A",
        "mystic-mint": "#D9E8E2",
        "deep-saffron": "#FF9932",
        "oceanic-noir": "#172B36",
      },
      fontFamily: {
        heading: ["var(--font-jetbrains-mono)", "monospace"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      transitionTimingFunction: {
        "saas-ease": "cubic-bezier(0.25, 1, 0.5, 1)",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      screens: {
        // notebook: tela larga (≥768px) mas baixa (≤860px de altura útil).
        // Monitores desktop (1080p+) têm mais altura e não são afetados.
        nb: { raw: "(min-width: 768px) and (max-height: 860px)" },
      },
      colors: {
        brand: "#6fa3c7",
        ink: "#05080c",
        violet: "#a78bfa",
        surface: "#0e0e14",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
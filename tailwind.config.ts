import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Azul principal da marca
        brand: {
          50: "#EFF5FF",
          100: "#DBE9FE",
          200: "#BEDAFE",
          300: "#90C1FD",
          400: "#5A9EFA",
          500: "#3577F6",
          600: "#2058EB",
          700: "#1943D6",
          800: "#1B38AD",
          900: "#1B3389",
          950: "#141F54",
        },
        // Escala neutra fria (preto / cinza escuro)
        ink: {
          0: "#FFFFFF",
          50: "#F6F7F9",
          100: "#ECEEF1",
          200: "#DBDEE3",
          300: "#B7BCC6",
          400: "#8B92A0",
          500: "#636B7A",
          600: "#454C59",
          700: "#2E3340",
          800: "#1C1F27",
          850: "#15171D",
          900: "#101217",
          950: "#08090B",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "grid-light":
          "linear-gradient(to right, rgba(20,31,84,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,31,84,0.05) 1px, transparent 1px)",
        "grid-dark":
          "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(53,119,246,0.25), transparent)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(8,9,11,0.04), 0 8px 24px -8px rgba(8,9,11,0.08)",
        "soft-dark": "0 1px 2px rgba(0,0,0,0.3), 0 8px 32px -8px rgba(0,0,0,0.5)",
        glow: "0 0 0 1px rgba(53,119,246,0.15), 0 8px 30px -8px rgba(32,88,235,0.35)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        marquee: "marquee 28s linear infinite",
      },
      maxWidth: {
        "8xl": "90rem",
      },
    },
  },
  plugins: [],
};

export default config;

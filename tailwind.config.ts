import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#070a10",
          900: "#0b1018",
          800: "#111826",
          700: "#182133",
          600: "#222d42",
        },
        accent: {
          300: "#7de2c3",
          400: "#38d6a7",
          500: "#12b886",
        },
      },
      boxShadow: {
        glow: "0 0 80px -24px rgba(56, 214, 167, 0.45)",
        card: "0 24px 70px -40px rgba(0, 0, 0, 0.9)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "float-slow": "floatSlow 8s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(0, -18px, 0) scale(1.04)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

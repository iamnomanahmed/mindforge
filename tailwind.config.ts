import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forge: {
          950: "#100D0A",
          900: "#14110F",
          800: "#1E1A16",
          700: "#262019",
          600: "#35302A",
          500: "#4A433A",
        },
        ember: {
          300: "#F5B27B",
          400: "#F0954B",
          500: "#E8792E",
          600: "#C85F1A",
          700: "#9C4A15",
        },
        temper: {
          straw: "#D9B45C",
          gold: "#E8792E",
          violet: "#7C6BA8",
          blue: "#4C7C9E",
        },
        parchment: {
          DEFAULT: "#F2EAD9",
          dim: "#B8AFA0",
          faint: "#7D766A",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "ember-glow":
          "radial-gradient(circle at 50% 0%, rgba(232,121,46,0.16), transparent 60%)",
      },
      boxShadow: {
        rivet: "inset 0 1px 0 rgba(242,234,217,0.05), 0 1px 2px rgba(0,0,0,0.4)",
      },
      borderRadius: {
        panel: "10px",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#EDE0C8",
        "paper-2": "#E2D1B1",
        card: "#F6EEDD",
        ink: "#2B2118",
        muted: "#5A4A39",
        line: "rgba(43,33,24,0.16)",
        rust: "#8F3F1C",
        "rust-dark": "#6E2F13",
        sand: "#C9A36A",
        moss: "#5F6444",
        forest: "#2E241B",
        "forest-2": "#3A2E23",
      },
      fontFamily: {
        display: ["var(--font-dm-serif)", "DM Serif Display", "Georgia", "serif"],
        body: ["var(--font-manrope)", "Manrope", "Segoe UI", "sans-serif"],
        mono: ["var(--font-manrope)", "Manrope", "Segoe UI", "sans-serif"],
      },
      fontSize: {
        copy: ["1.125rem", { lineHeight: "1.65" }],
        small: ["1rem", { lineHeight: "1.6" }],
        eyebrow: ["0.8125rem", { lineHeight: "1.4", letterSpacing: "0.07em" }],
      },
      borderRadius: {
        panel: "20px",
      },
      maxWidth: {
        page: "1120px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(43,33,24,0.07), 0 14px 34px -12px rgba(43,33,24,0.22)",
      },
    },
  },
  plugins: [],
};

export default config;

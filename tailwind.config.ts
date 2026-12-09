import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F7F2E8",
        "paper-2": "#EFE7D6",
        card: "#FFFCF5",
        ink: "#2A241C",
        muted: "#62574A",
        line: "rgba(42,36,28,0.13)",
        rust: "#A4461A",
        "rust-dark": "#8A3912",
        sand: "#D9B67E",
        moss: "#4F6B48",
        forest: "#243026",
        "forest-2": "#2F3D31",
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
        soft: "0 1px 2px rgba(42,36,28,0.06), 0 14px 34px -12px rgba(42,36,28,0.18)",
      },
    },
  },
  plugins: [],
};

export default config;

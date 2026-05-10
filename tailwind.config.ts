import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        muted: "#667085",
        panel: "#ffffff",
        canvas: "#f5f7fb",
        line: "#d9e2ee",
        accent: "#2563eb",
        mint: "#10a37f",
        amberline: "#d97706",
        danger: "#dc2626"
      },
      boxShadow: {
        soft: "0 18px 45px rgb(17 24 39 / 0.08)"
      }
    }
  },
  plugins: []
};

export default config;


import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        ocean: "#2563eb",
        mint: "#14b8a6",
        sun: "#f59e0b",
        violet: "#7c3aed"
      },
      boxShadow: {
        glow: "0 22px 60px rgba(37, 99, 235, 0.22)",
        soft: "0 20px 70px rgba(15, 23, 42, 0.10)",
        card: "0 18px 50px rgba(15, 23, 42, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;

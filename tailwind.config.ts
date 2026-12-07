import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--ink-rgb) / <alpha-value>)",
      muted: "rgb(var(--muted-rgb) / <alpha-value>)",
      line: "var(--line)",
      cream: "rgb(var(--bg-rgb) / <alpha-value>)",
      card: "var(--card)",
       accent: "var(--accent)",
      },
      fontFamily: {
        display: ["var(--font-archivo)", "sans-serif"],
        body: ["var(--font-manrope)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(23,24,28,.05), 0 10px 30px rgba(23,24,28,.07)",
      },
    },
  },
  plugins: [],
};

export default config;

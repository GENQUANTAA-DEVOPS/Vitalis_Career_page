import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./context/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#FAFAFA",
        canvasAlt: "#F5F5F7",
        ink: {
          primary: "#1F2024",
          secondary: "#52525B",
          muted: "#71717A",
        },
        brand: {
          crimson: "#A60D1E",
          crimsonHover: "#850A17",
          crimsonSoft: "#FDF2F3",
          charcoal: "#26262A",
        },
        hairline: "#E4E4E7",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(31, 32, 36, 0.05), 0 1px 2px -1px rgba(31, 32, 36, 0.03)",
        "card-hover":
          "0 12px 28px -6px rgba(166, 13, 30, 0.1), 0 6px 12px -4px rgba(31, 32, 36, 0.05)",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./screens/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B2E4F",
          700: "#163E63",
          600: "#1E4E78",
          50: "#EAF1F7",
        },
        brand: {
          DEFAULT: "#1FA45A",
          600: "#16A34A",
          700: "#15803D",
          50: "#E7F6EE",
        },
        ink: "#0F1B22",
        muted: "#5B6B7A",
        line: "#E6EAEF",
        surface: "#FFFFFF",
        canvas: "#F6F8FA",
        pos: "#16A34A",
        neu: "#F59E0B",
        neg: "#EF4444",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 27, 34, 0.04), 0 4px 16px rgba(15, 27, 34, 0.05)",
        float: "0 8px 30px rgba(11, 46, 79, 0.12)",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.35s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;

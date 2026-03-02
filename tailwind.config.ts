import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0F5C4D",
          dark: "#0B4C40",
          soft: "#E8F4EF"
        },
        page: "#F6F7F9",
        surface: "#FFFFFF",
        border: "#E6EAEE",
        muted: "#6B7280",
        accent: {
          blue: "#3B82F6",
          orange: "#F59E0B",
          red: "#EF4444",
          green: "#22C55E"
        }
      },
      boxShadow: {
        card: "0 1px 2px rgba(16, 24, 40, 0.06)",
        soft: "0 6px 20px rgba(16, 24, 40, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;

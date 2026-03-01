import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#020617",
        "background-soft": "#020617",
        surface: "#020617",
        "surface-alt": "#020617",
        accent: {
          DEFAULT: "#22d3ee",
          soft: "#0f172a"
        },
        radar: {
          ring: "#0f766e",
          sweep: "#22c55e",
          blip: "#22d3ee"
        }
      },
      boxShadow: {
        "glow-cyan": "0 0 40px rgba(34, 211, 238, 0.35)"
      },
      fontFamily: {
        sans: ["system-ui", "ui-sans-serif", "sans-serif"]
      },
      keyframes: {
        radarSweep: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" }
        },
        radarPulse: {
          "0%": { transform: "scale(0.4)", opacity: "0.7" },
          "100%": { transform: "scale(1)", opacity: "0" }
        }
      },
      animation: {
        "radar-sweep": "radarSweep 5s linear infinite",
        "radar-pulse": "radarPulse 2.5s ease-out infinite"
      }
    }
  },
  plugins: []
};

export default config;


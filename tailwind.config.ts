import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#07070A",
          900: "#0B0B0F",
          850: "#101016",
          800: "#16161F",
          700: "#1E1E2A",
        },
        cyan: {
          DEFAULT: "#22D3EE",
          dim: "#0891B2",
          glow: "#67E8F9",
        },
        silver: {
          DEFAULT: "#C7CDD6",
          muted: "#8B93A7",
          faint: "#5C6378",
        },
        violet: {
          DEFAULT: "#8B5CF6",
          dim: "#6D28D9",
          glow: "#A78BFA",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 40px -12px rgba(34, 211, 238, 0.35)",
        "glow-violet": "0 0 48px -14px rgba(139, 92, 246, 0.4)",
        card: "0 0 0 1px rgba(199, 205, 214, 0.08), 0 24px 48px -24px rgba(0, 0, 0, 0.7)",
      },
      backgroundImage: {
        grid: "linear-gradient(to right, rgba(199,205,214,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(199,205,214,0.06) 1px, transparent 1px)",
        aurora:
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(34, 211, 238, 0.18), transparent), radial-gradient(ellipse 50% 40% at 85% 10%, rgba(139, 92, 246, 0.14), transparent)",
      },
      backgroundSize: {
        grid: "48px 48px",
      },
      letterSpacing: {
        tighter: "-0.04em",
      },
    },
  },
  plugins: [],
};

export default config;

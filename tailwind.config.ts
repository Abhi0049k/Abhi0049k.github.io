import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      xs: "400px",
      sm: "640px",
      md: "800px",
      lg: "900px",
      xl: "1180px",
    },
    extend: {
      colors: {
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        paper: "rgb(var(--c-paper) / <alpha-value>)",
        "paper-dim": "rgb(var(--c-paper-dim) / <alpha-value>)",
        violet: "rgb(var(--c-violet) / <alpha-value>)",
        coral: "rgb(var(--c-coral) / <alpha-value>)",
        lime: "rgb(var(--c-lime) / <alpha-value>)",
        sun: "rgb(var(--c-sun) / <alpha-value>)",
        line: "rgb(var(--c-ink) / 0.12)",
        "accent-violet": "rgb(var(--c-accent-violet) / <alpha-value>)",
        "accent-green": "rgb(var(--c-accent-green) / <alpha-value>)",
        "accent-amber": "rgb(var(--c-accent-amber) / <alpha-value>)",
        panel: "rgb(var(--c-panel) / <alpha-value>)",
        "on-panel": "rgb(var(--c-on-panel) / <alpha-value>)",
        "on-accent": "rgb(var(--c-on-accent) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "monospace"],
      },
      boxShadow: {
        hard: "4px 4px 0px rgb(var(--c-ink))",
        "hard-lg": "6px 6px 0px rgb(var(--c-ink))",
        "hard-paper": "4px 4px 0px rgb(var(--c-on-panel))",
        "hard-violet": "4px 4px 0px rgb(var(--c-violet))",
      },
      maxWidth: {
        maxw: "1180px",
      },
      letterSpacing: {
        display: "-0.035em",
        tight: "-0.02em",
      },
      fontSize: {
        display: "clamp(3rem, 9vw, 6rem)",
      },
      backgroundImage: {
        "blueprint-light":
          "radial-gradient(rgb(var(--c-ink) / 0.55) 1px, transparent 1.5px)",
        "blueprint-dark":
          "radial-gradient(rgb(var(--c-on-panel) / 0.07) 1px, transparent 1.5px)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
      animation: {
        marquee: "marquee 45s linear infinite",
      },
    },
  },
  plugins: [animate],
};

export default config;
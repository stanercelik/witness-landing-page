import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--bg-primary)",
        surface: "var(--bg-secondary)",
        tertiary: "var(--bg-tertiary)",
        foreground: "var(--text-primary)",
        muted: "var(--text-secondary)",
        subtle: "var(--text-tertiary)",
        border: "var(--border-default)",
        accent: "var(--accent)",
        accentInverse: "var(--accent-inv)",
        pending: "var(--status-pending)",
        error: "var(--status-error)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        ui: ["var(--font-ui)"],
      },
      boxShadow: {
        card: "0 18px 60px rgba(26, 26, 24, 0.08)",
        floating: "0 30px 100px rgba(26, 26, 24, 0.14)",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
      },
      transitionTimingFunction: {
        spring: "var(--anim-spring)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "stamp-ring": {
          "0%": { transform: "scale(1.18)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "soft-pulse": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.05)" },
        },
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "20%": { transform: "translate(-1%, 1%)" },
          "40%": { transform: "translate(1%, -2%)" },
          "60%": { transform: "translate(-2%, 0)" },
          "80%": { transform: "translate(2%, 1%)" },
        },
      },
      animation: {
        "fade-up": "fade-up var(--anim-slow) both",
        "stamp-ring": "stamp-ring 420ms var(--anim-spring) both",
        "soft-pulse": "soft-pulse 2.6s ease-in-out infinite",
        grain: "grain 8s steps(10) infinite",
      },
    },
  },
  plugins: [],
};

export default config;

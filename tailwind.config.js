/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--c-bg) / <alpha-value>)",
        panel: "rgb(var(--c-panel) / <alpha-value>)",
        violet: "rgb(var(--c-violet) / <alpha-value>)",
        magenta: "rgb(var(--c-magenta) / <alpha-value>)",
        electric: "rgb(var(--c-blue) / <alpha-value>)",
        snow: "rgb(var(--c-text) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
      },
      fontFamily: {
        sans: ['"Space Grotesk"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        "neon-violet": "0 0 12px rgb(var(--c-violet) / .55), 0 0 32px rgb(var(--c-violet) / .35)",
        "neon-magenta": "0 0 12px rgb(var(--c-magenta) / .55), 0 0 32px rgb(var(--c-magenta) / .35)",
        "neon-blue": "0 0 12px rgb(var(--c-blue) / .55), 0 0 32px rgb(var(--c-blue) / .35)",
      },
      dropShadow: {
        "neon-violet": "0 0 10px rgb(var(--c-violet) / .8)",
        "neon-magenta": "0 0 10px rgb(var(--c-magenta) / .8)",
      },
      backgroundImage: {
        "neon-gradient":
          "linear-gradient(135deg, rgb(var(--c-violet)) 0%, rgb(var(--c-magenta)) 55%, rgb(var(--c-blue)) 100%)",
      },
      keyframes: {
        blink: { "0%, 49%": { opacity: "1" }, "50%, 100%": { opacity: "0" } },
        float: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-14px,0)" },
        },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        blink: "blink 1s steps(1) infinite",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin-slow 24s linear infinite",
        shimmer: "shimmer 2.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
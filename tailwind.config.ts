import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        surface: "var(--surface)",
        ink: "var(--ink)",
        "ink-soft": "var(--ink-soft)",
        "ink-muted": "var(--ink-muted)",
        teal: "var(--teal)",
        "teal-dark": "var(--teal-dark)",
        seafoam: "var(--seafoam)",
        lilac: "var(--lilac)",
        "lilac-soft": "var(--lilac-soft)",
        "lilac-card": "var(--lilac-card)",
        line: "var(--line)",
        "code-bg": "var(--code-bg)",
      },
      fontFamily: {
        editorial: ["var(--font-editorial)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      maxWidth: {
        stage: "77.5rem",
        measure: "65ch",
        wide: "78ch",
      },
    },
  },
  plugins: [],
};

export default config;

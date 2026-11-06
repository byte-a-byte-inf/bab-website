import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        brand: {
          DEFAULT: "#FFCE09",
          hover: "#E5B800",
          soft: "#FFF7CC",
          muted: "rgba(255, 206, 9, 0.18)",
        },
        ink: {
          DEFAULT: "#3B3B3B",
          dark: "#18181B",
          muted: "#52525B",
        },
      },
      boxShadow: {
        pixel: "3px 3px 0px 0px #18181B",
        "pixel-sm": "2px 2px 0px 0px #18181B",
        "pixel-brand": "3px 3px 0px 0px #FFCE09",
        "pixel-emerald": "3px 3px 0px 0px #047857",
        "pixel-red": "3px 3px 0px 0px #B91C1C",
      },
    },
  },
  plugins: [],
};

export default config;

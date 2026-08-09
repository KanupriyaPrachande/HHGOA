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
        hhgoa: {
          black: "#011F26",
          green: "#013220",
          orange: "#FF4500",
          gold: "#D4AF37",
          pink: "#FF6B6B",
          purple: "#6B4C9A",
          sand: "#F4F1EA",
          light: "#FFFFFF"
        }
      },
      fontFamily: {
        anton: ['var(--font-anton)'],
        space: ['var(--font-space)'],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;

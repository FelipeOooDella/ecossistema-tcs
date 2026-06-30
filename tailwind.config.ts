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
        cozy: {
          bg: "#Edf3e8",
          card: "#C5D8A4",
          dark: "#5B7043",
          accent: "#F2D06B",
          brown: "#A68A68"
        }
      },
      fontFamily: {
        cozy: ['"Nunito"', 'sans-serif'],
      }
    },
  },
  plugins: [],
};
export default config;

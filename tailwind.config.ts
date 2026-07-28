import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        herb: {
          50: "#F7F1E3",
          100: "#EFE4C8",
          500: "#5F7D3A",
          600: "#4E6B32",
          700: "#2F5D3A",
          800: "#244A2E",
          900: "#1F2A22",
        },
        brass: "#C99A2E",
        clay: "#9B5E36",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-10px) translateX(8px)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        "float-slow": "float-slow 7s ease-in-out infinite",
        "fade-up": "fade-up 700ms ease-out both",
        marquee: "marquee 24s linear infinite",
        shimmer: "shimmer 2.6s ease-in-out infinite",
      }
    },
  },  
  plugins: [require("@tailwindcss/typography"), require("@tailwindcss/forms"), require("daisyui")],
  daisyui: {
    themes: [
      {
        herbtheme: {
          "primary": "#2F5D3A",
          "primary-content": "#F7F1E3",
          "secondary": "#C99A2E",
          "secondary-content": "#1F2A22",
          "accent": "#9B5E36",
          "accent-content": "#F7F1E3",
          "neutral": "#1F2A22",
          "neutral-content": "#F7F1E3",
          "base-100": "#FFFFFF",
          "base-200": "#F7F1E3",
          "base-300": "#EFE4C8",
          "base-content": "#1F2A22",
          "info": "#5F7D3A",
          "success": "#2F5D3A",
          "warning": "#C99A2E",
          "error": "#B3261E",
        },
      },
    ],
  },
};
export default config;

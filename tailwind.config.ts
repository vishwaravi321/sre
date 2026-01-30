import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#e6f5ee",
          100: "#b3e2cc",
          200: "#80cfaa",
          300: "#4dbc88",
          400: "#41a975",
          500: "#349265",
          600: "#2d8358",
          700: "#26744b",
          800: "#1f653e",
          900: "#185631",
        },
      },
    },
  },
  plugins: [],
};
export default config;


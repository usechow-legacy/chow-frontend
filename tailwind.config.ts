import type { Config } from "tailwindcss";
/** @type {import('tailwindcss').Config} */

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    fontFamily: {
      sans: ["Poppins", "sans-serif"],
    },
    colors: {
      transparent: "transparent",
      current: "currentColor",
      black: "#181A17",
      white: "#ffffff",
      gray: "#C0C0C0",
      "gray-40": "#D5D5D5",
      "gray-84": "#E8E8E8",
      "gray-94": "#F5F5F5",
      primary: "#BFFF6B",
      success: "#3A64C1",
      error: "#FA5A24",
    },
    extend: {
      boxShadow: {
        default: "0 0 16px 0 rgba(0, 0, 0, 0.04)",
      },
      width: {
        528: "528px",
        704: "42em",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
} satisfies Config;

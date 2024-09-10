import type { Config } from "tailwindcss";

const config = {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    colors: {
      transparent: "transparent",
      white: "#FFFFFF",
      black: "#000000",
      primary: {
        50: "#EFF4FF",
        500: "#2970FF",
        600: "#155EEF",
      },
      gray: {
        50: "#F7F7F7",
        100: "#F5F5F5",
        200: "#E5E5E5",
        300: "#D6D6D6",
        500: "#737373",
        600: "#525252",
        700: "#424242",
        900: "#141414",
      },
      error: {
        50: "#FEF3F2",
        500: "#F04438",
        600: "#D92D20",
      },
      success: {
        50: "#ECFDF3",
        600: "#079455",
      },
    },
    extend: {
      borderRadius: {
        lg: "0.5rem",
        md: "calc(0.5rem - 2px)",
        sm: "calc(0.5rem - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

export default config;

module.exports = {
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
      "gray-40": "#666666",
      "gray-84": "#CCCCCC",
      "gray-94": "#F5F5F7",
      "lime":"#BFFF6B",
      primary: "#BFFF6B",
      success: "#3A64C1",
      error: "#FA5A24",
    },
    extend: {
      boxShadow: {
        default: "0 0 16px 0 rgba(0, 0, 0, 0.04)",
      },
    },
  },
  plugins: [],
};

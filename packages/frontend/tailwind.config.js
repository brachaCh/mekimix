/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2e7d32", 
        "primary-dark": "#1b5e20", 
        secondary: "#ffffff",
        background: "#f1f8e9", 
        danger: "#d32f2f", 
        muted: "#f5f5f5", 
        "text-main": "#212121", 
        border: "#e0e0e0", 
        highlight: "#43a047", 
        accent: "#ff9800", 
        info: "#29b6f6", 
        success: "#66bb6a", 
        warning: "#ffa726", 
        blue: {
          light: "#e3f2fd", 
          DEFAULT: "#1976d2", 
          dark: "#0d47a1" 
        },
        gray: {
          50: "#fafafa",
          100: "#f5f5f5",
          200: "#eeeeee",
          300: "#e0e0e0",
          400: "#bdbdbd",
          500: "#9e9e9e",
          600: "#757575",
          700: "#616161",
          800: "#424242",
          900: "#212121"
        }
      },
      borderRadius: {
        xl: "1.5rem",
        "2xl": "2rem",
        full: "9999px"
      },
      fontFamily: {
        sans: ["Rubik", "sans-serif"]
      },
      boxShadow: {
        card: "0 4px 12px rgba(0, 0, 0, 0.1)",
        button: "0 0 0 2px rgba(67, 160, 71, 0.4)"
      },
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1rem" }],
        sm: ["0.875rem", { lineHeight: "1.25rem" }],
        base: ["1rem", { lineHeight: "1.5rem" }],
        lg: ["1.125rem", { lineHeight: "1.75rem" }],
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        "2xl": ["1.5rem", { lineHeight: "2rem" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }]
      },
      fontWeight: {
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
        extrabold: "800"
      }
    }
  },
  plugins: []
};
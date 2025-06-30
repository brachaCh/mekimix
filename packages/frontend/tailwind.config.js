/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2e7d32', // ירוק כהה
        secondary: '#ffffff', // לבן
        background: '#f1f8e9', // רקע ירקרק בהיר
      },
      borderRadius: {
        xl: '1.5rem',
        '2xl': '2rem',
      },
      fontFamily: {
        sans: ['Rubik', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 12px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}

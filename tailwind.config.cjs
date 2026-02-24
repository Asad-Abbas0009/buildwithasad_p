/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#6366F1",
        accent: "#06B6D4",
        surface: "#F9FAFB"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(15,23,42,0.06)"
      }
    }
  },
  plugins: []
};

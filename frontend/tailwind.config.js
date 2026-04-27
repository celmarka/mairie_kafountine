/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1B5E20",
        secondary: "#F9A825",
        light: "#F5F5F5",
      }
    },
  },
  plugins: [],
}
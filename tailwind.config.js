/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy:    "#1F2A38",
        navyMid: "#2E4057",
        blue:    "#5C7FA3",
        blueSoft:"#8FAFCF",
        silver:  "#D9D9D9",
        cream:   "#F8F9FB",
        gold:    "#C9A84C",
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "serif"],
        sans:  ["'Montserrat'", "sans-serif"],
      },
    },
  },
  plugins: [],
}
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        panther: {
          blue: '#4568DC', // Primary Brand Color
          light: '#7A8BD1', // Secondary Brand Color
          white: '#ffffff',
          slate: '#1e293b', // Dark text color
          bg: '#f8fafc', // Light background
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      }
    },
  },
  plugins: [],
}
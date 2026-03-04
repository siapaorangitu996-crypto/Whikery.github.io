/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'doodle-bg': '#f5f0e1',
        'doodle-purple': '#8e84e5',
        'doodle-pink': '#f283d1',
        'doodle-yellow': '#f6e05e',
        'doodle-green': '#9ae6b4',
        'doodle-blue': '#63b3ed',
        'doodle-orange': '#fbd38d',
      },
      fontFamily: {
        'doodle': ['"Short Stack"', 'cursive'],
      }
    },
  },
  plugins: [],
}

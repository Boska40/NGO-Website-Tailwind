/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{ html,js }"],
  theme: {
    extend: {
      fontFamily: {
        // Nous créons une classe 'font-lato'
        'lato': ['Lato', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
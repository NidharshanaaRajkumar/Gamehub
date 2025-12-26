const { default: tailwindcss } = require('@tailwindcss/vite');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js}"],
  theme: {
    extend: {},
  },
  plugins: [
    tailwindcss(),
  ],
}


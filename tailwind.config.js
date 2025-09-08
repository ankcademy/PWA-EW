/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        livguardRed: '#E10600',
        livguardBlack: '#000000',
        livguardGray: '#444444',
      }
    },
  },
  plugins: [],
};

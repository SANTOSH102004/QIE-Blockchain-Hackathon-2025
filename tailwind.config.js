/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'qie-blue': '#1e40af', // Custom color as mentioned in work.txt
      },
    },
  },
  plugins: [],
}

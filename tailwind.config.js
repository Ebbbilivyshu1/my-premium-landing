/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bgDeep: "#050505",
        cardBg: "#121212",
        appleWhite: "#F5F5F7",
        appleGray: "#86868B",
      },
    },
  },
  plugins: [],
}
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        slate: { 850: '#151e2e', 950: '#020617' },
      },
      fontFamily: {
        // NativeWind handles fonts differently, defaulting to system fonts usually
        // We'll rely on default sans/mono for MVP or load custom fonts in App.js
      }
    },
  },
  plugins: [],
}
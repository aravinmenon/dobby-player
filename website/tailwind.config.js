/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ott: {
          bg: '#0f1014',
          card: '#16181f',
          surface: '#1c1f28',
          accent: '#00ed82', // energetic green/cyan accent or Hotstar blue
          primary: '#1f80e0', // iconic Hotstar blue
          gold: '#ffaa00'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

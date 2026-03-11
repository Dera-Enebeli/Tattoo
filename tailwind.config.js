/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#000000',
        'bg-secondary': '#0f0f0f',
        'text-primary': '#ffffff',
        'text-secondary': '#cfcfcf',
        border: '#2a2a2a',
        accent: '#e63946',
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

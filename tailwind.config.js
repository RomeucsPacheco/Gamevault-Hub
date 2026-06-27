/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Tema Vermelho e Preto para vibe "Gamer"
        red: {
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          900: '#7f1d1d',
          950: '#450a0a',
        },
        black: '#09090b',
        zinc: {
          800: '#27272a',
          900: '#18181b',
        }
      }
    },
  },
  plugins: [],
}

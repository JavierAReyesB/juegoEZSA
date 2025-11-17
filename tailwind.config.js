/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xxs': '320px',
        'xs': '375px',
      },
      colors: {
        'brand': {
          // Paleta azul-verde exclusiva
          'blue-pastel': '#A7C7E7',
          'blue-light': '#D0E8FF',
          'green-pastel': '#A8E6A1', 
          'green-mint': '#CFFFD0',
          'gray-neutral': '#E5E7EB',
          
          // Variaciones para hover y contraste
          'blue-pastel-dark': '#8BB2D9',
          'blue-light-dark': '#B5D9FF',
          'green-pastel-dark': '#8FD187',
          'green-mint-dark': '#B8F0B8',
          
          // Texto oscuro para contraste
          'text-dark': '#1F2937',
          'text-medium': '#4B5563',
          'text-light': '#6B7280',
          
          // Tokens SASTI para ActivityFeed
          'green': '#2BB673',
          'turquoise': '#18A6A6', 
          'blue': '#0F3B53'
        },
        // Tokens adicionales para QuickActions
        'dark': '#374151',
        'teal': '#14B8A6'
      },
      backgroundImage: {
        'brand-gradient-blue-green': 'linear-gradient(135deg, #A7C7E7 0%, #A8E6A1 100%)',
        'brand-gradient-blue-green-hover': 'linear-gradient(135deg, #8BB2D9 0%, #8FD187 100%)',
        'brand-gradient-light': 'linear-gradient(135deg, #D0E8FF 0%, #CFFFD0 100%)',
        'brand-gradient-accent': 'linear-gradient(45deg, #A7C7E7 0%, #A8E6A1 50%, #D0E8FF 100%)',
      }
    },
  },
  plugins: [],
}
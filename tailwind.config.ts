import type { Config } from 'tailwindcss'

/** Ayurvedic palette — mirrored in src/index.css @theme */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#faf6f0',
        'cream-dark': '#f0e8dc',
        brown: '#3d2914',
        'brown-light': '#5c4033',
        gold: '#c9a227',
        'gold-light': '#e8c547',
        saffron: '#e07832',
        'saffron-light': '#f4a261',
        herb: '#4a7c59',
        'herb-light': '#6b9b7a',
      },
      fontFamily: {
        gujarati: ['"Noto Sans Gujarati"', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
    },
  },
} satisfies Config

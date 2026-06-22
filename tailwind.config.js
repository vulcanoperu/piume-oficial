/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand': {
          // Paleta "Cherish" — Warm Ivory · Natural · Apricot · Fern
          'sand':       '#FFEFCD',   // Warm Ivory — fondos suaves, bordes
          'earth':      '#A58E74',   // Natural — acento neutro, labels
          'terracotta': '#E09132',   // Apricot — acento vívido, CTAs, hover
          'nude-light': '#FFF8E7',   // Ivory más claro — fondos de sección alternados
          'nude-dark':  '#C4AE94',   // Mid-tone cálido entre ivory y natural
          'ink':        '#424530',   // Fern — texto principal
          'dark':       '#222222',   // Gris oscuro — footer
          'white':      '#FFFDF6',   // Off-white cálido — fondo base del sitio
        }
      },
      fontFamily: {
        'sans':  ['"DM Sans"', 'system-ui', 'sans-serif'],
        'serif': ['"Playfair Display"', 'Georgia', 'serif'],
      },
      fontSize: {
        'display':  ['clamp(3rem, 7vw, 6rem)',      { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'headline': ['clamp(2rem, 4vw, 3.5rem)',    { lineHeight: '1.1',  letterSpacing: '-0.01em' }],
        'title':    ['clamp(1.15rem, 2vw, 1.5rem)', { lineHeight: '1.3',  letterSpacing: '-0.01em' }],
      },
      letterSpacing: {
        'label': '0.1em',
      },
    },
  },
  plugins: [],
}

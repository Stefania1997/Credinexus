/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#101F35',       // azul marino: botones, títulos, footer
        petrol: '#193B50',     // azul petróleo: panel Empresas, botón "Continuar"
        gold: '#B79A69',       // dorado: líneas, iconos, cursivas grandes
        'gold-deep': '#776444',// dorado oscuro: textos pequeños sobre fondo claro
        warm: '#FAFAF8',       // blanco cálido: fondo general
        stone: '#E9EAEC',      // gris piedra: sección Diferenciadores
        charcoal: '#343A40',   // gris oscuro: textos
        mist: '#F0F0F0',       // gris claro: sección Servicios
        line: '#E5E5E5',       // bordes de 1px
        muted: '#5E6572',      // gris de descripciones
        'on-dark': '#C9CED6',  // párrafos sobre fondo azul marino
        danger: '#B3261E', // errores de validación
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['"Manrope Variable"', 'Manrope', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        hero: ['clamp(2.75rem, 5.3vw, 6rem)', { lineHeight: '1.05' }],
        h2: ['clamp(1.875rem, 2.5vw, 2.875rem)', { lineHeight: '1.15' }],
        'h2-half': ['clamp(1.75rem, 1.9vw, 2.375rem)', { lineHeight: '1.2' }],
      },
      maxWidth: { page: '1920px' },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: { 'fade-up': 'fadeUp 280ms ease-out both' },
    },
  },
  plugins: [],
};
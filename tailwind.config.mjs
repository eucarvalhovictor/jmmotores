/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        grafite: {
          900: 'var(--grafite-900)',
          700: 'var(--grafite-700)',
        },
        azul: {
          industrial: 'var(--azul-industrial)',
          claro: 'var(--azul-claro)',
        },
        cobre: {
          DEFAULT: 'var(--cobre)',
          claro: 'var(--cobre-claro)',
          escuro: 'var(--cobre-escuro)',
        },
        aco: {
          50: 'var(--aco-50)',
          100: 'var(--aco-100)',
          200: 'var(--aco-200)',
          400: 'var(--aco-400)',
        },
        alerta: 'var(--alerta)',
        whatsapp: 'var(--whatsapp)',
        texto: 'var(--texto)',
        'texto-suave': 'var(--texto-suave)',
        erro: 'var(--erro)',
      },
      fontFamily: {
        display: ['Archivo', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Archivo', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      maxWidth: {
        container: '1200px',
      },
      boxShadow: {
        card: '0 6px 20px rgba(17,22,28,.10)',
        'card-hover': '0 12px 32px rgba(17,22,28,.16)',
      },
    },
  },
  plugins: [],
};

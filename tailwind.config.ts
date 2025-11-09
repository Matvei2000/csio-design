// tailwind.config.ts — для Tailwind v4
import type { Config } from 'tailwindcss'

export default {
  // В v4 content не обязателен — скан идёт автоматически
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1rem', md: '1.5rem' },
      screens: {
        sm: '100%',
        md: '100%',
        lg: '1200px',
        xl: '1400px',
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        primary: '#0202A3',
        acid: '#A0E901',
        shade: '#0B0543',
        bg: '#F6F6FA',
        ink: '#121212',
        mut: '#6B7280',
      },
      borderRadius: {
        card: '24px',
        pill: '999px',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(2,2,163,0.08)',
        card: '0 8px 24px rgba(2,2,163,0.06)',
      },
      fontFamily: {
        comfortaa: ['var(--font-comfortaa)'],
      },
    },
  },
  plugins: [],
} satisfies Config
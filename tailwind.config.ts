import type { Config } from 'tailwindcss';
import colorNames from './styles/color-tokens.json';

const colors = Object.fromEntries((colorNames as string[]).map((n) => [n, `var(--${n})`]));

export default {
  content: ['./app/**/*.{ts,tsx}', './auth/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './hooks/**/*.{ts,tsx}', './layouts/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}', './screens/**/*.{ts,tsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors,
      borderRadius: { sm: '8px', md: '12px', pill: '999px' },
      fontFamily: { sans: ['"Noto Sans"', '"Noto Sans Lao"', '"Phetsarath OT"', 'system-ui', 'sans-serif'] },
      boxShadow: { card: 'var(--shadow-card)', overlay: 'var(--shadow-overlay)' },
      fontSize: {
        // Sizes and line heights live in styles/tokens.css: one scale for Latin, a taller one for Lao (html:lang(lo)).
        'page-title': ['var(--text-page-title)', { lineHeight: 'var(--leading-page-title)', fontWeight: '600' }],
        // The live check-in clock: the one oversized reading on an employee's day.
        clock: ['var(--text-clock)', { lineHeight: 'var(--leading-clock)', fontWeight: '700' }],
        'stat-value': ['var(--text-stat-value)', { lineHeight: 'var(--leading-stat-value)', fontWeight: '700' }],
        // Kip amounts in stat cards: one step under stat-value so 10-digit sums stay on one line in four columns.
        'stat-money': ['var(--text-stat-money)', { lineHeight: 'var(--leading-stat-money)', fontWeight: '700' }],
        'section-title': ['var(--text-section-title)', { lineHeight: 'var(--leading-section-title)', fontWeight: '600' }],
        subhead: ['var(--text-subhead)', { lineHeight: 'var(--leading-subhead)', fontWeight: '600' }],
        body: ['var(--text-body)', { lineHeight: 'var(--leading-body)' }],
        'body-sm': ['var(--text-body-sm)', { lineHeight: 'var(--leading-body-sm)' }],
        label: ['var(--text-label)', { lineHeight: 'var(--leading-label)', fontWeight: '500' }],
        caption: ['var(--text-caption)', { lineHeight: 'var(--leading-caption)', fontWeight: '600' }],
      },
      backgroundImage: { brand: 'linear-gradient(160deg, var(--secondary), var(--secondary-end))' },
    },
  },
  plugins: [],
} satisfies Config;

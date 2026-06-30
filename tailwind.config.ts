/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy:    { DEFAULT: '#1a2e5a', light: '#243d75', dark: '#111e3a' },
        gold:    { DEFAULT: '#c9a84c', light: '#d9bb6e', dark: '#a8872e' },
        surface: '#f4f6fb',
        muted:   '#6b7a9a',
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      boxShadow: {
        card: '0 2px 16px 0 rgba(26,46,90,.08)',
        'card-hover': '0 8px 32px 0 rgba(26,46,90,.14)',
      },
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#eef4ff',
          100: '#dfe9ff',
          200: '#c2d5ff',
          300: '#98b8ff',
          400: '#6690ff',
          500: '#3d68f7',
          600: '#2547eb',
          700: '#1e37c9',
          800: '#1e30a1',
          900: '#1e2e7f',
        },
        accent: {
          50: '#f6f2ff',
          100: '#ede4ff',
          200: '#dcc9ff',
          300: '#c3a3ff',
          400: '#a672ff',
          500: '#8a45f7',
          600: '#7726e0',
          700: '#651bbc',
          800: '#53189a',
          900: '#43167c',
        },
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(30, 46, 127, 0.18)',
        card: '0 4px 20px -6px rgba(30, 46, 127, 0.12)',
        glow: '0 0 0 1px rgba(255,255,255,0.5), 0 8px 30px -8px rgba(138, 69, 247, 0.35)',
      },
      borderRadius: {
        xl2: '1.25rem',
        xl3: '1.75rem',
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: 0, transform: 'translateY(6px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: 0, transform: 'scale(0.96)' },
          '100%': { opacity: 1, transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.35s ease both',
        'scale-in': 'scale-in 0.2s ease both',
      },
    },
  },
  plugins: [],
};

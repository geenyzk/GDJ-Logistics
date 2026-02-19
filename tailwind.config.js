/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eefaf1',
          100: '#dbf4e2',
          500: '#0f8a36',
          600: '#0a6a29',
          700: '#074b1d',
          900: '#02210d',
        },
        slateink: '#0f1720',
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 22px 50px -24px rgba(7, 18, 12, 0.45)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(22px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        rise: 'rise 700ms ease forwards',
      },
    },
  },
  plugins: [],
}

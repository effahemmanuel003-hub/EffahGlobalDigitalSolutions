/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#081225',
        'bg-soft': '#0d1a31',
        surface: '#101f39',
        'surface-light': '#162844',
        primary: '#4f8cff',
        'primary-light': '#80adff',
        'primary-dark': '#2563eb',
        accent: '#22d3a6',
        gold: '#f4c66a',
        muted: '#9eacc2',
        text: '#e8eef8',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        display: ['Manrope', '"DM Sans"', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '22px',
      },
      boxShadow: {
        glow: '0 10px 30px rgba(37, 99, 235, 0.23)',
        'glow-lg': '0 15px 35px rgba(37, 99, 235, 0.35)',
      },
    },
  },
  plugins: [],
};

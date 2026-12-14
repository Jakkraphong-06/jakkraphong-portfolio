/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#090b10',
        panel: '#10131b',
        lime: '#c4f06b',
        muted: '#858b98',
      },
      fontFamily: {
        sans: ['DM Sans', 'Noto Sans Thai', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}

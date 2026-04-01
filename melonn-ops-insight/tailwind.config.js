/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],
      },
      colors: {
        melonn: {
          primary: '#4929A1',
          secondary: '#4727AC',
          accent: '#130A5D',
          light: '#EDE9FC',
          lighter: '#F5F3FF',
        }
      },
      borderRadius: {
        pill: '30px',
      }
    },
  },
  plugins: [],
}

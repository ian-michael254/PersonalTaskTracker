/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        plum: {
          50: '#fbf8fb',
          100: '#f3eaf3',
          200: '#e5d3e5',
          300: '#cfb3cf',
          400: '#b48db5',
          500: '#976a98',
          600: '#774D78',
          700: '#633f64',
          800: '#503451',
          900: '#3c293d',
        },
        ink: '#28252a',
        cloud: '#f7f5f2',
        butter: '#f2c978',
        mint: '#b9d9ca',
        coral: '#ed9b82',
      },
      fontFamily: {
        sans: ['Open Sans', 'sans-serif'],
        display: ['Luckiest Guy', 'cursive'],
        script: ['Kaushan Script', 'cursive'],
      },
      boxShadow: {
        soft: '0 18px 50px rgba(80, 52, 81, 0.10)',
        card: '0 8px 24px rgba(39, 30, 41, 0.06)',
      },
      backgroundImage: {
        'paper-grid': 'linear-gradient(rgba(119,77,120,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(119,77,120,0.05) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}

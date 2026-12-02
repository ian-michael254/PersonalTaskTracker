/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        fern: '#8BBB92',
        canopy: '#2A835F',
        pine: '#12544F',
        ink: '#092328',
        paper: '#F4F6F2',
        line: '#DCE5DE',
      },
      fontFamily: {
        display: ['"Londrina Shadow"', 'cursive'],
        sans: ['Cantarell', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        panel: '0 10px 34px rgba(9, 35, 40, 0.05)',
      },
    },
  },
  plugins: [],
}

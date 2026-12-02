/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        rose: '#C23E73',
        plum: '#86396E',
        violet: '#52366F',
        navy: '#1D356D',
        ink: '#17233f',
        canvas: '#f7f8fc'
      },
      boxShadow: {
        soft: '0 16px 45px rgba(29, 53, 109, 0.08)',
        lift: '0 14px 32px rgba(82, 54, 111, 0.16)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      screens: {
        '3xl': '1680px',
      },
      colors: {
        ink: '#000000',
        smoke: '#F0F0F0',
        shell: '#F2F0F1',
        muted: 'rgba(0,0,0,0.60)',
        line: 'rgba(0,0,0,0.10)',
        danger: '#FF3333',
        gold: '#FFC633',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Integral CF', 'Arial Black', 'Impact', 'sans-serif'],
      },
      borderRadius: {
        figma: '20px',
        section: '40px',
      },
      boxShadow: {
        card: '0 18px 48px rgba(0,0,0,0.06)',
        drawer: '-24px 0 60px rgba(0,0,0,0.18)',
      },
      maxWidth: {
        page: '1240px',
      },
    },
  },
  plugins: [],
}

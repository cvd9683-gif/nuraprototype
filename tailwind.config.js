/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        coral: '#E4572E',
        warm: '#F27A1A',
        golden: '#F2B705',
        navy: '#1F2A44',
        chocolate: '#4A2C2A',
        cream: '#F7F3EF',
        beige: '#EDE6DF',
        muted: '#A8A29E',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
}

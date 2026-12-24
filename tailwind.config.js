/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#07111F',
          900: '#0B1728',
          800: '#101F33',
          700: '#162A45',
        },
        cyan: {
          400: '#22D3EE',
          300: '#38BDF8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Poppins', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'Space Grotesk', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'cyan-glow': '0 0 25px rgba(34, 211, 238, 0.15)',
        'cyan-glow-lg': '0 0 40px rgba(34, 211, 238, 0.25)',
      },
    },
  },
  plugins: [],
};

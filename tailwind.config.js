/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./*.{js,html}"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'electric-blue': '#0066ff',
        'deep-navy': '#0a0e27',
        'off-white': '#fafbfc',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'pulse-blue': 'pulseBlue 2s infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseBlue: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(0, 102, 255, 0.7)' },
          '70%': { boxShadow: '0 0 0 10px rgba(0, 102, 255, 0)' },
        },
      },
    },
  },
  plugins: [],
}
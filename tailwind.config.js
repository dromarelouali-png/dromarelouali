/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        'xs': '480px',
      },
      colors: {
        'clinic-teal': {
          DEFAULT: '#0d8181ff',
          50: '#f0fdfa',
          100: '#86afb8ff',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dc0d4ff',
          500: '#0d8094ff',
          600: '#0f6a76ff',
          700: '#0f5259ff',
          800: '#0f444aff',
          900: '#0f444aff',
        },
        'clinic-pink': {
          DEFAULT: '#e678a2c0',
          50: '#fdf4ff',
          100: '#ece8ffff',
          200: '#d1d0feff',
          300: '#b884beff',
          400: '#82538bff',
          500: '#814f91ff',
          600: '#9d53afff',
          700: '#7a2694ff',
          800: '#e678a2c0',
          900: '#81377bff',
        }
      },
      fontFamily: {
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

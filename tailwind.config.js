/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          50: '#f7f4f1',
          100: '#ede6df',
          200: '#d9ccbf',
          300: '#b8a08f',
          400: '#8a7261',
          500: '#66503f',
          600: '#4d3c2e',
          700: '#382c22',
          800: '#241c16',
          900: '#16110d',
          950: '#0c0907',
        },
        rose: {
          50: '#fdf4f3',
          100: '#fbe7e4',
          200: '#f7d0ca',
          300: '#f0ada3',
          400: '#e67d6e',
          500: '#d65a4a',
          600: '#bf4232',
          700: '#9f3225',
          800: '#832c22',
          900: '#6e2a23',
        },
        blush: {
          50: '#fef6f4',
          100: '#fce9e5',
          200: '#f9d3cc',
          300: '#f3b0a4',
          400: '#e88a7a',
          500: '#d96b58',
        },
        gold: {
          50: '#fbf7ee',
          100: '#f5ecd2',
          200: '#ebd6a0',
          300: '#dfbd6c',
          400: '#cda246',
          500: '#b8893a',
          600: '#9c6e30',
          700: '#7e5629',
          800: '#6a4826',
          900: '#5b3e24',
        },
        champagne: {
          50: '#fdfaf4',
          100: '#f7eedd',
          200: '#efdcb8',
          300: '#e4c591',
        },
        cream: {
          50: '#fefcf9',
          100: '#faf6f0',
          200: '#f3ebdf',
        },
      },
      keyframes: {
        'gradient-pan': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'gradient-pan': 'gradient-pan 18s ease infinite',
        shimmer: 'shimmer 2.5s infinite',
        float: 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        'spin-slow': 'spin-slow 14s linear infinite',
      },
    },
  },
  plugins: [],
};

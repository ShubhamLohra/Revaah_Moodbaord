/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
      colors: {
        primary: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
          950: '#431407',
        },
        secondary: {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
          950: '#500724',
        },
        gold: {
          50: '#fffdfa',
          100: '#fff9f0',
          200: '#fff2d9',
          300: '#ffe6b3',
          400: '#ffdb8c',
          500: '#ffcf66',
          600: '#e6b85c',
          700: '#bf9a4d',
          800: '#997d3e',
          900: '#735f2f',
          950: '#4d3f1f',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(to right top, #f97316, #ea580c, #c2410c, #9a3412, #7c2d12)',
        'wedding-gradient': 'linear-gradient(to right top, #fce7f3, #fbcfe8, #f9a8d4, #f472b6, #ec4899)',
      }
    },
  },
  plugins: [],
}
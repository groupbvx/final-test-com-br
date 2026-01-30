/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2ECC71',
          50: '#E8F8EF',
          100: '#D1F1DF',
          200: '#A3E3BF',
          300: '#75D59F',
          400: '#47C77F',
          500: '#2ECC71',
          600: '#25A35A',
          700: '#1C7A44',
          800: '#13522D',
          900: '#0A2917',
        },
        secondary: {
          DEFAULT: '#3498DB',
          50: '#EBF5FB',
          100: '#D6EBF7',
          200: '#AED6EF',
          300: '#85C2E7',
          400: '#5DADDF',
          500: '#3498DB',
          600: '#2A7AAF',
          700: '#1F5B83',
          800: '#153D58',
          900: '#0A1E2C',
        },
        accent: {
          DEFAULT: '#E74C3C',
          50: '#FDEDEB',
          100: '#FCDBD7',
          200: '#F9B7AF',
          300: '#F59387',
          400: '#F26F5F',
          500: '#E74C3C',
          600: '#B93D30',
          700: '#8B2E24',
          800: '#5C1F18',
          900: '#2E0F0C',
        },
        background: '#F8FFFE',
        text: '#2C3E50',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

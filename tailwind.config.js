/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        xs: ['0.875rem', { lineHeight: '1.5' }], // 14
        sm: ['1rem', { lineHeight: '1.6' }], // 16
        lg: ['1.25rem', { lineHeight: '1.6' }], // 20
        xl: ['1.5rem', { lineHeight: '1.3' }], // 24
        '2xl': ['2rem', { lineHeight: '1.25' }], // 32
        '3xl': ['3rem', { lineHeight: '1.15' }], // 48
      },
      borderRadius: {
        card: '12px',
        btn: '8px',
      },
      colors: {
        brand: {
          50: '#eff9fb',
          100: '#d7eef3',
          200: '#b0dfe9',
          300: '#7ac8da',
          400: '#3da9c4',
          500: '#0e7490',
          600: '#0c637b',
          700: '#0d5165',
          800: '#0f4453',
          900: '#103946',
        },
      },
      boxShadow: {
        soft: '0 2px 8px rgba(15, 23, 42, 0.06)',
        lift: '0 6px 20px rgba(15, 23, 42, 0.1)',
      },
      spacing: {
        18: '4.5rem',
        44: '11rem',
      },
    },
  },
  plugins: [],
};

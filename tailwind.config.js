/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF9F6', // page background
        sand: '#F0ECE5', // secondary background
        ink: {
          DEFAULT: '#202020', // primary text and dark sections
          soft: '#4A4743', // body copy
          muted: '#7A756E', // captions and labels
        },
        accent: {
          DEFAULT: '#F47738', // calls to action and highlights
          dark: '#D9622A', // hover / pressed state of accent
          soft: '#FDE9DE', // tinted backgrounds
        },
        line: '#E4DED4', // hairline borders on paper and sand
      },
      fontFamily: {
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '1.25rem',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(32, 32, 32, 0.04), 0 8px 24px -12px rgba(32, 32, 32, 0.12)',
        lift: '0 2px 4px rgba(32, 32, 32, 0.04), 0 18px 40px -18px rgba(32, 32, 32, 0.25)',
      },
      maxWidth: {
        site: '80rem',
      },
    },
  },
  plugins: [],
};

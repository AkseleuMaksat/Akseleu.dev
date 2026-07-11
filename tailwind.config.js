/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['PP Neue Montreal', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['PP Mondwest', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};

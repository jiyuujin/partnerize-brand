/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue',
  ],
  theme: {
    extend: {
      colors: {
        mint: {
          // Primary Colors
          DEFAULT: '#00F5A0',
          deep: '#00D188',
          // Supporting Colors (オプション)
          light: '#66F8C4',
          pale: '#E5FDF5',
        },
        // Neutral Colors
        gray: {
          dark: '#1A1A1A',
          medium: '#757575',
          light: '#E0E0E0',
        },
        background: '#FAFAFA',
        white: '#FFFFFF',
        // Semantic Colors
        success: '#00F5A0',
        warning: '#FFB020',
        error: '#FF3B30',
        info: '#007AFF',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#8D6E63',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#F5E6D3',
          foreground: '#2D2424',
        },
        accent: {
          DEFAULT: '#D4A373',
          foreground: '#FFFFFF',
        },
        background: '#FDFBF7',
        foreground: '#2D2424',
        muted: {
          DEFAULT: '#F2F0EB',
          foreground: '#78716C',
        },
        card: {
          DEFAULT: '#FFFFFF',
          foreground: '#2D2424',
        },
        border: '#E6E1DB',
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['Lato', 'sans-serif'],
      },
      borderRadius: {
        lg: '2rem',
        md: '1.5rem',
        sm: '1rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.7s ease-in-out',
        'slide-up': 'slideUp 0.7s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(2rem)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
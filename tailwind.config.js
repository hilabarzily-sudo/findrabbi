/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'israeli-blue': {
          DEFAULT: '#1e40af',
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1e40af',
          800: '#1e3a8a',
          900: '#1e3a70',
        },
        'israeli-gold': {
          DEFAULT: '#d4af37',
          light: '#f0e68c',
          dark: '#b8941e',
        },
        'luxury': {
          blue: '#1e3a8a',
          light: '#3b82f6',
          gold: '#d4af37',
          cream: '#f5f3f0',
        },
      },
      fontFamily: {
        sans: ['Heebo', '-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'system-ui', 'sans-serif'],
        display: ['Rubik', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-israeli': 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
        'gradient-luxury': 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 50%, #3b82f6 100%)',
        'gradient-gold': 'linear-gradient(135deg, #d4af37 0%, #f0e68c 100%)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      animation: {
        'float': 'float 15s ease-in-out infinite',
        'floatStar': 'floatStar 10s ease-in-out infinite',
        'rotate': 'rotate 30s linear infinite',
        'cardFloat': 'cardFloat 6s ease-in-out infinite',
        'statFloat': 'statFloat 7s ease-in-out infinite',
        'heroFloat': 'heroFloat 8s ease-in-out infinite',
        'spin': 'spin 0.8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-30px) rotate(10deg)' },
        },
        floatStar: {
          '0%, 100%': { transform: 'translateY(0) scale(1)', opacity: '0.15' },
          '50%': { transform: 'translateY(-20px) scale(1.1)', opacity: '0.25' },
        },
        rotate: {
          'from': { transform: 'rotate(0deg)' },
          'to': { transform: 'rotate(360deg)' },
        },
        cardFloat: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-8px) scale(1.005)' },
        },
        statFloat: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        heroFloat: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        spin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
  ],
}

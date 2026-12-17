/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        // Healthcare-focused colors
        primary: {
          DEFAULT: '#0E7490', // DocSage teal, same as the app's primary (AA with white text)
          light: '#22D3EE', // Cyan 400 - light variant
          dark: '#155E75', // hover
          50: '#ECFEFF',
          100: '#CFFAFE',
          500: '#06B6D4',
          600: '#0891B2',
          700: '#0E7490',
        },
        secondary: {
          DEFAULT: '#059669', // Emerald 600 - secondary brand
          light: '#34D399', // Emerald 400
          dark: '#047857', // Emerald 700
          50: '#ECFDF5',
          100: '#D1FAE5',
          500: '#10B981',
          600: '#059669',
          700: '#047857',
        },
        accent: {
          DEFAULT: '#F59E0B', // Amber 500 - accent color
          light: '#FCD34D',
          dark: '#D97706',
        },
        background: '#FFFFFF',
        foreground: '#1E293B',
        card: {
          DEFAULT: '#FFFFFF',
          hover: '#F8FAFC',
        },
        muted: {
          DEFAULT: '#F1F5F9',
          foreground: '#64748B',
        },
        border: '#E2E8F0',
      },
      borderRadius: {
        lg: '0.75rem',
        md: '0.5rem',
        sm: '0.375rem',
        xl: '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'soft-lg': '0 8px 30px rgba(0, 0, 0, 0.12)',
        'card': '0 2px 12px rgba(0, 0, 0, 0.06)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

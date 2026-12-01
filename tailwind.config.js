/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['IBM Plex Sans', 'sans-serif'],
      },
      colors: {
        teams: {
          50: '#EFF6FC',
          100: '#DEECF9',
          200: '#C7E0F4',
          300: '#91C3F2',
          400: '#6CB3F2',
          500: '#464EB8', // Teams primary
          600: '#3B3F9E',
          700: '#292D77',
          800: '#1B1E4B',
          900: '#0D0F24',
        },
        success: {
          50: '#E8F6E8',
          100: '#92C353',
          200: '#85B249',
          300: '#78A340',
          400: '#6B9337',
          500: '#5E822E', // Success
          600: '#507225',
          700: '#43611C',
          800: '#355113',
        },
        warning: {
          50: '#FFF8E1',
          100: '#FFF4CD',
          200: '#FFE380',
          300: '#FFD54F',
          400: '#FFC107', // Warning
          500: '#FFA000',
          600: '#FF8F00',
          700: '#FF6F00',
        },
        error: {
          50: '#FDE7E9',
          100: '#FBD0D3',
          200: '#F79B9B',
          300: '#F36C6C',
          400: '#A4262C', // Error
          500: '#8E1F24',
          600: '#78191C',
          700: '#621214',
        },
        gray: {
          50: '#FAF9F8',
          100: '#F3F2F1',
          200: '#EDEBE9',
          300: '#E1DFDD',
          400: '#C8C6C4',
          500: '#A19F9D',
          600: '#605E5C',
          700: '#484644',
          800: '#323130',
          900: '#201F1E',
        },
      },
      boxShadow: {
        'teams': '0 2px 4px rgba(0, 0, 0, 0.1)',
        'teams-lg': '0 4px 8px rgba(0, 0, 0, 0.12)',
        'teams-xl': '0 8px 16px rgba(0, 0, 0, 0.14)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-in': 'slideIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-10px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
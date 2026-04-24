
/** @type {import('tailwindcss').Config} */
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        surface: {
          primary: '#0f0f13',
          secondary: '#15151b',
          tertiary: '#1a1a23',
          elevated: '#1e1e28',
        },
        accent: {
          DEFAULT: '#00b4d8',
          hover: '#00cfff',
          muted: 'rgba(0,180,216,0.12)',
        },
        border: {
          subtle: 'rgba(255,255,255,0.06)',
          hover: 'rgba(255,255,255,0.12)',
        },
        txt: {
          primary: '#e8e8ed',
          secondary: '#8a8a9a',
          muted: '#5a5a6e',
        },
        stock: {
          green: '#22c55e',
          grey: '#4a4a5a',
        }
      },
      fontFamily: {
        heading: ['Sora', 'sans-serif'],
        subheading: ['DM Sans', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out forwards',
        'slide-down': 'slideDown 0.2s ease-out forwards',
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 0 0 rgba(0,180,216,0)' },
          '50%': { opacity: '.8', boxShadow: '0 0 15px 0 rgba(0,180,216,0.3)' },
        }
      }
    },
  },
  plugins: [],
}

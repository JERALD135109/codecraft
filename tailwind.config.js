/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          DEFAULT: '#00C853',
          50: '#E6FFF0',
          100: '#B3FFD1',
          200: '#80FFB3',
          300: '#4DFF94',
          400: '#1AFF76',
          500: '#00C853',
          600: '#00A045',
          700: '#007836',
          800: '#005024',
          900: '#002812',
        },
        ink: {
          DEFAULT: '#111111',
          soft: '#1A1A1A',
          muted: '#2A2A2A',
        },
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 30px -5px rgba(0,200,83,0.45)',
        'glow-lg': '0 0 60px -10px rgba(0,200,83,0.55)',
        'inner-neu': 'inset 6px 6px 12px rgba(0,0,0,0.25), inset -6px -6px 12px rgba(255,255,255,0.05)',
        card: '0 20px 50px -20px rgba(0,0,0,0.5)',
      },
      keyframes: {
        'float-slow': {
          '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-24px) rotate(6deg)' },
        },
        'float-mid': {
          '0%,100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(-18px) translateX(10px)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        'pulse-glow': {
          '0%,100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.08)' },
        },
        'gradient-pan': {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'blink': {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        'marquee': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'float-slow': 'float-slow 9s ease-in-out infinite',
        'float-mid': 'float-mid 7s ease-in-out infinite',
        'spin-slow': 'spin-slow 24s linear infinite',
        'pulse-glow': 'pulse-glow 5s ease-in-out infinite',
        'gradient-pan': 'gradient-pan 8s ease infinite',
        'blink': 'blink 1s step-end infinite',
        'marquee': 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
};

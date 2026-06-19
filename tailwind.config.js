/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-black': '#0D0D0D',
        'dark-navy': '#1B1B3A',
        'neon-purple': '#6E44FF',
        'electric-cyan': '#00E5FF',
        'pink-neon': '#FF6EC7',
        'gold': '#FFD93D',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'rotate-slow': 'rotate 20s linear infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'glitch': 'glitch 3s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(110, 68, 255, 0.4)' },
          '50%': { boxShadow: '0 0 60px rgba(110, 68, 255, 0.8), 0 0 100px rgba(0, 229, 255, 0.3)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        glitch: {
          '0%, 100%': { clipPath: 'inset(0 0 0 0)', transform: 'translate(0)' },
          '5%': { clipPath: 'inset(20% 0 60% 0)', transform: 'translate(-2px, 2px)' },
          '10%': { clipPath: 'inset(50% 0 20% 0)', transform: 'translate(2px, -2px)' },
          '15%': { clipPath: 'inset(0 0 0 0)', transform: 'translate(0)' },
        },
      },
      backgroundSize: {
        '300%': '300%',
      },
    },
  },
  plugins: [],
}

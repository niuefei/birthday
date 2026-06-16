/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        sakura: '#FFB6C1',
        rose: '#FF69B4',
        gold: '#FFD700',
        lavender: '#E6E6FA',
        cream: '#FFF5EE',
        peach: '#FFDAB9',
        blush: '#FFE4E1',
        misty: '#FFE4E6',
        deepRose: '#E91E8C',
      },
      fontFamily: {
        dancing: ['"Dancing Script"', 'cursive'],
        quicksand: ['"Quicksand"', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'float-delay': 'float 7s ease-in-out 2s infinite',
        'twinkle': 'twinkle 2s ease-in-out infinite',
        'heartbeat': 'heartbeat 1.5s ease-in-out infinite',
        'fall': 'fall linear infinite',
        'sway': 'sway 3s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'scale-in': 'scaleIn 0.6s ease-out forwards',
        'typewriter': 'typewriter 3s steps(30) forwards',
        'blink-cursor': 'blinkCursor 0.8s step-end infinite',
        'sparkle': 'sparkle 1.5s ease-in-out infinite',
        'bounce-gentle': 'bounceGentle 2s ease-in-out infinite',
        'rotate-slow': 'rotateSlow 20s linear infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'confetti-fall': 'confetti-fall 5s linear infinite',
        'candle-flame': 'candleFlame 1.5s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.3', transform: 'scale(0.8)' },
        },
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '15%': { transform: 'scale(1.15)' },
          '30%': { transform: 'scale(1)' },
          '45%': { transform: 'scale(1.1)' },
        },
        fall: {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(110vh) rotate(720deg)', opacity: '0.3' },
        },
        sway: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(15px)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255,105,180,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(255,105,180,0.6)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.5)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        blinkCursor: {
          '0%, 100%': { borderColor: 'transparent' },
          '50%': { borderColor: '#FF69B4' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0', transform: 'scale(0) rotate(0deg)' },
          '50%': { opacity: '1', transform: 'scale(1) rotate(180deg)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        rotateSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'confetti-fall': {
          '0%': { transform: 'translateY(-2%) rotate(0deg) translateX(0)', opacity: '1' },
          '25%': { transform: 'translateY(25vh) rotate(90deg) translateX(15px)', opacity: '0.9' },
          '50%': { transform: 'translateY(50vh) rotate(180deg) translateX(-10px)', opacity: '0.7' },
          '75%': { transform: 'translateY(75vh) rotate(270deg) translateX(12px)', opacity: '0.4' },
          '100%': { transform: 'translateY(105vh) rotate(360deg) translateX(-5px)', opacity: '0' },
        },
        candleFlame: {
          '0%, 100%': { transform: 'scale(1) translateY(0)', opacity: '0.9' },
          '25%': { transform: 'scale(1.05) translateY(-1px)', opacity: '1' },
          '50%': { transform: 'scale(1.12) translateY(-3px)', opacity: '0.85' },
          '75%': { transform: 'scale(0.95) translateY(-1px)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

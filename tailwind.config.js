export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: '#F8DDE5',
        'rose-soft': '#EFAFC0',
        'rose-pink': '#E7A0B1',
        'gold-champagne': '#D9B66F',
        'gold-light': '#F5E5B8',
        ivory: '#FFF9F2',
        cream: '#FFF3E8',
        peach: '#F9D8C8',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        vibes: ['"Great Vibes"', 'cursive'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'petal-fall': 'petalFall 8s ease-in infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'bloom': 'bloom 1s ease-out forwards',
        'fadeIn': 'fadeIn 1s ease-out forwards',
        'slideUp': 'slideUp 0.8s ease-out forwards',
        'heartbeat': 'heartbeat 1.5s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'bounce-bar': 'bounceBar 0.8s ease-in-out infinite alternate',
        'firework': 'firework 1s ease-out forwards',
        'sparkle': 'sparkle 1.5s ease-in-out infinite',
        'butterfly': 'butterfly 10s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        petalFall: {
          '0%': { transform: 'translateY(-20px) rotate(0deg) translateX(0px)', opacity: '1' },
          '100%': { transform: 'translateY(110vh) rotate(720deg) translateX(60px)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        bloom: {
          '0%': { transform: 'scale(0) rotate(-180deg)', opacity: '0' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(60px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.15)' },
        },
        bounceBar: {
          '0%': { transform: 'scaleY(0.3)' },
          '100%': { transform: 'scaleY(1)' },
        },
        firework: {
          '0%': { transform: 'scale(0)', opacity: '1' },
          '50%': { opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '0' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0', transform: 'scale(0.5)' },
          '50%': { opacity: '1', transform: 'scale(1)' },
        },
        butterfly: {
          '0%': { transform: 'translate(0, 0) rotate(0deg)' },
          '25%': { transform: 'translate(60px, -40px) rotate(15deg)' },
          '50%': { transform: 'translate(120px, 20px) rotate(-10deg)' },
          '75%': { transform: 'translate(60px, 60px) rotate(20deg)' },
          '100%': { transform: 'translate(0, 0) rotate(0deg)' },
        },
      },
    },
  },
  plugins: [],
}

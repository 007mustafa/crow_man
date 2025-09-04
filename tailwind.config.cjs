/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'hazbin': {
          'crimson': '#8B0000',
          'maroon': '#800020',
          'velvet': '#2D0A0A',
          'gold': '#FFD700',
          'golden': '#B8860B',
          'pink': '#FF69B4',
          'spotlight': '#FFF8DC',
        },
        'neon': {
          'pink': '#ff0066',
          'cyan': '#00ffff',
          'yellow': '#ffff00',
          'purple': '#ff00ff',
          'red': '#ff0000',
          'green': '#00ff00',
        }
      },
      fontFamily: {
        'cabaret': ['Playfair Display', 'serif'],
        'broadway': ['Cinzel', 'serif'],
        'body': ['Inter', 'sans-serif'],
        'neon': ['Orbitron', 'monospace'],
        'neon-secondary': ['Rajdhani', 'sans-serif'],
        'nosifer': ['Nosifer', 'cursive'],
        'creepster': ['Creepster', 'cursive'],
      },
      animation: {
        'curtain-reveal': 'curtainReveal 1.5s ease-out',
        'spotlight-glow': 'spotlightGlow 2s ease-in-out infinite alternate',
        'marquee': 'marquee 20s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'neon-shimmer': 'neonShimmer 2s linear infinite',
        'neon-float': 'neonFloat 6s ease-in-out infinite',
        'neon-streak': 'neonStreak 8s linear infinite',
        'neon-marquee': 'neonMarquee 15s linear infinite',
        'neon-glitch': 'neonGlitch 3s infinite',
      },
      keyframes: {
        curtainReveal: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        spotlightGlow: {
          '0%': { boxShadow: '0 0 20px rgba(255, 215, 0, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(255, 215, 0, 0.6)' }
        },
        marquee: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        },
        neonShimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' }
        },
        neonFloat: {
          '0%, 100%': { transform: 'translateY(0px) scale(1)', opacity: '0.8' },
          '50%': { transform: 'translateY(-20px) scale(1.2)', opacity: '1' }
        },
        neonStreak: {
          '0%': { transform: 'translateY(-100px) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '0.6' },
          '90%': { opacity: '0.6' },
          '100%': { transform: 'translateY(100vh) rotate(360deg)', opacity: '0' }
        },
        neonMarquee: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' }
        },
        neonGlitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' }
        }
      },
      backgroundImage: {
        'velvet-gradient': 'linear-gradient(135deg, #8B0000 0%, #2D0A0A 50%, #000000 100%)',
        'curtain-texture': 'radial-gradient(circle at 50% 50%, rgba(139, 0, 0, 0.8) 0%, rgba(45, 10, 10, 0.9) 100%)',
        'spotlight': 'radial-gradient(ellipse at center, rgba(255, 248, 220, 0.1) 0%, transparent 70%)',
        'gold-shimmer': 'linear-gradient(90deg, transparent, rgba(255, 215, 0, 0.4), transparent)',
        'neon-gradient': 'linear-gradient(135deg, #000000 0%, #1a0033 20%, #330066 40%, #660066 60%, #cc0066 80%, #ff0066 100%)',
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        be: {
          cream: '#FAF7F0',
          parchment: '#F3EDE0',
          sand: '#E8DEC8',
          ocean: '#145374',
          oceanDark: '#0D3B54',
          teal: '#2E7D6B',
          watercolor: '#4FA3A5',
          sage: '#D8E7E1',
          mist: '#E3EFF2',
          gold: '#D99B26',
          goldLight: '#F3D899',
          ink: '#1C2B33',
          muted: '#52646E'
        }
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif']
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        float: 'float 6s ease-in-out infinite',
        spinSlow: 'spin 24s linear infinite'
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' }
        }
      }
    }
  },
  plugins: []
};

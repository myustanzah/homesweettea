import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#fff7f0',
          100: '#ffede0',
          200: '#ffd4b8',
          300: '#ffb38a',
          400: '#ff8a4c',
          500: '#ff6b35',
          600: '#f04d15',
          700: '#c73a0e',
          800: '#a03010',
          900: '#832b12',
        },
        secondary: {
          50:  '#fffcf0',
          100: '#fff8d6',
          200: '#fff0a8',
          300: '#ffe370',
          400: '#ffd23c',
          500: '#ffc23c',
          600: '#f0a414',
          700: '#c77f0a',
          800: '#9e6410',
          900: '#835114',
        },
        cream: '#FFFBF5',
        hotred: '#FF4757',
        freshgreen: '#4CAF50',
      },
      fontFamily: {
        syne:    ['var(--font-syne)',    'sans-serif'],
        jakarta: ['var(--font-jakarta)', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        card:       '0 4px 24px rgba(255,107,53,0.10)',
        'card-hover':'0 12px 40px rgba(255,107,53,0.22)',
        btn:        '0 4px 18px rgba(255,107,53,0.40)',
        'btn-hover':'0 8px 28px rgba(255,107,53,0.55)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #fff7f0 0%, #fffbf5 50%, #fff8e1 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0'  },
        },
      },
      animation: {
        float:     'float 3s ease-in-out infinite',
        'float-delay': 'float 3s ease-in-out 1.5s infinite',
        'spin-slow': 'spin-slow 8s linear infinite',
        shimmer:   'shimmer 2s linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
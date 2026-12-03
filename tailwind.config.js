/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff0f5',
          100: '#ffd6e4',
          400: '#ff6b8a',
          500: '#ff2d55',
          600: '#e91e63',
          700: '#c2185b',
          900: '#7a1038',
        },
        night: {
          900: '#0d0b21',
          850: '#120f28',
          800: '#15102e',
          750: '#1a1238',
          700: '#22164a',
          600: '#2e1e5b',
          500: '#3d2a7a',
        },
        lilac: {
          100: '#f3eeff',
          200: '#e0d4ff',
          300: '#c4b5e0',
          400: '#9b8ec4',
        },
        ink: '#f8f5ff',
        mist: '#0d0b21',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 40px rgba(8, 4, 24, 0.45)',
        glow: '0 0 28px rgba(255, 45, 85, 0.28)',
      },
      backgroundImage: {
        'app-radial':
          'radial-gradient(circle at 15% 10%, rgba(255,45,85,0.18), transparent 32%), radial-gradient(circle at 85% 0%, rgba(90,50,180,0.35), transparent 34%), linear-gradient(165deg, #1a1238 0%, #0d0b21 55%, #12081f 100%)',
      },
    },
  },
  plugins: [],
};

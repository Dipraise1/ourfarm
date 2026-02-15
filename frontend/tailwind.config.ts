import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Bold, unique agricultural palette
        primary: {
          50: '#e6f7ed',
          100: '#b3e6cc',
          200: '#80d6ab',
          300: '#4dc58a',
          400: '#1ab569',
          500: '#00a550', // Vibrant emerald green
          600: '#008a43',
          700: '#006f36',
          800: '#005429',
          900: '#00391c',
        },
        secondary: {
          50: '#fff8e6',
          100: '#ffecb3',
          200: '#ffe080',
          300: '#ffd44d',
          400: '#ffc81a',
          500: '#ffbb00', // Golden harvest yellow
          600: '#e6a800',
          700: '#cc9500',
          800: '#b38200',
          900: '#996f00',
        },
        accent: {
          50: '#fef3e6',
          100: '#fcddb3',
          200: '#fac780',
          300: '#f8b14d',
          400: '#f69b1a',
          500: '#f48500', // Sunset orange
          600: '#db7700',
          700: '#c26900',
          800: '#a95b00',
          900: '#904d00',
        },
        earth: {
          50: '#f5f1ed',
          100: '#e3d9cc',
          200: '#d1c1ab',
          300: '#bfa98a',
          400: '#ad9169',
          500: '#8b6f47', // Rich soil brown
          600: '#75603d',
          700: '#5f5133',
          800: '#494229',
          900: '#33331f',
        },
        sky: {
          50: '#e6f4ff',
          100: '#b3dfff',
          200: '#80caff',
          300: '#4db5ff',
          400: '#1aa0ff',
          500: '#0088e6', // Clear sky blue
          600: '#0074c2',
          700: '#00609e',
          800: '#004c7a',
          900: '#003856',
        },
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '2.5rem',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-1': ['4.5rem', { lineHeight: '1.1', fontWeight: '800' }],
        'display-2': ['3.5rem', { lineHeight: '1.1', fontWeight: '800' }],
        'display-3': ['2.5rem', { lineHeight: '1.2', fontWeight: '700' }],
      },
      boxShadow: {
        'glow': '0 0 20px rgba(0, 165, 80, 0.3)',
        'glow-lg': '0 0 40px rgba(0, 165, 80, 0.4)',
        'float': '0 10px 40px rgba(0, 0, 0, 0.1)',
        'float-lg': '0 20px 60px rgba(0, 0, 0, 0.15)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-mesh': 'linear-gradient(135deg, var(--tw-gradient-stops))',
        'grain': "url('data:image/svg+xml,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noiseFilter\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noiseFilter)\"/%3E%3C/svg%3E')",
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;

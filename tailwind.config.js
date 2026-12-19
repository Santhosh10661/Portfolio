const { fontFamily } = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F4F1EA',
        paper: '#EAE5DA',
        sand: '#DCD5C7',
        ink: '#111110',
        'ink-soft': '#1A1A18',
        'ink-raised': '#22221F',
        stone: '#6B665D',
        'stone-light': '#9A948A',
        vermilion: '#FF4D00',
        'vermilion-dark': '#D94100',
        volt: '#C8FF00',
        olive: '#555A3E',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Impact', ...fontFamily.sans],
        grotesk: ['var(--font-grotesk)', ...fontFamily.sans],
        sans: ['var(--font-inter)', ...fontFamily.sans],
        mono: ['var(--font-jetbrains)', ...fontFamily.mono],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.19, 1, 0.22, 1)',
        brutal: 'cubic-bezier(0.87, 0, 0.13, 1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translate3d(-50%, 0, 0)' },
          '100%': { transform: 'translate3d(0, 0, 0)' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        'marquee-reverse': 'marquee-reverse 34s linear infinite',
        'spin-slow': 'spinSlow 24s linear infinite',
      },
    },
  },
  plugins: [],
};

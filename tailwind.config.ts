import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#f5f7fa',
        foreground: '#0b1220',
        primary: '#114fa3',
        secondary: '#d8e3f4',
        muted: '#eef2f7',
        card: '#ffffff',
        border: '#d2dbe8'
      }
    }
  },
  plugins: [require('tailwindcss-animate')]
};

export default config;

import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { orange: '#C9982F', charcoal: '#0B2F66', ivory: '#FBFAF7', concrete: '#A5A5A5', carbon: '#071E44' },
      fontFamily: {
        head: ['var(--font-manrope)', 'sans-serif'],
        body: ['var(--font-dmsans)', 'sans-serif'],
        label: ['var(--font-grotesk)', 'monospace'],
      },
      maxWidth: { site: '1360px' },
    },
  },
  plugins: [],
};
export default config;

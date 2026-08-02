import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}', './app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: 'var(--shadow-soft-warm)',
        card: 'var(--shadow-card)',
        float: 'var(--shadow-float)',
        hero: 'var(--shadow-hero)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at top left, rgba(212, 163, 115, 0.18), transparent 42%), radial-gradient(circle at bottom right, rgba(92, 64, 46, 0.12), transparent 38%)',
      },
    },
  },
  plugins: [],
};

export default config;

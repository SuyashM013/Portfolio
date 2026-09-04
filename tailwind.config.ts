import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--app-font-sans)', 'sans-serif'],
        serif: ['var(--app-font-serif)', 'serif'],
        mono: ['var(--app-font-mono)', 'monospace'],
      },
      colors: {
        ink: '#293342',
        paper: '#f4f0e5',
        sand: '#e7d6a5',
        terracotta: '#a35a4f',
        rust: '#eb725b',
        sage: '#3c7662',
        sageLight: '#d5e4d8',
        gold: '#d7a950',
      },
    },
  },
  plugins: [],
};

export default config;

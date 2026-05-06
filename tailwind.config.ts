import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#fff1f3',
          100: '#fde8ec',
          200: '#fbc5d0',
          500: '#c41e3a',
          600: '#a5192f',
          700: '#8b1538',
          800: '#701128',
          900: '#550d1e',
        },
        gold: {
          50:  '#fefce8',
          100: '#fef9c3',
          200: '#fde68a',
          400: '#d4a017',
          500: '#c5a028',
          600: '#a07520',
        },
      },
    },
  },
  plugins: [],
}
export default config

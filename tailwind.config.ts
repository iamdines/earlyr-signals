import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'signal-bg': '#0a0a0a',
        'signal-card': '#111111',
        'signal-border': '#222222',
        'signal-accent': '#E8FF00',
        'signal-text': '#ffffff',
      },
      backgroundColor: {
        'signal-dark': '#0a0a0a',
        'signal-card': '#111111',
      },
      borderColor: {
        'signal-border': '#222222',
      },
    },
  },
  plugins: [],
}

export default config

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // FutureU brand colors
        night: '#0a0a0f',
        accent: '#a855f7', // Purple accent
        'accent-foreground': '#ffffff',
        primary: '#a855f7',
        secondary: '#1f1f2e',
        muted: '#71717a',
        'muted-foreground': '#a1a1aa',
        foreground: '#fafafa',
        background: '#0a0a0f',
        card: '#18181b',
        'card-foreground': '#fafafa',
        border: '#27272a',
        destructive: '#ef4444',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

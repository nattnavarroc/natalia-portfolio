export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        body: ['DM Sans', 'Helvetica Neue', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      colors: {
        ink: '#0A0A0A',
        chalk: '#F5F4F0',
        warm: '#EDE9E1',
        accent: '#C8A96E',
        muted: '#8C8680',
        border: '#D4CFC6',
      },
      letterSpacing: {
        widest2: '0.25em',
      }
    }
  },
  plugins: []
}

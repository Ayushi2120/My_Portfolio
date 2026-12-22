export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        sans: ['Space Grotesk', 'Exo 2', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        obsidian: {
          main: '#08090A',
          secondary: '#111315',
          card: '#17191C',
          border: '#303236',
        },
        copper: {
          burnt: '#D97736',
          premium: '#B96D42',
          muted: '#96552F',
        },
        warm: {
          primary: '#F4F1EB',
          secondary: '#A5A5A5',
        },
      },
    },
  },
  plugins: [],
}

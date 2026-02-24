export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: { 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8' },
        secondary: { 500: '#8b5cf6', 600: '#7c3aed' }
      },
      screens: {
        'xs': '475px',
      }
    }
  },
  plugins: []
}

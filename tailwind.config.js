export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./App.tsx",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#1E40AF', // Deep Blue
          blue: '#2563EB', // Action Blue
          orange: '#F59E0B', // Emergency Orange
          green: '#10B981', // Confirmation Green
          slate: '#0F172A', // Dark Gray
        }
      },
      animation: {
        'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}

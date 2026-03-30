/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        industrial: {
          50: 'var(--text-primary)',
          100: 'var(--text-secondary)',
          200: 'var(--text-muted)',
          300: 'var(--text-muted)',
          400: 'var(--text-muted)',
          500: 'var(--text-muted)',
          600: 'var(--border-primary)',
          700: 'var(--border-primary)',
          800: 'var(--border-secondary)',
          900: 'var(--bg-secondary)',
          950: 'var(--bg-primary)',
        },
        bg: {
          primary: 'var(--bg-primary)',
          secondary: 'var(--bg-secondary)',
          tertiary: 'var(--bg-tertiary)',
          card: 'var(--bg-card)',
        },
        border: {
          primary: 'var(--border-primary)',
          secondary: 'var(--border-secondary)',
        },
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
        },
        accent: {
          blue: 'var(--accent-blue)',
          green: 'var(--accent-green)',
          red: 'var(--accent-red)',
          orange: 'var(--accent-orange)',
          yellow: 'var(--accent-yellow)',
        }
      },
    },
  },
  plugins: [],
}

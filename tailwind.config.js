/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsla(240, 30%, 95%, 1)',
        surface: 'hsla(240, 30%, 98%, 1)',
        primary: 'hsl(240, 70%, 50%)',
        accent: 'hsl(170, 70%, 50%)',
        'text-primary': 'hsla(240, 30%, 15%, 1)',
        'text-secondary': 'hsla(240, 30%, 40%, 1)',
        'dark-bg': 'hsl(240, 30%, 8%)',
        'dark-surface': 'hsl(240, 30%, 12%)',
        'dark-card': 'hsl(240, 30%, 16%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(240, 30%, 15%, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}

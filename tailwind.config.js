/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx}',
  ],
  theme: {
    screens: {
      sm: '480px',
      md: '600px',
      lg: '1024px',
      xl: '1280px',
    },
    extend: {
      colors: {
        dark: {
          primary: '#131312',
          secondary: '#1B1A18',
          card: '#1C1C1A',
          border: '#2A2A27',
          borderSubtle: '#282825',
        },
        gold: {
          DEFAULT: '#D8B776',
          hover: '#C7A563',
        },
        text: {
          heading: '#F5F5F3',
          body: '#9E9D99',
          eyebrow: '#8C8B85',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Playfair Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Inter', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '2px',
        sm: '2px',
        md: '2px',
        lg: '2px',
      },
      maxWidth: {
        container: '1120px',
      },
    },
  },
  plugins: [],
};


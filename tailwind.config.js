/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./app/**/*.{js,ts,jsx,tsx}",
      "./pages/**/*.{js,ts,jsx,tsx}",
      "./components/**/*.{js,ts,jsx,tsx}"
    ],
    theme: {
      extend: {
        colors: {
          primary: '#0f9d58',
          deep: '#072018',
          accent: '#d6d6a7'
        },
        fontFamily: {
          display: ['"Roboto Slab"', 'serif'],
          body: ['Poppins', 'sans-serif']
        },
        boxShadow: {
          'card-lg': '0 30px 60px -20px rgba(2,6,23,0.6)',
          'glow': '0 8px 40px rgba(16,185,129,0.12)'
        }
      }
    },
    plugins: [
      require('@tailwindcss/typography') // only if installed
    ]
  }
  
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{astro,html,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f5f0e6',
        sage: '#b5c9a7',
        accent: '#ff8c00',
      },
      fontSize: {
        base: ['17px', '1.5'],
        lg: ['18px', '1.6'],
      },
    },
  },
  plugins: [],
};

const carbon = require('./tailwind.theme.cjs');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  // NativeWind v4's web runtime synchronizes the color scheme when CSS loads.
  darkMode: 'class',
  theme: {
    extend: {
      ...carbon,
      maxWidth: {
        mobile: '430px',
      },
    },
  },
};

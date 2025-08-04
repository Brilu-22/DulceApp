// tailwind.config.js
/** @type {import('tailwindcss').Config} */
const { hairlineWidth } = require("nativewind/theme");

module.exports = {
  darkMode: 'class',
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")], // <-- THIS IS THE CRUCIAL FIX
  theme: {
    extend: {
      colors: {
        'primary': '#A8D8C9', // A nice mint green
        'primary-dark': '#87B5A8',
        'primary-light': '#C4E5DB',
        'background': '#F0F7F4',
        'text-main': '#2F4858',
      },
      borderWidth: {
        hairline: hairlineWidth(),
      },
    },
  },
  plugins: [],
};
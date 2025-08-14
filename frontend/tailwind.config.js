/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html", // Your main HTML file
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Added for class-based dark mode
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      backdropFilter: {
        none: "none",
        blur: "blur(20px)",
        "blur-sm": "blur(12px)",
        "blur-md": "blur(16px)",
        "blur-lg": "blur(24px)",
        "blur-xl": "blur(40px)",
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
  ],
};

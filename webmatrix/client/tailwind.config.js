// tailwind.config.js
module.exports = {
  darkMode: "class", // <- very important
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
// This configuration enables dark mode support and specifies the content files for Tailwind CSS to scan for class names.
// Ensure you have the necessary dependencies installed: tailwindcss, postcss, autoprefixer
// You can run `npx tailwindcss init` to create a basic configuration file if it doesn't exist.
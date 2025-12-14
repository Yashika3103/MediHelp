// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  // IMPORTANT: This 'content' array tells Tailwind where to look for your class names (your pages and components)
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Define your custom colors here
      colors: {
        'teal-primary': '#008080',
        'health-bg': '#f7f9fc',
      },
      // You can add custom fonts, spacing, etc. here
    },
  },
  plugins: [],
}
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nordic: {
          bg: "#F9F8F6", // Warm off-white background
          text: "#1A1A1A", // Soft black
          muted: "#8C8C8C", // Grey text
          beige: "#EBE9E4", // Light beige elements
          accent: "#D4C5B5", // Warm wood tone
        }
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'], // Optional if we wanted serif, but reference looks sans
      },
      transitionTimingFunction: {
        'nordic-ease': 'cubic-bezier(0.25, 0.1, 0.25, 1.0)', // Smooth, calm easing
      }
    },
  },
  plugins: [],
}

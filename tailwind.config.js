/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        govPrimary: '#1E3A5F',     // Navy Blue
        govSecondary: '#4B6B88',   // Steel Blue
        govAccent: '#F4A300',      // Saffron
        govSuccess: '#2E7D32',     // Forest Green
        govWarning: '#F59E0B',     // Amber
        govDanger: '#C62828',      // Government Red
        govBackground: '#F4F6F8',  // Light Gray
        govBorder: '#D6DCE5',      // Borders
        govTextPrimary: '#1F2937',  // Primary Text
        govTextSecondary: '#6B7280',// Secondary Text
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

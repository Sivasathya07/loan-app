
/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#5D4037', // Brown 700
                secondary: '#8D6E63', // Brown 400
                accent: '#FF7043',   // Deep Orange 400
                dark: '#3E2723',     // Brown 900
                light: '#EFEBE9',    // Brown 50
                'primary-hover': '#4E342E',
            }
        },
    },
    plugins: [],
}

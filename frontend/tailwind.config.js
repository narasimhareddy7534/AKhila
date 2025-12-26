/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#4A5D23',
                    dark: '#3A4A1A',
                    light: '#5A6D33',
                },
                secondary: {
                    DEFAULT: '#1E3A5F',
                    dark: '#152A4A',
                    light: '#2E4A6F',
                },
                accent: {
                    DEFAULT: '#D4AF37',
                    dark: '#B49527',
                    light: '#E4BF47',
                },
                background: {
                    DEFAULT: '#0F172A',
                    surface: '#1E293B',
                    hover: '#334155',
                },
            },
        },
    },
    plugins: [],
}

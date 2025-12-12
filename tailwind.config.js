/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                gold: {
                    DEFAULT: '#C89B45',
                    500: '#C89B45',
                    600: '#B2873E',
                    light: '#E5C376',
                },
                silver: '#C0C6CC',
            },
            fontFamily: {
                heading: ['"Trajan Pro"', 'serif'],
                body: ['"Trajan Pro"', 'serif'],
                telugu: ['"Noto Sans Telugu"', 'sans-serif'],
            },
            boxShadow: {
                'gold': '0 4px 14px 0 rgba(200, 155, 69, 0.39)',
                'soft': '0 6px 20px rgba(17,24,39,0.06)',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                'float-delayed': {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(10px)' },
                },
            },
            animation: {
                'float': 'float 3s ease-in-out infinite',
                'float-delayed': 'float-delayed 4s ease-in-out infinite',
                'bounce-slow': 'bounce 3s infinite',
                'fade-in': 'fadeIn 0.5s ease-out forwards',
            }
        },
    },
    plugins: [],
}

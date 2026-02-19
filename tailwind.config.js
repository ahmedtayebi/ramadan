/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,jsx}'],
    theme: {
        extend: {
            colors: {
                bg: '#0D1117',
                surface: '#161B22',
                border: '#21262D',
                gold: '#C9A84C',
                goldMuted: '#C9A84C15',
                textPrimary: '#E6EDF3',
                textSecondary: '#7D8590',
            },
            fontFamily: {
                arabic: ['Amiri', 'serif'],
                latin: ['Inter', 'sans-serif'],
            },
            keyframes: {
                swing: {
                    '0%, 100%': { transform: 'rotate(-3deg)' },
                    '50%': { transform: 'rotate(3deg)' },
                }
            },
            animation: {
                swing: 'swing 3s ease-in-out infinite',
            }
        },
    },
}

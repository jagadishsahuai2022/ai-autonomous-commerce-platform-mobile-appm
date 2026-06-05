/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./App.tsx', './src/**/*.{ts,tsx}'],
    presets: [require('nativewind/preset')],
    theme: {
        extend: {
            colors: {
                bg: { DEFAULT: '#0B0B12', soft: '#15151F', card: '#1B1B27' },
                ink: { DEFAULT: '#F5F6FB', muted: '#9AA0B4', faint: '#5C6378' },
                primary: { DEFAULT: '#6366F1', soft: '#8B8DF7', deep: '#4F46E5' },
                secondary: { DEFAULT: '#7C3AED' },
                accent: { DEFAULT: '#06B6D4' },
                success: { DEFAULT: '#10B981' },
                warning: { DEFAULT: '#F59E0B' },
                danger: { DEFAULT: '#EF4444' },
            },
            fontFamily: {
                sans: ['Inter_400Regular'],
                medium: ['Inter_500Medium'],
                semibold: ['Inter_600SemiBold'],
                bold: ['Inter_700Bold'],
                display: ['Geist_600SemiBold'],
                mono: ['Geist_400Regular'],
            },
            borderRadius: {
                sm: '4px', md: '6px', lg: '8px', xl: '12px', '2xl': '16px', '3xl': '20px',
            },
        },
    },
    plugins: [],
};

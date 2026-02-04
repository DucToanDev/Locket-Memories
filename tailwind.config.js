/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{vue,js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                cream: "#FCF2EF",
                gold: "#FAB42C",
                orange: "#E87637",
                red: "#AD110C",
                darkred: "#6E1315",
                dark: "#1a0a0a",
            },
            fontFamily: {
                serif: ['"Cinzel Decorative"', "serif"],
                display: ['"Playfair Display"', "serif"],
                sans: ['"Inter"', "sans-serif"],
                museomoderno: ['"MuseoModerno"', "sans-serif"],
            },
            animation: {
                float: "float 6s ease-in-out infinite",
                flash: "flash 0.3s ease-out forwards",
                shimmer: "shimmer 2s linear infinite",
                glow: "glow 2s ease-in-out infinite alternate",
                sparkle: "sparkle 1.5s ease-in-out infinite",
            },
            keyframes: {
                float: {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-10px)" },
                },
                flash: { "0%": { opacity: 1 }, "100%": { opacity: 0 } },
                shimmer: {
                    "0%": { backgroundPosition: "-200% 0" },
                    "100%": { backgroundPosition: "200% 0" },
                },
                glow: {
                    "0%": { boxShadow: "0 0 20px rgba(255, 215, 0, 0.3)" },
                    "100%": { boxShadow: "0 0 40px rgba(255, 215, 0, 0.6)" },
                },
                sparkle: {
                    "0%, 100%": { opacity: 1, transform: "scale(1)" },
                    "50%": { opacity: 0.5, transform: "scale(1.2)" },
                },
            },
        },
    },
    plugins: [],
}

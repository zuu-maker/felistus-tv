/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(20px,-30px) scale(1.02)" },
          "66%": { transform: "translate(-15px,15px) scale(0.98)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "50%": { transform: "translate(-25px,20px) scale(1.03)" },
        },
        scrollDot: {
          "0%": { opacity: 1, transform: "translateY(0)" },
          "100%": { opacity: 0, transform: "translateY(8px)" },
        },
        slideDown: {
          from: { opacity: 0, transform: "translateY(-10px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        float: "float 14s ease-in-out infinite",
        floatSlow: "floatSlow 20s ease-in-out infinite",
        scrollDot: "scrollDot 1.5s ease-in-out infinite",
        slideDown: "slideDown 0.3s ease-out",
      },
    },
  },
  plugins: [],
};

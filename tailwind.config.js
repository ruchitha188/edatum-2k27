/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/app/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0b0c10",
        surface: "rgba(255, 255, 255, 0.03)",
        "surface-hover": "rgba(255, 255, 255, 0.06)",
        accent: {
          DEFAULT: "#66fcf1",
          hover: "#45a29e",
          glow: "rgba(102, 252, 241, 0.15)",
        },
        muted: "#8892b0",
        border: "rgba(255, 255, 255, 0.08)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 25px rgba(102, 252, 241, 0.25)",
        "glow-lg": "0 0 40px rgba(102, 252, 241, 0.4)",
        glass: "0 10px 30px -10px rgba(0, 0, 0, 0.5)",
      },
      animation: {
        gradientBG: "gradientBG 15s ease infinite",
        float: "float 6s ease-in-out infinite",
        scrollWheel: "scrollWheel 1.5s infinite",
      },
      keyframes: {
        gradientBG: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-15px)" },
        },
        scrollWheel: {
          "0%": { top: "8px", opacity: "1" },
          "100%": { top: "20px", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

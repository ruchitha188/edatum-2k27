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
        navy: {
          DEFAULT: "#061B69",
          dark: "#030E38",
          light: "#0F2B96",
        },
        primary: {
          blue: "#0879DB",
          hover: "#0662B3",
        },
        sky: {
          DEFAULT: "#49B9F5",
          light: "#70CBF8",
          subtle: "#C6ECFD",
        },
        ice: {
          DEFAULT: "#E8F7FF",
          light: "#F4FAFF",
          border: "#D1EEFC",
        },
        yellow: {
          DEFAULT: "#FFD21C",
          hover: "#E5BD14",
          light: "#FFF3B3",
          glow: "rgba(255, 210, 28, 0.45)",
        },
        muted: {
          DEFAULT: "#4B5E82",
          light: "#6E82A8",
          dark: "#2A3A5E",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -5px rgba(8, 121, 219, 0.08)",
        card: "0 12px 36px -8px rgba(6, 27, 105, 0.08)",
        "card-hover": "0 22px 48px -10px rgba(6, 27, 105, 0.16)",
        "glow-blue": "0 0 30px rgba(73, 185, 245, 0.35)",
        "glow-yellow": "0 0 25px rgba(255, 210, 28, 0.5)",
        glass: "0 8px 32px 0 rgba(8, 121, 219, 0.1)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseSubtle: "pulseSubtle 4s ease-in-out infinite",
        scrollWheel: "scrollWheel 1.5s infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
        scrollWheel: {
          "0%": { top: "6px", opacity: "1" },
          "100%": { top: "18px", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

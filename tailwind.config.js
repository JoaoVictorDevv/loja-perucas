/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Tokens de Design VLR Cabelos (com variáveis CSS customizáveis no globals.css)
        surface: {
          primary: "rgb(var(--color-bg-primary) / <alpha-value>)",     // Off-white luxuoso
          secondary: "rgb(var(--color-bg-secondary) / <alpha-value>)", // Bege claro sofisticado
          card: "rgb(var(--color-bg-card) / <alpha-value>)",           // Branco puro para destaque
          elevated: "rgb(var(--color-bg-elevated) / <alpha-value>)",   // Fundo de dropdown / modal
        },
        champagne: {
          50: "rgb(var(--color-champagne-50) / <alpha-value>)",
          100: "rgb(var(--color-champagne-100) / <alpha-value>)",
          200: "rgb(var(--color-champagne-200) / <alpha-value>)",
          300: "rgb(var(--color-champagne-300) / <alpha-value>)",
          DEFAULT: "rgb(var(--color-champagne-100) / <alpha-value>)",
        },
        gold: {
          light: "rgb(var(--color-gold-light) / <alpha-value>)",
          DEFAULT: "rgb(var(--color-gold) / <alpha-value>)",
          dark: "rgb(var(--color-gold-dark) / <alpha-value>)",
        },
        hair: {
          50: "rgb(var(--color-hair-50) / <alpha-value>)",
          100: "rgb(var(--color-hair-100) / <alpha-value>)",
          200: "rgb(var(--color-hair-200) / <alpha-value>)",
          300: "rgb(var(--color-hair-300) / <alpha-value>)",
          400: "rgb(var(--color-hair-400) / <alpha-value>)",
          500: "rgb(var(--color-hair-500) / <alpha-value>)",
          600: "rgb(var(--color-hair-600) / <alpha-value>)",
          700: "rgb(var(--color-hair-700) / <alpha-value>)",
          800: "rgb(var(--color-hair-800) / <alpha-value>)",
          900: "rgb(var(--color-hair-900) / <alpha-value>)", // Marrom escuro quase preto para leitura de alto contraste
          DEFAULT: "rgb(var(--color-hair-900) / <alpha-value>)",
        },
        espresso: {
          DEFAULT: "rgb(var(--color-espresso) / <alpha-value>)",
          soft: "rgb(var(--color-espresso-soft) / <alpha-value>)",
        },
        border: {
          subtle: "rgb(var(--color-border-subtle) / <alpha-value>)",
          strong: "rgb(var(--color-border-strong) / <alpha-value>)",
        },
        whatsapp: {
          DEFAULT: "#25D366",
          hover: "#1EBE5D",
          dark: "#128C7E",
        },
      },
      fontFamily: {
        serif: ["var(--font-display)", "Georgia", "Cambria", "serif"],
        sans: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(23, 17, 13, 0.04), 0 8px 24px -12px rgba(23, 17, 13, 0.10)",
        "card-hover": "0 2px 4px rgba(23, 17, 13, 0.05), 0 20px 40px -16px rgba(23, 17, 13, 0.22)",
        bar: "0 -8px 24px -12px rgba(23, 17, 13, 0.18)",
        drawer: "-4px 0 24px rgba(42, 31, 27, 0.15)",
        floating: "0 10px 25px -5px rgba(37, 211, 102, 0.4)",
      },
      maxWidth: {
        content: "1280px",
      },
    },
  },
  plugins: [],
};

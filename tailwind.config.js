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
          primary: "var(--color-bg-primary)",     // Off-white luxuoso
          secondary: "var(--color-bg-secondary)", // Bege claro sofisticado
          card: "var(--color-bg-card)",           // Branco puro para destaque
          elevated: "var(--color-bg-elevated)",   // Fundo de dropdown / modal
        },
        champagne: {
          50: "var(--color-champagne-50)",
          100: "var(--color-champagne-100)",
          200: "var(--color-champagne-200)",
          300: "var(--color-champagne-300)",
          DEFAULT: "var(--color-champagne-100)",
        },
        gold: {
          light: "var(--color-gold-light)",
          DEFAULT: "var(--color-gold)",
          dark: "var(--color-gold-dark)",
        },
        hair: {
          50: "var(--color-hair-50)",
          100: "var(--color-hair-100)",
          200: "var(--color-hair-200)",
          300: "var(--color-hair-300)",
          400: "var(--color-hair-400)",
          500: "var(--color-hair-500)",
          700: "var(--color-hair-700)",
          800: "var(--color-hair-800)",
          900: "var(--color-hair-900)", // Marrom escuro quase preto para leitura de alto contraste
          DEFAULT: "var(--color-hair-900)",
        },
        border: {
          subtle: "var(--color-border-subtle)",
          strong: "var(--color-border-strong)",
        },
        whatsapp: {
          DEFAULT: "#25D366",
          hover: "#1EBE5D",
          dark: "#128C7E",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "Cambria", "serif"],
        sans: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 20px -2px rgba(42, 31, 27, 0.05)",
        "card-hover": "0 12px 30px -4px rgba(42, 31, 27, 0.12)",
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

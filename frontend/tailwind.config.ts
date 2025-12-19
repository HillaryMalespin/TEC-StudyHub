import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0B1F3B",     // azul oscuro
        secondary: "#1E90FF",   // celeste
        accent: "#D62828",      // rojo
        success: "#99f07cff",     // verde claro
        background: "#FFFFFF"  // blanco
      }
    }
  },
  plugins: []
};

export default config;

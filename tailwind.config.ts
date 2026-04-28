import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#dc2626",
        "primary-dark": "#b91c1c",
        "bg-dark": "#0a0a0a",
        "bg-darker": "#000000",
        "bg-card": "#111111",
        "text-primary": "#ffffff",
        "text-secondary": "#999999",
        "text-muted": "#666666",
        border: "#222222",
      },
    },
  },
  plugins: [],
};
export default config;

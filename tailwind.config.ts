import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blush: "#FFCDCE",
        cream: "#FFFDF9",
        ink: "#222222",
        beige: { DEFAULT: "#EFE7DA", deep: "#CDBBA4", soft: "#F7F1E7" },
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        accent: ["Respondent", "var(--font-script)", "cursive"],
      },
      letterSpacing: { widest2: "0.28em" },
      maxWidth: { editorial: "84rem" },
    },
  },
  plugins: [],
};
export default config;

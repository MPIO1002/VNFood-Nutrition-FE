/** @type {import('tailwindcss').Config} */
const themedColor = (name) => `rgb(var(--color-${name}) / <alpha-value>)`;
const neutralShades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
const themedNeutrals = Object.fromEntries(
  neutralShades.map((shade) => [shade, themedColor(`zinc-${shade}`)]),
);

module.exports = {
  // NativeWind v4 preset
  presets: [require("nativewind/preset")],
  darkMode: "class",

  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
    "./src/hooks/**/*.{js,jsx,ts,tsx}",
    "./src/features/**/*.{js,jsx,ts,tsx}",
  ],

  theme: {
    extend: {
      fontFamily: {
        app: ["var(--font-app-regular)"],
        "app-medium": ["var(--font-app-medium)"],
        "app-semibold": ["var(--font-app-semibold)"],
        "app-bold": ["var(--font-app-bold)"],
      },
      colors: {
        background: {
          DEFAULT: themedColor("semantic-background"),
          selected: themedColor("background-selected"),
        },
        foreground: themedColor("semantic-foreground"),
        card: {
          DEFAULT: themedColor("semantic-card"),
          foreground: themedColor("semantic-card-foreground"),
        },
        popover: {
          DEFAULT: themedColor("semantic-popover"),
          foreground: themedColor("semantic-popover-foreground"),
        },
        primary: {
          DEFAULT: themedColor("semantic-primary"),
          foreground: themedColor("semantic-primary-foreground"),
          hover: themedColor("semantic-primary-hover"),
          soft: themedColor("semantic-primary-soft"),
          subtle: themedColor("semantic-primary-subtle"),
        },
        secondary: {
          DEFAULT: themedColor("semantic-secondary"),
          foreground: themedColor("semantic-secondary-foreground"),
        },
        muted: {
          DEFAULT: themedColor("semantic-muted"),
          foreground: themedColor("semantic-muted-foreground"),
        },
        accent: {
          DEFAULT: themedColor("semantic-accent"),
          foreground: themedColor("semantic-accent-foreground"),
        },
        destructive: {
          DEFAULT: themedColor("semantic-destructive"),
          foreground: themedColor("semantic-destructive-foreground"),
        },
        input: themedColor("semantic-input"),
        ring: themedColor("semantic-ring"),
        charcoal: {
          pure: themedColor("charcoal-pure"),
          surface: themedColor("charcoal-surface"),
          action: themedColor("charcoal-action"),
        },
        brand: {
          navy: themedColor("brand-navy"),
          primary: themedColor("brand-primary"),
          action: themedColor("brand-action"),
          "hero-overlay": themedColor("brand-hero-overlay"),
          accent: themedColor("brand-accent"),
          border: themedColor("brand-border"),
          background: themedColor("brand-background"),
        },
        surface: {
          DEFAULT: themedColor("surface"),
          container: themedColor("surface-container"),
        },
        canvas: {
          white: themedColor("canvas-white"),
        },
        zinc: {
          50: themedColor("zinc-50"),
          100: themedColor("zinc-100"),
          200: themedColor("zinc-200"),
          300: themedColor("zinc-300"),
          400: themedColor("zinc-400"),
          500: themedColor("zinc-500"),
          600: themedColor("zinc-600"),
          700: themedColor("zinc-700"),
          800: themedColor("zinc-800"),
          900: themedColor("zinc-900"),
        },
        gray: { ...themedNeutrals },
        slate: { ...themedNeutrals },
        neutral: { ...themedNeutrals },
        border: {
          DEFAULT: themedColor("semantic-border"),
          hairline: themedColor("border-hairline"),
          subtle: themedColor("border-subtle"),
        },
        macro: {
          protein: themedColor("macro-protein"),
          carbs: themedColor("macro-carbs"),
          fat: themedColor("macro-fat"),
          burned: themedColor("macro-burned"),
        },
        meal: {
          breakfast: themedColor("meal-breakfast"),
          lunch: themedColor("meal-lunch"),
          dinner: themedColor("meal-dinner"),
          snack: themedColor("meal-snack"),
        },
      },
    },
  },
  plugins: [],
};

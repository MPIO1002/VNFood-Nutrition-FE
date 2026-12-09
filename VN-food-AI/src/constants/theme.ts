import "@/global.css";

import { Platform } from "react-native";

export const THEME_OPTIONS = [
  {
    id: "light",
    label: "Light mode",
    description: "Nền ivory, điểm nhấn cam ấm",
  },
  {
    id: "dark",
    label: "Dark mode",
    description: "Nền charcoal ấm, điểm nhấn cam",
  },
] as const;

export type ThemeId = (typeof THEME_OPTIONS)[number]["id"];

const FONT_FAMILIES = {
  montserrat: {
    regular: "Montserrat_400Regular",
    medium: "Montserrat_500Medium",
    semibold: "Montserrat_600SemiBold",
    bold: "Montserrat_700Bold",
  },
  lora: {
    regular: "Lora_400Regular",
    medium: "Lora_500Medium",
    semibold: "Lora_600SemiBold",
    bold: "Lora_700Bold",
  },
  beVietnamPro: {
    regular: "BeVietnamPro_400Regular",
    medium: "BeVietnamPro_500Medium",
    semibold: "BeVietnamPro_600SemiBold",
    bold: "BeVietnamPro_700Bold",
  },
} as const;

export const APP_FONT_FAMILY = FONT_FAMILIES.montserrat

const lightNeutrals = {
  50: "#FFFFFF",
  100: "#F4F0EA",
  200: "#E8E1D8",
  300: "#B7B0A8",
  400: "#958D84",
  500: "#77716A",
  600: "#5E5852",
  700: "#3A3530",
  800: "#2D2925",
  900: "#24211E",
} as const;

const darkZinc = {
  50: "#211E1A",
  100: "#2B2722",
  200: "#3A342D",
  300: "#71695F",
  400: "#958B7F",
  500: "#B8AFA4",
  600: "#D0C8BE",
  700: "#E2DBD2",
  800: "#F5F1EB",
  900: "#FFFFFF",
} as const;

export const Themes = {
  light: {
    text: "#24211E",
    background: "#FAF8F5",
    card: "#FFFFFF",
    backgroundElement: "#F4F0EA",
    backgroundSelected: "#FFF0DF",
    textSecondary: "#77716A",
    muted: "#77716A",
    primary: "#F28A24",
    primaryHover: "#DD7415",
    primarySoft: "#FFF0DF",
    primarySubtle: "#FFF7EF",
    primarySurface: "#F28A24",
    action: "#24211E",
    brandAction: "#F28A24",
    heroOverlay: "#24211E",
    accent: "#F28A24",
    accentForeground: "#24211E",
    primaryForeground: "#FFFFFF",
    destructive: "#E11D48",
    destructiveForeground: "#FFFFFF",
    border: "#E8E1D8",
    macroProtein: "#F28A24",
    macroCarbs: "#B67334",
    macroFat: "#77716A",
    macroBurned: "#DD7415",
    breakfast: "#F59E0B",
    lunch: "#EA580C",
    dinner: "#818CF8",
    snack: "#10B981",
    zinc: lightNeutrals,
  },
  dark: {
    text: "#F5F1EB",
    background: "#151311",
    card: "#211E1A",
    backgroundElement: "#2B2722",
    backgroundSelected: "#3A2A1C",
    textSecondary: "#B8AFA4",
    muted: "#B8AFA4",
    primary: "#FFA13A",
    primaryHover: "#FFB45F",
    primarySoft: "#3A2A1C",
    primarySubtle: "#2B2119",
    primarySurface: "#FFA13A",
    action: "#2B2722",
    brandAction: "#FFA13A",
    heroOverlay: "#151311",
    accent: "#FFA13A",
    accentForeground: "#151311",
    primaryForeground: "#FFFFFF",
    destructive: "#E11D48",
    destructiveForeground: "#F5F1EB",
    border: "#3A342D",
    macroProtein: "#FFA13A",
    macroCarbs: "#E0B482",
    macroFat: "#B8AFA4",
    macroBurned: "#FFB45F",
    breakfast: "#F59E0B",
    lunch: "#EA580C",
    dinner: "#818CF8",
    snack: "#10B981",
    zinc: darkZinc,
  },
} as const;

export type ThemeColors = (typeof Themes)[ThemeId];

export function hexToRgbChannels(hex: string) {
  const value = hex.replace("#", "");
  const normalized =
    value.length === 3
      ? value
          .split("")
          .map((channel) => `${channel}${channel}`)
          .join("")
      : value;

  const red = Number.parseInt(normalized.slice(0, 2), 16);
  const green = Number.parseInt(normalized.slice(2, 4), 16);
  const blue = Number.parseInt(normalized.slice(4, 6), 16);

  return `${red} ${green} ${blue}`;
}

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "var(--font-display)",
    serif: "var(--font-serif)",
    rounded: "var(--font-rounded)",
    mono: "var(--font-mono)",
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

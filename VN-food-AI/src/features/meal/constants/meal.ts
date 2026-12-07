import {
  CoffeeIcon,
  MoonIcon,
  SunIcon,
  SunriseIcon,
} from "lucide-react-native";
import { MealType, MealTypeOption } from "../type/meal";
import type { ThemeColors } from "@/constants/theme";

export const MEAL_TYPE_OPTIONS = {
  breakfast: {
    value: "breakfast",
    label: "Sáng",
    icon: SunriseIcon,
  },
  lunch: {
    value: "lunch",
    label: "Trưa",
    icon: SunIcon,
  },
  dinner: {
    value: "dinner",
    label: "Tối",
    icon: MoonIcon,
  },
  snack: {
    value: "snack",
    label: "Phụ",
    icon: CoffeeIcon,
  },
} as const satisfies Record<MealType, MealTypeOption>;

export function getMealTypeColor(
  type: MealType,
  colors: Pick<ThemeColors, "primarySurface" | "accent" | "macroFat" | "macroCarbs">,
) {
  switch (type) {
    case "breakfast":
      return colors.primarySurface;
    case "lunch":
      return colors.accent;
    case "dinner":
      return colors.macroFat;
    case "snack":
      return colors.macroCarbs;
  }
}

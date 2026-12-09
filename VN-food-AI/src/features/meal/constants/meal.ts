import type { ThemeColors } from "@/constants/theme";
import {
  CoffeeIcon,
  MoonIcon,
  SunIcon,
  SunriseIcon,
} from "lucide-react-native";
import { MealType, MealTypeOption } from "../type/meal";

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
  colors: Pick<ThemeColors, "breakfast" | "lunch" | "dinner" | "snack">,
) {
  return colors[type];
}

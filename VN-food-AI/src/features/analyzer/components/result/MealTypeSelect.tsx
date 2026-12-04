import { Icon } from "@/components/ui/icon";
import {
  getMealTypeColor,
  MEAL_TYPE_OPTIONS,
} from "@/features/meal/constants/meal";
import { MealType } from "@/features/meal/type/meal";
import { ClockIcon } from "lucide-react-native";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { APP_FONT_FAMILY } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export interface MealTypeSelectProps {
  disabled?: boolean;
  onMealTypeChange?: (type: MealType) => void;
}

const styles = StyleSheet.create({
  option: {
    minHeight: 48,
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 16,
    paddingHorizontal: 6,
  },
  selectedOption: {
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 2,
    elevation: 2,
  },
  disabledOption: {
    opacity: 0.6,
  },
  optionLabel: {
    fontFamily: APP_FONT_FAMILY.regular,
  },
  selectedOptionLabel: {
    fontFamily: APP_FONT_FAMILY.semibold,
  },
});

function getSuggestedMealType(date: Date): MealType {
  const hour = date.getHours();

  if (hour >= 5 && hour < 11) return "breakfast";
  if (hour >= 11 && hour < 15) return "lunch";
  if (hour >= 17 && hour < 22) return "dinner";
  return "snack";
}

export default function MealTypeSelect({
  disabled = false,
  onMealTypeChange,
}: MealTypeSelectProps) {
  const theme = useTheme();
  const [currentTime, setCurrentTime] = useState(() => new Date());
  const [mealType, setMealType] = useState<MealType>(() =>
    getSuggestedMealType(new Date()),
  );
  const [isManuallySelected, setIsManuallySelected] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);

      if (!isManuallySelected) {
        setMealType(getSuggestedMealType(now));
      }
    }, 30_000);

    return () => clearInterval(interval);
  }, [isManuallySelected]);

  useEffect(() => {
    onMealTypeChange?.(mealType);
  }, [mealType, onMealTypeChange]);

  const formattedTime = currentTime.toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return (
    <View     className="w-full gap-3 rounded-[28px] border border-brand-border bg-canvas-white p-3 shadow-sm mb-5">
      <View className="flex-row items-center justify-between gap-2 px-1">
        <View className="min-w-0 flex-1 flex-row items-center gap-2">
          <Icon as={ClockIcon} color={theme.text} size={22} />
          <Text
            numberOfLines={1}
            className="shrink font-app-semibold text-[12px] text-brand-navy">
            Phân loại bữa ăn
          </Text>
        </View>
        <View className="shrink-0 flex-row items-center gap-2 rounded-full border border-brand-border bg-brand-background px-3 py-2">
          <View className="size-2 rounded-full bg-brand-accent" />
          <Text className="font-app text-xs text-zinc-600">
            {formattedTime} •{" "}
            {isManuallySelected ? "Đã chọn thủ công" : "Đề xuất tự động"}
          </Text>
        </View>
      </View>

      <View
        accessibilityRole="radiogroup"
        className="flex-row items-center justify-between rounded-[24px] border border-brand-border bg-brand-background p-1.5">
        {Object.entries(MEAL_TYPE_OPTIONS).map(([_, option]) => {
          const isSelected = mealType === option.value;
          const optionColor = getMealTypeColor(option.value, theme);

          return (
            <Pressable
              key={option.value}
              accessibilityRole="radio"
              accessibilityLabel={`Bữa ${option.label.toLowerCase()}`}
              accessibilityState={{ checked: isSelected, disabled }}
              disabled={disabled}
              onPress={() => {
                setIsManuallySelected(true);
                setMealType(option.value);
              }}
              style={[
                styles.option,
                isSelected && [
                  styles.selectedOption,
                  {
                    backgroundColor: theme.brandAction,
                    shadowColor: theme.text,
                  },
                ],
                disabled && styles.disabledOption,
              ]}>
              <Icon
                as={option.icon}
                color={isSelected ? theme.primaryForeground : optionColor}
                size={21}
              />
              <Text
                style={[
                  styles.optionLabel,
                  { color: theme.text },
                  isSelected && { color: theme.primaryForeground },
                  isSelected && styles.selectedOptionLabel,
                ]}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

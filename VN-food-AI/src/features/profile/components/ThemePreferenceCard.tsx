import { Check, Palette } from "lucide-react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

import { THEME_OPTIONS } from "@/constants/theme";
import { useAppTheme } from "@/providers/AppThemeProvider";

export function ThemePreferenceCard() {
  const { themeId, colors, setThemeId } = useAppTheme();
  const [hasSaveError, setHasSaveError] = useState(false);

  const selectTheme = (nextThemeId: (typeof THEME_OPTIONS)[number]["id"]) => {
    setHasSaveError(false);
    void setThemeId(nextThemeId).catch((error) => {
      console.error("Unable to save the selected app theme.", error);
      setHasSaveError(true);
    });
  };

  return (
    <View className="mb-4 rounded-[24px] border border-border-subtle bg-canvas-white p-4">
      <View className="mb-3 flex-row items-center gap-3">
        <Palette size={19} color={colors.text} />
        <Text className="font-montserrat-semibold text-base text-charcoal-pure">
          Giao diện
        </Text>
      </View>
      <View className="gap-2">
        {THEME_OPTIONS.map((option) => {
          const isSelected = themeId === option.id;
          return (
            <Pressable
              key={option.id}
              accessibilityRole="radio"
              accessibilityState={{ checked: isSelected }}
              accessibilityLabel={`${option.label}, ${isSelected ? "đang chọn" : "chọn giao diện này"}`}
              className="flex-row items-center justify-between rounded-2xl border px-3 py-3"
              style={{
                borderColor: isSelected ? colors.accent : colors.border,
                backgroundColor: isSelected ? colors.primarySoft : colors.card,
              }}
              onPress={() => selectTheme(option.id)}>
              <View>
                <Text className="font-montserrat-semibold text-sm text-charcoal-pure">
                  {option.label}
                </Text>
                <Text className="mt-0.5 font-montserrat text-xs text-zinc-500">
                  {option.description}
                </Text>
              </View>
              {isSelected && <Check size={18} color={colors.accent} />}
            </Pressable>
          );
        })}
      </View>
      {hasSaveError && (
        <Text className="mt-2 font-montserrat text-xs text-rose-600">
          Không thể lưu giao diện. Vui lòng thử lại.
        </Text>
      )}
    </View>
  );
}

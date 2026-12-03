import { Palette } from "lucide-react-native";
import { useState } from "react";
import { Text, View } from "react-native";

import { Switch } from "@/components/ui/switch";
import { useAppTheme } from "@/providers/AppThemeProvider";

export function ThemePreferenceCard() {
  const { themeId, colors, setThemeId } = useAppTheme();
  const [hasSaveError, setHasSaveError] = useState(false);

  const selectTheme = (isDark: boolean) => {
    setHasSaveError(false);
    void setThemeId(isDark ? "dark" : "light").catch((error) => {
      console.error("Unable to save the selected app theme.", error);
      setHasSaveError(true);
    });
  };

  return (
    <View className="mb-4 rounded-[24px] border border-border-subtle bg-canvas-white px-4 py-3">
      <View className="flex-row items-center gap-3">
        <Palette size={19} color={colors.text} />
        <View className="flex-1">
          <Text className="font-montserrat-semibold text-base text-charcoal-pure">
            Giao diện
          </Text>
          <Text className="mt-0.5 font-montserrat text-xs text-zinc-500">
            {themeId === "dark" ? "Chế độ tối" : "Chế độ sáng"}
          </Text>
        </View>
        <Switch
          accessibilityLabel="Chế độ tối"
          checked={themeId === "dark"}
          onCheckedChange={selectTheme}
        />
      </View>
      {hasSaveError && (
        <Text className="mt-2 font-montserrat text-xs text-rose-600">
          Không thể lưu giao diện. Vui lòng thử lại.
        </Text>
      )}
    </View>
  );
}

import { PressScale } from "@/components/PressScale";
import { BookmarkCheck } from "lucide-react-native";
import { Text, View } from "react-native";
import { useTheme } from "@/hooks/use-theme";

export interface SaveMealButtonProps {
  disabled?: boolean;
  state: "idle" | "saving" | "saved";
  onPress: () => void;
}

export function SaveMealButton({
  disabled = false,
  state,
  onPress,
}: SaveMealButtonProps) {
  const theme = useTheme();
  const foregroundColor = state === "saved" ? "#FFFFFF" : theme.primaryForeground;

  return (
    <View style={{ marginTop: 16, marginHorizontal: 16 }}>
      <PressScale disabled={disabled} onPress={onPress} toValue={0.99}>
        <View
          className={`h-16 flex-row items-center px-6 rounded-2xl shadow-sm ${state === "saved" ? "bg-green-600" : "bg-brand-action"}`}>
          <View className="flex-row items-center gap-3">
            <BookmarkCheck size={24} color={foregroundColor} />
            <Text
              className="font-montserrat-bold text-base"
              style={{ color: foregroundColor }}>
              {state === "saved"
                ? "Đã lưu bữa ăn vào nhật ký !"
                : state === "saving"
                  ? "Đang lưu..."
                  : "Lưu nhật ký"}
            </Text>
          </View>
        </View>
      </PressScale>
    </View>
  );
}

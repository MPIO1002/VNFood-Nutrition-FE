import { Circle, CircleCheck } from "lucide-react-native";
import { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { useTheme } from "@/hooks/use-theme";

export interface GenderBoxProps {
  activated?: boolean;
  className?: string;
  children?: ReactNode;
  onPress?: () => void;
}

export function GenderBox({
  activated = false,
  className,
  children,
  onPress,
}: GenderBoxProps) {
  const theme = useTheme();
  return (
    <Pressable
      className={`${className ?? ""} relative rounded-[20px] bg-canvas-white p-4 gap-2 border ${
        activated
          ? "border-charcoal-pure border-2"
          : "border-zinc-200 opacity-70"
      }`}
      onPress={onPress}>
      <View className="absolute right-2 top-1/2">
        {activated ? (
          <CircleCheck
            size={24}
            fill={theme.primarySurface}
            color={theme.primaryForeground}
          />
        ) : (
          <Circle size={24} fill={theme.border} strokeWidth={0} />
        )}
      </View>
      {children}
    </Pressable>
  );
}

import { Circle, CircleCheck } from "lucide-react-native";
import { ReactNode, useEffect } from "react";
import { Pressable, View } from "react-native";
import { useTheme } from "@/hooks/use-theme";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

export interface ActivityLevelBoxProps {
  activated?: boolean;
  className?: string;
  children?: ReactNode;
  onPress?: () => void;
}

export function ActivityLevelBox({
  activated = false,
  className,
  children,
  onPress,
}: ActivityLevelBoxProps) {
  const theme = useTheme();
  const leftBorderWidth = useSharedValue(activated ? 8 : 0);
  const leftBorderStyle = useAnimatedStyle(() => ({
    borderLeftWidth: leftBorderWidth.value,
  }));

  useEffect(() => {
    if (activated) {
      leftBorderWidth.value = withTiming(8, {
        duration: 500,
        easing: Easing.out(Easing.cubic),
      });
    } else {
      leftBorderWidth.value = withTiming(0, {
        duration: 500,
        easing: Easing.out(Easing.cubic),
      });
    }
  }, [activated]);

  return (
    <Pressable onPress={onPress}>
      <Animated.View
        className={`${className ?? ""} w-full flex-row relative rounded-2xl bg-canvas-white gap-1 p-4 ${
          activated ? "border-charcoal-pure" : "border-zinc-200 opacity-70"
        }`}
        style={leftBorderStyle}>
        <View className="flex-1">{children}</View>
        <View className="h-full">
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
      </Animated.View>
    </Pressable>
  );
}

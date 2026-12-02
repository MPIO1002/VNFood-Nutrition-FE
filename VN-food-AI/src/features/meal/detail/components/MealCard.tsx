import { MealResponse } from "@/api/generated/model";
import { Skeleton } from "@/components/ui/skeleton";
import { Image } from "expo-image";
import { cssInterop, StyleSheet } from "nativewind";
import { View } from "react-native";
import Animated, {
  Easing,
  SharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";

cssInterop(Image, { className: "style" });

export interface MealCardProps {
  index: number;
  activeIndex: SharedValue<number>;
  width: number;
  slot: number;
  meal?: MealResponse;
  isOnScreen?: boolean;
}

export default function MealCard({
  index,
  activeIndex,
  meal,
  width,
  slot,
  isOnScreen,
}: MealCardProps) {
  const style = useAnimatedStyle(() => {
    const isActive = activeIndex.value === index;
    const config = { duration: 300, easing: Easing.out(Easing.cubic) };

    return {
      transform: [{ scale: withTiming(isActive ? 1 : 0.9, config) }],
      opacity: withTiming(isActive ? 1 : 0.85, config),
    };
  });

  const blurStyle = useAnimatedStyle(() => ({
    opacity: withTiming(activeIndex.value === index ? 0 : 1, { duration: 300 }),
  }));

  return (
    <View style={{ width: slot }} className="items-center">
      <Animated.View
        style={[{ width, height: width }, style]}
        className="overflow-hidden rounded-[32px] bg-neutral-200">
        {meal && meal.image_url ? (
          <>
            <Image
              source={{ uri: meal.image_url }}
              className="h-full w-full"
              contentFit="cover"
              transition={150}
            />
            <Animated.View
              style={[StyleSheet.absoluteFill, blurStyle]}
              pointerEvents="none">
              <Image
                source={{ uri: meal.image_url }}
                className="h-full w-full"
                contentFit="cover"
                blurRadius={50}
              />
            </Animated.View>
          </>
        ) : isOnScreen ? (
          <Skeleton className="w-full h-full bg-gray-400" />
        ) : (
          <View className="w-full h-full bg-gray-400" />
        )}
      </Animated.View>
    </View>
  );
}

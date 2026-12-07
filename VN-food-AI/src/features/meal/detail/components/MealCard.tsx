import { MealResponse } from "@/api/generated/model";
import { Skeleton } from "@/components/ui/skeleton";
import { Image } from "expo-image";
import { cssInterop } from "nativewind";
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
    const config = {
      duration: 300,
      easing: Easing.out(Easing.cubic),
    };

    return {
      transform: [{ scale: withTiming(isActive ? 1 : 0.9, config) }],
      opacity: withTiming(isActive ? 1 : 0.85, config),
    };
  });

  return (
    <View
      style={{
        width: slot,
        alignItems: "center",
        overflow: "visible",
      }}
    >
      <Animated.View
        style={[
          {
            width,
            height: width,
            position: "relative",
            overflow: "visible",
          },
          style,
        ]}
      >
        {meal?.image_url ? (
          <>
            {/* Ảnh món ăn */}
            <Image
              source={{ uri: meal.image_url }}
              style={{
                position: "absolute",
                width: "90%",
                height: "90%",
                top: "5%",
                left: "5%",
                zIndex: 1,
              }}
              contentFit="cover"
              transition={150}
            />

            {/* Khung tem */}
            <Image
              source={require("@/assets/images/stamp.webp")}
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                top: 0,
                left: 0,
                zIndex: 2,
              }}
              contentFit="contain"
              pointerEvents="none"
            />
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
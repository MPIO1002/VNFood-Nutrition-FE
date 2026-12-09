import { ThemeScreenBackground } from "@/components/ThemeScreenBackground";
import { Portal } from "@rn-primitives/portal";
import { router } from "expo-router";
import { CheckIcon, HomeIcon } from "lucide-react-native";
import { useEffect } from "react";
import { Pressable, Text } from "react-native";
import Animated, {
  Easing,
  FadeInDown,
  SlideInRight,
  SlideOutDown,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
} from "react-native-reanimated";

function PulseRing() {
  const scale = useSharedValue(0.9);
  const opacity = useSharedValue(0.6);

  useEffect(() => {
    scale.value = withRepeat(
      withTiming(1.7, { duration: 1800, easing: Easing.out(Easing.ease) }),
      -1,
      false,
    );
    opacity.value = withRepeat(
      withTiming(0, { duration: 1800, easing: Easing.out(Easing.ease) }),
      -1,
      false,
    );
  }, [scale, opacity]);

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        width: 160,
        height: 160,
        transform: [{ scale }],
        opacity,
      }}
      className="absolute m-auto rounded-full border border-meal-snack/40"
    />
  );
}

export default function MealSaveCompleteScreen({ show }: { show?: boolean }) {
  const onBackToHome = () => {
    if (router.canDismiss()) router.dismiss();
    else router.replace("/");
  };

  const scale = useSharedValue(0.4);
  const opacity = useSharedValue(0);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 220 });
    scale.value = withSpring(1, { damping: 15, stiffness: 180 });
  }, [scale, opacity]);

  return (
    show && (
      <Portal name="meal_saved_screen">
        <Animated.View
          entering={SlideInRight.duration(300)}
          exiting={SlideOutDown.duration(300).delay(100)}
          className="w-full h-full bg-transparent items-center justify-center px-6">
          <ThemeScreenBackground screen={"home"} />
          <Animated.View className="relative w-[180] h-[180] items-center justify-center mb-8">
            <PulseRing />
            <Animated.View
              style={{ opacity, transform: [{ scale }] }}
              className="w-[120] h-[120] rounded-full bg-meal-snack items-center justify-center shadow-lg">
              <CheckIcon size={56} color="#FFFFFF" strokeWidth={3} />
            </Animated.View>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(220)
              .duration(450)
              .easing(Easing.out(Easing.ease))}
            className="w-full items-center gap-2">
            <Text className="font-app-semibold text-xl text-charcoal-pure text-center">
              Bữa ăn đã lưu thành công
            </Text>
            <Text className="font-app text-sm text-zinc-500 text-center leading-5">
              Dinh dưỡng của bữa ăn này đã được ghi nhận.
            </Text>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(420)
              .duration(450)
              .easing(Easing.out(Easing.ease))}
            className="w-full mt-2">
            <Pressable
              className="w-full h-14 flex-row items-center justify-center gap-2 bg-charcoal-action rounded-2xl active:opacity-40"
              onPress={onBackToHome}>
              <HomeIcon size={18} color="#FFFFFF" />
              <Text className="font-app-bold text-[15px] text-white">
                Quay về trang chủ
              </Text>
            </Pressable>
          </Animated.View>
        </Animated.View>
      </Portal>
    )
  );
}

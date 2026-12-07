
import { useEffect, useRef } from "react";
import {
  Animated,
  View,
} from "react-native";

function SkeletonBlock({
  style,
  radius = 12,
  opacity,
}: {
  style?: any;
  radius?: number;
  opacity: Animated.Value;
}) {
  return (
    <Animated.View
      style={[
        {
          backgroundColor: "#E4E4E7",
          borderRadius: radius,
          opacity,
        },
        style,
      ]}
    />
  );
}

export function DailyMealListSkeleton() {
  const opacity = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();

    return () => animation.stop();
  }, [opacity]);

  return (
    <View className="gap-3 rounded-3xl border border-brand-border bg-canvas-white/90 px-4 pb-4 pt-4">

      {/* Header */}
      <View className="flex-row items-center justify-between px-0.5">
        <View className="flex-row items-center gap-2">
          <SkeletonBlock
            opacity={opacity}
            style={{
              width: 125,
              height: 19,
            }}
            radius={6}
          />

          <SkeletonBlock
            opacity={opacity}
            style={{
              width: 42,
              height: 22,
            }}
            radius={20}
          />
        </View>
      </View>

      {/* Meal grid */}
      <View
        className="flex-row flex-wrap justify-between"
        style={{
          rowGap: 12,
          alignItems: "flex-start",
        }}
      >
        {[0, 1, 2, 3].map((item) => (
          <View
            key={item}
            style={{
              width: "48%",
              aspectRatio: 1,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Tem placeholder */}
            <SkeletonBlock
              opacity={opacity}
              radius={16}
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "#F0F0F2",
                borderWidth: 1,
                borderColor: "#E4E4E7",
              }}
            />

            {/* Image placeholder bên trong tem */}
            <View
              pointerEvents="none"
              style={{
                position: "absolute",
                width: "82%",
                height: "82%",
              }}
            >
              <SkeletonBlock
                opacity={opacity}
                radius={10}
                style={{
                  width: "100%",
                  height: "100%",
                  backgroundColor: "#D4D4D8",
                }}
              />
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

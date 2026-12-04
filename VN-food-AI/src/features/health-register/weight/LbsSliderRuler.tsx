import { AnimatedTextInput } from "@/components/animated-components";
import { HorizontalSliderRuler } from "@/components/slider/ruler/HorizontalSliderRuler";
import { APP_FONT_FAMILY } from "@/constants/theme";
import { Minus, Plus } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useLbsSliderRuler } from "./hooks/useLbsSliderRuler";

export interface LbsSliderRulerProps {
  className?: string;
  onReady?: () => void;
  onValueChange?: (v: number) => void;
}

export default function LbsSliderRuler({
  className,
  onReady,
  onValueChange,
}: LbsSliderRulerProps) {
  const { lbsProps, lbsRulerController, lbsTextProps } = useLbsSliderRuler({
    onReady,
    onValueChange,
  });

  return (
    <View className={className ?? ""} style={{ position: "relative" }}>
      <View className="flex-row items-baseline justify-end">
        <AnimatedTextInput
          editable={false}
          scrollEnabled={false}
          multiline={false}
          animatedProps={lbsTextProps}
          className="text-[38px] font-app-bold text-charcoal-pure text-right"
          style={{
            fontFamily: APP_FONT_FAMILY.bold,
            includeFontPadding: false,
            padding: 0,
            margin: 0,
            minWidth: 140,
            textAlign: "right",
          }}
        />
        {lbsProps.unitLabel && (
          <Text className="text-[18px] font-app-medium text-zinc-400 ml-1.5">
            {lbsProps.unitLabel}
          </Text>
        )}
      </View>

      <View className="w-full flex-1 justify-end items-center my-2">
        <View className="w-full h-[150px] relative">
          <View className="absolute inset-0">
            <GestureHandlerRootView style={{ flex: 1 }}>
              <HorizontalSliderRuler key="lbs-ruler" {...lbsProps} />
            </GestureHandlerRootView>
          </View>
        </View>
      </View>

      <View className="w-full flex-row justify-center items-center gap-3">
        <Pressable
          className="w-[44px] h-[44px] rounded-full bg-gray-200 items-center justify-center active:opacity-40"
          onPress={() => lbsRulerController.current?.stepBy?.(-1)}>
          <Minus color={"black"} size={20} />
        </Pressable>
        <View className="flex-1 items-center">
          <Text className="font-app text-xs text-zinc-500 text-center">
            {`Chạm để tinh chỉnh ±${lbsProps.step}${lbsProps.unitLabel}`}
          </Text>
        </View>
        <Pressable
          className="w-[44px] h-[44px] rounded-full bg-gray-200 items-center justify-center active:opacity-40"
          onPress={() => lbsRulerController.current?.stepBy?.(1)}>
          <Plus color={"black"} size={20} />
        </Pressable>
      </View>
    </View>
  );
}

import { PressScale } from "@/components/PressScale";
import { useTheme } from "@/hooks/use-theme";
import { ChevronRight, Flame, Utensils } from "lucide-react-native";
import { useEffect } from "react";
import { Text, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedProps,
  useSharedValue,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import Svg, { Circle } from "react-native-svg";
import { MacroCard } from "./MacroCard";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface CalorieRingProps {
  goal: number;
  consumed: number;
  protein?: number;
  proteinGoal?: number | null;
  carbs?: number;
  carbsGoal?: number | null;
  fat?: number;
  fatGoal?: number | null;
  burned?: number;
  className?: string;
  animationKey?: number;
}

export function CalorieRing({
  goal,
  consumed,
  protein = 0,
  proteinGoal = 140,
  carbs = 0,
  carbsGoal = 220,
  fat = 0,
  fatGoal = 65,
  burned = 0,
  className,
  animationKey,
}: CalorieRingProps) {
  const theme = useTheme();
  const remaining = goal - consumed;
  const RING_R = 82;
  const RING_STROKE = 15;
  const CIRCUMFERENCE = 2 * Math.PI * RING_R;
  const PROGRESS_RATIO = goal > 0 ? Math.min(consumed / goal, 1) : 0;
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withSequence(
      withTiming(0, { duration: 0 }),
      withTiming(PROGRESS_RATIO, {
        duration: 1000,
        easing: Easing.out(Easing.cubic),
      }),
    );
  }, [PROGRESS_RATIO, animationKey, progress]);

  const animatedCircleProps = useAnimatedProps(() => ({
    strokeDashoffset: CIRCUMFERENCE * (1 - progress.value),
  }));

  return (
    <View className={`bg-canvas-white rounded-[24px] p-5 shadow-sm border border-border-subtle mb-6 ${className || ''}`}>
      <View className="flex-row items-center justify-between mb-4 px-1">
        <View className="flex-row items-center gap-1.5 px-3 py-1.5 bg-zinc-100 rounded-full border border-border-hairline">
          <View className="w-1.5 h-1.5 rounded-full bg-macro-burned" />
          <Text className="font-montserrat-semibold text-[11px] text-zinc-600">AI Food Scanner</Text>
        </View>
        <PressScale>
          <View className="flex-row items-center gap-1">
            <Text 
              className="font-montserrat-semibold text-[13px] text-zinc-500"
              numberOfLines={1}
            >
              Chi tiết
            </Text>
            <ChevronRight size={14} color="#71717A" />
          </View>
        </PressScale>
      </View>

      <View className="my-2 items-center">
        <View className="relative h-[200px] w-[200px] items-center justify-center">
          <Svg width={200} height={200} viewBox="0 0 200 200" style={{ transform: [{ rotate: '-90deg' }] }}>
            <Circle cx={100} cy={100} r={RING_R} fill="none" stroke={theme.border} strokeWidth={RING_STROKE} />
            <AnimatedCircle
              cx={100}
              cy={100}
              r={RING_R}
              fill="none"
              stroke={theme.primarySurface}
              strokeWidth={RING_STROKE}
              strokeDasharray={CIRCUMFERENCE}
              strokeLinecap="round"
              animatedProps={animatedCircleProps}
            />
          </Svg>
          <View className="absolute items-center justify-center pointer-events-none">
            <Text className="font-montserrat-semibold text-xs text-zinc-500 tracking-[0.5px] uppercase mb-0.5">Còn lại</Text>
            <View className="flex-row items-baseline">
              <Text className="font-montserrat-bold text-[34px] text-charcoal-pure tracking-[-1px]">{remaining.toLocaleString()}</Text>
              <Text className="font-montserrat-semibold text-[14px] text-zinc-500 ml-1">kcal</Text>
            </View>
          </View>
        </View>
        <View className="mt-2 rounded-full border border-brand-border bg-brand-background px-3 py-1.5">
          <Text className="font-montserrat-semibold text-[11px] text-brand-navy">
            Mục tiêu {goal.toLocaleString()} kcal
          </Text>
        </View>
      </View>

      <View className="flex-row justify-between items-center px-4 mt-4 bg-surface-container p-4 rounded-[18px]">
        <View className="flex-row items-center gap-3">
          <View className="w-10 h-10 rounded-full bg-canvas-white items-center justify-center shadow-sm">
            <Utensils size={18} color={theme.text} />
          </View>
          <View>
            <Text className="font-montserrat-semibold text-[11px] text-zinc-500 uppercase tracking-widest">Đã nạp</Text>
            <Text className="font-montserrat-bold text-[17px] text-charcoal-pure mt-0.5">
              {consumed} <Text className="font-montserrat-semibold text-[12px] text-zinc-500">kcal</Text>
            </Text>
          </View>
        </View>
        <View className="flex-row items-center gap-3">
          <View className="w-10 h-10 rounded-full bg-brand-background items-center justify-center border border-brand-border">
            <Flame size={18} color={theme.primarySurface} />
          </View>
          <View>
            <Text className="font-montserrat-semibold text-[11px] text-zinc-500 uppercase tracking-widest">Tiêu hao</Text>
            <Text className="font-montserrat-bold text-[17px] text-charcoal-pure mt-0.5">
              {burned} <Text className="font-montserrat-semibold text-[12px] text-zinc-500">kcal</Text>
            </Text>
          </View>
        </View>
      </View>

      <View className="flex-row gap-2 mt-4">
        <MacroCard
          label="Protein"
          value={protein}
          goal={proteinGoal}
          colors={{
            background: "bg-brand-background",
            border: "border-brand-border",
            text: "text-macro-protein",
            track: "bg-brand-border",
            fill: "bg-macro-protein",
          }}
        />
        <MacroCard
          label="Carb"
          value={carbs}
          goal={carbsGoal}
          colors={{
            background: "bg-brand-background",
            border: "border-brand-border",
            text: "text-macro-carbs",
            track: "bg-brand-border",
            fill: "bg-macro-carbs",
          }}
        />
        <MacroCard
          label="Fat"
          value={fat}
          goal={fatGoal}
          colors={{
            background: "bg-brand-background",
            border: "border-brand-border",
            text: "text-macro-fat",
            track: "bg-brand-border",
            fill: "bg-macro-fat",
          }}
        />
      </View>
    </View>
  );
}

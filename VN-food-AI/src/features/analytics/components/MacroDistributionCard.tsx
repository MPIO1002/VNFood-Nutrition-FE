import { useTheme } from "@/hooks/use-theme";
import { CircleDot, Droplets, Dumbbell, Wheat } from "lucide-react-native";
import { Text, View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import type { AnalyticsMetrics } from "../hooks/useAnalytics";
import type { AnalyticsPeriod } from "../utils/date-range";

const numberFormat = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 1 });
const CHART_SIZE = 160;
const CHART_CENTER = CHART_SIZE / 2;
const CHART_RADIUS = 61;
const CHART_STROKE = 20;
const CHART_CIRCUMFERENCE = 2 * Math.PI * CHART_RADIUS;

export function MacroDistributionCard({
  period,
  metrics,
}: {
  period: AnalyticsPeriod;
  metrics: AnalyticsMetrics;
}) {
  const theme = useTheme();
  const macros = [
    {
      label: "Chất đạm (Protein)",
      grams: metrics.totalProteinGrams,
      color: theme.macroProtein,
      Icon: Dumbbell,
    },
    {
      label: "Tinh bột (Carb)",
      grams: metrics.totalCarbGrams,
      color: theme.macroCarbs,
      Icon: Wheat,
    },
    {
      label: "Chất béo (Fat)",
      grams: metrics.totalFatGrams,
      color: theme.macroFat,
      Icon: Droplets,
    },
  ];
  const totalGrams = macros.reduce((total, macro) => total + macro.grams, 0);
  let accumulatedLength = 0;
  const chartSegments = macros.map((macro) => {
    const segmentLength =
      totalGrams > 0 ? (macro.grams / totalGrams) * CHART_CIRCUMFERENCE : 0;
    const strokeDashoffset = -accumulatedLength;
    accumulatedLength += segmentLength;

    return { ...macro, segmentLength, strokeDashoffset };
  });

  return (
    <View className="rounded-[24px] border border-border-hairline bg-canvas-white p-5">
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-2">
          <CircleDot size={22} color={theme.text} />
          <View>
            <Text className="font-montserrat-bold text-base text-charcoal-pure">
              Phân bố dinh dưỡng
            </Text>
            <Text className="mt-1 font-montserrat text-xs text-zinc-400">
              Tỷ trọng khối lượng theo kỳ
            </Text>
          </View>
        </View>
        <View className="rounded-lg bg-zinc-100 px-3 py-2">
          <Text className="font-montserrat-semibold text-xs text-zinc-600">
            {period === "week" ? "Tuần" : "Tháng"}
          </Text>
        </View>
      </View>
      <View className="mt-5 flex-row items-center justify-between">
        <View
          className="items-center justify-center"
          style={{ width: "54%", aspectRatio: 1 }}>
          <Svg
            width="100%"
            height="100%"
            viewBox={`0 0 ${CHART_SIZE} ${CHART_SIZE}`}
            style={{ transform: [{ rotate: "-90deg" }] }}>
            <Circle
              cx={CHART_CENTER}
              cy={CHART_CENTER}
              r={CHART_RADIUS}
              fill="none"
              stroke={theme.border}
              strokeWidth={CHART_STROKE}
            />
            {chartSegments.map(({ label, color, segmentLength, strokeDashoffset }) => (
              <Circle
                key={label}
                cx={CHART_CENTER}
                cy={CHART_CENTER}
                r={CHART_RADIUS}
                fill="none"
                stroke={color}
                strokeWidth={CHART_STROKE}
                strokeDasharray={`${segmentLength} ${CHART_CIRCUMFERENCE - segmentLength}`}
                strokeDashoffset={strokeDashoffset}
              />
            ))}
          </Svg>
          <View className="absolute items-center">
            <Text className="font-montserrat-bold text-sm text-charcoal-pure">
              {numberFormat.format(totalGrams)}
            </Text>
            <Text className="font-montserrat text-[10px] text-zinc-500">
              Tổng g
            </Text>
          </View>
        </View>
        <View className="gap-3" style={{ width: "42%" }}>
          {macros.map(({ label, grams, color, Icon }) => {
            const percentage = totalGrams > 0 ? (grams / totalGrams) * 100 : 0;
            return (
              <View key={label} className="flex-row items-center gap-2">
                <Icon size={17} color={color} />
                <View className="flex-1">
                  <Text className="font-montserrat-semibold text-xs text-charcoal-pure">
                    {label}
                  </Text>
                  <Text className="mt-0.5 font-montserrat text-[11px] text-zinc-500">
                    {numberFormat.format(percentage)}% ·{" "}
                    {numberFormat.format(grams)}g
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

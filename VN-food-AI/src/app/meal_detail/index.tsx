import { MealResponse } from "@/api/generated/model";
import LoadingScreen from "@/components/LoadingScreen";
import {
  getMealTypeColor,
  MEAL_TYPE_OPTIONS,
} from "@/features/meal/constants/meal";
import { useDailyMealsQuery } from "@/features/meal";
import { MealCarousel } from "@/features/meal/detail/components/MealCarousel";
import { MealType } from "@/features/meal/type/meal";
import { useTheme } from "@/hooks/use-theme";
import { dateUtils } from "@/lib/utils";
import { YearMonthDay } from "@/types/date";
import { router, useLocalSearchParams } from "expo-router";
import { Clock3, Flame, XIcon } from "lucide-react-native";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function MacroCard({
  label,
  value,
  percentage,
  color,
}: {
  label: string;
  value: number;
  percentage: number;
  color: string;
}) {
  return (
    <View className="flex-1 rounded-2xl border border-brand-border bg-brand-background p-3">
      <Text
        className="font-montserrat-semibold text-xs"
        style={{ color }}
        numberOfLines={1}>
        {label}
      </Text>
      <View className="mt-2 flex-row items-baseline">
        <Text className="font-montserrat-bold text-lg text-brand-navy">
          {Number(value.toFixed(1))}
        </Text>
        <Text className="ml-1 font-montserrat-medium text-xs text-zinc-500">
          g
        </Text>
      </View>
      <Text className="mt-1 font-montserrat text-[10px] text-zinc-500">
        {percentage}% khối lượng
      </Text>
    </View>
  );
}

export type MealDetailScreenProps = {
  date: YearMonthDay;
};

export default function MealDetailScreen() {
  const theme = useTheme();
  const [isReady, setIsReady] = useState(false);
  const { date } = useLocalSearchParams<MealDetailScreenProps>();
  const { data, isLoading } = useDailyMealsQuery(date);
  const meals = useMemo(
    () => [...(data?.meals ?? [])].reverse(),
    [data?.meals],
  );
  const initialIndex = meals.length ? meals.length - 1 : 0;
  const [currentMeal, setCurrentMeal] = useState<MealResponse | undefined>(
    meals[initialIndex],
  );
  const [year, month, day] = dateUtils.getFromDateFormat(date).map(Number);
  const insets = useSafeAreaInsets();

  const macros = [
    {
      label: "Protein",
      value: currentMeal?.protein_g ?? 0,
      color: theme.macroProtein,
    },
    {
      label: "Carbs",
      value: currentMeal?.carb_g ?? 0,
      color: theme.macroCarbs,
    },
    {
      label: "Chất béo",
      value: currentMeal?.fat_g ?? 0,
      color: theme.macroFat,
    },
  ];
  const totalMacroGrams = macros.reduce(
    (total, macro) => total + Math.max(macro.value, 0),
    0,
  );
  const mealTypeOption = currentMeal
    ? MEAL_TYPE_OPTIONS[currentMeal.meal_type as MealType]
    : undefined;
  const mealTypeColor = currentMeal
    ? getMealTypeColor(currentMeal.meal_type as MealType, theme)
    : undefined;
  const MealTypeIcon = mealTypeOption?.icon;
  const consumedTime = currentMeal
    ? dateUtils.formatTime(new Date(currentMeal.consumed_at))
    : "";

  return (
    <View className="flex-1 bg-brand-background">
      {!isLoading && (
        <>
          <View
            className="px-5 pb-2"
            style={{ paddingTop: insets.top + 6 }}>
            <View className="h-12 flex-row items-center">
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Đóng chi tiết bữa ăn"
                className="h-10 w-10 items-center justify-center rounded-full border border-brand-border bg-canvas-white"
                hitSlop={8}
                onPress={() => {
                  if (router.canGoBack()) router.back();
                }}>
                <XIcon size={20} color={theme.text} />
              </Pressable>
              <View className="flex-1 items-center">
                <Text className="font-montserrat-bold text-base text-brand-navy">
                  {`${day} tháng ${month}`}
                </Text>
                <Text className="font-montserrat text-xs text-zinc-500">
                  Nhật ký bữa ăn · {year}
                </Text>
              </View>
              <View className="h-10 w-10" />
            </View>
          </View>

          <ScrollView
            className="flex-1"
            contentContainerStyle={{
              flexGrow: 1,
              paddingBottom: Math.max(insets.bottom, 20),
            }}
            showsVerticalScrollIndicator={false}>
            {meals.length > 0 ? (
              <>
                <MealCarousel
                  meals={meals}
                  initialIndex={initialIndex}
                  onIndexChange={(index) => {
                    setCurrentMeal(meals[index]);
                  }}
                  onReady={() => setIsReady(true)}
                  gap={12}
                />

                {isReady && currentMeal && (
                  <View className="mt-5 grow px-5">
                    <View className="grow justify-between rounded-3xl border border-brand-border bg-canvas-white p-5">
                      <View className="flex-row items-center justify-between">
                        <View className="min-w-0 flex-1 pr-3">
                          <Text className="font-montserrat-semibold text-xs uppercase tracking-wider text-zinc-500">
                            Bữa ăn đã ghi nhận
                          </Text>
                          <Text
                            className="mt-1 font-montserrat-bold text-xl text-brand-navy"
                            numberOfLines={2}>
                            {currentMeal.dish_name || "Bữa ăn"}
                          </Text>
                        </View>
                        <View className="flex-row items-center gap-1.5 rounded-xl bg-brand-action px-3 py-2.5">
                          <Flame size={16} color={theme.primaryForeground} />
                          <Text className="font-montserrat-bold text-sm text-primary-foreground">
                            {Math.round(currentMeal.total_calories)}
                            <Text className="text-[10px]"> kcal</Text>
                          </Text>
                        </View>
                      </View>

                      <View className="mt-3 flex-row flex-wrap gap-2">
                        {mealTypeOption && (
                          <View className="flex-row items-center gap-1.5 rounded-full border border-brand-border bg-brand-background px-3 py-1.5">
                            {MealTypeIcon && (
                              <MealTypeIcon
                                size={14}
                                color={mealTypeColor}
                              />
                            )}
                            <Text className="font-montserrat-medium text-xs text-brand-navy">
                              {mealTypeOption.label}
                            </Text>
                          </View>
                        )}
                        <View className="flex-row items-center gap-1.5 rounded-full border border-brand-border bg-brand-background px-3 py-1.5">
                          <Clock3 size={14} color={theme.primarySurface} />
                          <Text className="font-montserrat-medium text-xs text-brand-navy">
                            {consumedTime}
                          </Text>
                        </View>
                      </View>

                      <View className="mt-5 border-t border-brand-border pt-4">
                        <View className="mb-3 flex-row items-end justify-between">
                          <Text className="font-montserrat-semibold text-sm text-brand-navy">
                            Dinh dưỡng
                          </Text>
                          <Text className="font-montserrat text-[10px] text-zinc-500">
                            Tỷ lệ theo khối lượng
                          </Text>
                        </View>
                        <View className="h-2 flex-row overflow-hidden rounded-full bg-brand-border">
                          {macros.map((macro) => (
                            <View
                              key={macro.label}
                              style={{
                                width:
                                  totalMacroGrams > 0
                                    ? `${(Math.max(macro.value, 0) / totalMacroGrams) * 100}%`
                                    : "0%",
                                backgroundColor: macro.color,
                              }}
                            />
                          ))}
                        </View>
                      </View>

                      <View className="mt-3 flex-row gap-2">
                        {macros.map((macro) => {
                          const percentage =
                            totalMacroGrams > 0
                              ? Math.round(
                                  (Math.max(macro.value, 0) / totalMacroGrams) *
                                    100,
                                )
                              : 0;

                          return (
                            <MacroCard
                              key={macro.label}
                              label={macro.label}
                              value={macro.value}
                              percentage={percentage}
                              color={macro.color}
                            />
                          );
                        })}
                      </View>
                    </View>
                  </View>
                )}
              </>
            ) : (
              <View className="mx-5 mt-8 rounded-3xl border border-brand-border bg-canvas-white p-6">
                <Text className="text-center font-montserrat-semibold text-brand-navy">
                  Chưa có bữa ăn nào trong ngày này.
                </Text>
              </View>
            )}
          </ScrollView>
        </>
      )}
      <LoadingScreen show={isLoading} />
    </View>
  );
}

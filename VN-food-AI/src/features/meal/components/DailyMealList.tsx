import type { MealResponse } from "@/api/generated/model";
import { useTheme } from "@/hooks/use-theme";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Plus } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";
import { DailyMealListSkeleton } from "./skeleton";

function formatQuantity(quantity: number) {
  return Number.isInteger(quantity) ? quantity.toString() : quantity.toFixed(1);
}

function formatMealType(mealType: string) {
  const labels: Record<string, string> = {
    breakfast: "Bữa sáng",
    lunch: "Bữa trưa",
    dinner: "Bữa tối",
    snack: "Bữa phụ",
  };

  return labels[mealType.toLowerCase()] ?? mealType;
}

function MealCard({ meal }: { meal: MealResponse }) {
  return (
    <View
      className="rounded-3xl border border-border-hairline bg-canvas-white p-2"
      style={{ width: "48%", aspectRatio: 0.68 }}>
      <View
        className="relative w-full overflow-hidden rounded-2xl"
        style={{ aspectRatio: 1 }}>
        {meal.image_url ? (
          <Image
            source={{ uri: meal.image_url }}
            style={{ width: "100%", height: "100%" }}
            contentFit="cover"
          />
        ) : (
          <View className="flex-1 items-center justify-center bg-zinc-100">
            <Text className="text-xl">🍽️</Text>
          </View>
        )}
        <View className="absolute bottom-1 left-1 rounded-full bg-black/60 px-1.5 py-0.5">
          <Text
            className="font-montserrat-medium text-[8px] text-white"
            numberOfLines={1}>
            {formatMealType(meal.meal_type)} • {formatQuantity(meal.quantity)} phần
          </Text>
        </View>
      </View>
      <Text
        className="mt-1 font-montserrat-bold text-[11px] leading-4 text-charcoal-pure"
        numberOfLines={1}>
        {meal.dish_name || "Bữa ăn chưa định danh"}
      </Text>
      <Text className="mt-0.5 font-montserrat-bold text-[11px] leading-4 text-charcoal-pure">
        {Math.round(meal.total_calories).toLocaleString()} kcal
      </Text>
      <View className="mt-1 flex-row gap-1">
        <View className="flex-1 items-center rounded bg-brand-background px-0.5 py-0.5">
          <Text className="font-montserrat-bold text-[9px] leading-3 text-macro-protein">
            P {Math.round(meal.protein_g ?? 0)}g
          </Text>
        </View>
        <View className="flex-1 items-center rounded bg-brand-background px-0.5 py-0.5">
          <Text className="font-montserrat-bold text-[9px] leading-3 text-macro-carbs">
            C {Math.round(meal.carb_g ?? 0)}g
          </Text>
        </View>
        <View className="flex-1 items-center rounded bg-brand-background px-0.5 py-0.5">
          <Text className="font-montserrat-bold text-[9px] leading-3 text-macro-fat">
            F {Math.round(meal.fat_g ?? 0)}g
          </Text>
        </View>
      </View>
    </View>
  );
}

function AddMealCard() {
  const router = useRouter();
  const colors = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Thêm bữa ăn bằng cách quét"
      className="items-center justify-center rounded-3xl border border-dashed border-brand-border bg-brand-background p-3 active:opacity-70"
      style={{ width: "48%", aspectRatio: 0.68 }}
      onPress={() => router.push("/scan")}>
      <View className="h-11 w-11 items-center justify-center rounded-full bg-canvas-white">
        <Plus size={22} color={colors.primarySurface} strokeWidth={2.5} />
      </View>
      <Text className="mt-2 text-center font-montserrat-semibold text-xs text-charcoal-pure">
        Thêm bữa ăn
      </Text>
    </Pressable>
  );
}

export function DailyMealList({
  meals,
  isLoading,
  isError,
}: {
  meals: MealResponse[];
  isLoading: boolean;
  isError: boolean;
}) {
  if (isLoading) return <DailyMealListSkeleton />;

  return (
    <View className="gap-3 rounded-3xl border border-brand-border bg-canvas-white/90 px-4 pb-2 pt-4">
      <View className="flex-row items-center justify-between px-0.5">
        <View className="flex-row items-center gap-2">
          <Text className="font-montserrat-bold text-base text-charcoal-pure">
            Bữa ăn hôm nay
          </Text>
          <View className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5">
            <Text className="font-montserrat-bold text-[11px] text-charcoal-pure">
              {meals.length} bữa
            </Text>
          </View>
        </View>
      </View>
      {isError ? (
        <Text className="font-montserrat text-sm text-rose-600">
          Không thể tải nhật ký bữa ăn hôm nay.
        </Text>
      ) : meals.length === 0 ? (
        <Text className="font-montserrat text-sm text-zinc-500">
          Chưa có bữa ăn nào được ghi nhận hôm nay.
        </Text>
      ) : (
        <View
          className="flex-row flex-wrap justify-between"
          style={{ rowGap: 12 }}>
          {meals.map((meal) => (
            <MealCard key={meal.id} meal={meal} />
          ))}
          {meals.length === 1 && <AddMealCard />}
        </View>
      )}
    </View>
  );
}

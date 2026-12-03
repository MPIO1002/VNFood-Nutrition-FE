import { Skeleton } from "@/components/ui/skeleton";
import { Text, View } from "react-native";

function MealCardSkeleton() {
  return (
    <View
      className="rounded-3xl border border-border-hairline bg-canvas-white p-2"
      style={{ width: "48%", aspectRatio: 0.68 }}>
      <View className="w-full overflow-hidden rounded-2xl" style={{ aspectRatio: 1 }}>
        <Skeleton className="h-full w-full" />
      </View>
      <Skeleton className="mt-1 h-3 w-3/4" />
      <Skeleton className="mt-0.5 h-3 w-1/2" />
      <View className="mt-1 flex-row gap-1">
        <Skeleton className="h-4 flex-1 rounded" />
        <Skeleton className="h-4 flex-1 rounded" />
        <Skeleton className="h-4 flex-1 rounded" />
      </View>
    </View>
  );
}

export function DailyMealListSkeleton() {
  return (
    <View className="gap-3 rounded-3xl border border-brand-border bg-canvas-white/90 px-4 pb-2 pt-4">
      <View className="flex-row items-center justify-between px-0.5">
        <View className="flex-row items-center gap-2">
          <Text className="font-montserrat-bold text-base text-charcoal-pure">
            Bữa ăn hôm nay
          </Text>
          <Skeleton className="h-5 w-14 rounded-full" />
        </View>
      </View>
      <View
        className="flex-row flex-wrap justify-between"
        style={{ rowGap: 12 }}>
        <MealCardSkeleton />
        <MealCardSkeleton />
      </View>
    </View>
  );
}
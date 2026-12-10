import type { MealResponse } from "@/api/generated/model";
import { useTheme } from "@/hooks/use-theme";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { ChevronRight, Plus } from "lucide-react-native";
import { Pressable, Text, View, type ViewStyle } from "react-native";
import { DailyMealListSkeleton } from "./skeleton";

function MealCard({
  meal,
  cardStyle,
}: {
  meal: MealResponse;
  cardStyle?: ViewStyle;
}) {
  return (
    <View
      style={[
        {
          position: "absolute",
          width: "38%",
          aspectRatio: 1,
        },
        cardStyle,
      ]}
    >
      <View
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {meal.image_url ? (
          <Image
            source={{ uri: meal.image_url }}
            style={{
              width: "90%",
              height: "90%",
            }}
            contentFit="cover"
            transition={150}
          />
        ) : (
          <View
            style={{
              width: "90%",
              height: "90%",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#f4f4f5",
            }}
          >
            <Text className="text-xl">🍽️</Text>
          </View>
        )}

        {/* Khung tem */}
        <Image
          source={require("@/assets/images/stamp.webp")}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
          }}
          contentFit="fill"
          pointerEvents="none"
        />
      </View>
    </View>
  );
}

function EmptyAddMealCard() {
  const router = useRouter();
  const colors = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Thêm bữa ăn bằng cách quét"
      className="items-center justify-center rounded-3xl border border-dashed border-brand-border bg-brand-background active:opacity-70"
      style={{
        width: "42%",
        aspectRatio: 1,
      }}
      onPress={() => router.push("/scan")}
    >
      <View className="h-11 w-11 items-center justify-center rounded-full bg-canvas-white">
        <Plus size={22} color={colors.primarySurface} strokeWidth={2.5} />
      </View>

      <Text className="mt-2 text-center font-app-semibold text-xs text-charcoal-pure">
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
  const router = useRouter();
  const colors = useTheme();

  if (isLoading) return <DailyMealListSkeleton />;

  const featuredMeals = meals.slice(0, 3);
  const remainingCount = Math.max(0, meals.length - 3);

  return (
    <View className="gap-3 rounded-3xl border border-brand-border bg-canvas-white/90 px-4 pb-4 pt-4">
      {/* Header */}
      <View className="mb-3 flex-row items-center justify-between px-0.5">
        <View className="flex-row items-center gap-2">
          <Text className="font-app-bold text-base text-charcoal-pure">
            Bữa ăn hôm nay
          </Text>

          <View className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5">
            <Text className="font-app-bold text-[11px] text-charcoal-pure">
              {meals.length} bữa
            </Text>
          </View>
        </View>
      </View>

      {/* Error / Empty / List */}
      {isError ? (
        <Text className="font-app text-sm text-rose-600">
          Không thể tải nhật ký bữa ăn hôm nay.
        </Text>
      ) : meals.length === 0 ? (
        <View className="gap-3">
          <Text className="font-app text-sm text-zinc-500">
            Chưa có bữa ăn nào được ghi nhận hôm nay.
          </Text>
          <EmptyAddMealCard />
        </View>
      ) : (
        <>
          {/* Cụm ảnh xếp chồng ở chính giữa */}
          <View
            style={{
              height: 165,
              position: "relative",
              overflow: "visible",
            }}
          >
            {/* Ảnh thứ hai - bên trái */}
            {featuredMeals[1] && (
              <MealCard
                meal={featuredMeals[1]}
                cardStyle={{
                  width: "38%",
                  left: "0%",
                  top: 10,
                  transform: [{ rotate: "-9deg" }],
                  zIndex: 1,
                }}
              />
            )}

            {/* Ảnh thứ ba - bên phải */}
            {featuredMeals[2] && (
              <MealCard
                meal={featuredMeals[2]}
                cardStyle={{
                  width: "38%",
                  right: "0%",
                  top: 10,
                  transform: [{ rotate: "9deg" }],
                  zIndex: 1,
                }}
              />
            )}

            {/* Ảnh đầu tiên - chính giữa, nằm trên */}
            {featuredMeals[0] && (
              <MealCard
                meal={featuredMeals[0]}
                cardStyle={{
                  width: "42%",
                  left: "29%",
                  top: 0,
                  zIndex: 10,
                }}
              />
            )}
          </View>

          {/* Thanh CTA bên dưới cụm ảnh */}
          {remainingCount > 0 ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push("/diary")}
              className="flex-row items-center justify-center gap-1 self-center rounded-full px-4 py-2 active:opacity-70"
            >
              <Text className="font-app-semibold text-xs text-charcoal-pure">
                Xem thêm {remainingCount} bữa nữa
              </Text>
              <ChevronRight size={15} color="#8A8178" strokeWidth={2} />
            </Pressable>
          ) : (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Thêm bữa ăn bằng cách quét"
              onPress={() => router.push("/scan")}
              className="flex-row items-center justify-center gap-1.5 self-center rounded-full border border-dashed border-brand-border bg-brand-background px-4 py-2 active:opacity-70"
            >
              <Plus
                size={15}
                color={colors.primarySurface}
                strokeWidth={2.5}
              />
              <Text className="font-app-semibold text-xs text-charcoal-pure">
                Thêm bữa ăn mới
              </Text>
            </Pressable>
          )}
        </>
      )}
    </View>
  );
}
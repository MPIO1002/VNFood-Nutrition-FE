import { DayCellResponse } from "@/api/generated/model";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { MonthlyMealItem } from "@/features/meal/type/meal";
import { useTheme } from "@/hooks/use-theme";
import { dateUtils } from "@/lib/utils";
import { YearMonthDay } from "@/types/date";
import { Image } from "expo-image";
import { CircleIcon } from "lucide-react-native";
import { useMemo } from "react";
import { Pressable, Text, useWindowDimensions, View } from "react-native";

export interface MonthViewProps {
  props: MonthlyMealItem;
  onDayHasDataPress?: (date: YearMonthDay) => void;
}

export function MonthView({ props, onDayHasDataPress }: MonthViewProps) {
  const theme = useTheme();
  const { key, data } = props;
  const { width } = useWindowDimensions();
  const cellSize = (width - 70) / 7;
  const [y, m] = dateUtils.getFromDateFormat(key).map(Number);
  const offset = new Date(y, m - 1, 1).getDay();
  const daysInMonth = new Date(y, m, 0).getDate();

  const dayHasData = useMemo<Map<number, DayCellResponse | null>>(() => {
    const d =
      data?.days.map((data): [number, DayCellResponse | null] => {
        const [_y, _m, d] = dateUtils.getFromDateFormat(
          data.date as YearMonthDay,
        );
        const day = Number(d);

        return isNaN(day) ? [-1, null] : [day, data];
      }) ?? [];

    return new Map(d);
  }, [data]);


  const loadImageCell = (day: number) => {
    const dayData = dayHasData.get(day);
    const rotation = ((day * 7 + m * 3) % 11) - 5;

    return (
      <Pressable
        className="w-full h-full overflow-hidden"
        onPress={() => {
          onDayHasDataPress?.(dayData?.date as YearMonthDay);
        }}
        style={{
          position: "relative",
          transform: [{ rotate: `${rotation}deg` }],
        }}
      >
        {/* Ảnh món ăn */}
        {dayData?.representative_image_url ? (
          <Image
            source={{
              uri: dayData.representative_image_url,
            }}
            cachePolicy="memory"
            style={{
              width: "90%",
              height: "90%",
              alignSelf: "center",
              marginTop: "5%",
            }}
            contentFit="cover"
          />
        ) : (
          <View
            className="w-full h-full bg-zinc-400"
          />
        )}

        {/* Khung tem phủ lên ảnh */}
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          }}
        >
          <Image
            source={require("@/assets/images/stamp.webp")}
            style={{
              width: "100%",
              height: "100%",
            }}
            contentFit="fill"
          />
        </View>
      </Pressable>
    );
  };


  return (
    <View className="mx-2.5 justify-center rounded-3xl border border-border-hairline bg-canvas-white shadow-sm shadow-slate-500/50 items-center overflow-hidden">
      <View className="p-4 border-b border-b-slate-200 items-center mb-2 w-full flex-row">
        <Text className="flex-1 font-app-bold text-brand-navy text-lg">
          {`${dateUtils.getMonthLabel(m)} năm ${y}`}
        </Text>
        <Badge className="bg-brand-action">
          <Icon
            as={CircleIcon}
            size={10}
            fill={theme.primaryForeground}
            color={theme.primaryForeground}
          />
          <Text className="font-app-medium text-sm text-primary-foreground">
            {`${data?.total_kcal ?? 0} kcal`}
          </Text>
        </Badge>
      </View>
      <View className="flex-row flex-wrap gap-1 w-full pl-2 py-2">
        {Array.from({ length: offset }).map((_, i) => (
          <View
            key={`e${i}`}
            className="justify-center items-center mb-2"
            style={{ width: cellSize, height: cellSize }}
          />
        ))}

        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          return data ? (
            <View
              key={day}
              className="mb-2"
              style={{
                width: cellSize,
                height: cellSize,
                padding: 1,
              }}>
              {dayHasData.has(day) ? (
                loadImageCell(day)
              ) : (
                <View
                  key={`e${i}`}
                  className="justify-center items-center mb-2"
                  style={{ width: cellSize, height: cellSize }}>
                  <View
                    className="rounded-full bg-zinc-200"
                    style={{ width: cellSize / 6, height: cellSize / 6 }}
                  />
                </View>
              )}
            </View>
          ) : (
            <View
              key={day}
              className="mb-2"
              style={{
                width: cellSize,
                height: cellSize,
                padding: 1,
              }}>
              <View className="w-full h-full rounded-xl border-0 justify-center items-center bg-zinc-300" />
            </View>
          );
        })}
      </View>
    </View>
  );
}

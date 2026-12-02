import { GoalPace, WeightUnit } from "@/api/generated/model";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import debounce from "lodash.debounce";
import { Circle, TrendingUpIcon } from "lucide-react-native";
import { useEffect, useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useTheme } from "@/hooks/use-theme";
import { PlanBox, PlanBoxProps } from "./PlanBox";

export interface GainWeightPlanBoxProps extends PlanBoxProps {
  currentWeight: number;
  weightUnit?: WeightUnit;
  onWeightChange?: (value: number) => void;
  onModeChange?: (mode: GoalPace) => void;
}

export function GainWeightPlanBox({
  currentWeight,
  weightUnit = "kg",
  onWeightChange,
  onModeChange,
  ...props
}: GainWeightPlanBoxProps) {
  const theme = useTheme();
  const [textValue, setTextValue] = useState("3.0");
  const [target, setTarget] = useState(currentWeight + 3);
  const [mode, setMode] = useState<GoalPace>("standard");
  const minValue = 0;
  const maxValue = 100;

  const getWeight = (text: string) => {
    const v = Number(text);
    if (!text || v < minValue) return minValue;
    else if (v > maxValue) return maxValue;

    return v;
  };

  const onValueChange = useMemo(
    () =>
      debounce((v: number) => {
        const t = currentWeight + v;
        setTarget(t < 0 ? 0 : t);
        onWeightChange?.(v);
      }, 300),
    [currentWeight],
  );
  useEffect(() => {
    return () => onValueChange.cancel();
  }, [onValueChange]);

  const handleChange = (text: string) => {
    if (text === "") {
      setTextValue("");
      return;
    }
    const cleaned = text
      .replace(",", ".")
      .replace(/[^0-9.]/g, "")
      .replace(/^(\d*\.?\d?).*$/, "$1");

    const value = getWeight(cleaned);
    setTextValue(`${value}`);
    onValueChange(value);
  };

  const handleBlur = () => {
    const v = getWeight(textValue);
    setTextValue(`${v}`);
    onValueChange(v);
  };

  useEffect(() => {
    setTarget(currentWeight + getWeight(textValue));
  }, [currentWeight]);

  return (
    <PlanBox {...props}>
      <View className="flex-row w-full justify-center items-center gap-2">
        <View
          className={`rounded-md p-3 ${props.activated ? "bg-brand-action" : "bg-zinc-300"} items-center justify-center`}>
          <TrendingUpIcon
            color={props.activated ? theme.primaryForeground : theme.text}
            size={20}
          />
        </View>
        <View className="flex-1">
          <Text className="font-montserrat-bold text-charcoal-pure">Tăng cân & Tăng cơ</Text>
          <Text className="font-montserrat text-sm text-charcoal-pure">
            {"Tăng trưởng khối cơ thuần (Lean Bulk)"}
          </Text>
        </View>
      </View>
      <Text className="font-montserrat text-sm text-charcoal-pure">
        Thặng dư năng lượng lành mạnh với tỷ lệ đạm tối ưu, phân bổ calo tập
        trung vào các bữa ăn phục hồi cơ bắp.
      </Text>
      <View className="flex-row rounded-md bg-gray-200 w-full p-2">
        <View className="flex-1">
          <Text className="font-montserrat text-charcoal-pure">Mục tiêu tăng nạc</Text>
          <Input
            value={textValue}
            onChangeText={handleChange}
            onBlur={handleBlur}
            editable={props.activated}
            keyboardType="decimal-pad"
            maxLength={5}
            style={{
              paddingVertical: 0,
              paddingTop: 0,
              paddingBottom: 0,
              includeFontPadding: false,
              textAlignVertical: "center",
              fontFamily: "Montserrat_700Bold",
            }}
            className="border-0 rounded-xl bg-transparent text-charcoal-pure text-2xl font-montserrat-bold"
          />
        </View>
        <Text className="font-montserrat-bold self-end text-charcoal-pure">{weightUnit}</Text>
      </View>
      <View className="w-full items-center justify-center mt-2">
        <Text className="font-montserrat-bold text-charcoal-pure">Tốc độ thực hiện</Text>
      </View>
      <View className="w-full flex-row items-center justify-center gap-5">
        <Pressable
          className={`rounded-xl border px-3 py-2 ${mode === "standard" ? "border-brand-action bg-brand-action" : "border-gray-300"}`}
          disabled={!props.activated}
          onPress={() => {
            setMode("standard");
            onModeChange?.("standard");
          }}>
          <Text
            className="font-montserrat"
            style={{
              color:
                mode === "standard"
                  ? theme.accentForeground
                  : theme.muted,
            }}>
            Standard
          </Text>
        </Pressable>
        <Pressable
          className={`rounded-xl border px-3 py-2 ${mode === "gradual" ? "border-brand-accent bg-brand-accent" : "border-gray-300"}`}
          disabled={!props.activated}
          onPress={() => {
            setMode("gradual");
            onModeChange?.("gradual");
          }}>
          <Text
            className="font-montserrat"
            style={{
              color:
                mode === "gradual"
                  ? theme.accentForeground
                  : theme.muted,
            }}>
            Gradual
          </Text>
        </Pressable>
      </View>
      <View className="w-full flex-row overflow-hidden">
        <View className="shrink-0 items-center justify-center">
          <Text className="font-montserrat text-zinc-500 text-sm text-center">
            {mode === "standard"
              ? `Điều chỉnh +500kcal/ngày, tương đương tốc độ an toàn ≈0.5 ${weightUnit}/tuần`
              : `Điều chỉnh +250 kcal/ngày, tương đương tốc độ nhẹ nhàng ≈0.25${weightUnit}/tuần`}
          </Text>
        </View>
      </View>
      <View className="w-full flex-row items-center py-2">
        <View className="flex-1 gap-1 flex-row">
          <Text className="font-montserrat-medium text-sm text-charcoal-pure">
            Đích đến dự kiến:
          </Text>
          <Text className="font-montserrat-bold text-sm text-charcoal-pure">
            {target}
            {weightUnit}
          </Text>
        </View>
        <View className="items-end">
          <Badge className="bg-red-200">
            <Icon
              as={Circle}
              size={10}
              fill={"#ef4444"}
              color={"#ef4444"}></Icon>
            <Text className="font-montserrat-medium text-sm text-red-500">
              {mode === "standard" ? "500 kcal/ngày" : "250 kcal/ngày"}
            </Text>
          </Badge>
        </View>
      </View>
    </PlanBox>
  );
}

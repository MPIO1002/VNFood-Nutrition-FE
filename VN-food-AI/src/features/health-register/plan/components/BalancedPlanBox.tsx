import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { Circle, ScaleIcon } from "lucide-react-native";
import { Text, View } from "react-native";
import { useTheme } from "@/hooks/use-theme";
import { PlanBox, PlanBoxProps } from "./PlanBox";

export function BalancedPlanBox(props: PlanBoxProps) {
  const theme = useTheme();
  return (
    <PlanBox {...props}>
      <View className="flex-row w-full justify-center items-center gap-2">
        <View
          className={`rounded-md p-3 ${props.activated ? "bg-brand-action" : "bg-zinc-300"} items-center justify-center`}>
          <ScaleIcon
            color={props.activated ? theme.primaryForeground : theme.text}
            size={20}
          />
        </View>
        <View className="flex-1">
          <View className="flex-row gap-2 items-center">
            <Text className="font-montserrat-bold text-charcoal-pure">Giữ cân & Săn chắc</Text>
            <Badge className="bg-brand-background">
              <Text className="font-montserrat-bold text-brand-accent text-xs">
                Tối ưu
              </Text>
            </Badge>
          </View>
          <Text className="font-montserrat text-sm text-charcoal-pure">
            Tái cấu trúc cơ thể & Tăng trao đổi chất
          </Text>
        </View>
      </View>
      <Text className="font-montserrat text-sm text-charcoal-pure">
        Cân bằng hoàn hảo giữa năng lượng nạp vào và tiêu hao, kích thích đốt mỡ
        nền và săn chắc cơ thể mà không gây kiệt sức.
      </Text>
      <View className="w-full">
        <Badge className="bg-gray-200 self-start">
          <Icon as={Circle} size={10} fill={theme.text} color={theme.text}></Icon>
          <Text className="font-montserrat-medium text-sm text-charcoal-pure">
            Khuyến nghị: 2.200 kcal/ngày
          </Text>
        </Badge>
      </View>
      <View className="w-full flex-row items-center py-2 gap-2">
        <Badge className="bg-brand-background self-start">
          <Icon as={Circle} size={10} fill={theme.accent} color={theme.accent}></Icon>
          <Text className="font-montserrat-medium text-sm text-brand-accent">
            BMR: 1.620 kcal
          </Text>
        </Badge>
        <View className="items-end">
          <Badge className="bg-slate-100">
            <Icon
              as={Circle}
              size={10}
              fill={theme.primarySurface}
              color={theme.primarySurface}></Icon>
            <Text className="font-montserrat-medium text-sm text-macro-carbs">
              TDEE: 2.200 kcal
            </Text>
          </Badge>
        </View>
      </View>
    </PlanBox>
  );
}

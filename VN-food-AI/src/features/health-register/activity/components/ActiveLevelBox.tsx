import { BikeIcon, CircleIcon } from "lucide-react-native";
import { Text, View } from "react-native";
import { useTheme } from "@/hooks/use-theme";
import { ActivityLevelBox, ActivityLevelBoxProps } from "./ActivityLevelBox";

export default function ActiveLevelBoxLevelBox(props: ActivityLevelBoxProps) {
  const theme = useTheme();
  return (
    <ActivityLevelBox {...props}>
      <View className="flex-row w-full justify-center items-center gap-3">
        <View className="items-start h-full">
          <View
            className={`rounded-md p-3 ${props.activated ? "bg-charcoal-action" : "bg-zinc-300"} items-center`}>
            <BikeIcon color={props.activated ? "white" : theme.text} size={20} />
          </View>
        </View>
        <View className="flex-1">
          <Text className="font-montserrat-bold text-charcoal-pure">Vận động nặng</Text>
          <Text className="font-montserrat text-xs text-gray-400">
            Tập luyện cường độ cao khoảng 6–7 ngày/tuần
          </Text>
          <View className="flex-row items-center gap-2 mt-2 w-full">
            <CircleIcon
              size={10}
              fill={props.activated ? "green" : "gray"}
              color={props.activated ? "green" : "gray"}
            />
            <Text
              className={`font-montserrat-medium text-xs ${props.activated ? "text-charcoal-pure" : "text-gray-500"}`}>
              Hệ số PAL: 1.725
            </Text>
          </View>
        </View>
      </View>
    </ActivityLevelBox>
  );
}

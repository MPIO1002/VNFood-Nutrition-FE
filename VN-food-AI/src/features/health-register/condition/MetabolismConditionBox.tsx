import { DnaIcon } from "lucide-react-native";
import { Text, View } from "react-native";
import { useTheme } from "@/hooks/use-theme";
import { ConditionBox, ConditionBoxProps } from "./ConditionBox";

export default function MetabolismConditionBox(props: ConditionBoxProps) {
  const theme = useTheme();
  return (
    <ConditionBox {...props}>
      <View className="w-full justify-center items-center">
        <View
          className={`rounded-md p-3 ${props.activated ? "bg-charcoal-action" : "bg-zinc-300"} items-center justify-center`}>
          <DnaIcon color={props.activated ? "white" : theme.text} size={20} />
        </View>
      </View>
      <View className="w-full justify-center">
        <Text className="font-montserrat-bold text-base text-center text-charcoal-pure">
          Tình trạng bệnh lý
        </Text>
      </View>
    </ConditionBox>
  );
}

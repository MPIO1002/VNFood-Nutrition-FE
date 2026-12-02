import { ActivityLevel } from "@/api/generated/model";
import { useUserHealthInformationContext } from "@/features/health-register";
import HealthRegisterStepLayout from "@/features/health-register/components/HealthRegisterStepLayout";
import ActiveLevelBoxLevelBox from "@/features/health-register/activity/components/ActiveLevelBox";
import LightLevelBoxLevelBox from "@/features/health-register/activity/components/LightLevelBox";
import ModerateLevelBoxLevelBox from "@/features/health-register/activity/components/ModerateLevelBox";
import SedentaryLevelBoxLevelBox from "@/features/health-register/activity/components/SedentaryLevelBox";
import VeryActiveLevelBoxLevelBox from "@/features/health-register/activity/components/VeryActiveLevelBox";
import HealthRegisterNextButton from "@/features/health-register/components/HealthNextButton";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";

export default function InputActivityLevel() {
  const { markReady, assignMetabolismFieldData } =
    useUserHealthInformationContext();
  const [choice, setChoice] = useState<ActivityLevel>("moderate");

  useEffect(() => {
    markReady("activity");
  }, []);

  const onNext = () => {
    assignMetabolismFieldData({
      field: "activity_level",
      value: choice,
    });
    router.push("/register/(steps)/plan");
  };
  return (
    <HealthRegisterStepLayout
      footer={
        <HealthRegisterNextButton
          title="Tiếp tục (Chọn mục tiêu vóc dáng)"
          onNext={onNext}
        />
      }>
      <View className="w-full gap-2">
        <View className="w-full">
          <Text className="font-montserrat-bold text-xl text-charcoal-pure">
            Mức độ vận động hàng tuần của bạn ?
          </Text>
          <Text className="font-montserrat text-sm text-gray-400 mt-1">
            CaloViet AI nhân hệ số vận động (PAL) với BMR để tính chính xác
            lượng Calo tiêu hao thực tế (TDEE).
          </Text>
        </View>
        <View className="w-full gap-5 mt-2">
          <SedentaryLevelBoxLevelBox
            activated={choice === "sedentary"}
            onPress={() => setChoice("sedentary")}
          />
          <LightLevelBoxLevelBox
            activated={choice === "light"}
            onPress={() => setChoice("light")}
          />
          <ModerateLevelBoxLevelBox
            activated={choice === "moderate"}
            onPress={() => setChoice("moderate")}
          />
          <ActiveLevelBoxLevelBox
            activated={choice === "active"}
            onPress={() => setChoice("active")}
          />
          <VeryActiveLevelBoxLevelBox
            activated={choice === "very_active"}
            onPress={() => setChoice("very_active")}
          />
        </View>
      </View>
    </HealthRegisterStepLayout>
  );
}

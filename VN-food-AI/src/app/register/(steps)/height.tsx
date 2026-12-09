import { HeightUnit } from "@/api/generated/model";
import { useUserHealthInformationContext } from "@/features/health-register";
import HealthRegisterNextButton from "@/features/health-register/components/HealthNextButton";
import HealthRegisterStepLayout from "@/features/health-register/components/HealthRegisterStepLayout";
import CmSliderRuler from "@/features/health-register/height/CmSliderRuler";
import FtSliderRuler from "@/features/health-register/height/FtSliderRuler";
import { router } from "expo-router";
import { Dot } from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function InputHeightScreen() {
  const { markReady, assginMultipleMetabolismFieldData } =
    useUserHealthInformationContext();

  const [mode, setMode] = useState<HeightUnit>("cm");
  const [isCmRulerReady, setIsCmRulerReady] = useState(false);
  const cmValue = useRef(0);

  const [isFtRulerReady, setIsFtRulerReady] = useState(false);
  const ftValue = useRef(0);

  useEffect(() => {
    if (isCmRulerReady && isFtRulerReady) markReady("height");
  }, [isCmRulerReady, isFtRulerReady]);

  const onNext = () => {
    assginMultipleMetabolismFieldData({
      height: mode === "cm" ? cmValue.current : ftValue.current,
      height_unit: mode,
    });

    router.push("/register/(steps)/activity");
  };

  return (
    <HealthRegisterStepLayout
      footer={
        <HealthRegisterNextButton
          title="Tiếp tục (Chọn mục tiêu)"
          onNext={onNext}
        />
      }>
      <View className="flex-1">
        <View className="w-full">
          <Text className="font-app-bold text-2xl text-charcoal-pure">
            Chiều cao hiện tại của bạn là bao nhiêu ?
          </Text>
          <Text className="font-app text-sm text-gray-400 mt-1">
            CaloViet AI sử dụng chỉ số này để tính mức chuyển hóa cơ bản (BMR)
            và định lượng thâm hụt năng lượng chính xác.
          </Text>
        </View>

        <View className="w-full flex-1 my-3 p-5 bg-canvas-white rounded-[24px] shadow-sm justify-between relative">
          <View className="flex-row rounded-full bg-gray-200 p-0.5 top-4 left-4 absolute">
            <TouchableOpacity
              className={`py-1.5 px-4 rounded-full items-center justify-center ${mode === "cm" ? "bg-charcoal-action shadow-sm" : "shadow-none"}`}
              onPress={() => setMode("cm")}>
              <Text
                className={`font-app-medium text-sm ${mode === "cm" ? "text-white" : "text-zinc-500"}`}>
                cm
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              className={`py-1.5 px-3 rounded-full items-center justify-center ${mode === "ft" ? "bg-charcoal-action shadow-sm" : "shadow-none"}`}
              onPress={() => setMode("ft")}>
              <View className="flex-row items-center">
                <Text
                  className={`font-app-medium text-sm ${mode === "ft" ? "text-white" : "text-zinc-500"}`}>
                  ft
                </Text>
                <Dot
                  width={10}
                  color={mode === "ft" ? "#fff" : "#71717A"}></Dot>
                <Text
                  className={`font-app-medium text-sm ${mode === "ft" ? "text-white" : "text-zinc-500"}`}>
                  in
                </Text>
              </View>
            </TouchableOpacity>
          </View>
          <View className="relative h-[350px]">
            <View
              className="absolute inset-0"
              style={{ opacity: mode === "cm" ? 1 : 0 }}
              pointerEvents={mode === "cm" ? "auto" : "none"}>
              <CmSliderRuler
                className="w-full"
                onReady={() => setIsCmRulerReady(true)}
                onValueChange={(v) => {
                  cmValue.current = v;
                }}
              />
            </View>
            <View
              className="absolute inset-0"
              style={{ opacity: mode === "ft" ? 1 : 0 }}
              pointerEvents={mode === "ft" ? "auto" : "none"}>
              <FtSliderRuler
                className="w-full h-[350px]"
                onReady={() => setIsFtRulerReady(true)}
                onValueChange={(v) => {
                  ftValue.current = v;
                }}
              />
            </View>
          </View>
        </View>
      </View>
    </HealthRegisterStepLayout>
  );
}

import { PressScale } from "@/components/PressScale";
import { CONTAINERS } from "@/constants/containers";
import {
  ContainerSelector,
  NutritionResults,
  ScanCameraStage,
  ScanControls,
} from "@/features/analyzer/components";
import MealSaveCompleteScreen from "@/features/analyzer/components/result/MealSaveCompleteScreen";
import { useScanForm } from "@/features/analyzer/form/hooks/useScanForm";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useTheme } from "@/hooks/use-theme";
import { CameraView } from "expo-camera";
import { useLocalSearchParams, useRouter } from "expo-router";
import { AlertTriangle, ChevronDownIcon } from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  View,
} from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

export default function ScanScreen() {
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { imageUri } = useLocalSearchParams<{ imageUri?: string }>();
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved">(
    "idle",
  );
  const [showWarningsDialog, setShowWarningsDialog] = useState(false);
  const submittedUri = useRef<string | null>(null);
  const cameraRef = useRef<CameraView | null>(null);
  const scan = useScanForm(cameraRef, imageUri);
  const { activeImageUri, isAnalyzing, submit, error } = scan;

  useEffect(() => {
    if (!activeImageUri) {
      submittedUri.current = null;
      return;
    }
    if (activeImageUri !== submittedUri.current && !isAnalyzing) {
      submittedUri.current = activeImageUri;
      void submit();
    }
  }, [activeImageUri, isAnalyzing, submit]);

  useEffect(() => {
    if (error) {
      Alert.alert("Lỗi", error.message);
    }
  }, [error]);

  const handleSave = () => {
    setSaveState("saving");
    scan.onSaveMeal({
      onSuccess: () => {
        setTimeout(() => {
          setSaveState("saved");
        }, 500);
      },
      onError: () => {
        setSaveState("idle");
      },
    });
  };

  return (
    <View className="flex-1 bg-brand-background">
      <SafeAreaView edges={["top"]} className="bg-brand-background z-10">
        <View className="h-16 px-4 flex-row items-center justify-between">
          <View className="flex-row items-center">
            <PressScale onPress={() => router.back()}>
              <View className="w-11 h-11 rounded-full items-center justify-center -ml-2">
                <ChevronDownIcon size={24} color={theme.text} />
              </View>
            </PressScale>
            <Text className="font-app-bold text-xl text-charcoal-pure tracking-tight">
              Quét AI
            </Text>
          </View>

          {scan.warnings.length > 0 && (
            <PressScale onPress={() => setShowWarningsDialog(true)}>
              <View
                className="w-10 h-10 rounded-full items-center justify-center border relative"
                style={{
                  backgroundColor: theme.primarySoft,
                  borderColor: theme.border,
                }}
                accessibilityLabel={`Xem ${scan.warnings.length} lưu ý`}>
                <AlertTriangle size={19} color={theme.primary} />
                <View
                  className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full items-center justify-center"
                  style={{ backgroundColor: theme.primary }}>
                  <Text
                    className="font-app-bold text-[10px]"
                    style={{ color: theme.primaryForeground }}>
                    {scan.warnings.length}
                  </Text>
                </View>
              </View>
            </PressScale>
          )}
        </View>
      </SafeAreaView>

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView
          className="flex-1"
          nestedScrollEnabled
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          contentContainerStyle={{
            flexGrow: 1,
            paddingBottom: Math.max(insets.bottom, 16),
          }}
          showsVerticalScrollIndicator={false}>
          <View className={`relative ${!scan.activeImageUri ? "flex-1" : ""}`}>
            <ScanCameraStage
              activeImageUri={scan.activeImageUri}
              detected={scan.result?.detected || []}
              imageSize={scan.result?.imageSize || null}
              isAnalyzing={scan.isAnalyzing}
              analyzeProgress={scan.analyzeProgress}
              foodName={scan.result?.nutrition?.name || null}
              confidence={scan.result?.nutrition?.confidence || null}
              cameraFacing={scan.cameraFacing}
              cameraRef={cameraRef}
              fillAvailable={!scan.activeImageUri}
            />
            {scan.isTakingPicture && (
              <View className="absolute inset-0 items-center justify-center pt-2 px-5">
                <View className="bg-black/60 rounded-[35px] w-full h-full items-center justify-center gap-3">
                  <ActivityIndicator size="large" color="#fff" />
                  <Text className="text-white font-app">Đang xử lý...</Text>
                </View>
              </View>
            )}
          </View>

          <View>
            {!scan.activeImageUri && (
              <ContainerSelector
                selectedContainer={
                  CONTAINERS.find(
                    (container) => container.key === scan.selectedContainer,
                  ) || null
                }
                onSelectContainer={(container) =>
                  scan.setContainer(container?.key ?? null)
                }
              />
            )}

            <ScanControls
              hasImage={Boolean(scan.activeImageUri)}
              onPickImage={scan.pickImage}
              onShutter={scan.activeImageUri ? scan.retake : scan.takePicture}
              onToggleFacing={scan.toggleFacing}
              disabled={
                scan.isTakingPicture ||
                saveState === "saving" ||
                saveState === "saved"
              }
            />
          </View>

          {scan.isAnalyzing && (
            <View className="items-center py-4">
              <ActivityIndicator color={theme.primarySurface} />
            </View>
          )}

          {scan.result?.nutrition && !scan.isAnalyzing && (
            <NutritionResults
              nutrition={scan.result.nutrition}
              totals={scan.totals}
              onUpdateWeight={scan.updateWeight}
              onUpdateMacros={scan.updateMacrosValue}
              onRemoveComponent={scan.removeComponent}
              onAddComponent={scan.addComponent}
              onMealTypeChange={scan.setMealType}
              onSave={handleSave}
              saveState={saveState}
              disabled={saveState === "saving" || saveState === "saved"}
            />
          )}
        </ScrollView>
        <MealSaveCompleteScreen show={saveState === "saved"} />
      </KeyboardAvoidingView>

      <Dialog open={showWarningsDialog} onOpenChange={setShowWarningsDialog}>
        <DialogContent
          className="rounded-2xl"
          style={{
            backgroundColor: theme.card,
            borderColor: theme.border,
          }}>
          <DialogHeader>
            <DialogTitle style={{ color: theme.text }}>
              Lưu ý chất lượng ảnh ({scan.warnings.length})
            </DialogTitle>
          </DialogHeader>
          <View className="gap-2.5">
            {scan.warnings.map((warning, index) => (
              <View key={`${warning}-${index}`} className="flex-row gap-2.5">
                <AlertTriangle
                  size={16}
                  color={theme.primary}
                  style={{ marginTop: 2 }}
                />
                <Text
                  className="flex-1 font-app text-sm leading-5"
                  style={{ color: theme.textSecondary }}>
                  {warning}
                </Text>
              </View>
            ))}
          </View>
          <DialogFooter>
            <Pressable
              onPress={() => setShowWarningsDialog(false)}
              className="rounded-xl px-5 py-2.5 items-center active:opacity-80"
              style={{ backgroundColor: theme.primary }}>
              <Text
                className="font-app-semibold text-sm"
                style={{ color: theme.primaryForeground }}>
                Đã hiểu
              </Text>
            </Pressable>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </View>
  );
}

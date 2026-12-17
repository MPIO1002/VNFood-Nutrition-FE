import { APP_FONT_FAMILY } from "@/constants/theme";
import type {
  AnalyzeProgressState,
  AnalyzeStage,
} from "@/features/analyzer/hooks/useAnalyzer";
import { useTheme } from "@/hooks/use-theme";
import { CameraView, useCameraPermissions, type CameraType } from "expo-camera";
import { Image } from "expo-image";
import { useEffect, type RefObject } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { FoodMaskOverlay } from "../result/FoodMaskOverlay";

const SCAN_BEAM_HEIGHT = 32;

const STAGE_STEPS: { key: AnalyzeStage; shortLabel: string }[] = [
  { key: "preparing", shortLabel: "Nén ảnh" },
  { key: "uploading", shortLabel: "Tải lên" },
  { key: "processing", shortLabel: "AI xử lý" },
  { key: "finalizing", shortLabel: "Dinh dưỡng" },
];

const STAGE_ORDER: Record<AnalyzeStage, number> = {
  idle: -1,
  preparing: 0,
  uploading: 1,
  processing: 2,
  finalizing: 3,
  done: 4,
};

export interface ScanCameraStageProps {
  activeImageUri: string | null;
  detected: import("@/features/analyzer/mapping/analyzeMapper").DetectedItem[];
  imageSize: { width: number; height: number } | null;
  isAnalyzing: boolean;
  analyzeProgress?: AnalyzeProgressState;
  foodName: string | null;
  confidence: number | null;
  cameraFacing: CameraType;
  cameraRef?: RefObject<CameraView | null>;
  fillAvailable?: boolean;
}

export function ScanCameraStage({
  activeImageUri,
  detected,
  imageSize,
  isAnalyzing,
  analyzeProgress,
  foodName,
  confidence,
  cameraFacing,
  cameraRef,
  fillAvailable = false,
}: ScanCameraStageProps) {
  const theme = useTheme();
  const [permission, requestPermission] = useCameraPermissions();
  const scanProgress = useSharedValue(0);
  const frameHeight = useSharedValue(0);

  useEffect(() => {
    if (!isAnalyzing) {
      cancelAnimation(scanProgress);
      scanProgress.value = 0;
      return;
    }

    scanProgress.value = withRepeat(
      withTiming(1, {
        duration: 1600,
        easing: Easing.inOut(Easing.quad),
      }),
      -1,
      true,
    );

    return () => cancelAnimation(scanProgress);
  }, [isAnalyzing, scanProgress]);

  const scanBeamStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY:
          scanProgress.value *
          Math.max(frameHeight.value - SCAN_BEAM_HEIGHT, 0),
      },
    ],
  }));

  const hasOverlay =
    !isAnalyzing && imageSize && imageSize.width > 0 && imageSize.height > 0;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.background },
        fillAvailable && styles.flexContainer,
      ]}>
      <View
        style={[
          styles.frame,
          { backgroundColor: theme.text, borderColor: theme.border },
          fillAvailable ? styles.flexFrame : styles.squareFrame,
        ]}
        onLayout={({ nativeEvent }) => {
          frameHeight.value = nativeEvent.layout.height;
        }}>
        {activeImageUri ? (
          <View style={styles.cameraContainer}>
            <Image
              source={{ uri: activeImageUri }}
              style={styles.camera}
              contentFit="cover"
            />
            {hasOverlay && (
              <FoodMaskOverlay items={detected} imageSize={imageSize} />
            )}
          </View>
        ) : permission?.granted ? (
          <CameraView
            style={styles.camera}
            facing={cameraFacing}
            ref={cameraRef}
          />
        ) : (
          <View
            style={[styles.placeholder, { backgroundColor: theme.background }]}>
            <Text style={[styles.placeholderText, { color: theme.text }]}>
              Cho phép camera để chụp ảnh món ăn
            </Text>
            {permission && (
              <Button title="Cho phép camera" onPress={requestPermission} />
            )}
          </View>
        )}

        {!activeImageUri && (
          <View style={styles.hintContainer}>
            <View style={styles.hint}>
              <Text style={styles.hintText}>
                Chụp toàn bộ món ăn từ trên xuống (góc 90°)
              </Text>
            </View>
          </View>
        )}

        {!isAnalyzing && activeImageUri && (
          <View style={styles.badgeContainer}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {foodName || "Món ăn"}
                {confidence !== null && ` ${Math.round(confidence * 100)}%`}
              </Text>
            </View>
          </View>
        )}

        {isAnalyzing && (
          <View pointerEvents="none" style={styles.loadingOverlay}>
            <Animated.View
              style={[styles.scanBeam, scanBeamStyle]}
              pointerEvents="none">
              <View style={styles.scanGlow} />
              <View style={styles.scanLine} />
            </Animated.View>
            <View style={styles.loadingPanelWrapper}>
              <View style={styles.loadingCard}>
                <View style={styles.loadingHeaderRow}>
                  <Text style={styles.loadingText} numberOfLines={1}>
                    {analyzeProgress?.label || "AI đang phân tích..."}
                  </Text>
                  <Text
                    style={[
                      styles.loadingPercent,
                      { color: theme.primarySurface },
                    ]}>
                    {analyzeProgress ? `${analyzeProgress.percent}%` : "..."}
                  </Text>
                </View>

                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        backgroundColor: theme.primarySurface,
                        width: `${Math.max(4, Math.min(100, analyzeProgress?.percent ?? 15))}%`,
                      },
                    ]}
                  />
                </View>

                <View style={styles.stepsRow}>
                  {STAGE_STEPS.map((step, index) => {
                    const activeIdx =
                      STAGE_ORDER[analyzeProgress?.stage ?? "idle"];
                    const isCompleted = activeIdx > index;
                    const isActive = activeIdx === index;
                    return (
                      <View key={step.key} style={styles.stepChip}>
                        <View
                          style={[
                            styles.stepDot,
                            isCompleted && { backgroundColor: "#4ADE80" },
                            isActive && {
                              backgroundColor: theme.primarySurface,
                            },
                          ]}
                        />
                        <Text
                          style={[
                            styles.stepLabel,
                            (isActive || isCompleted) && styles.stepLabelActive,
                          ]}>
                          {step.shortLabel}
                        </Text>
                      </View>
                    );
                  })}
                </View>

                {analyzeProgress && (
                  <Text style={styles.timingText}>
                    {`Đã chạy ${analyzeProgress.elapsedSeconds.toFixed(1)}s`}
                    {analyzeProgress.estimatedRemainingSeconds !== null
                      ? ` • Ước tính còn ~${analyzeProgress.estimatedRemainingSeconds.toFixed(1)}s`
                      : " • Đang hoàn tất xử lý..."}
                  </Text>
                )}
              </View>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  flexContainer: {
    flex: 1,
  },
  frame: {
    width: "100%",
    borderRadius: 36,
    overflow: "hidden",
    borderWidth: 1,
    position: "relative",
  },
  flexFrame: {
    flex: 1,
    minHeight: 0,
  },
  squareFrame: {
    aspectRatio: 1,
  },
  cameraContainer: {
    ...StyleSheet.absoluteFill,
  },
  camera: {
    ...StyleSheet.absoluteFill,
  },
  placeholder: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    fontSize: 16,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
  badgeContainer: {
    position: "absolute",
    bottom: 16,
    width: "100%",
    paddingHorizontal: 16,
    pointerEvents: "none",
    zIndex: 20,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(24, 24, 27, 0.8)",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 8,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontFamily: APP_FONT_FAMILY.medium,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0, 0, 0, 0.18)",
  },
  scanBeam: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: SCAN_BEAM_HEIGHT,
    justifyContent: "center",
  },
  scanGlow: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
  },
  scanLine: {
    height: 2,
    marginHorizontal: 12,
    backgroundColor: "#FFFFFF",
    shadowColor: "#FFFFFF",
    shadowOpacity: 0.9,
    shadowRadius: 10,
    elevation: 5,
  },
  loadingPanelWrapper: {
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16,
  },
  loadingCard: {
    backgroundColor: "rgba(18, 16, 14, 0.84)",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.14)",
    gap: 8,
  },
  loadingHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  loadingText: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 13,
    fontFamily: APP_FONT_FAMILY.medium,
  },
  loadingPercent: {
    fontSize: 13,
    fontFamily: APP_FONT_FAMILY.bold,
  },
  progressTrack: {
    height: 6,
    width: "100%",
    borderRadius: 999,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 999,
  },
  stepsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 6,
  },
  stepChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  stepDot: {
    width: 6,
    height: 6,
    borderRadius: 999,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
  stepLabel: {
    color: "rgba(255, 255, 255, 0.55)",
    fontSize: 11,
    fontFamily: APP_FONT_FAMILY.regular,
  },
  stepLabelActive: {
    color: "#FFFFFF",
    fontFamily: APP_FONT_FAMILY.medium,
  },
  timingText: {
    color: "rgba(255, 255, 255, 0.72)",
    fontSize: 11,
    fontFamily: APP_FONT_FAMILY.regular,
  },
  hintContainer: {
    position: "absolute",
    top: 16,
    left: 16,
    right: 16,
    alignItems: "center",
  },
  hint: {
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  hintText: {
    color: "#fff",
    fontSize: 12,
    fontFamily: APP_FONT_FAMILY.medium,
    textAlign: "center",
  },
});

import { APP_FONT_FAMILY } from "@/constants/theme";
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

export interface ScanCameraStageProps {
  activeImageUri: string | null;
  detected: import("@/features/analyzer/mapping/analyzeMapper").DetectedItem[];
  imageSize: { width: number; height: number } | null;
  isAnalyzing: boolean;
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
            <View style={styles.loadingLabel}>
              <Text style={styles.loadingText}>AI đang phân tích...</Text>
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
  loadingLabel: {
    position: "absolute",
    bottom: 24,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  loadingText: {
    color: "#fff",
    fontSize: 14,
    fontFamily: APP_FONT_FAMILY.medium,
    backgroundColor: "rgba(0, 0, 0, 0.65)",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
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

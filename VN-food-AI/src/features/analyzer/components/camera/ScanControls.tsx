import { PressScale } from "@/components/PressScale";
import { useTheme } from "@/hooks/use-theme";
import { ImagePlus, SwitchCamera, X } from "lucide-react-native";
import { TouchableOpacity, View } from "react-native";

export interface ScanControlsProps {
  hasImage: boolean;
  onPickImage: () => void;
  onShutter: () => void;
  onToggleFacing: () => void;
  disabled?: boolean;
}

export function ScanControls({
  hasImage,
  onPickImage,
  onShutter,
  onToggleFacing,
  disabled,
}: ScanControlsProps) {
  const theme = useTheme();
  return (
    <View className="flex-row items-center justify-center gap-10 mt-4">
      {/* Gallery Button */}
      {!hasImage && (
        <PressScale disabled={disabled} onPress={onPickImage}>
          <View className="w-14 h-14 rounded-full bg-zinc-100 items-center justify-center border border-zinc-200">
            <ImagePlus size={22} color={theme.text} />
          </View>
        </PressScale>
      )}

      {/* Main Shutter / Retake Button */}
      <TouchableOpacity
        onPress={onShutter}
        activeOpacity={0.8}
        disabled={disabled}
        className="w-20 h-20 rounded-full border-[8px] border-brand-primary items-center justify-center">
        <View className="w-[66px] h-[66px] rounded-full bg-canvas-white items-center justify-center">
          {hasImage ? <X size={28} color={theme.primarySurface} /> : null}
        </View>
      </TouchableOpacity>

      {/* Flip Camera Button */}
      {!hasImage && (
        <PressScale onPress={onToggleFacing} disabled={disabled}>
          <View className="w-14 h-14 rounded-full bg-zinc-100 items-center justify-center border border-zinc-200">
            <SwitchCamera size={22} color={theme.text} />
          </View>
        </PressScale>
      )}
    </View>
  );
}

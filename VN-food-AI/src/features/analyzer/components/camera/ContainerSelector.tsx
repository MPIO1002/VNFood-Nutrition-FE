import {
  CONTAINERS,
  CONTAINER_KEYS,
  type ContainerConfig,
} from "@/constants/containers";
import { Ban, Package } from "lucide-react-native";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { APP_FONT_FAMILY } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export interface ContainerSelectorProps {
  selectedContainer: ContainerConfig | null;
  onSelectContainer: (c: ContainerConfig | null) => void;
}

export function ContainerSelector({ selectedContainer, onSelectContainer }: ContainerSelectorProps) {
  const theme = useTheme();
  return (
    <View className="mt-4 mb-2">
      <View className="flex-row items-end justify-between px-4 mb-3">
        <View className="flex-row items-center gap-1.5">
          <Package size={18} color={theme.text} />
          <Text className="font-app-bold text-charcoal-pure text-base">Đồ đựng</Text>
        </View>
        <Text className="font-app-medium text-zinc-500 text-[11px] mb-0.5">
          Chọn để AI ước lượng tốt hơn
        </Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.containerRow}
      >
        <TouchableOpacity
          onPress={() => onSelectContainer(null)}
          activeOpacity={0.75}
          style={[
            styles.chip,
            {
              backgroundColor:
                selectedContainer === null
                  ? theme.primarySurface
                  : theme.backgroundElement,
              borderColor: selectedContainer === null ? theme.primarySurface : "transparent",
            },
          ]}
        >
          <Ban
            size={24}
            color={selectedContainer === null ? theme.primaryForeground : theme.muted}
            strokeWidth={1.5}
          />
          <Text
            style={[
              styles.chipLabel,
              { color: selectedContainer === null ? theme.primaryForeground : theme.textSecondary },
            ]}>
            Không có
          </Text>
          <Text
            style={[
              styles.chipSubtitle,
              { color: selectedContainer === null ? theme.primaryForeground : theme.muted },
            ]}>
            Cầm tay
          </Text>
        </TouchableOpacity>
        {CONTAINER_KEYS.map((c) => {
          const container = CONTAINERS.find((x) => x.key === c);
          if (!container) return null;
          const active = c === selectedContainer?.key;
          const IconComponent = container.icon;
          return (
            <TouchableOpacity
              key={c}
              onPress={() => onSelectContainer(container)}
              activeOpacity={0.75}
              style={[
                styles.chip,
                {
                  backgroundColor: active
                    ? theme.primarySurface
                    : theme.backgroundElement,
                  borderColor: active ? theme.primarySurface : "transparent",
                },
              ]}
            >
              <IconComponent size={24} color={active ? theme.primaryForeground : theme.muted} strokeWidth={1.5} />
              <Text
                style={[
                  styles.chipLabel,
                  { color: active ? theme.primaryForeground : theme.textSecondary },
                ]}>
                {container.label}
              </Text>
              <Text
                style={[
                  styles.chipSubtitle,
                  { color: active ? theme.primaryForeground : theme.muted },
                ]}>
                {container.subtitle}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  containerRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 2,
  },
  chip: {
    paddingHorizontal: 12,
    minWidth: 72,
    flexDirection: "column",
    alignItems: "center",
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "transparent",
    gap: 3,
  },
  chipLabel: {
    fontSize: 11,
    fontFamily: APP_FONT_FAMILY.semibold,
  },
  chipSubtitle: {
    fontSize: 9,
    fontFamily: APP_FONT_FAMILY.medium,
  },
});
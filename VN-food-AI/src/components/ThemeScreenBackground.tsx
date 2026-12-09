import { useAppTheme } from "@/providers/AppThemeProvider";
import { Image } from "expo-image";

const BACKGROUND_IMAGES = {
  home: {
    light: require("@/assets/images/light-bg.png"),
    dark: require("@/assets/images/dark-bg.png"),
  },
  analytics: {
    light: require("@/assets/images/light-bg.png"),
    dark: require("@/assets/images/dark-bg.png"),
  },
  diary: {
    light: require("@/assets/images/light-bg.png"),
    dark: require("@/assets/images/dark-bg.png"),
  },
  profile: {
    light: require("@/assets/images/light-bg.png"),
    dark: require("@/assets/images/dark-bg.png"),
  },
} as const;

type ThemeScreen = keyof typeof BACKGROUND_IMAGES;

export function ThemeScreenBackground({ screen }: { screen: ThemeScreen }) {
  const { themeId } = useAppTheme();

  return (
    <Image
      source={BACKGROUND_IMAGES[screen][themeId]}
      contentFit="cover"
      transition={250}
      pointerEvents="none"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
      }}
    />
  );
}

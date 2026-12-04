import { useAppTheme } from "@/providers/AppThemeProvider";
import { Image } from "expo-image";

const BACKGROUND_IMAGES = {
  home: {
    light: require("@/assets/images/bg-light-1.png"),
    dark: require("@/assets/images/bg-dark-1.png"),
  },
  analytics: {
    light: require("@/assets/images/bg-light-1.png"),
    dark: require("@/assets/images/bg-dark-1.png"),
  },
  diary: {
    light: require("@/assets/images/bg-light-2.png"),
    dark: require("@/assets/images/bg-dark-2.png"),
  },
  profile: {
    light: require("@/assets/images/bg-light-3.png"),
    dark: require("@/assets/images/bg-dark-3.png"),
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

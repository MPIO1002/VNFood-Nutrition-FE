import { Image } from "expo-image";
import { useAppTheme } from "@/providers/AppThemeProvider";

const BACKGROUND_IMAGES = {
  home: {
    light: require("@/assets/images/background_lightmode_4.png"),
    dark: require("@/assets/images/background_darkmode_4.png"),
  },
  analytics: {
    light: require("@/assets/images/background_lightmode_2.png"),
    dark: require("@/assets/images/background_darkmode_2.png"),
  },
  diary: {
    light: require("@/assets/images/background_lightmode_1.png"),
    dark: require("@/assets/images/background_darkmode_1.png"),
  },
  profile: {
    light: require("@/assets/images/background_lightmode_3.png"),
    dark: require("@/assets/images/background_darkmode_3.png"),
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

import "../global.css";

import {
  Montserrat_400Regular,
  Montserrat_500Medium,
  Montserrat_600SemiBold,
  Montserrat_700Bold,
  useFonts,
} from "@expo-google-fonts/montserrat";
import {
  Lora_400Regular,
  Lora_500Medium,
  Lora_600SemiBold,
  Lora_700Bold,
} from "@expo-google-fonts/lora";
import {
  BeVietnamPro_400Regular,
  BeVietnamPro_500Medium,
  BeVietnamPro_600SemiBold,
  BeVietnamPro_700Bold,
} from "@expo-google-fonts/be-vietnam-pro";
import { PortalHost } from "@rn-primitives/portal";
import { DefaultTheme, Stack, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useMemo, useState } from "react";
import { LogBox } from "react-native";

import LoadingScreen from "@/components/LoadingScreen";
import { AuthProvider, useAuthContext } from "@/features/auth";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { AppThemeProvider, useAppTheme } from "@/providers/AppThemeProvider";

// REMINDER: Kill this if u want log show on u app
LogBox.ignoreAllLogs();
SplashScreen.preventAutoHideAsync();

const AppScreens = () => {
  const { isAuthenticated, isLoading } = useAuthContext();

  return (
    <>
      <Stack screenOptions={{ headerShown: false, animation: "fade" }}>
        <Stack.Protected guard={isAuthenticated}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="scan"
            options={{ animation: "slide_from_bottom" }}
          />
          <Stack.Screen
            name="meal_detail"
            options={{ animation: "simple_push" }}
          />
          <Stack.Screen
            name="register"
            options={{ animation: "slide_from_right" }}
          />
        </Stack.Protected>
        <Stack.Protected guard={!isAuthenticated} redirectTo={"/home"}>
          <Stack.Screen name="index" />
        </Stack.Protected>
      </Stack>
      <LoadingScreen show={isLoading} />
    </>
  );
};

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    Montserrat_500Medium,
    Montserrat_600SemiBold,
    Montserrat_700Bold,
    Lora_400Regular,
    Lora_500Medium,
    Lora_600SemiBold,
    Lora_700Bold,
    BeVietnamPro_400Regular,
    BeVietnamPro_500Medium,
    BeVietnamPro_600SemiBold,
    BeVietnamPro_700Bold,
  });

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppThemeProvider>
        <AppProviders />
      </AppThemeProvider>
    </GestureHandlerRootView>
  );
}

function AppProviders() {
  const { colors, isReady, themeId } = useAppTheme();
  const [queryClient] = useState(() => new QueryClient());
  const navigationTheme = useMemo(
    () => ({
      ...DefaultTheme,
      colors: {
        ...DefaultTheme.colors,
        primary: colors.accent,
        background: colors.background,
        card: colors.card,
        text: colors.text,
        border: colors.border,
        notification: colors.macroFat,
      },
    }),
    [colors],
  );

  useEffect(() => {
    if (isReady) {
      void SplashScreen.hideAsync().catch((error) => {
        console.error("Unable to hide the splash screen.", error);
      });
    }
  }, [isReady]);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ThemeProvider value={navigationTheme}>
          <StatusBar style={themeId === "dark" ? "light" : "dark"} />
          <AppScreens />
          <PortalHost />
        </ThemeProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

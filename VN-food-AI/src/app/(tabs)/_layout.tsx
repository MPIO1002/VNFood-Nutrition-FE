import { AppHeader } from "@/components/AppHeader";
import { ThemeScreenBackground } from "@/components/ThemeScreenBackground";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useAuthContext } from "@/features/auth";
import { useProfileQuery } from "@/features/profile";
import { useTheme } from "@/hooks/use-theme";
import { router, Tabs, usePathname } from "expo-router";
import { BottomTabBarProps } from "expo-router/build/layouts/TabsClient.js";
import {
  Book,
  ScanText,
  TrendingUp,
  UserCircle,
  UtensilsCrossed,
} from "lucide-react-native";
import { useState } from "react";
import { Platform, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PressScale } from "../../components/PressScale";

function navigateToTab(routeName: string) {
  switch (routeName) {
    case "analytics":
      router.navigate("/(tabs)/analytics");
      break;
    case "scan":
      router.navigate("/scan");
      break;
    case "diary":
      router.navigate("/(tabs)/diary");
      break;
    case "profile":
      router.navigate("/(tabs)/profile");
      break;
    default:
      router.navigate("/(tabs)/home");
  }
}

function CustomTabBar({ state, descriptors }: BottomTabBarProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const focusedKey = state.routes[state.index].key;
  const routes = state.routes.toSpliced(2, 0, {
    key: "scan",
    name: "scan",
  } as (typeof state.routes)[number]);

  return (
    <View
      className="absolute bottom-0 w-full flex-row bg-canvas-white border-t border-zinc-200 shadow-sm"
      style={{
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        paddingBottom: Platform.OS === "ios" ? Math.max(insets.bottom, 12) : 12,
        paddingTop: 12,
      }}>
      {routes.map((route) => {
        const isFocused = focusedKey === route.key;

        const onPress = () => {
          if (!isFocused) {
            navigateToTab(route.name);
          }
        };

        // Configuration based on route name
        let Icon = Book;
        let label = "Trang chủ";

        if (route.name === "analytics") {
          Icon = TrendingUp;
          label = "Phân tích";
        } else if (route.name === "scan") {
          Icon = ScanText;
          label = "Quét AI";
        } else if (route.name === "diary") {
          Icon = UtensilsCrossed;
          label = "Nhật ký";
        } else if (route.name === "profile") {
          Icon = UserCircle;
          label = "Cá nhân";
        }

        const color = isFocused ? theme.primarySurface : theme.muted;

        // Special FAB layout for scan tab
        if (route.name === "scan") {
          return (
            <View key={route.key} className="flex-1 items-center justify-start">
              <PressScale onPress={onPress} toValue={0.95}>
                <View className="items-center -mt-8">
                  <View
                    className="w-[60px] h-[60px] rounded-full bg-charcoal-action items-center justify-center border-4 border-canvas-white shadow-lg"
                    style={{
                      shadowColor: theme.text,
                      shadowOffset: { width: 0, height: 4 },
                      shadowOpacity: 0.15,
                      shadowRadius: 12,
                      elevation: 8,
                    }}>
                    <Icon size={26} color="#FFFFFF" />
                  </View>
                  <Text className="font-montserrat-semibold text-[11px] text-charcoal-pure mt-1">
                    {label}
                  </Text>
                </View>
              </PressScale>
            </View>
          );
        }

        const { options } = descriptors[route.key];
        return (
          <Pressable
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            onPress={onPress}
            className="flex-1 items-center justify-center gap-1.5 pt-1">
            <Icon size={24} color={color} strokeWidth={isFocused ? 2.5 : 2} />
            <Text
              className={`font-montserrat text-[10px] ${isFocused ? "font-montserrat-semibold text-charcoal-pure" : "text-zinc-500"}`}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function TabsLayout() {
  const [isShowLogOutAlert, setIsShowLogOutAlert] = useState(false);
  const { logOut } = useAuthContext();
  const profileQuery = useProfileQuery();
  const pathname = usePathname();
  const pageTitle = pathname.endsWith("/analytics")
    ? "Phân tích"
    : pathname.endsWith("/diary")
      ? "Nhật ký"
      : pathname.endsWith("/profile")
        ? "Cá nhân"
        : "Trang chủ";
  const backgroundScreen = pathname.endsWith("/analytics")
    ? "analytics"
    : pathname.endsWith("/diary")
      ? "diary"
      : pathname.endsWith("/profile")
        ? "profile"
        : "home";
  const onLogout = async () => {
    setIsShowLogOutAlert(false);
    await logOut();
  };

  return (
    <View className="w-full h-full">
      <ThemeScreenBackground screen={backgroundScreen} />
      <AppHeader
        pageTitle={pageTitle}
        avatarUri={profileQuery?.data?.avatar_url}
        onSettingsPress={() =>
          router.navigate("/(tabs)/profile")
        }
        onLogoutPress={() => setIsShowLogOutAlert(true)}
      />
      <Tabs
        tabBar={(props) => <CustomTabBar {...props} />}
        screenOptions={{
          headerShown: false,
          animation: "shift",
          // Bottom tabs paint an opaque `colors.background` behind each scene,
          // which hides the ThemeScreenBackground image. Keep scenes
          // transparent so the themed background stays visible.
          sceneStyle: { backgroundColor: "transparent" },
        }}>
        <Tabs.Screen name="home" />
        <Tabs.Screen name="analytics" />
        <Tabs.Screen name="diary" />
        <Tabs.Screen name="profile" />
      </Tabs>
      <AlertDialog open={isShowLogOutAlert}>
        <AlertDialogContent className="bg-canvas-white">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-montserrat-bold">
              Đăng xuất
            </AlertDialogTitle>
            <AlertDialogDescription className="font-montserrat">
              Bạn có chắc chắn muốn đăng xuất ?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-row justify-end">
            <AlertDialogAction
              className="bg-charcoal-action"
              onPress={() => onLogout()}>
              <Text className="font-montserrat text-white">Đăng xuất</Text>
            </AlertDialogAction>
            <AlertDialogCancel
              className="border-0"
              onPress={() => setIsShowLogOutAlert(false)}>
              <Text className="font-montserrat text-charcoal-pure">Hủy</Text>
            </AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </View>
  );
}

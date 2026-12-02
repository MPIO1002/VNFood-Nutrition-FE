import { Image } from "expo-image";
import { Bell, LogOut, Settings, UserRoundIcon } from "lucide-react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/hooks/use-theme";

type AppHeaderProps = {
  pageTitle: string;
  avatarUri?: string | null;
  onAvatarPress?: () => void;
  onSettingsPress?: () => void;
  onLogoutPress?: () => void;
};

export function AppHeader({
  pageTitle,
  avatarUri,
  onAvatarPress,
  onSettingsPress,
  onLogoutPress,
}: AppHeaderProps) {
  const theme = useTheme();
  const hasMenu = Boolean(onSettingsPress || onLogoutPress);
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <SafeAreaView
      edges={["top"]}
      className="z-20 border-b border-border-hairline bg-surface/90">
      <View className="relative h-16 flex-row items-center justify-between px-4">
        <View className="flex-row items-center gap-2">
          <Image
            source={require("../../assets/images/logo.png")}
            style={{ width: 32, height: 32 }}
            contentFit="contain"
          />
          <View>
            <Text className="font-montserrat-bold text-xl leading-6 tracking-tight text-charcoal-pure">
              CaloViet
            </Text>
            <Text className="font-montserrat-medium text-xs tracking-wide text-zinc-500">
              {pageTitle}
            </Text>
          </View>
        </View>
        <View className="flex-row items-center gap-2">
          <Pressable
            className="h-10 w-10 items-center justify-center rounded-full"
            accessibilityLabel="Thông báo">
            <Bell size={22} color={theme.muted} />
          </Pressable>
          <Pressable
            className="h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-brand-background"
            accessibilityLabel="Mở tài khoản"
            onPress={() => {
              if (hasMenu) setMenuOpen((open) => !open);
              onAvatarPress?.();
            }}>
            {avatarUri ? (
              <Image
                source={{ uri: avatarUri }}
                style={{ width: "100%", height: "100%" }}
                contentFit="cover"
              />
            ) : (
              <View className="h-full w-full items-center justify-center rounded-full bg-zinc-300">
                <UserRoundIcon size={20} color={theme.muted} />
              </View>
            )}
          </Pressable>
        </View>
        {hasMenu && menuOpen && (
          <View
            className="absolute right-4 top-[58px] w-44 rounded-2xl border border-zinc-100 bg-canvas-white p-1.5"
            style={{
              elevation: 8,
              shadowColor: theme.text,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.12,
              shadowRadius: 12,
            }}>
            <Pressable
              className="flex-row items-center gap-3 rounded-xl px-3 py-3"
              onPress={() => {
                setMenuOpen(false);
                onSettingsPress?.();
              }}>
              <Settings size={17} color={theme.muted} />
              <Text className="font-montserrat-medium text-sm text-charcoal-pure">
                Cài đặt
              </Text>
            </Pressable>
            <Pressable
              className="flex-row items-center gap-3 rounded-xl px-3 py-3"
              onPress={onLogoutPress}>
              <LogOut size={17} color="#E11D48" />
              <Text className="font-montserrat-medium text-sm text-rose-600">
                Đăng xuất
              </Text>
            </Pressable>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

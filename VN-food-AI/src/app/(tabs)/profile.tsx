import { RefreshableScrollView } from "@/components/RefreshableScrollView";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useAuthContext } from "@/features/auth";
import { ProfileContent } from "@/features/profile/components/ProfileContent";
import { ProfileSkeleton } from "@/features/profile/components/skeleton";
import { ThemePreferenceCard } from "@/features/profile/components/ThemePreferenceCard";
import { useTheme } from "@/hooks/use-theme";
import { useProfileQuery } from "@/features/profile/hooks/profile.queries";
import { router } from "expo-router";
import { AlertCircle, UserRound } from "lucide-react-native";
import { useState } from "react";
import {
    Pressable,
    Text,
    View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const theme = useTheme();
  const [isShowAlert, setIsShowAlert] = useState(false);
  const [alertContent, setAlertContent] = useState({
    title: "",
    description: "",
  });

  const showAlert = (title: string, description: string) => {
    setIsShowAlert(true);
    setAlertContent({
      title: title,
      description: description,
    });
  };

  const { isAuthenticated, isLoading: authLoading } = useAuthContext();
  const profileQuery = useProfileQuery();

  if (authLoading || profileQuery.isLoading) {
    return (
      <RefreshableScrollView
        className="flex-1 bg-transparent"
        contentContainerStyle={{ padding: 14, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}>
        <ProfileSkeleton />
      </RefreshableScrollView>
    );
  }
  if (!isAuthenticated) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-transparent px-6">
        <UserRound size={42} color={theme.muted} />
        <Text className="mt-4 font-montserrat-semibold text-lg text-charcoal-pure">
          Chưa đăng nhập
        </Text>
        <Text className="mt-2 text-center font-montserrat text-xs leading-5 text-zinc-500">
          Đăng nhập để xem hồ sơ và theo dõi chỉ số dinh dưỡng.
        </Text>
        <Pressable
          className="mt-5 rounded-xl bg-charcoal-action px-6 py-3"
          onPress={() => router.replace("/")}>
          <Text className="font-montserrat-semibold text-sm text-white">
            Đăng nhập ngay
          </Text>
        </Pressable>
      </SafeAreaView>
    );
  }
  if (profileQuery.isError || !profileQuery.data) {
    return (
      <SafeAreaView className="flex-1 bg-transparent">
        <RefreshableScrollView
          className="flex-1"
          contentContainerStyle={{
            flexGrow: 1,
            alignItems: "center",
            justifyContent: "center",
            paddingHorizontal: 24,
          }}>
          <AlertCircle size={36} color="#E11D48" />
          <Text className="mt-3 text-center font-montserrat text-sm text-charcoal-pure">
            Không thể tải hồ sơ.
          </Text>
          <Pressable
            className="mt-4 rounded-xl bg-charcoal-action px-5 py-3"
            onPress={() => profileQuery.refetch()}>
            <Text className="font-montserrat-semibold text-sm text-white">
              Thử lại
            </Text>
          </Pressable>
        </RefreshableScrollView>
      </SafeAreaView>
    );
  }

  return (
    <View className="flex-1 bg-transparent">
      <RefreshableScrollView
        contentContainerStyle={{ padding: 14, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}>
        <ThemePreferenceCard />
        <ProfileContent
          key={profileQuery.data.updated_at}
          profile={profileQuery.data}
          onShowAlert={showAlert}
        />
      </RefreshableScrollView>
      <AlertDialog open={isShowAlert}>
        <AlertDialogContent className="bg-canvas-white">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-montserrat-bold">
              {alertContent.title}
            </AlertDialogTitle>
            <AlertDialogDescription className="font-montserrat">
              {alertContent.description}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction
              className="bg-charcoal-action"
              onPress={() => setIsShowAlert(false)}>
              <Text className="font-montserrat text-white">Xác nhận</Text>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </View>
  );
}

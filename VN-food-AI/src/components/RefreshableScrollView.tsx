import { useQueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";
import {
    RefreshControl,
    ScrollView,
    type ScrollViewProps,
} from "react-native";
import { useTheme } from "@/hooks/use-theme";

type RefreshableScrollViewProps = Omit<ScrollViewProps, "refreshControl">;

export function RefreshableScrollView(props: RefreshableScrollViewProps) {
  const theme = useTheme();
  const queryClient = useQueryClient();
  const [refreshing, setRefreshing] = useState(false);
  const refreshInProgress = useRef(false);

  const refresh = async () => {
    if (refreshInProgress.current) return;
    refreshInProgress.current = true;
    setRefreshing(true);
    try {
      await queryClient.refetchQueries({ type: "active" });
    } finally {
      refreshInProgress.current = false;
      setRefreshing(false);
    }
  };

  return (
    <ScrollView
      {...props}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => void refresh()}
          tintColor={theme.primarySurface}
          colors={[theme.primarySurface]}
        />
      }
    />
  );
}
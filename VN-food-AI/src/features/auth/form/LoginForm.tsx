import { HTTPValidationError, LoginRequest } from "@/api/generated/model";
import { ErrorType } from "@/api/mutator/axios-instance";
import { sessionState } from "@/api/session/session";
import ErrorBadge from "@/components/form/ErrorBadge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  ArrowRight,
  CheckSquare,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Square,
} from "lucide-react-native";
import { useEffect, useState } from "react";
import { Controller, FormProvider } from "react-hook-form";
import {
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useLoginForm } from "./hooks/useLoginForm";
import { useTheme } from "@/hooks/use-theme";

export default function LoginForm() {
  const theme = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  const [isRememberMe, setIsRememberMe] = useState(sessionState.rememberMe);
  const [error, setError] = useState<ErrorType<HTTPValidationError> | null>(
    null,
  );

  const { form, isSubmitting, onSubmit: logIn } = useLoginForm();
  const formErrors = form.formState.errors;

  useEffect(() => {
    sessionState.rememberMe = isRememberMe;
  }, [isRememberMe]);

  const onSubmit = (data: LoginRequest) => {
    logIn({
      data,
      options: {
        onError: (e) => setError(e),
      },
    });
  };

  return (
    <View>
      <FormProvider {...form}>
        <View className="bg-canvas-white rounded-[24px] p-5 shadow-sm border border-zinc-100 mb-6">
          <View className="mb-4">
            <Text className="font-montserrat-bold text-[10px] text-zinc-700 tracking-wider mb-2 uppercase">
              Email
            </Text>
            <View className="flex-row items-center bg-zinc-100 rounded-xl px-4 h-12">
              <Mail size={18} color={theme.muted} />
              <Controller
                name="email"
                render={({ field }) => (
                  <TextInput
                    className="flex-1 ml-3 font-montserrat text-[14px] text-charcoal-pure"
                    placeholder="caloviet@example.com"
                    placeholderTextColor={theme.muted}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={field.value}
                    onChangeText={field.onChange}
                  />
                )}
              />
            </View>
            {formErrors.email && (
              <ErrorBadge msg={formErrors.email?.message}></ErrorBadge>
            )}
          </View>

          <View className="mb-4">
            <Text className="font-montserrat-bold text-[10px] text-zinc-700 tracking-wider mb-2 uppercase">
              Mật khẩu
            </Text>
            <View className="flex-row items-center bg-zinc-100 rounded-xl px-4 h-12">
              <Lock size={18} color={theme.muted} />
              <Controller
                name="password"
                render={({ field }) => (
                  <TextInput
                    className="flex-1 ml-3 font-montserrat text-[14px] text-charcoal-pure"
                    placeholder="••••••••"
                    placeholderTextColor={theme.muted}
                    secureTextEntry={!showPassword}
                    value={field.value}
                    onChangeText={field.onChange}
                  />
                )}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                {showPassword ? (
                  <Eye size={18} color={theme.muted} />
                ) : (
                  <EyeOff size={18} color={theme.muted} />
                )}
              </TouchableOpacity>
            </View>
            {formErrors.password && (
              <ErrorBadge msg={formErrors.password?.message}></ErrorBadge>
            )}
          </View>

          <View className="flex-row items-center justify-between mb-6 mt-1">
            <TouchableOpacity
              className="flex-row items-center gap-2"
              onPress={() => setIsRememberMe(!isRememberMe)}>
              {isRememberMe ? (
                <CheckSquare size={16} color={theme.text} />
              ) : (
                <Square size={16} color={theme.muted} />
              )}
              <Text className="font-montserrat text-[13px] text-zinc-500">
                Ghi nhớ đăng nhập
              </Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text className="font-montserrat-semibold text-[13px] text-charcoal-pure">
                Quên mật khẩu?
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            className="bg-brand-action rounded-xl h-14 flex-row items-center justify-center gap-2"
            disabled={isSubmitting}
            activeOpacity={0.8}
            onPress={() => form.handleSubmit(onSubmit)()}>
            {isSubmitting ? (
              <ActivityIndicator size="small" color={theme.primaryForeground} />
            ) : (
              <>
                <Text className="font-montserrat-bold text-[15px] text-primary-foreground">
                  Đăng nhập ngay
                </Text>
                <ArrowRight size={18} color={theme.primaryForeground} />
              </>
            )}
          </TouchableOpacity>
        </View>
      </FormProvider>
      <AlertDialog open={!!error}>
        <AlertDialogContent className="bg-canvas-white">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-montserrat-bold">
              Đăng nhập không thành công
            </AlertDialogTitle>
            <AlertDialogDescription className="font-montserrat">
              {typeof error?.response?.data?.detail === "string"
                ? error.response.data.detail
                : error?.message === "Network Error" ||
                    error?.code === "ECONNABORTED"
                  ? "Không thể kết nối đến máy chủ. Hãy kiểm tra backend đang chạy và địa chỉ EXPO_PUBLIC_API_URL."
                  : "Đã có lỗi xảy ra. Vui lòng thử lại"}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onPress={() => setError(null)}>
              <Text className="font-montserrat">Xác nhận</Text>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </View>
  );
}

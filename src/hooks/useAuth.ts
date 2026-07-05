import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { authApi, ApiError } from "@/lib/api/auth";
import { useAuthStore } from "@/stores/userStore";
import { showToast } from "@/lib/toast";
import type {
  LoginFormData,
  RegisterFormData,
  ForgotPasswordFormData,
  ResetPasswordFormData,
} from "@/schemas/auth";

const errMsg = (e: unknown) =>
  e instanceof ApiError ? e.message : "Có lỗi xảy ra, vui lòng thử lại";

// ── Mutations ────────────────────────────────────────────────

export function useLogin() {
  const router = useRouter();
  const setUser = useAuthStore((s) => s.setUser);
  return useMutation({
    mutationFn: (data: LoginFormData) => authApi.login(data),
    onSuccess: (res) => {
      setUser(res.user, res.accessToken);
      showToast.success("Đăng nhập thành công", `Chào mừng ${res.user.fullName}!`);
      const isStaff = res.user.role === "admin" || res.user.role === "teacher";
      router.push(isStaff ? "/admin" : "/");
    },
    onError: (e) => showToast.error(errMsg(e)),
  });
}

export function useRegister() {
  const router = useRouter();
  return useMutation({
    mutationFn: (data: RegisterFormData) => authApi.register(data),
    onSuccess: () => {
      showToast.success("Đăng ký thành công", "Hãy đăng nhập để bắt đầu học.");
      router.push("/auth/login");
    },
    onError: (e) => showToast.error(errMsg(e)),
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: (data: ForgotPasswordFormData) => authApi.forgotPassword(data),
    onError: (e) => showToast.error(errMsg(e)),
  });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: (data: ResetPasswordFormData) => authApi.resetPassword(data),
    onError: (e) => showToast.error(errMsg(e)),
  });
}

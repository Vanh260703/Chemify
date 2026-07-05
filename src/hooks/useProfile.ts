import { useMutation } from "@tanstack/react-query";
import { profileApi } from "@/lib/api/profile";
import { ApiError } from "@/lib/api/auth";
import { useAuthStore } from "@/stores/userStore";
import { showToast } from "@/lib/toast";
import type { UpdateProfileFormData } from "@/schemas/profile";

const errMsg = (e: unknown) =>
  e instanceof ApiError ? e.message : "Có lỗi xảy ra, vui lòng thử lại";

/** Cập nhật hồ sơ; ghi lại user vào store, gọi onDone (thoát chế độ sửa) khi xong */
export function useUpdateProfile(onDone?: () => void) {
  const user = useAuthStore((s) => s.user);
  const accessToken = useAuthStore((s) => s.accessToken);
  const setUser = useAuthStore((s) => s.setUser);

  return useMutation({
    mutationFn: (data: UpdateProfileFormData) => {
      if (!user) throw new ApiError("Bạn chưa đăng nhập", 401);
      return profileApi.updateProfile(user.id, data);
    },
    onSuccess: (res) => {
      setUser(res.user, accessToken ?? ""); // giữ nguyên token hiện tại
      showToast.success("Đã cập nhật thông tin");
      onDone?.();
    },
    onError: (e) => showToast.error(errMsg(e)),
  });
}

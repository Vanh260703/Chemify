import type { User } from "@/types/user";
import type { UpdateProfileFormData } from "@/schemas/profile";
import { ApiError } from "@/lib/api/auth";

/**
 * API hồ sơ — gọi tới Next API route (app/api/profile).
 * Mock chạy server-side; khi có BE thật chỉ cần đổi URL (chữ ký hàm giữ nguyên).
 * userId đi kèm để route mock biết cập nhật ai (BE thật sẽ lấy từ access token).
 */
export const profileApi = {
  updateProfile: async (userId: string, data: UpdateProfileFormData): Promise<{ user: User }> => {
    const res = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, ...data }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new ApiError(json?.message ?? "Có lỗi xảy ra, vui lòng thử lại", res.status);
    }
    return json as { user: User };
  },
};

import { z } from "zod";

// Cập nhật hồ sơ cá nhân (học sinh tự sửa) — email khoá cứng, không cho đổi ở đây
export const updateProfileSchema = z.object({
  fullName: z.string().min(2, "Vui lòng nhập họ tên"),
  phone: z
    .string()
    .regex(/^0\d{9}$/, "Số điện thoại không hợp lệ")
    .optional()
    .or(z.literal("")),
  facebook: z
    .string()
    .url("Link Facebook không hợp lệ (bắt đầu bằng https://)")
    .optional()
    .or(z.literal("")),
});
export type UpdateProfileFormData = z.infer<typeof updateProfileSchema>;

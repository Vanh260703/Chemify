import { z } from "zod";

/**
 * Form admin tạo nhân sự (trợ giảng).
 * KHÔNG có mật khẩu: ✅ đã chốt với khách — hệ thống cấp USERNAME (gv001…) + mật khẩu,
 * gửi về email cá nhân; trợ giảng đăng nhập bằng username, email chỉ để liên hệ.
 */
export const createStaffSchema = z.object({
  fullName: z.string().min(2, "Vui lòng nhập họ tên"),
  email: z.string().email("Email không hợp lệ"),
  phone: z
    .string()
    .regex(/^0\d{9}$/, "Số điện thoại không hợp lệ")
    .optional()
    .or(z.literal("")),
});

export type CreateStaffFormData = z.infer<typeof createStaffSchema>;

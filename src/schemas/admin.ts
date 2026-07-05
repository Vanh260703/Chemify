import { z } from "zod";

/**
 * Form admin tạo nhân sự (trợ giảng).
 * KHÔNG có mật khẩu: dự kiến BE tạo tài khoản giảng dạy + mật khẩu rồi gửi qua email liên hệ.
 * (Cách đăng nhập của trợ giảng — username riêng hay email — còn CHỜ CHỐT với khách.)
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

import { z } from "zod";

// Đăng nhập — identifier nhận email (học sinh/admin) HOẶC username (trợ giảng, vd gv001)
export const loginSchema = z.object({
  identifier: z.string().min(1, "Nhập email hoặc tên đăng nhập"),
  password: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
});
export type LoginFormData = z.infer<typeof loginSchema>;

// Đăng ký
export const registerSchema = z
  .object({
    fullName: z.string().min(2, "Vui lòng nhập họ tên"),
    email: z.string().email("Email không hợp lệ"),
    phone: z
      .string()
      .regex(/^0\d{9}$/, "Số điện thoại không hợp lệ")
      .optional()
      .or(z.literal("")),
    password: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Mật khẩu nhập lại không khớp",
    path: ["confirmPassword"],
  });
export type RegisterFormData = z.infer<typeof registerSchema>;

// Quên mật khẩu
export const forgotPasswordSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
});
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

// Đặt lại mật khẩu
export const resetPasswordSchema = z
  .object({
    password: z.string().min(6, "Mật khẩu tối thiểu 6 ký tự"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Mật khẩu nhập lại không khớp",
    path: ["confirmPassword"],
  });
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

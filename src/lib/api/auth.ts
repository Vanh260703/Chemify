import type { User } from "@/types/user";
import type {
  LoginFormData,
  RegisterFormData,
  ForgotPasswordFormData,
  ResetPasswordFormData,
} from "@/schemas/auth";

export interface AuthResult {
  user: User;
  accessToken: string;
}

/** Lỗi nghiệp vụ — message tiếng Việt từ server để hiển thị cho người dùng */
export class ApiError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

/** Gọi 1 route POST, ném ApiError với message từ server nếu thất bại */
async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(json?.message ?? "Có lỗi xảy ra, vui lòng thử lại", res.status);
  }
  return json as T;
}

/**
 * API auth — gọi tới Next API routes (app/api/auth/*).
 * Hiện route dùng mock-db chạy server-side; khi có BE thật chỉ cần đổi URL.
 *
 * Tài khoản demo: hocsinh@demo.com / admin@demo.com / gv001 (trợ giảng) — mật khẩu: 123456
 */
export const authApi = {
  login: (data: LoginFormData) => post<AuthResult>("/api/auth/login", data),
  register: (data: RegisterFormData) => post<AuthResult>("/api/auth/register", data),
  forgotPassword: (data: ForgotPasswordFormData) =>
    post<{ sent: true }>("/api/auth/forgot-password", data),
  resetPassword: (data: ResetPasswordFormData) =>
    post<{ ok: true }>("/api/auth/reset-password", data),
};

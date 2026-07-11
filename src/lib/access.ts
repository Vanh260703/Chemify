import type { User } from "@/types/user";

/** Tài khoản nội bộ: admin (chủ) hoặc teacher (trợ giảng) */
export function isStaff(user?: User | null): boolean {
  return user?.role === "admin" || user?.role === "teacher";
}

/**
 * Được xem toàn bộ nội dung 1 khoá:
 * - staff (admin/teacher): xem để quản lý — KHÔNG cần mua, lượt xem VÔ HẠN
 * - học sinh: phải đã mua (có enrollment)
 */
export function canAccessCourse(user: User | null | undefined, courseId: string): boolean {
  return isStaff(user) || !!user?.enrollments?.some((e) => e.courseId === courseId);
}

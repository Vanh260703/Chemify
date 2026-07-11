import type { ID, ISODate } from "./common";

// student = học sinh · teacher = trợ giảng/staff · admin = chủ (toàn quyền)
export type UserRole = "student" | "teacher" | "admin";

/** Một lần ghi danh (mua) khoá học */
export interface Enrollment {
  courseId: ID;
  enrolledAt: ISODate;
  orderId: ID;
}

/** User phía FE — KHÔNG chứa password */
export interface User {
  id: ID;
  email: string;
  /** Tên đăng nhập riêng — CHỈ trợ giảng có (vd "gv001"); học sinh/admin đăng nhập bằng email */
  username?: string;
  fullName: string;
  phone?: string;
  facebook?: string; // link trang Facebook cá nhân (tuỳ chọn)
  role: UserRole;
  avatar?: string;
  googleId?: string;
  enrollments?: Enrollment[];
  createdAt?: ISODate;
  updatedAt?: ISODate;
}

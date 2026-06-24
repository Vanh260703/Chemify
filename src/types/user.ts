import type { ID, ISODate } from "./common";

export type UserRole = "student" | "admin";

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
  fullName: string;
  phone?: string;
  role: UserRole;
  avatar?: string;
  googleId?: string;
  enrollments?: Enrollment[];
  createdAt?: ISODate;
  updatedAt?: ISODate;
}

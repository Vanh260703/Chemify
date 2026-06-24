import type { User } from "@/types/user";

/** Độ trễ giả lập cho mock API (ms) */
const MOCK_LATENCY = 700;
export const delay = (ms = MOCK_LATENCY) => new Promise((r) => setTimeout(r, ms));

/** Bản ghi nội bộ có password — CHỈ dùng cho mock, không lộ ra FE */
interface UserRecord extends User {
  password: string;
}

const users: UserRecord[] = [
  {
    id: "u_student",
    fullName: "Học sinh Demo",
    email: "hocsinh@demo.com",
    phone: "0901234567",
    role: "student",
    password: "123456",
  },
  {
    id: "u_admin",
    fullName: "Giáo viên Demo",
    email: "admin@demo.com",
    phone: "0900000000",
    role: "admin",
    password: "123456",
  },
];

/** Bỏ password trước khi trả ra ngoài */
export function toPublicUser(u: UserRecord): User {
  return { id: u.id, fullName: u.fullName, email: u.email, phone: u.phone, role: u.role };
}

export const db = {
  users: {
    findByEmail: (email: string) =>
      users.find((u) => u.email.toLowerCase() === email.toLowerCase()),

    create: (data: { fullName: string; email: string; phone?: string; password: string }) => {
      const record: UserRecord = {
        id: "u_" + Math.random().toString(36).slice(2, 8),
        role: "student",
        ...data,
      };
      users.push(record);
      return record;
    },
  },
};

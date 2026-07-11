import { db } from "@/lib/mock-db";
import StaffManager from "@/components/admin/StaffManager";

export const dynamic = "force-dynamic";

export default function AdminStaffPage() {
  const staff = db.users.getStaff().map((s) => ({
    id: s.id,
    username: s.username,
    fullName: s.fullName,
    email: s.email,
    phone: s.phone,
    role: s.role,
    createdAt: s.createdAt,
  }));

  return <StaffManager staff={staff} />;
}

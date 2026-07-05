import { db } from "@/lib/mock-db";
import DashboardView from "@/components/admin/DashboardView";

export const dynamic = "force-dynamic";

export default function AdminDashboardPage() {
  const stats = db.admin.getStats();
  const recentOrders = db.orders
    .getAll()
    .slice(0, 5)
    .map((o) => ({
      id: o.id,
      orderCode: o.orderCode,
      studentName: db.users.findById(o.userId)?.fullName ?? "—",
      courseTitle: db.courses.getById(o.courseId)?.title ?? "—",
      amount: o.amount,
      status: o.status,
      createdAt: o.createdAt,
    }));

  return <DashboardView stats={stats} recentOrders={recentOrders} />;
}

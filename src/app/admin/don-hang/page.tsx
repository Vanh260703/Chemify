import { db } from "@/lib/mock-db";
import OrderTable from "@/components/admin/OrderTable";

export const dynamic = "force-dynamic";

export default function AdminOrdersPage() {
  const orders = db.orders.getAll().map((o) => {
    const u = db.users.findById(o.userId);
    return {
      id: o.id,
      orderCode: o.orderCode,
      studentName: u?.fullName ?? "—",
      studentEmail: u?.email ?? "—",
      courseTitle: db.courses.getById(o.courseId)?.title ?? "—",
      amount: o.amount,
      status: o.status,
      createdAt: o.createdAt,
    };
  });

  return <OrderTable orders={orders} />;
}

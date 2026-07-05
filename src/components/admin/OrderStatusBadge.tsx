import type { OrderStatus } from "@/types/order";

const MAP: Record<OrderStatus, { label: string; cls: string }> = {
  paid: { label: "Đã thanh toán", cls: "bg-brand/10 text-brand" },
  pending: { label: "Chờ thanh toán", cls: "bg-amber-100 text-amber-700" },
  failed: { label: "Thất bại", cls: "bg-red-100 text-red-600" },
  refunded: { label: "Đã hoàn tiền", cls: "bg-slate-100 text-slate-500" },
};

export default function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const { label, cls } = MAP[status];
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${cls}`}>
      {label}
    </span>
  );
}

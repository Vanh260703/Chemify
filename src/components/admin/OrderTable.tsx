"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2, Receipt } from "lucide-react";
import type { OrderStatus } from "@/types/order";
import OrderStatusBadge from "./OrderStatusBadge";
import { useConfirmOrder } from "@/hooks/useAdmin";
import { showToast } from "@/lib/toast";
import { formatPrice, formatDate } from "@/lib/format";

interface OrderRow {
  id: string;
  orderCode: string;
  studentName: string;
  studentEmail: string;
  courseTitle: string;
  amount: number;
  status: OrderStatus;
  createdAt?: string;
}

type Filter = "all" | "pending" | "paid";

const TABS: { key: Filter; label: string }[] = [
  { key: "all", label: "Tất cả" },
  { key: "pending", label: "Chờ thanh toán" },
  { key: "paid", label: "Đã thanh toán" },
];

export default function OrderTable({ orders }: { orders: OrderRow[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const confirm = useConfirmOrder();
  const router = useRouter();

  const filtered = orders.filter((o) => filter === "all" || o.status === filter);

  const handleConfirm = (id: string) => {
    setConfirmingId(id);
    confirm.mutate(id, {
      onSuccess: () => {
        showToast.success("Đã xác nhận thanh toán & cấp quyền học sinh");
        router.refresh();
      },
      onError: (err) => showToast.error(err.message),
      onSettled: () => setConfirmingId(null),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Đơn hàng</h1>
        <p className="mt-1 text-sm text-slate-500">
          Xác nhận thủ công các đơn chuyển khoản chưa khớp tự động.
        </p>
      </div>

      {/* Tabs lọc */}
      <div className="flex gap-2">
        {TABS.map((t) => {
          const count =
            t.key === "all" ? orders.length : orders.filter((o) => o.status === t.key).length;
          return (
            <button
              key={t.key}
              onClick={() => setFilter(t.key)}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition ${
                filter === t.key
                  ? "bg-brand text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {t.label}
              <span
                className={`rounded-md px-1.5 text-xs ${
                  filter === t.key ? "bg-white/20" : "bg-slate-100 text-slate-500"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wide text-slate-400">
                <th className="px-5 py-3 font-semibold">Mã đơn</th>
                <th className="px-5 py-3 font-semibold">Học sinh</th>
                <th className="px-5 py-3 font-semibold">Khoá học</th>
                <th className="px-5 py-3 font-semibold">Số tiền</th>
                <th className="px-5 py-3 font-semibold">Ngày tạo</th>
                <th className="px-5 py-3 font-semibold">Trạng thái</th>
                <th className="px-5 py-3 text-right font-semibold">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((o) => (
                <tr key={o.id} className="hover:bg-slate-50/60">
                  <td className="px-5 py-3 font-mono text-xs text-slate-500">{o.orderCode}</td>
                  <td className="px-5 py-3">
                    <p className="font-medium text-ink">{o.studentName}</p>
                    <p className="text-xs text-slate-400">{o.studentEmail}</p>
                  </td>
                  <td className="px-5 py-3 text-slate-600">{o.courseTitle}</td>
                  <td className="px-5 py-3 font-semibold text-ink">{formatPrice(o.amount)}</td>
                  <td className="px-5 py-3 text-slate-500">{formatDate(o.createdAt)}</td>
                  <td className="px-5 py-3">
                    <OrderStatusBadge status={o.status} />
                  </td>
                  <td className="px-5 py-3 text-right">
                    {o.status === "pending" ? (
                      <button
                        onClick={() => handleConfirm(o.id)}
                        disabled={confirmingId === o.id}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-dark disabled:opacity-60"
                      >
                        {confirmingId === o.id ? (
                          <Loader2 size={13} className="animate-spin" />
                        ) : (
                          <Check size={13} />
                        )}
                        Xác nhận
                      </button>
                    ) : (
                      <span className="text-xs text-slate-300">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center gap-2 py-12 text-slate-400">
            <Receipt size={28} />
            <p className="text-sm">Không có đơn hàng nào.</p>
          </div>
        )}
      </div>
    </div>
  );
}

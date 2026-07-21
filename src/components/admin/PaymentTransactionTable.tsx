"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDownCircle, ArrowUpCircle, Landmark, Wallet2 } from "lucide-react";
import type {
  PaymentDirection,
  PaymentTransactionStatus,
} from "@/types/payment-transaction";
import PaymentTransactionStatusBadge from "./PaymentTransactionStatusBadge";
import PaymentTransactionActionModal from "./PaymentTransactionActionModal";
import { formatPrice } from "@/lib/format";

/** Dòng phẳng cho bảng — page.tsx map trực tiếp từ mock-db, KHÔNG có rawPayload */
export interface PaymentTransactionRow {
  id: string;
  direction: PaymentDirection;
  gateway: "sepay" | "manual";
  amount: number;
  transferContent: string;
  accountNumber: string;
  receivedAt: string;
  status: PaymentTransactionStatus;
  orderCode?: string; // đơn đã khớp (nếu có) — page.tsx resolve sẵn để hiển thị nhanh
}

type StatusFilter = "unmatched" | "matched" | "reconciled" | "ignored" | "all";
type DirectionFilter = "all" | "in" | "out";

const STATUS_TABS: { key: StatusFilter; label: string }[] = [
  { key: "unmatched", label: "Chưa khớp" },
  { key: "matched", label: "Đang xử lý" },
  { key: "reconciled", label: "Đã đối soát" },
  { key: "ignored", label: "Đã bỏ qua" },
  { key: "all", label: "Tất cả" },
];

export default function PaymentTransactionTable({
  transactions,
}: {
  transactions: PaymentTransactionRow[];
}) {
  // Mặc định hiện "Chưa khớp" — đây là hàng đợi admin cần xử lý (theo API_ENDPOINTS.md mục 5)
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("unmatched");
  const [directionFilter, setDirectionFilter] = useState<DirectionFilter>("all");
  const [activeTxId, setActiveTxId] = useState<string | null>(null);
  const router = useRouter();

  const filtered = transactions.filter(
    (t) =>
      (statusFilter === "all" || t.status === statusFilter) &&
      (directionFilter === "all" || t.direction === directionFilter),
  );

  const closeModal = () => setActiveTxId(null);
  const handleDone = () => {
    closeModal();
    router.refresh();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Đối soát tiền vào / ra</h1>
        <p className="mt-1 text-sm text-slate-500">
          Sổ quỹ 2 chiều (suspense) — các giao dịch SePay chưa tự khớp được đơn, cần admin xử lý tay.
        </p>
      </div>

      {/* Tabs lọc theo trạng thái */}
      <div className="flex flex-wrap gap-2">
        {STATUS_TABS.map((t) => {
          const count =
            t.key === "all" ? transactions.length : transactions.filter((x) => x.status === t.key).length;
          return (
            <button
              key={t.key}
              onClick={() => setStatusFilter(t.key)}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition ${
                statusFilter === t.key
                  ? "bg-brand text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {t.label}
              <span
                className={`rounded-md px-1.5 text-xs ${
                  statusFilter === t.key ? "bg-white/20" : "bg-slate-100 text-slate-500"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Lọc thêm theo chiều tiền */}
      <div className="flex gap-2">
        {(
          [
            { key: "all", label: "Tất cả chiều", icon: Wallet2 },
            { key: "in", label: "Tiền vào", icon: ArrowDownCircle },
            { key: "out", label: "Tiền ra", icon: ArrowUpCircle },
          ] as const
        ).map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setDirectionFilter(key)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              directionFilter === key
                ? "bg-ink text-white"
                : "border border-slate-200 text-slate-500 hover:bg-slate-50"
            }`}
          >
            <Icon size={13} /> {label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wide text-slate-400">
                <th className="px-5 py-3 font-semibold">Chiều</th>
                <th className="px-5 py-3 font-semibold">Số tiền</th>
                <th className="px-5 py-3 font-semibold">Nội dung CK</th>
                <th className="px-5 py-3 font-semibold">Kênh</th>
                <th className="px-5 py-3 font-semibold">Thời điểm nhận</th>
                <th className="px-5 py-3 font-semibold">Đơn khớp</th>
                <th className="px-5 py-3 font-semibold">Trạng thái</th>
                <th className="px-5 py-3 text-right font-semibold">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/60">
                  <td className="px-5 py-3">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        t.direction === "in" ? "text-brand" : "text-red-500"
                      }`}
                    >
                      {t.direction === "in" ? (
                        <ArrowDownCircle size={14} />
                      ) : (
                        <ArrowUpCircle size={14} />
                      )}
                      {t.direction === "in" ? "Vào" : "Ra"}
                    </span>
                  </td>
                  <td className="px-5 py-3 font-semibold text-ink">{formatPrice(t.amount)}</td>
                  <td className="max-w-[220px] truncate px-5 py-3 text-slate-600" title={t.transferContent}>
                    {t.transferContent}
                  </td>
                  <td className="px-5 py-3">
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                      <Landmark size={13} />
                      {t.gateway === "sepay" ? "SePay" : "Nhập tay"}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-slate-500">
                    {new Date(t.receivedAt).toLocaleString("vi-VN")}
                  </td>
                  <td className="px-5 py-3 font-mono text-xs text-slate-500">{t.orderCode ?? "—"}</td>
                  <td className="px-5 py-3">
                    <PaymentTransactionStatusBadge status={t.status} />
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button
                      onClick={() => setActiveTxId(t.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                        t.status === "unmatched"
                          ? "bg-brand text-white hover:bg-brand-dark"
                          : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {t.status === "unmatched" ? "Xử lý" : "Xem chi tiết"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center gap-2 py-12 text-slate-400">
            <Wallet2 size={28} />
            <p className="text-sm">Không có giao dịch nào.</p>
          </div>
        )}
      </div>

      {activeTxId && (
        <PaymentTransactionActionModal txId={activeTxId} onClose={closeModal} onDone={handleDone} />
      )}
    </div>
  );
}

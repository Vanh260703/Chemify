import type { PaymentTransactionStatus } from "@/types/payment-transaction";

const MAP: Record<PaymentTransactionStatus, { label: string; cls: string }> = {
  unmatched: { label: "Chưa khớp", cls: "bg-amber-100 text-amber-700" },
  matched: { label: "Đang xử lý", cls: "bg-sky-100 text-sky-700" },
  reconciled: { label: "Đã đối soát", cls: "bg-brand/10 text-brand" },
  ignored: { label: "Đã bỏ qua", cls: "bg-slate-100 text-slate-500" },
};

/** Badge trạng thái 1 giao dịch trong sổ quỹ đối soát (suspense) */
export default function PaymentTransactionStatusBadge({
  status,
}: {
  status: PaymentTransactionStatus;
}) {
  const { label, cls } = MAP[status];
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${cls}`}>
      {label}
    </span>
  );
}

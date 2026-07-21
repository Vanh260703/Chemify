import { db } from "@/lib/mock-db";
import PaymentTransactionTable, {
  type PaymentTransactionRow,
} from "@/components/admin/PaymentTransactionTable";

export const dynamic = "force-dynamic";

/** Trang admin đối soát tiền vào/ra (suspense 2 chiều) — chỉ dành cho chủ (xem AdminShell) */
export default function AdminPaymentReconciliationPage() {
  const rows: PaymentTransactionRow[] = db.paymentTransactions.getAll().map((t) => ({
    id: t.id,
    direction: t.direction,
    gateway: t.gateway,
    amount: t.amount,
    transferContent: t.transferContent,
    accountNumber: t.accountNumber,
    receivedAt: t.receivedAt,
    status: t.status,
    orderCode: t.orderId ? (db.orders.findById(t.orderId)?.orderCode ?? undefined) : undefined,
  }));

  return <PaymentTransactionTable transactions={rows} />;
}

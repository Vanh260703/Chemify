import { NextResponse } from "next/server";
import { db, delay } from "@/lib/mock-db";
import type { PaymentTransactionDetail } from "@/types/payment-transaction";

/**
 * GET /api/admin/payment-transactions/:id
 * Chi tiết đầy đủ 1 giao dịch (gồm rawPayload để debug auto-match) + gợi ý order khớp
 * (in → order pending, out → order paid) theo orderCode/số tiền để admin chọn nhanh.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const tx = db.paymentTransactions.findById(id);
  if (!tx) {
    return NextResponse.json({ message: "Không tìm thấy giao dịch" }, { status: 404 });
  }

  const detail: PaymentTransactionDetail = {
    ...tx,
    suggestedOrders: db.paymentTransactions.getSuggestedOrders(tx),
  };

  await delay(400);
  return NextResponse.json({ transaction: detail });
}

import { NextRequest, NextResponse } from "next/server";
import { db, delay } from "@/lib/mock-db";
import type { PaymentTransactionListItem } from "@/types/payment-transaction";

/**
 * GET /api/admin/payment-transactions?status=&direction=
 * Danh sách giao dịch đối soát (cả 2 chiều), mặc định status=unmatched nếu FE không truyền.
 * KHÔNG trả rawPayload trong list (theo API_ENDPOINTS.md mục 5) — chỉ ở chi tiết.
 */
export async function GET(req: NextRequest) {
  const status = req.nextUrl.searchParams.get("status") ?? undefined;
  const direction = req.nextUrl.searchParams.get("direction") ?? undefined;

  const transactions: PaymentTransactionListItem[] = db.paymentTransactions
    .getAll({ status, direction })
    .map((t) => {
      const { rawPayload, ...rest } = t;
      void rawPayload; // cố tình bỏ rawPayload khỏi danh sách
      return rest;
    });

  await delay(400);
  return NextResponse.json({ transactions });
}

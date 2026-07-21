import { NextResponse } from "next/server";
import { db, delay } from "@/lib/mock-db";
import { matchTransactionSchema } from "@/schemas/payment-transaction";

/**
 * POST /api/admin/payment-transactions/:id/match
 * Admin gán tay 1 giao dịch treo vào 1 order (cả 2 chiều) → reconcile ngay:
 * in → order pending→paid + cấp enrollment; out → order paid→refunded + áp enrollmentRevoked nếu có.
 */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json().catch(() => ({}));

  const parsed = matchTransactionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Dữ liệu không hợp lệ" }, { status: 400 });
  }

  const result = db.paymentTransactions.match(id, parsed.data);
  await delay(700);

  if (!result.ok) {
    return NextResponse.json({ message: result.error }, { status: result.status });
  }
  return NextResponse.json({ transaction: result.transaction, order: result.order });
}

import { NextResponse } from "next/server";
import { db, delay } from "@/lib/mock-db";
import { ignoreTransactionSchema } from "@/schemas/payment-transaction";

/**
 * POST /api/admin/payment-transactions/:id/ignore
 * Đánh dấu 1 giao dịch "không liên quan mua/hoàn khoá" — note bắt buộc, orderId giữ null vĩnh viễn.
 */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json().catch(() => ({}));

  const parsed = ignoreTransactionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Vui lòng nhập ghi chú mô tả khoản tiền này" }, { status: 400 });
  }

  const result = db.paymentTransactions.ignore(id, parsed.data.note);
  await delay(700);

  if (!result.ok) {
    return NextResponse.json({ message: result.error }, { status: result.status });
  }
  return NextResponse.json({ transaction: result.transaction });
}

import { NextResponse } from "next/server";
import { db, delay } from "@/lib/mock-db";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const order = db.orders.findById(id);
  if (!order) {
    return NextResponse.json({ message: "Không tìm thấy đơn hàng" }, { status: 404 });
  }
  if (order.status === "paid") {
    return NextResponse.json({ message: "Đơn này đã được thanh toán" }, { status: 409 });
  }

  const updated = db.orders.markPaid(id);
  await delay(700);
  return NextResponse.json({ order: updated });
}

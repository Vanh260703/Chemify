import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db, delay, toPublicUser } from "@/lib/mock-db";

const schema = z.object({
  courseId: z.string(),
  userId: z.string(),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Dữ liệu không hợp lệ" }, { status: 400 });
  }

  const { courseId, userId } = parsed.data;

  const course = db.courses.getById(courseId);
  if (!course) {
    return NextResponse.json({ message: "Không tìm thấy khoá học" }, { status: 404 });
  }
  const existing = db.users.findById(userId);
  if (!existing) {
    return NextResponse.json({ message: "Không tìm thấy người dùng" }, { status: 404 });
  }

  // Idempotent: đã sở hữu khoá → trả user luôn, KHÔNG tạo đơn/enrollment trùng
  // (BE thật: webhook Sepay cũng phải idempotent như vậy)
  if (existing.enrollments?.some((e) => e.courseId === courseId)) {
    await delay(300);
    return NextResponse.json({ user: toPublicUser(existing) });
  }

  // Tạo đơn 'paid' trước (để admin thấy ở Đơn hàng + doanh thu), rồi cấp enrollment trỏ về đơn
  const order = db.orders.createPaid(userId, courseId, course.price);
  const user = db.users.enroll(userId, courseId, order.id);

  await delay(900);
  return NextResponse.json({ user });
}

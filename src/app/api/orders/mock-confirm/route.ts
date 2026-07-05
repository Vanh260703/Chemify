import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db, delay } from "@/lib/mock-db";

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

  const user = db.users.enroll(userId, courseId);
  if (!user) {
    return NextResponse.json({ message: "Không tìm thấy người dùng" }, { status: 404 });
  }

  await delay(900);
  return NextResponse.json({ user });
}

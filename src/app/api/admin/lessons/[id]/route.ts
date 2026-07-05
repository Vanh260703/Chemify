import { NextRequest, NextResponse } from "next/server";
import { db, delay } from "@/lib/mock-db";
import { lessonFormSchema } from "@/schemas/course";
import { lessonPayloadFromForm } from "@/lib/lesson";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const parsed = lessonFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Dữ liệu không hợp lệ" }, { status: 400 });
  }

  await delay();

  const lesson = db.courses.updateLesson(id, lessonPayloadFromForm(parsed.data));
  if (!lesson) {
    return NextResponse.json({ message: "Không tìm thấy bài giảng" }, { status: 404 });
  }
  return NextResponse.json({ lesson });
}

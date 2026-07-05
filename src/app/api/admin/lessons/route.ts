import { NextResponse } from "next/server";
import { db, delay } from "@/lib/mock-db";
import { lessonFormSchema } from "@/schemas/course";
import { lessonPayloadFromForm } from "@/lib/lesson";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { topicId?: string };
  const parsed = lessonFormSchema.safeParse(body);
  if (!body.topicId || !parsed.success) {
    return NextResponse.json({ message: "Dữ liệu không hợp lệ" }, { status: 400 });
  }

  await delay();

  const lesson = db.courses.addLesson(body.topicId, lessonPayloadFromForm(parsed.data));
  if (!lesson) {
    return NextResponse.json({ message: "Không tìm thấy chương" }, { status: 404 });
  }
  return NextResponse.json({ lesson }, { status: 201 });
}

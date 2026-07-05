import { NextResponse } from "next/server";
import { db, delay } from "@/lib/mock-db";
import { topicFormSchema } from "@/schemas/course";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { subCourseId?: string };
  const parsed = topicFormSchema.safeParse(body);
  if (!body.subCourseId || !parsed.success) {
    return NextResponse.json({ message: "Dữ liệu không hợp lệ" }, { status: 400 });
  }

  await delay();

  const topic = db.courses.addTopic(body.subCourseId, parsed.data);
  if (!topic) {
    return NextResponse.json({ message: "Không tìm thấy khoá nhỏ" }, { status: 404 });
  }
  return NextResponse.json({ topic }, { status: 201 });
}

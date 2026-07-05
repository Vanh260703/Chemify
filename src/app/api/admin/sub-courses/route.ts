import { NextResponse } from "next/server";
import { db, delay } from "@/lib/mock-db";
import { subCourseFormSchema } from "@/schemas/course";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { courseId?: string };
  const parsed = subCourseFormSchema.safeParse(body);
  if (!body.courseId || !parsed.success) {
    return NextResponse.json({ message: "Dữ liệu không hợp lệ" }, { status: 400 });
  }

  await delay();

  const subCourse = db.courses.addSubCourse(body.courseId, parsed.data);
  if (!subCourse) {
    return NextResponse.json({ message: "Không tìm thấy khoá học" }, { status: 404 });
  }
  return NextResponse.json({ subCourse }, { status: 201 });
}

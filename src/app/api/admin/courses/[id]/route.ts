import { NextRequest, NextResponse } from "next/server";
import { db, delay } from "@/lib/mock-db";
import { courseFormSchema } from "@/schemas/course";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const parsed = courseFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Dữ liệu không hợp lệ" }, { status: 400 });
  }

  await delay();

  const { title, targetYear, year, price, description, isFeatured, isPublished, thumbnailName } =
    parsed.data;
  const course = db.courses.updateCourse(id, {
    title,
    targetYear,
    year,
    price,
    description,
    isFeatured,
    isPublished,
    // không upload ảnh mới → giữ ảnh cũ (updateCourse bỏ qua khi undefined)
    thumbnail: thumbnailName ? `mock-upload/${thumbnailName}` : undefined,
  });
  if (!course) {
    return NextResponse.json({ message: "Không tìm thấy khoá học" }, { status: 404 });
  }
  return NextResponse.json({ course });
}

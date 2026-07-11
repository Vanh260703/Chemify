import { NextResponse } from "next/server";
import { db, delay } from "@/lib/mock-db";
import { courseFormSchema } from "@/schemas/course";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const parsed = courseFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Dữ liệu không hợp lệ" }, { status: 400 });
  }

  await delay();

  const { title, targetYear, year, price, description, isFeatured, thumbnailName } = parsed.data;
  // createdBy: mock gán admin seed; BE thật lấy từ token (chỉ admin được tạo khoá)
  const course = db.courses.createCourse("u_admin", {
    title,
    targetYear,
    year,
    price,
    description,
    isFeatured,
    thumbnail: thumbnailName ? `mock-upload/${thumbnailName}` : undefined,
  });
  return NextResponse.json({ course }, { status: 201 });
}

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/mock-db";

// Trả tiến độ (lượt đã xem) của user cho mọi bài trong 1 khoá nhỏ
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const userId = req.nextUrl.searchParams.get("userId");

  const found = db.courses.getSubCourse(id);
  if (!found) return NextResponse.json({ message: "Không tìm thấy khoá học" }, { status: 404 });

  const progress: Record<string, { viewCount: number; isCompleted: boolean }> = {};
  if (userId) {
    for (const topic of found.subCourse.topics) {
      for (const lesson of topic.lessons) {
        const e = db.progress.get(userId, lesson.id);
        progress[lesson.id] = { viewCount: e.viewCount, isCompleted: e.isCompleted };
      }
    }
  }
  return NextResponse.json({ progress });
}

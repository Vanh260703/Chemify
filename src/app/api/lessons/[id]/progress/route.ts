import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/mock-db";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { userId, positionSec, completed } = (await req.json().catch(() => ({}))) as {
    userId?: string;
    positionSec?: number;
    completed?: boolean;
  };

  if (!userId || typeof positionSec !== "number") {
    return NextResponse.json({ message: "Dữ liệu không hợp lệ" }, { status: 400 });
  }
  if (!db.courses.findLesson(id)) {
    return NextResponse.json({ message: "Không tìm thấy bài giảng" }, { status: 404 });
  }

  // completed do client tính theo thời lượng video thực (>= 80%); BE chốt 1 chiều
  const entry = db.progress.save(userId, id, positionSec, !!completed);
  return NextResponse.json({ isCompleted: entry.isCompleted });
}

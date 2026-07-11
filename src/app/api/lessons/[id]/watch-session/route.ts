import { NextRequest, NextResponse } from "next/server";
import { db, delay, SAMPLE_HLS } from "@/lib/mock-db";
import { isStaff } from "@/lib/access";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { userId } = (await req.json().catch(() => ({}))) as { userId?: string };

  const found = db.courses.findLesson(id);
  if (!found) return NextResponse.json({ message: "Không tìm thấy bài giảng" }, { status: 404 });
  const { course, lesson } = found;

  await delay();

  // Mọi bài đều cần đăng nhập mới xem được
  if (!userId)
    return NextResponse.json({ message: "Bạn cần đăng nhập để xem bài này" }, { status: 401 });

  const user = db.users.findById(userId);
  if (!user) return NextResponse.json({ message: "Phiên đăng nhập không hợp lệ" }, { status: 401 });

  // Xem thẳng, KHÔNG trừ lượt (vô hạn) khi:
  //  - bài học thử, HOẶC
  //  - admin/teacher: tài khoản nội bộ xem để quản lý, không cần mua & không giới hạn lượt
  if (lesson.isFreePreview || isStaff(user)) {
    const p = db.progress.get(userId, id);
    return NextResponse.json({
      playbackUrl: SAMPLE_HLS,
      viewsRemaining: null,
      resumeAtSeconds: p.positionSec,
      isCompleted: p.isCompleted,
    });
  }

  // Học sinh thường: cần đã mua khoá
  const enrolled = user.enrollments?.some((e) => e.courseId === course.id);
  if (!enrolled)
    return NextResponse.json({ message: "Bạn cần mua khoá học để xem bài này" }, { status: 403 });

  // Trừ 1 lượt xem — có grace window 15p server-side (gọi lại trong 15p không trừ thêm,
  // sống qua F5/tab mới); hết lượt → chặn. BE thật: Redis TTL + $inc atomic.
  const remaining = db.progress.consumeView(userId, id, lesson.maxViews);
  if (remaining === null)
    return NextResponse.json(
      { message: `Bạn đã hết ${lesson.maxViews} lượt xem cho bài này` },
      { status: 403 },
    );

  const p = db.progress.get(userId, id);
  return NextResponse.json({
    playbackUrl: SAMPLE_HLS,
    viewsRemaining: remaining,
    resumeAtSeconds: p.positionSec,
    isCompleted: p.isCompleted,
  });
}

"use client";

import Link from "next/link";
import { Play, Lock, Clock, FileText, Eye, Infinity as InfinityIcon } from "lucide-react";
import type { Lesson } from "@/types/course";
import { useAuthStore } from "@/stores/userStore";
import { useLoginGate } from "@/stores/loginGateStore";
import { formatDuration } from "@/lib/format";

export default function LessonRow({
  lesson,
  courseId,
  viewsRemaining,
}: {
  lesson: Lesson;
  courseId: string;
  viewsRemaining?: number;
}) {
  const user = useAuthStore((s) => s.user);
  const showLoginGate = useLoginGate((s) => s.show);
  const isEnrolled = !!user?.enrollments?.some((e) => e.courseId === courseId);

  // Mở khoá khi: bài học thử, hoặc đã đăng nhập + đã mua
  const unlocked = lesson.isFreePreview || isEnrolled;

  return (
    <Link
      href={`/hoc/${lesson.id}`}
      onClick={(e) => {
        if (!user) {
          e.preventDefault();
          showLoginGate();
        }
      }}
      className="group flex items-center gap-4 rounded-xl px-3 py-3 transition hover:bg-brand/5"
    >
      <span className="grid h-10 w-10 flex-none place-items-center rounded-lg bg-brand/10 text-brand">
        {unlocked ? <Play size={18} className="fill-brand" /> : <Lock size={16} />}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate font-medium text-ink">{lesson.title}</p>
          {lesson.isFreePreview && (
            <span className="flex-none rounded-full bg-mint/20 px-2 py-0.5 text-[11px] font-semibold text-brand-dark">
              Học thử
            </span>
          )}
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Clock size={13} /> {formatDuration(lesson.videoDuration)}
          </span>
          {lesson.pdfFiles.length > 0 && (
            <span className="inline-flex items-center gap-1">
              <FileText size={13} /> {lesson.pdfFiles.length} tài liệu
            </span>
          )}

          {/* Lượt xem: học thử = không giới hạn; bài thường chỉ hiện khi đã mua */}
          {lesson.isFreePreview ? (
            <span className="inline-flex items-center gap-1">
              <InfinityIcon size={13} /> Không giới hạn
            </span>
          ) : (
            isEnrolled && (
              <span className="inline-flex items-center gap-1">
                <Eye size={13} /> Còn {viewsRemaining ?? lesson.maxViews}/{lesson.maxViews} lượt xem
              </span>
            )
          )}
        </div>
      </div>

      <span className="hidden flex-none text-sm font-semibold text-brand opacity-0 transition group-hover:opacity-100 sm:block">
        Vào học →
      </span>
    </Link>
  );
}

"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Eye,
  Infinity as InfinityIcon,
  CheckCircle2,
  Lock,
  Play,
  ShoppingCart,
} from "lucide-react";
import type { SubCourse, Lesson } from "@/types/course";
import { useWatchSession, useReportProgress } from "@/hooks/useLesson";
import VideoPlayer from "./VideoPlayer";
import LessonResources from "./LessonResources";
import { showToast } from "@/lib/toast";
import { formatDuration } from "@/lib/format";
import { useAuthStore } from "@/stores/userStore";
import { canAccessCourse } from "@/lib/access";

export default function LearnView({
  courseId,
  courseTitle,
  subCourse,
  lesson,
}: {
  courseId: string;
  courseTitle: string;
  subCourse: SubCourse;
  lesson: Lesson;
}) {
  // Tất cả hooks phải ở đầu — không được đặt sau conditional
  const user = useAuthStore((s) => s.user);
  const watch = useWatchSession(lesson.id);
  const report = useReportProgress(lesson.id);

  // Mở khoá cho: bài học thử, học sinh đã mua, hoặc admin/teacher (xem để quản lý)
  const isLocked = !lesson.isFreePreview && !canAccessCourse(user, courseId);

  useEffect(() => {
    if (watch.isError) {
      showToast.error(watch.error instanceof Error ? watch.error.message : "Không xem được bài này");
    }
  }, [watch.isError, watch.error]);

  const handleComplete = (pos: number) => {
    report.mutate({ positionSec: pos, completed: true });
    showToast.success("Đã hoàn thành bài học 🎉");
  };

  return (
    <div className="min-h-screen bg-ground">
      <header className="flex h-14 items-center gap-3 border-b border-slate-200 bg-white px-4">
        <Link
          href={`/khoa-hoc/${subCourse.id}`}
          className="inline-flex items-center gap-1.5 text-sm text-slate-500 transition hover:text-brand"
        >
          <ArrowLeft size={16} /> {subCourse.title}
        </Link>
      </header>

      {/* Wrapper relative để đặt overlay lên trên khi bị khóa */}
      <div className="relative">
        {/* Nội dung bài giảng — làm mờ khi bị khóa */}
        <div className={isLocked ? "pointer-events-none select-none blur-sm" : undefined}>
          <div className="mx-auto grid max-w-7xl gap-6 p-4 lg:grid-cols-[1fr_340px]">
            {/* Cột trái: player + thông tin bài */}
            <div className="min-w-0">
              <div className="overflow-hidden rounded-xl bg-black">
                {watch.isPending && (
                  <div className="grid aspect-video place-items-center text-sm text-white/70">
                    Đang tải bài giảng…
                  </div>
                )}
                {watch.isError && (
                  <div className="grid aspect-video place-items-center px-6 text-center text-sm text-white/80">
                    {(watch.error as Error).message}
                  </div>
                )}
                {watch.isSuccess && (
                  <VideoPlayer
                    key={lesson.id}
                    src={watch.data.playbackUrl}
                    startAt={watch.data.resumeAtSeconds}
                    onSavePosition={(pos) => report.mutate({ positionSec: pos, completed: false })}
                    onReachComplete={handleComplete}
                  />
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <h1 className="text-xl font-bold text-ink">{lesson.title}</h1>
                {watch.data?.isCompleted && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand">
                    <CheckCircle2 size={13} /> Đã hoàn thành
                  </span>
                )}
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
                <span>{formatDuration(lesson.videoDuration)}</span>
                {watch.isSuccess &&
                  (watch.data.viewsRemaining === null ? (
                    <span className="inline-flex items-center gap-1">
                      <InfinityIcon size={14} /> Không giới hạn lượt xem
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <Eye size={14} /> Còn {watch.data.viewsRemaining}/{lesson.maxViews} lượt xem
                    </span>
                  ))}
              </div>

              <LessonResources pdfFiles={lesson.pdfFiles} />
            </div>

            {/* Cột phải: danh sách bài trong khoá nhỏ */}
            <aside className="h-fit overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="border-b border-slate-100 px-4 py-3">
                <p className="text-xs text-slate-400">{courseTitle}</p>
                <p className="font-semibold text-ink">{subCourse.title}</p>
              </div>
              <div className="max-h-[70vh] overflow-y-auto p-2">
                {subCourse.topics.map((topic, ti) => (
                  <div key={topic.id} className="mb-2">
                    <p className="px-2 py-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                      {ti + 1}. {topic.title}
                    </p>
                    {topic.lessons.map((l) => {
                      const active = l.id === lesson.id;
                      return (
                        <Link
                          key={l.id}
                          href={`/hoc/${l.id}`}
                          className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition ${
                            active ? "bg-brand/10 font-medium text-brand" : "text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          {l.isFreePreview || canAccessCourse(user, courseId) ? (
                            <Play size={15} className="flex-none" />
                          ) : (
                            <Lock size={14} className="flex-none text-slate-400" />
                          )}
                          <span className="truncate">{l.title}</span>
                        </Link>
                      );
                    })}
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>

        {/* Overlay modal khi chưa mua khoá */}
        {isLocked && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px]">
            <div className="mx-4 w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xl">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand/10">
                <Lock size={28} className="text-brand" />
              </div>
              <h2 className="mb-2 text-lg font-bold text-ink">Nội dung bị khóa</h2>
              <p className="mb-6 text-sm leading-relaxed text-slate-500">
                Bạn cần mua khoá{" "}
                <span className="font-semibold text-ink">{courseTitle}</span> để xem
                video và tài liệu bài giảng này.
              </p>
              <div className="flex flex-col gap-3">
                <Link
                  href={`/khoa-hoc/${subCourse.id}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
                >
                  <ShoppingCart size={16} /> Mua khoá học
                </Link>
                <Link
                  href={`/khoa-hoc/${subCourse.id}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  <ArrowLeft size={16} /> Quay lại
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { GraduationCap, CalendarCheck, BookOpen } from "lucide-react";
import { useAuthStore } from "@/stores/userStore";
import { useAuthHydrated } from "@/hooks/useAuthHydrated";
import { formatDate } from "@/lib/format";

export interface PurchasedSubCourse {
  id: string;
  title: string;
  lessonCount: number;
}

export interface PurchasedCourse {
  id: string;
  title: string;
  targetYear: string;
  year: number;
  subCourses: PurchasedSubCourse[];
}

export default function MyCoursesView({ catalog }: { catalog: PurchasedCourse[] }) {
  const hydrated = useAuthHydrated();
  const user = useAuthStore((s) => s.user);

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-5xl px-5 py-16 text-center text-sm text-slate-400">
        Đang tải…
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-5 py-16 text-center">
        <p className="text-lg font-semibold text-ink">Bạn chưa đăng nhập</p>
        <p className="mt-1 text-sm text-slate-500">Đăng nhập để xem các khoá học đã mua.</p>
        <Link
          href="/auth/login"
          className="mt-5 inline-flex h-10 items-center rounded-xl bg-brand px-5 text-sm font-semibold text-white transition hover:bg-brand-dark"
        >
          Đăng nhập
        </Link>
      </div>
    );
  }

  const enrollments = user.enrollments ?? [];
  const enrolledAtOf = (courseId: string) =>
    enrollments.find((e) => e.courseId === courseId)?.enrolledAt;
  const myCourses = catalog.filter((c) => enrollments.some((e) => e.courseId === c.id));

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-5 py-8">
      <div>
        <h1 className="text-2xl font-bold text-ink">Khoá học đã mua</h1>
        <p className="mt-1 text-sm text-slate-500">
          {myCourses.length > 0
            ? `Bạn đang sở hữu ${myCourses.length} khoá học.`
            : "Bạn chưa sở hữu khoá học nào."}
        </p>
      </div>

      {myCourses.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <GraduationCap size={40} className="mx-auto text-slate-300" />
          <p className="mt-3 text-sm text-slate-500">
            Bạn chưa đăng ký khoá học nào. Khám phá các khoá học đang mở nhé!
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex h-10 items-center rounded-xl bg-brand px-5 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            Xem khoá học
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {myCourses.map((course) => (
            <article
              key={course.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
                <div>
                  <h2 className="text-lg font-bold text-ink">{course.title}</h2>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                    <CalendarCheck size={13} className="text-brand" />
                    Đã mua ngày {formatDate(enrolledAtOf(course.id))}
                  </p>
                </div>
                <span className="rounded-full bg-brand/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-brand">
                  {course.targetYear}
                </span>
              </div>

              <div className="grid gap-3 p-4 sm:grid-cols-2">
                {course.subCourses.map((sub) => (
                  <Link
                    key={sub.id}
                    href={`/khoa-hoc/${sub.id}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-4 py-3 transition hover:border-brand/40 hover:bg-brand/5"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-ink">
                        {sub.title}
                      </span>
                      <span className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                        <BookOpen size={12} /> {sub.lessonCount} bài giảng
                      </span>
                    </span>
                    <span className="shrink-0 text-sm font-semibold text-brand">Học ngay →</span>
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

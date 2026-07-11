"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronRight,
  CheckCircle2,
  PlayCircle,
  Circle,
  GraduationCap,
  Mail,
  Phone,
  Link2,
  CalendarDays,
} from "lucide-react";
import { formatDate } from "@/lib/format";

interface LessonProg {
  id: string;
  title: string;
  isCompleted: boolean;
  viewCount: number;
  maxViews: number;
  positionSec: number;
  videoDuration: number;
}
interface TopicProg {
  id: string;
  title: string;
  lessons: LessonProg[];
}
interface SubProg {
  id: string;
  title: string;
  done: number;
  total: number;
  topics: TopicProg[];
}
interface CourseProg {
  id: string;
  title: string;
  targetYear: string;
  done: number;
  total: number;
  percent: number;
  viewsUsed: number;
  subCourses: SubProg[];
}
interface Data {
  user: {
    id: string;
    fullName: string;
    email: string;
    phone?: string;
    facebook?: string;
    createdAt?: string;
  };
  done: number;
  total: number;
  percent: number;
  courses: CourseProg[];
}

/** 1 dòng thông tin công khai của học sinh */
function InfoItem({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: ReactNode }) {
  return (
    <div className="flex items-center gap-2.5">
      <Icon size={16} className="flex-none text-slate-400" />
      <span className="flex-none text-sm text-slate-400">{label}:</span>
      <span className="min-w-0 truncate text-sm font-medium text-ink">{value}</span>
    </div>
  );
}

function ProgressBar({ percent }: { percent: number }) {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
      <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${percent}%` }} />
    </div>
  );
}

/** Trạng thái 1 bài theo tiến độ */
function lessonStatus(l: LessonProg) {
  if (l.isCompleted)
    return { label: "Đã xong", cls: "text-emerald-600", Icon: CheckCircle2 };
  if (l.viewCount > 0 || l.positionSec > 0)
    return { label: "Đang học", cls: "text-amber-600", Icon: PlayCircle };
  return { label: "Chưa học", cls: "text-slate-300", Icon: Circle };
}

export default function StudentProgressView({ data }: { data: Data }) {
  const { user, courses } = data;
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="space-y-6">
      <Link
        href="/admin/hoc-sinh"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-brand"
      >
        <ArrowLeft size={16} /> Danh sách học sinh
      </Link>

      {/* Header học sinh + tiến độ tổng */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="grid h-14 w-14 flex-none place-items-center rounded-full bg-brand/10 text-xl font-bold text-brand">
              {user.fullName.charAt(0)}
            </span>
            <div>
              <h1 className="text-xl font-bold text-ink">{user.fullName}</h1>
              <p className="font-mono text-[11px] uppercase tracking-wider text-brand">Học sinh</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-brand">{data.percent}%</p>
            <p className="text-xs text-slate-400">
              {data.done}/{data.total} bài đã hoàn thành
            </p>
          </div>
        </div>
        <div className="mt-4">
          <ProgressBar percent={data.percent} />
        </div>

        {/* Thông tin công khai của học sinh */}
        <dl className="mt-5 grid gap-x-6 gap-y-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
          <InfoItem icon={Mail} label="Email" value={user.email} />
          <InfoItem icon={Phone} label="SĐT" value={user.phone || "—"} />
          <InfoItem
            icon={Link2}
            label="Facebook"
            value={
              user.facebook ? (
                <a
                  href={user.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="truncate text-brand hover:underline"
                >
                  {user.facebook}
                </a>
              ) : (
                "—"
              )
            }
          />
          <InfoItem icon={CalendarDays} label="Tham gia" value={formatDate(user.createdAt)} />
          <InfoItem icon={GraduationCap} label="Khoá đã mua" value={`${courses.length} khoá`} />
        </dl>
      </div>

      {courses.length === 0 && (
        <p className="rounded-2xl border border-dashed border-slate-200 py-12 text-center text-sm text-slate-400">
          Học sinh chưa mua khoá nào.
        </p>
      )}

      {/* Từng khoá đã mua */}
      {courses.map((course) => (
        <div key={course.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand/10 text-brand">
                  <GraduationCap size={18} />
                </span>
                <div>
                  <h2 className="font-bold text-ink">{course.title}</h2>
                  <p className="text-xs text-slate-400">
                    {course.done}/{course.total} bài · {course.viewsUsed} lượt xem đã dùng
                  </p>
                </div>
              </div>
              <span className="text-lg font-bold text-brand">{course.percent}%</span>
            </div>
            <div className="mt-3">
              <ProgressBar percent={course.percent} />
            </div>
          </div>

          {/* Khoá nhỏ (gập/mở) → chương → bài */}
          <div className="space-y-2 p-4">
            {course.subCourses.map((sc) => {
              // Khoá expand theo (courseId:subId) phòng khi 2 khoá trùng sc.id
              const scKey = `${course.id}:${sc.id}`;
              const isOpen = expanded.has(scKey);
              const scPercent = sc.total ? Math.round((sc.done / sc.total) * 100) : 0;
              return (
                <div key={sc.id} className="rounded-xl border border-slate-200">
                  <button
                    onClick={() => toggle(scKey)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <ChevronRight
                        size={16}
                        className={`flex-none text-slate-400 transition ${isOpen ? "rotate-90" : ""}`}
                      />
                      <span className="truncate text-sm font-semibold text-ink">{sc.title}</span>
                    </span>
                    <span className="flex flex-none items-center gap-2 text-xs text-slate-400">
                      {sc.done}/{sc.total} bài
                      <span className="font-semibold text-brand">{scPercent}%</span>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="space-y-3 border-t border-slate-100 bg-slate-50/50 p-3">
                      {sc.topics.map((topic) => (
                        <div key={topic.id}>
                          <p className="mb-1 px-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                            {topic.title}
                          </p>
                          <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                            {topic.lessons.map((l) => {
                              const st = lessonStatus(l);
                              return (
                                <div
                                  key={l.id}
                                  className="flex items-center justify-between gap-3 border-b border-slate-50 px-3.5 py-2 text-sm last:border-0"
                                >
                                  <span className="flex min-w-0 items-center gap-2">
                                    <st.Icon size={15} className={`flex-none ${st.cls}`} />
                                    <span className="truncate text-slate-700">{l.title}</span>
                                  </span>
                                  <span className="flex flex-none items-center gap-3 text-xs">
                                    {l.viewCount > 0 && (
                                      <span className="text-slate-400">
                                        {l.viewCount}/{l.maxViews} lượt
                                      </span>
                                    )}
                                    <span className={`font-medium ${st.cls}`}>{st.label}</span>
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

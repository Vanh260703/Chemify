import Link from "next/link";
import { Star, GraduationCap, Layers } from "lucide-react";
import type { SubCourse } from "@/types/course";

// Gradient luân phiên cho banner (chưa có ảnh thật — ảnh sẽ lưu R2 sau)
const GRADIENTS = [
  "linear-gradient(135deg,#0e8c6d,#0b6b53)",
  "linear-gradient(135deg,#0b6b53,#0a3329)",
  "linear-gradient(135deg,#127d8e,#0b5a66)",
  "linear-gradient(135deg,#1f7a5c,#134e3a)",
];

export default function SubCourseCard({
  sub,
  instructor,
  index = 0,
}: {
  sub: SubCourse;
  instructor: string;
  index?: number;
}) {
  const lessonCount = sub.topics.reduce((n, t) => n + t.lessons.length, 0);
  const gradient = GRADIENTS[index % GRADIENTS.length];

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200">
      <div
        className="relative grid h-36 place-items-center px-4 text-center"
        style={{ backgroundImage: gradient }}
      >
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
          <Layers size={11} /> {sub.topics.length} chuyên đề
        </span>
        <h3 className="text-xl font-bold text-white drop-shadow-sm">{sub.title}</h3>
      </div>
      <div className="p-4">
        <p className="flex items-center gap-1.5 text-sm text-slate-500">
          <GraduationCap size={15} className="text-brand" /> {lessonCount} bài giảng
        </p>
        <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-ink">
          <Star size={14} className="fill-amber-400 text-amber-400" /> {instructor}
        </p>
        <Link
          href={`/khoa-hoc/${sub.id}`}
          className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-xl bg-brand text-sm font-semibold text-white transition hover:bg-brand-dark"
        >
          Học ngay
        </Link>
      </div>
    </article>
  );
}

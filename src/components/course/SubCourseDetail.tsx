import Link from "next/link";
import { ArrowLeft, BookOpen, GraduationCap, Clock } from "lucide-react";
import type { YearlyCourseDetail, SubCourse } from "@/types/course";
import SubCourseLessons from "@/components/course/SubCourseLessons";
import BuyCourseCta from "@/components/course/BuyCourseCta";
import { formatDuration, formatPrice } from "@/lib/format";

export default function SubCourseDetail({
  course,
  subCourse,
}: {
  course: YearlyCourseDetail;
  subCourse: SubCourse;
}) {
  const lessons = subCourse.topics.flatMap((t) => t.lessons);
  const totalSec = lessons.reduce((n, l) => n + l.videoDuration, 0);

  return (
    <div className="mx-auto max-w-4xl px-5 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 transition hover:text-brand"
      >
        <ArrowLeft size={16} /> {course.title}
      </Link>

      <h1 className="mt-3 text-2xl font-bold text-ink sm:text-3xl">{subCourse.title}</h1>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <BookOpen size={15} className="text-brand" /> {subCourse.topics.length} chuyên đề
        </span>
        <span className="inline-flex items-center gap-1.5">
          <GraduationCap size={15} className="text-brand" /> {lessons.length} bài giảng
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock size={15} className="text-brand" /> {formatDuration(totalSec)}
        </span>
      </div>

      {/* Banner mua khoá — ẩn với enrolled (BuyCourseCta tự xử lý) */}
      <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5">
        <div>
          <p className="text-sm text-slate-500">Truy cập toàn bộ {lessons.length} bài giảng</p>
          <p className="mt-0.5 text-lg font-bold text-ink">{formatPrice(course.price)}</p>
        </div>
        <BuyCourseCta courseId={course.id} price={course.price} variant="dark" />
      </div>

      <SubCourseLessons subCourse={subCourse} courseId={course.id} />
    </div>
  );
}

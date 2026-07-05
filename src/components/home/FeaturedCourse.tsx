import type { YearlyCourseDetail } from "@/types/course";
import SubCourseCard from "@/components/course/SubCourseCard";

export default function FeaturedCourse({
  course,
  instructor,
}: {
  course: YearlyCourseDetail;
  instructor: string;
}) {
  return (
    <section id="khoa-con" className="scroll-mt-20">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 className="text-2xl font-bold text-ink">{course.title}</h2>
        <p className="text-sm text-slate-500">{course.subCourses.length} khoá nhỏ</p>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {course.subCourses.map((sc, i) => (
          <SubCourseCard key={sc.id} sub={sc} instructor={instructor} index={i} />
        ))}
      </div>
    </section>
  );
}

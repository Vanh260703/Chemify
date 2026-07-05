import MoleculeField from "@/components/MoleculeField";
import type { YearlyCourseDetail } from "@/types/course";
import BuyCourseCta from "@/components/course/BuyCourseCta";

export default function HeroBanner({
  course,
  instructor,
}: {
  course: YearlyCourseDetail;
  instructor: string;
}) {
  return (
    <section
      className="relative overflow-hidden rounded-2xl p-8 text-white sm:p-10"
      style={{
        backgroundImage:
          "linear-gradient(135deg, var(--color-brand-darker), var(--color-brand-dark) 55%, var(--color-brand))",
      }}
    >
      <MoleculeField className="absolute inset-0 h-full w-full" />
      <div className="relative z-10 max-w-xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
          Khoá học mới nhất
        </p>
        <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">{course.title}</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-white/75">
          Đồng hành cùng {instructor} — học theo chuyên đề, luyện đề thực chiến, bứt phá 9+ môn Hoá.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#khoa-con"
            className="inline-flex h-11 items-center rounded-xl border border-white/40 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Khám phá khoá học
          </a>
          <BuyCourseCta courseId={course.id} price={course.price} />
        </div>
      </div>
    </section>
  );
}

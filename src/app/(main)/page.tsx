import { db } from "@/lib/mock-db";
import HeroBanner from "@/components/home/HeroBanner";
import FeaturedCourse from "@/components/home/FeaturedCourse";

// Đọc lại mock-db mỗi request → khoá admin vừa xuất bản hiện ngay
export const dynamic = "force-dynamic";

export default function HomePage() {
  const courses = db.courses.getPublished(); // ẩn khoá nháp với học sinh
  const featured = courses.find((c) => c.isFeatured) ?? courses[0];
  const instructorOf = (createdBy: string) => db.users.findById(createdBy)?.fullName ?? "Giáo viên";

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-5 py-8">
      {featured && (
        <HeroBanner course={featured} instructor={instructorOf(featured.createdBy)} />
      )}

      {/* Mỗi khoá năm một section khoá con */}
      {courses.map((course) => (
        <FeaturedCourse key={course.id} course={course} instructor={instructorOf(course.createdBy)} />
      ))}
    </div>
  );
}
